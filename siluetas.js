// Escenas del teatro de sombras. Lienzo de 272×368; el suelo está en y=368.
// Cada escena tiene capas: lejos (borrosa, detrás), cerca (negro nítido), sombra (lo que proyecta en la tela;
// por defecto la misma silueta de cerca), brillo (puntos de luz que no proyectan sombra) y luz (roja o fría; si falta, la decide el estado).
// Los trazos usan currentColor para que la sombra los pinte de su color.
// shortcut: siluetas dibujadas a mano como marcadores; se sustituirán por las generadas con IA.

const T = (w) => `fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const cabeza = (x, y, r = 30) => `<circle cx="${x}" cy="${y}" r="${r}"/>`;
const busto = (x, y, w = 190) =>
  `<path d="M${x - w / 2} 368L${x - w / 2 + 8} ${y + 44}Q${x - w / 2 + 14} ${y} ${x - w / 4} ${y}H${x + w / 4}Q${x + w / 2 - 14} ${y} ${x + w / 2 - 8} ${y + 44}L${x + w / 2} 368Z"/>` +
  `<rect x="${x - 15}" y="${y - 30}" width="30" height="40"/>`;
const brazo = (d, w = 18) => `<path d="${d}" ${T(w)}/>`;
// Figura de cuerpo entero: x centro, h altura total
const persona = (x, h, extra = '', suelo = 368) => {
  const s = h / 200;
  return `<g transform="translate(${x} ${suelo - h}) scale(${s})">${cabeza(0, 22, 20)}<path d="M-26 52q26-14 52 0l6 82h-14l-4 66h-14l-6-56-6 56h-14l-4-66h-14z"/>${extra}</g>`;
};
const caminante = (x, y, s = 1, rot = 0) => `<use href="#caminante" transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"/>`;
const mano = (x, y, rot, s) => `<use href="#mano" transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"/>`;
const ciudad = '<path d="M0 368V250h30v-40h24v60h20v-90h34v70h18v-50h30v80h22v-110h30v100h22v-60h22v140z"/>';
const rata = (x, y, s = 1, f = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s * f} ${s})"><ellipse cx="0" cy="0" rx="22" ry="13"/><path d="M18-6l20 4-18 10z"/><circle cx="10" cy="-12" r="6"/><path d="M-20 2c-20 4-30 16-44 8" ${T(3)}/></g>`;

// Personajes reutilizables
const molina = `${busto(136, 232, 210)}${cabeza(136, 180)}<path d="M98 168h76l22 9H98z"/><path d="M102 170c0-34 66-36 70 0z"/>${brazo('M58 360L214 106', 10)}<rect x="204" y="96" width="22" height="8" transform="rotate(-58 214 100)"/>`;
const ines = `${busto(130, 236, 180)}${cabeza(130, 184)}<circle cx="122" cy="142" r="18"/>${brazo('M196 280c18-30 26-70 22-110', 18)}<rect x="208" y="96" width="16" height="64" rx="3" transform="rotate(8 216 128)"/>${brazo('M222 98l6-34', 3)}`;
const ramiro = (prop) => `${busto(126, 240, 180)}${cabeza(126, 192, 28)}<ellipse cx="126" cy="172" rx="66" ry="10"/><path d="M98 172c2-30 54-32 56 0z"/><path d="M108 206q18 14 40 0q4 10-20 12q-22-2-20-12z"/>${prop}`;
const tomas = (cruz) => `<path d="M60 368l20-130q4-20 26-24h48q22 4 26 24l20 130z"/>${cabeza(136, 176, 28)}<rect x="122" y="198" width="28" height="22"/>${brazo('M174 260c20-30 30-70 34-120', 16)}${cruz}`;
const cruzArriba = '<rect x="200" y="40" width="14" height="110" rx="2"/><rect x="180" y="66" width="54" height="14" rx="2"/>';
const cruzAbajo = '<rect x="200" y="40" width="14" height="110" rx="2"/><rect x="180" y="110" width="54" height="14" rx="2"/>';
const cuervo = (x, s = 1) => `<g transform="translate(${x} 0) scale(${s} 1)">${busto(0, 238, 210)}<path d="M-105 300l10-52 36-14-6 30zM105 300l-10-52-36-14 6 30z"/>${cabeza(0, 188, 30)}<path d="M24 180l58 18-58 12z"/><path d="M-22 160l-6-34 14 22 2-36 12 32 8-38 6 38 10-30v44z"/></g>`;
const ratero = (prop) => `<path d="M70 368l22-118q8-22 40-26h20q30 6 38 30l14 114z"/>${cabeza(140, 190, 24)}<path d="M160 186l34 10-32 8z"/><path d="M110 178h56l10 6h-70z"/><path d="M116 180c0-26 46-28 48 0z"/>${prop}`;
const marta = `${busto(132, 240, 180)}${cabeza(132, 190, 28)}<path d="M104 182c0-34 56-36 56 0z"/><path d="M104 180l-30 6 30 8z"/>${brazo('M150 168c-10 30-34 40-46 64', 14)}${brazo('M196 290c16-30 24-70 22-110', 18)}<path d="M206 70l14 0 6 18-6 6v90h-14v-90l-6-6zM200 70l-10-18 16 6zM226 70l10-18-16 6z"/>`;
const nino = (x, h, extra = '') => persona(x, h, extra);

