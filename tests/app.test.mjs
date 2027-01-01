// Recorre la app en Chrome con la red cortada.
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
const URL_APP = new URL('../EntrenadorRevalidacionSTS.html', import.meta.url).href;
let nav;
before(async () => { nav = await chromium.launch({ channel: 'chrome', args: ['--no-sandbox'] }); });
after(() => nav?.close());
const abre = async (ancho = 1200, alto = 860) => {
  const c = await nav.newContext({ viewport: { width: ancho, height: alto }, offline: true });
  const p = await c.newPage(); p.fallos = [];
  p.on('pageerror', (e) => p.fallos.push(e.message));
  p.on('request', (r) => { if (!/^(file|data|blob):/.test(r.url())) p.fallos.push(`red: ${r.url()}`); });
  await p.goto(URL_APP); return p;
};
const correcta = (p) => p.evaluate(() => { const s = JSON.parse(localStorage['revsts-entrenador-sesion']); return s.items[s.i].ok; });

test('las preguntas que cambian de datos nunca repiten opciones ni dan números rotos', async () => {
  const p = await abre();
  const malas = await p.evaluate(() => { const o = []; for (const q of __app.BANCO) for (let i = 0; i < 1000 && (i < 1 || q.id % 100 > 50); i++) { const s = __app.saca(q); if (new Set(s.ops).size !== 4 || s.ok < 0 || /NaN|undefined/.test(s.q + s.ops + s.exp)) o.push([q.id, s.q, s.ops]); } return o; });
  assert.deepEqual(malas, []); assert.deepEqual(p.fallos, []);
});
test('práctica: explica, guarda y manda los fallos a repaso', async () => {
  const p = await abre(); await p.click('#mats [data-t="3"]');
  for (let i = 0; i < 20; i++) {
    const k = await correcta(p); await p.keyboard.press('abcd'[i % 4 === 3 ? (k + 1) % 4 : k]);
    assert.ok(await p.isVisible('#p-exp'));
    if (i === 5) { await p.reload(); assert.equal(await p.textContent('#p-num'), 'Pregunta 6 de 20'); }
    await p.click('#b-sig');
  }
  assert.equal(await p.textContent('#r-tit'), '15 de 20 aciertos');
  await p.click('#v-res [data-ir]'); assert.equal(await p.textContent('#b-fallos'), 'Repasar fallos (5)');
  assert.deepEqual(p.fallos, []);
});
test('simulacro: 52 preguntas repartidas en 10 materias y aprobado en 39', async () => {
  const p = await abre();
  for (const [aciertos, nota] of [[39, 'Apto: 39 de 52'], [38, 'No apto: 38 de 52']]) {
    await p.click('#b-sim'); await p.click('#b-arranca');
    const n = await p.evaluate(() => { const s = JSON.parse(localStorage['revsts-entrenador-sesion']), t = {}; s.items.forEach((x) => { t[x.t] = (t[x.t] || 0) + 1; }); return [Object.values(t).sort((a, b) => a - b), new Set(s.items.map((x) => x.id)).size, Math.round((s.fin - Date.now()) / 6e4)]; });
    assert.deepEqual(n, [[5, 5, 5, 5, 5, 5, 5, 5, 6, 6], 52, 52]);
    for (let i = 0; i < 52; i++) { const k = await correcta(p); await p.keyboard.press(String((i < aciertos ? k : (k + 1) % 4) + 1)); if (i < 51) await p.keyboard.press('ArrowRight'); }
    await p.click('#b-entrega'); await p.click('#d-si');
    assert.equal(await p.textContent('#r-tit'), nota);
    assert.deepEqual(await p.$$eval('#r-cielo .col b', (l) => l.map((b) => parseInt(b.textContent, 10))), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    await p.click('#v-res [data-ir]');
  }
  assert.deepEqual(p.fallos, []);
});
test('al acabarse el tiempo se entrega solo', async () => {
  const p = await abre(); await p.click('#b-sim'); await p.click('#b-arranca');
  await p.keyboard.press(String(await correcta(p) + 1));
  await p.evaluate(() => { const s = JSON.parse(localStorage['revsts-entrenador-sesion']); s.fin = Date.now() - 5; localStorage['revsts-entrenador-sesion'] = JSON.stringify(s); });
  await p.reload(); assert.equal(await p.textContent('#r-tit'), 'No apto: 1 de 52'); assert.match(await p.textContent('#r-txt'), /Se acabó el tiempo/);
});
test('cabe en un móvil de 360 px', async () => {
  const p = await abre(360, 740); const ancho = () => p.evaluate(() => document.documentElement.scrollWidth);
  assert.equal(await ancho(), 360); await p.click('#b-todo'); await p.keyboard.press('a'); assert.equal(await ancho(), 360);
});
