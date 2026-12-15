import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const script = fileURLToPath(new URL('../skill/scripts/build_tokens.mjs', import.meta.url));
const tokens = JSON.parse(readFileSync(new URL('../skill/assets/tokens.json', import.meta.url), 'utf8'));

test('generated tokens.css, tokens.ts and the starter match tokens.json', () => {
  const run = spawnSync(process.execPath, [script, '--check'], { encoding: 'utf8', windowsHide: true });
  assert.equal(run.status, 0, run.stderr);
});

test('every color token has a light value, a dark value and a usage note', () => {
  assert.ok(tokens.color.tokens.length > 10);
  for (const t of tokens.color.tokens) {
    assert.ok(t.name && t.value?.light && t.value?.dark && t.usage, JSON.stringify(t));
  }
});

test('pages are warm paper, never pure white or pure black', () => {
  const page = tokens.color.tokens.find(t => t.name === 'page');
  assert.ok(page, 'missing the page token');
  assert.notEqual(page.value.light.toUpperCase(), '#FFFFFF');
  assert.notEqual(page.value.dark, '#000000');
});

test('springs and both ink hands are complete', () => {
  for (const s of tokens.motion.springs) {
    for (const key of ['stiffness', 'damping', 'mass']) assert.equal(typeof s[key], 'number', `${s.name}.${key}`);
  }
  for (const hand of ['felt', 'steady']) {
    for (const key of ['width', 'variation', 'wobble', 'taper', 'offset']) {
      assert.equal(typeof tokens.illustration.hands[hand][key], 'number', `${hand}.${key}`);
    }
  }
});
