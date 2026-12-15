import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const skill = fileURLToPath(new URL('../skill/', import.meta.url));
const text = readFileSync(skill + 'SKILL.md', 'utf8').replaceAll('\r\n', '\n');
const front = text.match(/^---\n([\s\S]*?)\n---\n/);
const field = key => front[1].match(new RegExp(`^${key}: (.+)$`, 'm'))?.[1];

test('frontmatter follows the agent skill rules', () => {
  assert.ok(front, 'SKILL.md must start with frontmatter');
  const name = field('name');
  assert.match(name, /^[a-z0-9-]{1,64}$/);
  assert.doesNotMatch(name, /claude|anthropic/);
  const description = field('description');
  assert.ok(description.length <= 1024, `description is ${description.length} characters`);
  assert.ok(description.split(/\s+/).length <= 100, 'description is over 100 words');
});

test('the description only fires when the style is named', () => {
  const description = field('description');
  for (const phrase of ['温润编辑风', 'Claude 风格', 'paperlight']) assert.ok(description.includes(phrase), phrase);
  assert.match(description, /Use only when the user names the style/);
  assert.match(description, /Do not use/);
});

test('SKILL.md stays short and every file it names exists', () => {
  assert.ok(text.split('\n').length <= 500);
  const named = [...text.matchAll(/`((?:references|assets|scripts)\/[^`\s]+)`/g)].map(m => m[1]);
  assert.ok(named.length > 5);
  for (const path of named) assert.ok(existsSync(skill + path), `SKILL.md names a missing file: ${path}`);
  assert.doesNotMatch(text, /\\[a-z]/i, 'use forward slashes in paths');
});

test('every reference is reachable from SKILL.md and says when to read it', () => {
  for (const file of readdirSync(skill + 'references')) {
    assert.ok(text.includes(`references/${file}`), `${file} is not linked from SKILL.md`);
    const body = readFileSync(skill + 'references/' + file, 'utf8');
    assert.match(body.slice(0, 600), /Read this/, `${file} should open with when to read it`);
  }
});
