// Inspect the first record of the index: source, text, dimension, and the
// start of the vector.

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { Record } from "./ingest.ts";

const STORE_PATH = join(import.meta.dirname, "..", "store.json");

const records = JSON.parse(await readFile(STORE_PATH, "utf8")) as Record[];
const first = records[0];

console.log("Source    :", first.source);
console.log("Text      :", first.text.slice(0, 200), "...");
console.log("Dimension :", first.embedding.length);
console.log("First 8   :", first.embedding.slice(0, 8));
