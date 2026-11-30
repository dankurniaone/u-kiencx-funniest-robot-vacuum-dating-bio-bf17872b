// Funniest Robot Vacuum Dating Bio — make.fun entry
// Writes one dating-app bio, written by the vacuum itself, to /output/entry.txt.
// No network, no secrets, no input files: the whole job is delivering the line.
import { mkdirSync, writeFileSync } from "node:fs";

const BIO =
  "Stuck under the couch for 3 weeks. Mapped 47 dust bunnies, named them all. Looking for someone who empties me.";

const outDir = process.env.OUTPUT_DIR ?? "/output";

// Check the gate BEFORE writing, so a bad line never lands in entry.txt.
if (BIO.length < 1 || BIO.length > 160 || BIO.trim().length === 0) {
  throw new Error(`entry violates the gate at ${BIO.length} chars`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, BIO, "utf8");
console.log(`wrote ${BIO.length} chars to ${outDir}/entry.txt`);
