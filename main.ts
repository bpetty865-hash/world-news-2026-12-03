// Copies the pre-rendered world-news page of Thursday 3 December 2026 (entry.png, drawn from poster.html) to the output dir.
// Grader: /output. Locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const src = new URL('./entry.png', import.meta.url);
const png = readFileSync(src);
// Gate limits: PNG, <= 1 MiB, <= 1024x1024 (IHDR width/height at bytes 16..23).
const w = png.readUInt32BE(16), h = png.readUInt32BE(20);
if (png.length > 1048576 || w > 1024 || h > 1024) throw new Error(`entry.png out of gate limits: ${png.length} bytes, ${w}x${h}`);
copyFileSync(src, join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png'));
