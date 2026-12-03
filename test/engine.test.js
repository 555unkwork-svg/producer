import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { RECURSOS, nuevaPartida, siguienteCarta, elegir } from '../engine.js';
import { escenaDe } from '../siluetas.js';

const cartas = JSON.parse(readFileSync(new URL('../cards.json', import.meta.url)));
const ids = new Set(cartas.map((c) => c.id));

test('cartas válidas', () => {
  assert.equal(ids.size, cartas.length, 'ids duplicados');
  for (const id of ['inicio', 'horda']) assert.ok(ids.has(id), id);
  for (const c of cartas) {
    assert.ok(c.texto && c.personaje && c.emoji, c.id);
    for (const lado of ['izq', 'der']) {
      const op = c[lado];
      assert.ok(op?.texto, `${c.id}.${lado} sin texto`);
      for (const k of Object.keys(op.efectos || {})) assert.ok(RECURSOS.includes(k), `${c.id}: recurso ${k}`);
      if (op.programa) assert.ok(ids.has(op.programa.carta), `${c.id}: programa ${op.programa.carta}`);
    }
  }
});

test('partidas al azar terminan sin errores', () => {
  const largos = [];
  for (let n = 0; n < 2000; n++) {
    const s = nuevaPartida();
    while (!s.fin && s.dia < 1000) {
      const id = siguienteCarta(cartas, s);
      const c = cartas.find((x) => x.id === id);
      assert.ok(c, `carta inexistente: ${s.actual}`);
      elegir(s, c, Math.random() < 0.5 ? 'izq' : 'der');
      for (const k of RECURSOS) assert.ok(s.r[k] >= 0 && s.r[k] <= 100);
    }
    assert.ok(s.fin, 'la partida nunca termina');
    largos.push(s.dia);
  }
  largos.sort((a, b) => a - b);
  console.log('días (al azar) mediana:', largos[1000], 'p90:', largos[1800]);
});

test('todas las cartas tienen escena', () => {
  for (const c of cartas) assert.ok(escenaDe(c)?.cerca, `sin escena: ${c.id}`);
});
