// recall@k over the current index (store.json).
// Success = a top-k chunk actually contains the expected answer.
// Usage: npm run eval  (K=5 npm run eval for a different k)
//
// Questions are embedded in a single call, then cosine is computed locally.

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { embed } from "./embed.ts";
import { cosineSimilarity } from "./similarity.ts";
import { evalSet } from "./evalset.ts";
import type { Record } from "./ingest.ts";

const k = Number(process.env.K ?? 3);
const STORE_PATH = join(import.meta.dirname, "..", "store.json");

const records = JSON.parse(await readFile(STORE_PATH, "utf8")) as Record[];
const questionVectors = await embed(evalSet.map((c) => c.question), "query");

let hits = 0;
evalSet.forEach(({ question, answer, expectedSource }, i) => {
  const topK = records
    .map((r) => ({ source: r.source, text: r.text, score: cosineSimilarity(questionVectors[i], r.embedding) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, k);

  const success = topK.some((r) => r.text.toLowerCase().includes(answer.toLowerCase()));
  if (success) hits++;

  // On failure, show the retrieved sources to help diagnose.
  const mark = success ? "✓" : "✗";
  const diag = success
    ? ""
    : `  → answer « ${answer} » missing; retrieved: [${topK.map((r) => r.source).join(", ")}]`;
  console.log(`${mark}  (${expectedSource})  « ${question} »${diag}`);
});

const recall = hits / evalSet.length;
console.log(`\n─────────────────────────────────────────────`);
console.log(`recall@${k} = ${hits}/${evalSet.length} = ${recall.toFixed(2)}`);
console.log(`─────────────────────────────────────────────`);
