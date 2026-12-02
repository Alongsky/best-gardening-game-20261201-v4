// Sunny Patch v4 — hand-in program (Node 22, standard library only).
// Copies game/ and screenshots/ into /output (or MAKEFUN_OUTPUT_DIR
// outside the grader) and writes /output/dossier.json with the kit's
// buildDossier. The output directory itself is never removed: the
// grader mounts it read-only at its parent, so only its entries are
// cleared, in place.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const repoDir = new URL('.', import.meta.url).pathname;

// Empty /output in place: delete only the entries inside it.
mkdirSync(outDir, { recursive: true });
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}

cpSync(join(repoDir, 'game'), join(outDir, 'game'), { recursive: true });
cpSync(join(repoDir, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);
console.log(`Sunny Patch v4 handed in: ${dossier.length} byte dossier.`);
