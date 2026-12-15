// Packs skill/ and LICENSE into release/paperlight-skill-v<version>.zip, unpacking to a
// single paperlight/ folder. Pass an output path to write elsewhere. Node built-ins only.
import { existsSync } from 'node:fs';
import { mkdir, readdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { crc32, deflateRawSync } from 'node:zlib';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const { version } = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'));
const out = resolve(process.argv[2] ?? join(root, 'release', `paperlight-skill-v${version}.zip`));
const skill = join(root, 'skill');

for (const file of ['SKILL.md', 'assets/tokens.json', 'scripts/build_tokens.mjs']) {
  if (!existsSync(join(skill, file))) throw new Error(`skill/${file} is missing.`);
}

async function walk(dir) {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) found.push(...await walk(path));
    else if (entry.isFile()) found.push(path);
  }
  return found;
}

const sources = (await walk(skill)).map(path => [path, 'paperlight/' + relative(skill, path).replaceAll('\\', '/')]);
sources.push([join(root, 'LICENSE'), 'paperlight/LICENSE']);
sources.sort((a, b) => a[1] < b[1] ? -1 : 1);

// A fixed timestamp keeps the archive identical for identical inputs.
const DOS_TIME = 0, DOS_DATE = ((2026 - 1980) << 9) | (1 << 5) | 1;
const UTF8_NAMES = 0x0800, DEFLATE = 8, VERSION_NEEDED = 20;
const locals = [], centrals = [];
let offset = 0;
for (const [path, name] of sources) {
  // Text files are packed with LF endings, so a Windows checkout packs the same bytes as CI.
  const raw = await readFile(path);
  const data = /\.(md|json|mjs|ts|tsx|css|html|txt)$|LICENSE$/.test(name)
    ? Buffer.from(raw.toString('utf8').replaceAll('\r\n', '\n'))
    : raw;
  const packed = deflateRawSync(data, { level: 9 });
  const nameBytes = Buffer.from(name, 'utf8');
  const crc = crc32(data);
  const local = Buffer.alloc(30);
  local.writeUInt32LE(0x04034b50, 0);
  local.writeUInt16LE(VERSION_NEEDED, 4);
  local.writeUInt16LE(UTF8_NAMES, 6);
  local.writeUInt16LE(DEFLATE, 8);
  local.writeUInt16LE(DOS_TIME, 10);
  local.writeUInt16LE(DOS_DATE, 12);
  local.writeUInt32LE(crc, 14);
  local.writeUInt32LE(packed.length, 18);
  local.writeUInt32LE(data.length, 22);
  local.writeUInt16LE(nameBytes.length, 26);
  const central = Buffer.alloc(46);
  central.writeUInt32LE(0x02014b50, 0);
  central.writeUInt16LE(VERSION_NEEDED, 4);
  central.writeUInt16LE(VERSION_NEEDED, 6);
  central.writeUInt16LE(UTF8_NAMES, 8);
  central.writeUInt16LE(DEFLATE, 10);
  central.writeUInt16LE(DOS_TIME, 12);
  central.writeUInt16LE(DOS_DATE, 14);
  central.writeUInt32LE(crc, 16);
  central.writeUInt32LE(packed.length, 20);
  central.writeUInt32LE(data.length, 24);
  central.writeUInt16LE(nameBytes.length, 28);
  central.writeUInt32LE(offset, 42);
  locals.push(local, nameBytes, packed);
  centrals.push(central, nameBytes);
  offset += local.length + nameBytes.length + packed.length;
}
const directory = Buffer.concat(centrals);
const end = Buffer.alloc(22);
end.writeUInt32LE(0x06054b50, 0);
end.writeUInt16LE(sources.length, 8);
end.writeUInt16LE(sources.length, 10);
end.writeUInt32LE(directory.length, 12);
end.writeUInt32LE(offset, 16);

await mkdir(dirname(out), { recursive: true });
const temporary = out + '.tmp';
await writeFile(temporary, Buffer.concat([...locals, directory, end]));
await rename(temporary, out);
console.log(`${out} (${sources.length} files)`);
