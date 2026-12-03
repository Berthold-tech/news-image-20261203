// main.ts — news-image-20261203
// Copies the pre-rendered front page (entry.png, 1024x1024) to
// /output/entry.png. Node 22 stdlib only; no network, no randomness:
// two runs write byte-identical output.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SRC = join(HERE, "entry.png");
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT = join(OUT_DIR, "entry.png");

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SRC, OUT);

// Verify the copy is byte-identical to the source image, and report it.
const sha256 = (buf: Buffer) => createHash("sha256").update(buf).digest("hex");

const srcBytes = readFileSync(SRC);
const outBytes = readFileSync(OUT);
if (srcBytes.length !== outBytes.length || sha256(srcBytes) !== sha256(outBytes)) {
  throw new Error("entry.png copy mismatch: output differs from source");
}
const size = statSync(OUT).size;
if (size > 1024 * 1024) {
  throw new Error(`entry.png is ${size} bytes, over the 1 MiB limit`);
}
// PNG dimensions from the IHDR chunk (bytes 16-23): the gate caps at 1024x1024.
const head = readFileSync(SRC).subarray(0, 24);
const isPng = head.length >= 24 && head[0] === 0x89 && head[1] === 0x50
  && head[2] === 0x4e && head[3] === 0x47;
if (!isPng) {
  throw new Error("entry.png is not a PNG");
}
const width = head.readUInt32BE(16);
const height = head.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height} pixels, over the 1024x1024 cap`);
}
console.log(`wrote ${OUT} (${size} bytes, sha256 ${sha256(outBytes).slice(0, 16)}…)`);
