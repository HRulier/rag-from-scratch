// Compare recall@k across several chunk sizes.
// Usage: npm run sweep
//
// Questions are embedded once and reused for each config. Calls are spaced out
// to stay under the free tier's rate limit.

import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { chunkText } from "./chunk.ts";
import { embed } from "./embed.ts";
import { cosineSimilarity } from "./similarity.ts";
import { evalSet } from "./evalset.ts";

const k = Number(process.env.K ?? 1);
const CORPUS_DIR = join(import.meta.dirname, "..", "corpus");
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const SPACING = 21_000; // ~3 req/min max

const configs = [
  { label: "huge (whole file)", chunkSize: 100000, overlap: 0 },
  { label: "baseline 120/20", chunkSize: 120, overlap: 20 },
  { label: "small 40/0", chunkSize: 40, overlap: 0 },
  { label: "tiny 12/0", chunkSize: 12, overlap: 0 },
];

const files = (await readdir(CORPUS_DIR)).filter((f) => f.endsWith(".md"));
const docs = await Promise.all(
  files.map(async (f) => ({ source: f, content: await readFile(join(CORPUS_DIR, f), "utf8") })),
);

// Question embeddings computed once, reused for each config.
const questionVectors = await embed(evalSet.map((c) => c.question), "query");

console.log(`\nrecall@${k} by chunk size:\n`);

for (const cfg of configs) {
  await sleep(SPACING);

  const chunks: { source: string; text: string }[] = [];
  for (const doc of docs) {
    for (const text of chunkText(doc.content, { chunkSize: cfg.chunkSize, overlap: cfg.overlap })) {
      chunks.push({ source: doc.source, text });
    }
  }

  const chunkVectors = await embed(chunks.map((c) => c.text), "document");

  let hits = 0;
  evalSet.forEach(({ answer }, i) => {
    const topK = chunks
      .map((c, j) => ({ text: c.text, score: cosineSimilarity(questionVectors[i], chunkVectors[j]) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, k);
    if (topK.some((c) => c.text.toLowerCase().includes(answer.toLowerCase()))) hits++;
  });

  const recall = (hits / evalSet.length).toFixed(2);
  console.log(`  ${recall}   (${hits}/${evalSet.length})   ${cfg.label}   [${chunks.length} chunks]`);
}
