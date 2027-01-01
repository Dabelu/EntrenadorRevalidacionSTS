// Comprueba el banco de preguntas sin navegador.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const lee = (r) => readFileSync(new URL(`../src/${r}`, import.meta.url), 'utf8');
const banco = JSON.parse(vm.runInNewContext(`${lee('bank1.js')}${lee('bank2.js')};JSON.stringify([...BANK_A,...BANK_B])`));

test('cada pregunta está completa y su id no se repite', () => {
  assert.equal(new Set(banco.map((q) => q[0])).size, banco.length);
  for (const q of banco) {
    assert.equal(q.length, 8, `faltan campos en ${q[0]}`);
    assert.ok(q.slice(1).every((x) => typeof x === 'string' && x.trim()), `campo vacío en ${q[0]}`);
    assert.equal(new Set(q.slice(2, 6)).size, 4, `opciones repetidas en ${q[0]}`);
  }
});
test('las 10 materias tienen preguntas de sobra para los simulacros', () => {
  [25, 25, 40, 30, 35, 35, 40, 35, 45, 20].forEach((min, i) => assert.ok(banco.filter((q) => Math.floor(q[0] / 1000) === i + 1).length >= min, `materia ${i + 1}`));
});
test('la opción correcta no se delata por ser la más larga', () => {
  const largas = banco.filter((q) => q[2].length > Math.max(...q.slice(3, 6).map((x) => x.length)));
  assert.ok(largas.length / banco.length < 0.4, `${largas.length} de ${banco.length}`);
});
