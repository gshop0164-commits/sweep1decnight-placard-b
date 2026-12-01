// Museum placard, year 3026 — variant B, the microwave oven.
// Deadpan catalogue entry for a 2026 kitchen appliance.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join as joinPath } from "node:path";

function fail(message: string): never {
  throw new Error(message);
}

const ENTRY =
  "Microwave oven, 2026: a metal box that heated food by bombarding it with invisible waves, after which its owners stood before it watching, as though the meal might escape if left unwatched.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 280) fail(`placard length ${chars} outside 1-280`);
if (ENTRY.includes("\n")) fail("placard must be one line");
// The card must name the object it catalogues, and end with a period.
if (!ENTRY.includes("Microwave oven")) fail("placard must name the object");
if (!ENTRY.endsWith(".")) fail("placard must end with a period");
const sentences = ENTRY.split(".").filter((s) => s.trim().length > 0);
if (sentences.length !== 1) fail("placard must be a single sentence");

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
const file = joinPath(dir, "entry.txt");
writeFileSync(file, ENTRY);
const back = readFileSync(file, "utf8");
if (back !== ENTRY) fail("round-trip verification failed");
console.log(`placard written: ${chars} chars -> ${file}`);