export const ESCENAS = {
  radio: {
    lejos: `${ciudad}<path d="M60 200c10-30 30-40 50-30M170 180c14-24 34-28 50-16" ${T(14)}/>`,
    cerca: '<rect x="20" y="330" width="232" height="38"/><path fill-rule="evenodd" d="M62 230h148q12 0 12 12v88H50v-88q0-12 12-12zM96 260a26 26 0 100 52 26 26 0 100-52z"/><rect x="150" y="262" width="46" height="10"/><rect x="150" y="284" width="46" height="10"/>' + brazo('M190 230L236 120', 5) + '<circle cx="236" cy="120" r="7"/>',
  },
  voz: {
    lejos: `<path d="M150 96a40 40 0 0160 0M134 72a70 70 0 0192 0M118 48a100 100 0 01124 0" ${T(8)}/>`,
    cerca: '<rect x="20" y="330" width="232" height="38"/><path fill-rule="evenodd" d="M62 230h148q12 0 12 12v88H50v-88q0-12 12-12zM96 260a26 26 0 100 52 26 26 0 100-52z"/><rect x="150" y="262" width="46" height="10"/><rect x="150" y="284" width="46" height="10"/>' + brazo('M190 230L180 116', 5) + '<circle cx="180" cy="116" r="7"/>',
  },
  molina: { cerca: molina },
  molina_ciudad: { lejos: ciudad, cerca: molina },
  ines: { cerca: ines },
  ines_afueras: { lejos: '<path d="M0 368V300l60-40 60 40v68zM150 368V280h110v88z"/><path d="M150 280l55-40 55 40z"/><path d="M200 240v-30h10v30" ' + T(6) + '/>', cerca: ines },
  horda: {
    luz: 'roja',
    lejos: [caminante(10, 150, .7), caminante(80, 140, .65), caminante(150, 146, .7), caminante(210, 150, .68), caminante(-20, 170, 1.05), caminante(150, 160, 1.1)].join(''),
    cerca: caminante(60, 190, 1.3) + mano(-8, 40, 28, 1.6) + mano(196, 8, -14, 1.5) + mano(262, 230, -70, 1.6),
  },
  desconocido: {
    cerca: '<use href="#desconocido" transform="translate(30 150)"/>',
    sombra: '<use href="#desconocidoSombra" transform="translate(30 150)"/>',
  },
  alarma: {
    luz: 'roja',
    lejos: caminante(170, 180, .8),
    cerca: '<path d="M14 368V170h12v80h120v-80h12v198h-12v-40H26v40z"/><rect x="26" y="236" width="120" height="16"/><rect x="26" y="312" width="120" height="16"/>' + caminante(110, 160, 1.15, -8) + mano(230, 100, -40, 1.3),
  },
  ninos: {
    lejos: '<rect x="214" y="150" width="8" height="218"/><path d="M200 150h36l-6 16h-24z"/>',
    cerca: nino(96, 170) + nino(168, 140) + brazo('M110 260q22 14 46 8', 8),
  },
  carmen: {
    lejos: `<path d="M110 250c-10-20 10-30 0-50s10-30 0-50M150 250c-10-20 10-30 0-50s10-30 0-50" ${T(8)}/>`,
    cerca: `<path d="M50 368l22-120q8-24 40-26h30q28 4 36 26l22 120z"/>${cabeza(126, 186, 28)}<circle cx="104" cy="160" r="16"/><path d="M40 300h192l-14 68H54z"/><rect x="30" y="292" width="212" height="14" rx="7"/>${brazo('M196 296L228 150', 8)}<ellipse cx="228" cy="146" rx="16" ry="10"/>`,
  },
  kevin: {
    lejos: caminante(-10, 214, .7) + caminante(214, 230, .6),
    cerca: '<use href="#kevin" transform="translate(44 134)"/>',
    brillo: '<circle cx="205" cy="166" r="16" fill="#fff8e0" opacity=".9"/><circle cx="205" cy="166" r="40" fill="#fff8e0" opacity=".25" filter="url(#difusa)"/>',
  },
  kevin_atun: {
    cerca: '<use href="#kevin" transform="translate(44 134)"/><rect x="186" y="150" width="40" height="22" rx="4"/>',
  },
  ramiro_regadera: { cerca: ramiro(`${brazo('M194 300c10-20 16-40 16-60', 16)}<path d="M186 236h50v50h-50z"/><path d="M236 246l30-24 4 6-28 26z"/>${brazo('M196 236q20-30 34 0', 6)}`) },
  ramiro_bandera: { cerca: ramiro(`<rect x="210" y="60" width="8" height="308"/><path d="M218 64q30-10 50 4v60q-20-14-50-4z"/>${brazo('M188 290q14-40 26-70', 16)}`) },
  ramiro_tomate: { cerca: ramiro(`${brazo('M190 300q20-30 40-50', 16)}<circle cx="226" cy="236" r="34"/><path d="M216 202l10-14 10 14-10 6z"/>`) },
  ramiro_horca: { lejos: '<path d="M0 368v-60h272v60zM0 310l20-30 20 30 20-30 20 30 20-30 20 30 20-30 20 30 20-30 20 30 20-30 20 30 20-30 12 18z"/>', cerca: ramiro(`<rect x="214" y="70" width="8" height="298"/><path d="M196 70V30M218 70V20M240 70V30M196 70h44" ${T(6)}/>${brazo('M188 300q14-30 28-60', 16)}`) },
  firulais: {
    cerca: '<path d="M70 368q-4-80 40-110l12-50q4-26 30-30l10-26 10 26q16 6 18 26l2 12h20l-4 14q-18 6-30 0l-6 40q20 30 18 98zM100 360q-40 0-50-30" /><path d="M86 344q-60 0-60-70" ' + T(12) + '/>',
  },
  firulais_brazo: {
    cerca: '<path d="M70 368q-4-80 40-110l12-50q4-26 30-30l10-26 10 26q16 6 18 26l2 12h20l-4 14q-18 6-30 0l-6 40q20 30 18 98z"/><path d="M86 344q-60 0-60-70" ' + T(12) + '/>' + brazo('M186 214h70', 16) + mano(250, 230, -100, 1.1),
  },
  rata_mapa: {
    cerca: ratero(`${brazo('M190 280q10-40 4-70', 14)}<path d="M176 140l20 6 20-6 20 6 20-6v80l-20 6-20-6-20 6-20-6z"/>`),
    sombra: ratero(`${brazo('M190 280q10-40 4-70', 14)}<path d="M176 140l20 6 20-6 20 6 20-6v80l-20 6-20-6-20 6-20-6z"/>`) + `<path d="M80 350c-40 10-70-10-70-50" ${T(8)}/>`,
  },
  rata_pastillas: {
    cerca: ratero(`${brazo('M190 280q10-40 4-80', 14)}<rect x="178" y="150" width="34" height="50" rx="5"/><rect x="182" y="140" width="26" height="12"/>`),
    sombra: ratero(`${brazo('M190 280q10-40 4-80', 14)}<rect x="178" y="150" width="34" height="50" rx="5"/><rect x="182" y="140" width="26" height="12"/>`) + `<path d="M80 350c-40 10-70-10-70-50" ${T(8)}/>`,
  },
  lucia: {
    cerca: nino(120, 180, `<path d="M-20 14c-30-6-34 20-20 30M20 14c30-6 34 20 20 30" ${T(6)}/>`) + brazo('M134 250q20-20 30-40', 8) + '<path fill-rule="evenodd" d="M150 140h90v80h-90zM182 160a8 8 0 100 16 8 8 0 100-16zM180 178h4v22h-4zM200 190a6 6 0 100 12 6 6 0 100-12z"/>',
  },
  tomas: { cerca: tomas(cruzArriba) },
  tomas_purificados: { cerca: `<g transform="translate(-40 0)">${tomas(cruzArriba)}</g>`, sombra: `<g transform="translate(-40 0)">${tomas(cruzAbajo)}</g>` },
  cuervos: {
    lejos: `<g transform="translate(-70 30) scale(.8)">${cuervo(80)}</g><g transform="translate(130 30) scale(.8)">${cuervo(180, -1)}</g>`,
    cerca: cuervo(130) + brazo('M60 300q30-20 50-10', 18) + '<path fill-rule="evenodd" d="M90 270h76v56H90zM120 280h16v12h12v14h-12v12h-16v-12h-12v-14h12z"/>',
    sombra: cuervo(130) + brazo('M60 300q30-20 50-10', 18) + '<path d="M90 270h76v56H90z"/>' + brazo('M210 300q30-10 40-40', 14) + '<path d="M246 262l8-60 8 6-4 56z"/>',
  },
  cuervos_tributo: {
    lejos: `<g transform="translate(-70 30) scale(.8)">${cuervo(80)}</g><g transform="translate(130 30) scale(.8)">${cuervo(180, -1)}</g>`,
    cerca: cuervo(130) + brazo('M214 300q16-40 10-90', 18) + '<path d="M214 214l18-150 14 2-12 150z"/><path d="M228 80h14M230 100h14M226 120h14" ' + T(4) + '/>',
  },
  marta: { cerca: marta },
  marta_escaleras: { lejos: '<path d="M0 368L190 120h82v40h-64L30 368z"/><path d="M0 300L170 90" ' + T(6) + '/>', cerca: marta },
  exalcalde: {
    cerca: `<path d="M40 368l10-80q10-60 86-62 76 2 86 62l10 80z"/><ellipse cx="136" cy="320" rx="96" ry="60"/>${cabeza(136, 186, 30)}<rect x="104" y="96" width="64" height="70" rx="4"/><rect x="88" y="158" width="96" height="12" rx="6"/><rect x="200" y="300" width="60" height="50" rx="6"/><path d="M216 300v-14h28v14" ${T(6)}/>`,
  },
  gerardo: {
    lejos: '<rect x="20" y="120" width="16" height="248"/>',
    cerca: `<g transform="rotate(-6 150 368)">${busto(150, 240, 170)}${cabeza(160, 190, 28)}${brazo('M110 260q-30 10-60 4M196 260q30 0 60-14', 16)}<path d="M146 232l8 0 30 60-10 8-26-50z"/></g>${brazo('M36 170q60 40 108 58', 5)}`,
  },
  gemelos: {
    cerca: nino(90, 190, brazo('M20 60q26 0 46 10', 10)) + `<g transform="translate(272 0) scale(-1 1)">${nino(90, 190, brazo('M20 60q26 0 46 10', 10))}</g>`,
    sombra: nino(90, 190, brazo('M20 60q26 0 46 10', 10) + brazo('M-22 60q-18 30-10 60', 10) + '<rect x="-26" y="110" width="22" height="30" rx="3"/>') + `<g transform="translate(272 0) scale(-1 1)">${nino(90, 190, brazo('M20 60q26 0 46 10', 10))}</g>`,
  },
  sombra: {
    lejos: caminante(10, 250, .7, -70) + caminante(80, 280, .7, 80) + caminante(20, 200, .7, -20),
    cerca: '<path fill-rule="evenodd" d="M150 368V60h122v308zM176 90h26v34h-26zM222 90h26v34h-26zM176 150h26v34h-26zM222 150h26v34h-26zM176 210h26v34h-26zM222 210h26v34h-26zM176 270h26v34h-26zM222 270h26v34h-26z"/>' + brazo('M190 166L108 150', 6),
    brillo: '<circle cx="106" cy="150" r="9" fill="#fff8e0"/><circle cx="106" cy="150" r="24" fill="#fff8e0" opacity=".3" filter="url(#difusa)"/>',
  },
  tormenta: {
    luz: 'fria',
    lejos: `<path d="M40 0L10 120M100 0L70 120M160 0l-30 120M220 0l-30 120M270 40l-24 100M60 150L30 270M150 140l-30 120M240 150l-30 120" ${T(3)}/>`,
    cerca: '<path d="M0 368V290L136 200l136 90v78z"/>' + persona(136, 120, brazo('M26 60q30 10 40 30', 10) + '<path d="M58 84h30l-4 34H62z"/>', 206),
    brillo: '<path d="M60 20l-24 70h22l-18 64 50-86H66l18-48z" fill="#e8f2ff" opacity=".85"/>',
  },
  ratas: {
    cerca: '<path d="M10 368q-6-70 20-90 40-10 70 0 20 30 14 90zM110 368q-4-60 26-80 46-8 74 4 22 26 16 76zM200 368q0-40 30-50 30 0 42 20v30z"/>' + rata(70, 272, 1.2) + rata(176, 282, 1.4, -1) + rata(240, 312, 1),
  },
  herido: {
    lejos: ciudad,
    cerca: persona(100, 200, '<rect x="-34" y="50" width="20" height="60" rx="6"/>') + `<g transform="rotate(10 180 368)">${persona(180, 180)}</g>` + brazo('M110 194q40-10 66 0', 10),
  },
  tunel: {
    lejos: caminante(90, 220, .55) + caminante(140, 216, .5) + caminante(60, 230, .5) + caminante(170, 230, .55),
    cerca: '<path fill-rule="evenodd" d="M0 0h272v368H0zM50 368V220q0-90 86-90t86 90v148z"/>' + persona(230, 170) + brazo('M224 250L196 232', 8),
    brillo: '<path d="M194 230L60 190 70 290z" fill="#fff4d0" opacity=".25"/>',
  },
  timbre: {
    lejos: caminante(10, 250, .6) + caminante(200, 240, .6) + caminante(110, 260, .5),
    cerca: '<rect x="0" y="40" width="272" height="20"/><path d="M96 60h80v20q30 10 34 70H62q4-60 34-70z"/><circle cx="136" cy="164" r="12"/>' + brazo('M136 150v200', 4) + nino(170, 130) + brazo('M176 270q-14-40-36-60', 7),
  },
};

