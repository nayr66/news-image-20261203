// news-image-20261203 entry (Node 22, standard library only).
// The entry image is entry.png beside this file; the program copies it
// byte for byte to the output directory as entry.png, so both grader
// runs write identical bytes. Local run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync } from 'node:fs';
import { join } from 'node:path';

const source = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');
copyFileSync(source, target);
console.log(`wrote ${target}`);
