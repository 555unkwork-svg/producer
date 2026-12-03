// Lógica pura del juego (sin DOM) para poder probarla en Node.
export const RECURSOS = ['comida', 'defensas', 'moral', 'medicina'];
export const DIAS_HORDA = 15;

export const MUERTES = {
  comida: [
    'La despensa quedó vacía. Uno a uno se marcharon a buscar suerte. Tú te quedaste solo… pero no por mucho tiempo.',
    'Tanta comida no pasó desapercibida. Los saqueadores llegaron de noche y no dejaron nada. Ni a ti.',
  ],
  defensas: [
    'Los muros cedieron. La horda entró como el agua.',
    'Molina decidió que el refugio necesitaba mano dura. La suya. Te escoltaron fuera de los muros.',
  ],
  moral: [
    'El refugio se amotinó. Te echaron a la calle con una linterna sin pilas.',
    'Tanto optimismo… salieron a celebrar a la calle. Tú fuiste con ellos. Mala idea.',
  ],
  medicina: [
    'Sin medicinas, la fiebre corrió por los catres. Tú fuiste el último en caer.',
    'Se corrió la voz de tu botiquín. Una banda armada vino a por él. Y a por ti.',
  ],
};

export function nuevaPartida() {
  return {
    r: { comida: 50, defensas: 50, moral: 50, medicina: 50 },
    dia: 1,
    marcas: [],
    programadas: [{ carta: 'inicio', dia: 1 }],
    vistas: [],
    recientes: [],
    actual: null,
    fin: null,
  };
}

export function cumple(carta, s) {
  const q = carta.requiere || {};
  if (q.marcas && !q.marcas.every((m) => s.marcas.includes(m))) return false;
  if (q.sin_marcas && q.sin_marcas.some((m) => s.marcas.includes(m))) return false;
  if (q.dia_min && s.dia < q.dia_min) return false;
  if (q.dia_max && s.dia > q.dia_max) return false;
  return true;
}

// Decide la próxima carta y la guarda en s.actual. Prioridad: programadas > horda > azar.
export function siguienteCarta(cartas, s, rand = Math.random) {
  const i = s.programadas.findIndex((p) => p.dia <= s.dia);
  if (i >= 0) {
    s.actual = s.programadas.splice(i, 1)[0].carta;
    return s.actual;
  }
  if (s.dia % DIAS_HORDA === 0) return (s.actual = 'horda');
  const valida = (c) => !c.solo_programada && cumple(c, s) && !(c.unica && s.vistas.includes(c.id));
  let pool = cartas.filter((c) => valida(c) && !s.recientes.includes(c.id));
  if (!pool.length) pool = cartas.filter(valida);
  s.actual = pool[Math.floor(rand() * pool.length)].id;
  return s.actual;
}

export function elegir(s, carta, lado) {
  const op = carta[lado];
  for (const [k, v] of Object.entries(op.efectos || {})) s.r[k] = Math.max(0, Math.min(100, s.r[k] + v));
  for (const m of op.marcas || []) if (!s.marcas.includes(m)) s.marcas.push(m);
  if (op.programa) s.programadas.push({ carta: op.programa.carta, dia: s.dia + op.programa.en_dias });
  if (!s.vistas.includes(carta.id)) s.vistas.push(carta.id);
  s.recientes = [carta.id, ...s.recientes].slice(0, 8);
  s.actual = null;
  if (op.muerte) s.fin = op.muerte;
  else {
    const k = RECURSOS.find((k) => s.r[k] <= 0 || s.r[k] >= 100);
    if (k) s.fin = MUERTES[k][s.r[k] <= 0 ? 0 : 1];
  }
  if (!s.fin) s.dia++;
  return s;
}
