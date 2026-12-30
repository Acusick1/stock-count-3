import { test } from 'node:test';
import assert from 'node:assert/strict';
import { recountList } from '../src/recount.js';
import { toCsv } from '../src/csv.js';

const row = (sku, bin, counted, value) => ({ sku, name: sku, bin, expected: 4, counted, diff: counted - 4, value });

test('lists big or completely missing lines in bin order', () => {
  const list = recountList([row('A', 'B10', 3, -5000), row('B', 'B2', 0, -10), row('C', 'B3', 3, -10)]);
  assert.deepEqual(list.map((l) => l.bin), ['B2', 'B10']);
});

test('csv quotes commas and prints pounds', () => {
  const [, line] = toCsv([{ ...row('A', 'A1', 5, 250), name: 'Tape, brown' }]).split('\n');
  assert.equal(line, 'A,"Tape, brown",A1,4,5,1,2.50');
});
