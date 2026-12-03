import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Kitten in the Teacup — a tiny cream kitten peeking over the rim of a
// warm ceramic teacup, paws on the rim, wide amber eyes on the viewer.
// The picture ships with the repo as kitten.png (1024x1024, under 1 MiB);
// this program writes those exact bytes to /output/entry.png, so every
// run produces the identical file.
const here = dirname(fileURLToPath(import.meta.url));
const bytes = readFileSync(join(here, "kitten.png"));

if (bytes.length < 8 || bytes[0] !== 0x89 || bytes[1] !== 0x50) {
  throw new Error("kitten.png is not a PNG file");
}

// Gate self-check: the bounty requires 1024x1024 and at most 1 MiB.
// Width and height live in the IHDR chunk (bytes 16-23, big-endian).
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`kitten.png is ${width}x${height}, expected 1024x1024`);
}
if (bytes.length > 1048576) {
  throw new Error(`kitten.png is ${bytes.length} bytes, over the 1 MiB cap`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.png", bytes);
console.log(`wrote /output/entry.png (${bytes.length} bytes)`);
