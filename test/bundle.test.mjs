import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { crc32, inflateRawSync } from 'node:zlib';
import { test } from 'node:test';

const root = fileURLToPath(new URL('../', import.meta.url));

// Reads the archive the way an unzip tool does: central directory first, then each local entry.
function unzip(zip) {
  const end = zip.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  const count = zip.readUInt16LE(end + 10);
  let at = zip.readUInt32LE(end + 16);
  const files = new Map();
  for (let i = 0; i < count; i++) {
    assert.equal(zip.readUInt32LE(at), 0x02014b50);
    const [method, crc, size, nameLength] = [zip.readUInt16LE(at + 10), zip.readUInt32LE(at + 16),
      zip.readUInt32LE(at + 24), zip.readUInt16LE(at + 28)];
    const extra = zip.readUInt16LE(at + 30), comment = zip.readUInt16LE(at + 32), local = zip.readUInt32LE(at + 42);
    const name = zip.toString('utf8', at + 46, at + 46 + nameLength);
    const start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28);
    const data = inflateRawSync(zip.subarray(start, start + zip.readUInt32LE(at + 20)));
    assert.deepEqual([method, data.length, crc32(data)], [8, size, crc], name);
    files.set(name, data);
    at += 46 + nameLength + extra + comment;
  }
  return files;
}

test('the skill zip holds one paperlight/ folder that works on its own', () => {
  const temp = realpathSync(tmpdir());
  const dir = mkdtempSync(join(temp, 'paperlight-zip-'));
  try {
    const zip = join(dir, 'skill.zip');
    execFileSync(process.execPath, [join(root, 'scripts/pack-skill.mjs'), zip], { cwd: root, windowsHide: true });
    const packed = unzip(readFileSync(zip));
    const names = [...packed.keys()];
    assert.ok(names.every(name => name.startsWith('paperlight/')));
    for (const name of ['SKILL.md', 'LICENSE', 'references/tokens.md', 'references/illustration.md',
      'assets/tokens.json', 'assets/web-starter.html', 'assets/remotion/ink.ts', 'scripts/build_tokens.mjs']) {
      assert.ok(packed.has('paperlight/' + name), name);
    }
    assert.ok(!names.some(name => /\/(evals|test|node_modules)\//.test(name)), 'development files leaked into the zip');
    assert.equal(packed.get('paperlight/SKILL.md').toString('utf8'),
      readFileSync(join(root, 'skill/SKILL.md'), 'utf8').replaceAll('\r\n', '\n'));
    assert.match(packed.get('paperlight/LICENSE').toString('utf8'), /MIT License/);

    // Packing twice gives the same bytes.
    const again = join(dir, 'again.zip');
    execFileSync(process.execPath, [join(root, 'scripts/pack-skill.mjs'), again], { cwd: root, windowsHide: true });
    assert.ok(readFileSync(zip).equals(readFileSync(again)));

    // Unzipped elsewhere, the token build still runs and finds its outputs current.
    const skills = join(dir, 'skills');
    for (const [name, data] of packed) {
      mkdirSync(dirname(join(skills, name)), { recursive: true });
      writeFileSync(join(skills, name), data);
    }
    const out = execFileSync(process.execPath, [join(skills, 'paperlight/scripts/build_tokens.mjs'), '--check'],
      { cwd: dir, windowsHide: true, encoding: 'utf8' });
    assert.match(out, /match tokens\.json/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