// Qué escena usa cada carta. Si una carta no está aquí, se usa la de su personaje.
export const POR_CARTA = {
  inicio: 'radio', voz_radio: 'voz', ciudad: 'molina_ciudad', afueras: 'ines_afueras',
  kevin_atun: 'kevin_atun', ramiro_tomates: 'ramiro_regadera', ramiro_independencia: 'ramiro_bandera',
  ramiro_regalo: 'ramiro_tomate', granja_cosecha: 'ramiro_horca', tomas_purificados: 'tomas_purificados',
  cuervos_tributo: 'cuervos_tributo', centro_escaleras: 'marta_escaleras',
  firulais_brazo: 'firulais_brazo', rata_pastillas: 'rata_pastillas',
};
export const POR_PERSONAJE = {
  'Sargento Molina': 'molina', 'Dra. Inés': 'ines', 'La horda': 'horda', 'Desconocido': 'desconocido',
  'Alarma': 'alarma', 'Dos niños': 'ninos', 'Doña Carmen': 'carmen', 'Kevin': 'kevin',
  'Firulais': 'firulais', '«Rata»': 'rata_mapa', 'Lucía': 'lucia', 'Padre Tomás': 'tomas',
  'Los Cuervos': 'cuervos', 'Marta': 'marta', 'El Exalcalde': 'exalcalde', 'Gerardo': 'gerardo',
  'Los gemelos Ortiz': 'gemelos', 'La Sombra': 'sombra', 'Tormenta': 'tormenta', 'Almacén': 'ratas',
  'Expedición': 'herido', 'Vigía': 'tunel', 'Un niño': 'timbre', 'Don Ramiro': 'ramiro_regadera',
};

export const escenaDe = (carta) => ESCENAS[POR_CARTA[carta.id] || POR_PERSONAJE[carta.personaje]];
