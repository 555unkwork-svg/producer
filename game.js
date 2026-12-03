import { RECURSOS, nuevaPartida, siguienteCarta, elegir } from './engine.js';
import { escenaDe } from './siluetas.js';

const CLAVE = 'refugio.partida';
const CLAVE_RECORD = 'refugio.record';
const UMBRAL = 90; // px de arrastre para decidir

const $ = (id) => document.getElementById(id);
const el = { carta: $('carta'), opcion: $('opcion'), escena: $('escena'), texto: $('texto'), personaje: $('personaje'),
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
    b.querySelector('.lleno').style.transform = `translateY(${38 - s.r[k] * .33}px)`;
    b.classList.toggle('peligro', s.r[k] <= 15 || s.r[k] >= 85);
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
  el.izq.classList.toggle('on', lado === 'izq');
  el.der.classList.toggle('on', lado === 'der');
  puntos(lado);
}

function pintar() {
  if (!s.actual) siguienteCarta(cartas, s);
  guardar();
  const c = carta();
  pintarEscena(c);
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

// Tonos de las capas según la luz: lo lejano se tiñe del color del fuego, la sombra es casi negra
const TONOS = { ambar: ['#3a1806', '#1e0b03'], roja: ['#4a0806', '#1a0302'], fria: ['#1a2c48', '#0a1220'] };

function pintarEscena(c) {
  const e = escenaDe(c);
  const luz = e.luz || (s.r.moral < 25 ? 'fria' : 'ambar');
  const [lejos, sombra] = TONOS[luz];
  el.juego.classList.remove('luz-ambar', 'luz-roja', 'luz-fria');
  el.juego.classList.add('luz-' + luz);
  el.escena.innerHTML = `
    <g class="foco"><rect x="-136" width="544" height="368" fill="url(#luz-${luz})" filter="url(#tela)"/></g>
    ${e.lejos ? `<g fill="${lejos}" color="${lejos}" opacity=".65" filter="url(#lejos)">${e.lejos}</g>` : ''}
    <g class="sombra"><g transform="translate(136 368) scale(1.12) translate(-136 -368) translate(38 0)" fill="${sombra}" color="${sombra}" opacity=".8">${e.sombra || e.cerca}</g></g>
    <g fill="#070504" color="#070504">${e.cerca}</g>
    ${e.brillo || ''}`;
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
    if (s.fin) {
      // El fuego se apaga antes de la pantalla de muerte
      el.juego.classList.add('apagando');
      return setTimeout(() => { ocupado = false; morir(); }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1200);
    }
    ocupado = false;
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
  el.juego.classList.remove('apagando');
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
  el.carta.style.setProperty('--dx', dx);
  mostrarOpcion(Math.abs(dx) > 20 ? (dx < 0 ? 'izq' : 'der') : null);
});
const soltar = (e) => {
  if (x0 === null) return;
  const dx = e.clientX - x0;
  x0 = null;
  el.carta.classList.remove('arrastrando');
  el.carta.style.setProperty('--dx', 0);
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
