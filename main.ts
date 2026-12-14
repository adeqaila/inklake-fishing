// INKTIDE ATLAS — Release 60 Species · Paint 5 Layers · Bank +18,370 · 720 Lure Forms
// A depth-layer fishing atlas: every release paints its layer, a full layer
// doubles bank prices, and a snapped line washes that layer blank for 0.
// This program hands the static game/ folder in: it copies game/ and
// screenshots/ beside this file to /output and writes /output/dossier.json
// with the vendored make.fun library. Serve game/ with any static server;
// outside the grader container set MAKEFUN_OUTPUT_DIR to stand in for /output.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}
writeFileSync(join(out, 'dossier.json'), buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
}));
console.log('INKTIDE ATLAS dossier written to', join(out, 'dossier.json'));
