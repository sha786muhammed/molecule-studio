import assert from 'node:assert/strict';
import test from 'node:test';
import {energyWeights} from '../src/weights.js';

test('normalizes tied energies and singleton ensembles', () => {
  assert.deepEqual(energyWeights([-3, -3], 310), [0.5, 0.5]);
  assert.deepEqual(energyWeights([2], 310), [1]);
});
test('matches a two-state reference, independent of energy origin', () => {
  const w = energyWeights([0, 1], 298.15);
  assert.ok(Math.abs(w[0] - 0.84394) < 0.0001);
  assert.deepEqual(w, energyWeights([-10000, -9999], 298.15));
  assert.ok(energyWeights([0, 1], 500)[1] > w[1]);
  assert.deepEqual(energyWeights([10000, 0], 1), [0, 1]);
});
test('rejects invalid inputs', () => {
  for (const t of [0, -1, NaN, Infinity]) assert.throws(() => energyWeights([1], t));
  for (const e of [[], [Infinity], [NaN], [null]]) assert.throws(() => energyWeights(e, 300));
});
