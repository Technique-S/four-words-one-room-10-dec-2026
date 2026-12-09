// Writes the single line this entry submits to /output/entry.txt.
// v2: validates the text before writing (UTF-8, 1-140 characters, not only white
// space, one line) and reads the file back to prove what the grader will see.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { ENTRY } from "./line.ts";

const MIN = 1;
const MAX = 140;

function fail(msg: string): never {
  console.error("invalid entry:", msg);
  process.exit(1);
}

const text = ENTRY;
if (typeof text !== "string") fail("ENTRY is not a string");
if (text.length < MIN || text.length > MAX) fail(`length ${text.length} outside ${MIN}-${MAX}`);
if (/^\s*$/.test(text)) fail("only white space");
if (text.includes("\n") || text.includes("\r")) fail("more than one line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const file = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(file, text, "utf8");

const back = readFileSync(file, "utf8");
if (back !== text) fail("read-back mismatch");
if (Buffer.byteLength(back, "utf8") !== text.length) fail("byte length differs from character length");

console.log("wrote", file, "chars", text.length, "bytes", Buffer.byteLength(text, "utf8"));
