// Cold brew concentrate formula: exact grams, steep, dilution, one secret.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// 100g coffee to 800g water is a repeatable 1:8 concentrate; the secret
// (never squeeze the grounds) is the bitterness guard the brief asks for.
// Revised: dropped room-temp wording to fit the 180-character cap.
const entry =
  '100g coarse coffee + 800g cold water in a jar; stir, lid on, steep 16h; ' +
  'filter twice; serve 1 part concentrate to 2 parts water or milk. ' +
  'Secret: never squeeze the grounds.';

const cap = 180;
if ([...entry].length > cap) {
  throw new Error(`entry is ${[...entry].length} characters, cap is ${cap}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
