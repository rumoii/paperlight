import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { inkFill, inkStroke, noise1, samplePath } from '../skill/assets/remotion/ink.ts';

const tokens = JSON.parse(readFileSync(new URL('../skill/assets/tokens.json', import.meta.url), 'utf8'));
const { felt, steady } = tokens.illustration.hands;
const LINE = 'M10 80 C30 20 60 20 86 70';
const PATH = /^M(-?\d+\.\d{2} -?\d+\.\d{2}L)+-?\d+\.\d{2} -?\d+\.\d{2}Z$/;

test('noise1 spreads across [-1, 1] instead of collapsing to a constant', () => {
  // Regression: a hash written with plain * overflowed doubles and always returned 1,
  // which silently removed all wobble, width variation and boil.
  const values = [];
  for (let seed = 0; seed < 20; seed++) for (let x = 0; x < 50; x += 0.37) values.push(noise1(seed, x));
  for (const v of values) assert.ok(v >= -1 && v <= 1, `out of range: ${v}`);
  assert.ok(Math.min(...values) < -0.5 && Math.max(...values) > 0.5, 'noise does not cover its range');
  assert.ok(new Set(values.map(v => v.toFixed(4))).size > values.length / 2, 'noise repeats too often');
});

test('inkStroke is deterministic for a seed and changes with the seed', () => {
  assert.equal(inkStroke(LINE, felt, 7), inkStroke(LINE, felt, 7));
  assert.notEqual(inkStroke(LINE, felt, 7), inkStroke(LINE, felt, 64));
  assert.match(inkStroke(LINE, felt, 7), PATH);
});

test('the steady hand ignores the seed, so boil has no visible effect on it', () => {
  assert.equal(inkStroke(LINE, steady, 7), inkStroke(LINE, steady, 64));
  assert.match(inkStroke(LINE, steady, 7), PATH);
});

test('progress draws the stroke on from its start', () => {
  assert.equal(inkStroke(LINE, felt, 3, 0), '');
  const half = inkStroke(LINE, felt, 3, 0.5);
  const full = inkStroke(LINE, felt, 3, 1);
  assert.match(half, PATH);
  assert.ok(half.length < full.length);
  assert.ok(full.startsWith(half.slice(0, 12)), 'both start at the same point');
});

test('inkFill is deterministic and offset from the outline', () => {
  const box = 'M20 20 L76 20 L76 76 L20 76 Z';
  assert.equal(inkFill(box, felt, 5), inkFill(box, felt, 5));
  assert.notEqual(inkFill(box, felt, 5), inkFill(box, felt, 6));
  assert.ok(!inkFill(box, felt, 5).startsWith('M20.00 20.00'), 'fill should not sit exactly on the line');
});

test('only absolute M, L, C and Z are accepted', () => {
  assert.throws(() => samplePath('M10 10 A5 5 0 0 1 20 20'), /Unsupported path command: A/);
  assert.throws(() => samplePath('M10 10 l5 5'), /Unsupported path command: l/);
  assert.throws(() => samplePath('M10 10 Q20 0 30 10'), /Unsupported path command: Q/);
  // Lowercase z has no coordinates, so it means the same as Z.
  assert.equal(samplePath('M0 0 L10 0 L10 10 z').L, samplePath('M0 0 L10 0 L10 10 Z').L);
  assert.ok(samplePath('M0 0 L30 40').L === 50);
});

test('every built-in illustration path parses and uses only M, L, C, Z', () => {
  const source = readFileSync(new URL('../skill/assets/remotion/illustrations.ts', import.meta.url), 'utf8');
  const paths = [...source.matchAll(/"(M[^"]+)"/g)].map(m => m[1]);
  assert.ok(paths.length > 20, `found only ${paths.length} paths`);
  for (const d of paths) {
    assert.match(d, /^[MLCZ\d\s.\-]+$/, d);
    assert.ok(samplePath(d).L > 0, d);
    assert.match(inkStroke(d, felt, 1), PATH, d);
  }
  // One pale fill color per illustration.
  const specs = source.match(/viewBox: \d+,/g).length;
  assert.equal(source.match(/^\s+fill: c\.\w+,$/gm).length, specs);
});
