import test from 'node:test';
import assert from 'node:assert/strict';
import { run, thickness } from '../lib/thickness-chart.js';

test('R-38 fiberglass batt', () => assert.deepEqual(thickness(38, 'Fiberglass batt'), { typical: 10.9, min: 8.8, max: 13.1, framing: '2x12' }));
test('real lumber depth decides the framing', () => assert.equal(thickness(13, 'Closed-cell spray foam').framing, '2x4'));
test('lists', () => {
  const { rows } = run('Attic, R-49\nWall, 13\nBad, thick', { material: 'all' });
  assert.equal(rows.length, 19);
  assert.ok(rows.at(-1).error);
  assert.equal(run('R49', { material: 'XPS foam board' }).rows[0].cells[3], 9.8);
});
