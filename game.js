import { RECURSOS, nuevaPartida, siguienteCarta, elegir } from './engine.js';

const CLAVE = 'refugio.partida';
const CLAVE_RECORD = 'refugio.record';
const UMBRAL = 90; // px de arrastre para decidir

const $ = (id) => document.getElementById(id);
const el = { carta: $('carta'), opcion: $('opcion'), emoji: $('emoji'), texto: $('texto'), personaje: $('personaje'),
  izq: $('btn-izq'), der: $('btn-der'), dia: $('dia'), record: $('record'), juego: $('juego'), muerte: $('muerte') };

const cartas = await (await fetch('cards.json')).json();
const porId = Object.fromEntries(cartas.map((c) => [c.id, c]));

// El almacenamiento puede no existir o lanzar (iframes aislados, modo privado): el juego sigue sin guardar.
const leer = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const escribir = (k, v) => { try { localStorage.setItem(k, v); } catch {} };

let s;
try { s = JSON.parse(leer(CLAVE)); } catch { s = null; }
if (!s || s.fin) s = nuevaPartida();
let record = +leer(CLAVE_RECORD) || 0;
let ocupado = false;

const guardar = () => escribir(CLAVE, JSON.stringify(s));
const carta = () => porId[s.actual];

function pintarBarras(previo) {
  for (const k of RECURSOS) {
    const b = document.querySelector(`.barra[data-r="${k}"]`);
    b.querySelector('i').style.height = s.r[k] + '%';
    b.querySelector('.sr').textContent = `${k}: ${s.r[k]} de 100`;
    if (previo && previo[k] !== s.r[k]) {
      b.classList.add(s.r[k] > previo[k] ? 'sube' : 'baja');
      setTimeout(() => b.classList.remove('sube', 'baja'), 600);
    }
  }
}

function puntos(lado) {
  const ef = (lado && carta()[lado].efectos) || {};
  for (const k of RECURSOS) {
    const p = document.querySelector(`.barra[data-r="${k}"] .punto`);
    p.classList.toggle('on', k in ef);
    p.classList.toggle('grande', Math.abs(ef[k] || 0) >= 15);
  }
}

function mostrarOpcion(lado) {
  el.opcion.className = 'opcion' + (lado ? ` on ${lado}` : '');
  if (lado) el.opcion.textContent = carta()[lado].texto;
  puntos(lado);
}

function pintar() {
  if (!s.actual) siguienteCarta(cartas, s);
  guardar();
  const c = carta();
  el.emoji.textContent = c.emoji;
  el.texto.textContent = c.texto;
  el.personaje.textContent = c.personaje;
  el.izq.textContent = c.izq.texto;
  el.der.textContent = c.der.texto;
  el.dia.textContent = `Día ${s.dia}`;
  el.record.textContent = `Récord: ${record} días`;
  el.carta.style.transform = '';
  mostrarOpcion(null);
  pintarBarras();
}

function decidir(lado) {
  if (ocupado) return;
  ocupado = true;
  const previo = { ...s.r };
  elegir(s, carta(), lado);
  guardar();
  el.carta.style.transform = `translateX(${lado === 'izq' ? -150 : 150}vw) rotate(${lado === 'izq' ? -30 : 30}deg)`;
  pintarBarras(previo);
  setTimeout(() => {
    ocupado = false;
    if (s.fin) return morir();
    el.carta.classList.add('arrastrando');
    el.carta.style.transform = 'scale(.9)';
    pintar();
    requestAnimationFrame(() => { el.carta.classList.remove('arrastrando'); el.carta.style.transform = ''; });
  }, 300);
}

function morir() {
  const dias = s.dia;
  if (dias > record) escribir(CLAVE_RECORD, (record = dias));
  $('muerte-texto').textContent = s.fin;
  $('muerte-dias').textContent = `Sobreviviste ${dias} días. Récord: ${record}.`;
  el.juego.hidden = true;
  el.muerte.hidden = false;
  $('btn-reiniciar').focus();
}

$('btn-reiniciar').onclick = () => {
  s = nuevaPartida();
  el.muerte.hidden = true;
  el.juego.hidden = false;
  pintar();
  el.carta.focus();
};

// Arrastre con el dedo o el ratón
let x0 = null;
el.carta.addEventListener('pointerdown', (e) => {
  if (ocupado) return;
  x0 = e.clientX;
  el.carta.setPointerCapture(e.pointerId);
  el.carta.classList.add('arrastrando');
});
el.carta.addEventListener('pointermove', (e) => {
  if (x0 === null) return;
  const dx = e.clientX - x0;
  el.carta.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`;
  mostrarOpcion(Math.abs(dx) > 20 ? (dx < 0 ? 'izq' : 'der') : null);
});
const soltar = (e) => {
  if (x0 === null) return;
  const dx = e.clientX - x0;
  x0 = null;
  el.carta.classList.remove('arrastrando');
  if (Math.abs(dx) > UMBRAL) decidir(dx < 0 ? 'izq' : 'der');
  else { el.carta.style.transform = ''; mostrarOpcion(null); }
};
el.carta.addEventListener('pointerup', soltar);
el.carta.addEventListener('pointercancel', soltar);

// Botones y teclado
for (const lado of ['izq', 'der']) {
  const b = el[lado];
  b.onclick = () => decidir(lado);
  b.onpointerenter = b.onfocus = () => mostrarOpcion(lado);
  b.onpointerleave = b.onblur = () => mostrarOpcion(null);
}
document.addEventListener('keydown', (e) => {
  if (!el.juego.hidden && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) decidir(e.key === 'ArrowLeft' ? 'izq' : 'der');
});

pintar();

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
