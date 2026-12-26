// What an Empty Coffee Cup Would Text You at 3 PM
// One witty text message (<=160 chars) from an empty desk mug.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Tightened from a 185-char draft: cut "basically/now/please/start"
// so the pen-holder punchline lands inside the 160-char gate.
const line =
  "hi, it's your mug. At 9am I was your whole personality. It's 3pm, empty since noon, and I'm a pen holder with memories. Refill me or I hold grudges too.";

if (line.length > 160) {
  throw new Error(`line too long: ${line.length} chars`);
}

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
chmodSync(outPath, 0o644);
console.log(`wrote ${line.length} chars to ${outPath}`);
