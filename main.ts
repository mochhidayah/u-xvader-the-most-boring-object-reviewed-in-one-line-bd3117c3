// main.ts — entrypoint: pick the best one-line review of the most boring
// everyday object and write it to /output/entry.txt (1-200 chars, one line).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { BENCH, pickBest } from "./src/linecraft.ts";

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 200;

const winner = pickBest(BENCH);
const line = winner.text.trim();

// Gate ourselves the way the sealed scorer will: UTF-8 text, 1-200 chars,
// not only whitespace, exactly one line.
if (line.length === 0) throw new Error("review is empty");
if (line.length > MAX_CHARS) {
  throw new Error(`review is ${line.length} chars, over the ${MAX_CHARS} cap`);
}
if (line.includes("\n")) throw new Error("review must stay on one line");

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, line, "utf8");

// Read it back and re-check: the file on disk must be exactly the line we
// picked — no trailing newline, no extra whitespace, still within the cap.
const onDisk = readFileSync(OUT_PATH, "utf8");
if (onDisk !== line) throw new Error("written file differs from picked line");
if (Buffer.byteLength(onDisk, "utf8") > MAX_CHARS) {
  throw new Error("written file exceeds the cap in bytes");
}
console.log(`object: ${winner.object}`);
console.log(`chars: ${line.length}`);
console.log(`bytes: ${Buffer.byteLength(onDisk, "utf8")}`);
console.log(line);
