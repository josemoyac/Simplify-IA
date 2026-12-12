import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = readFileSync(resolve(root, 'index.html'), 'utf8');
for (const [, asset] of source.matchAll(/"(public\/asesoria\/[^"]+)"/g)) {
  if (!existsSync(resolve(root, asset))) throw Error('Falta ' + asset);
}
writeFileSync(resolve(root, 'public/asesoria/index.html'), source.replaceAll('"public/asesoria/', '"/asesoria/'));
