// Retrieval: embed the question, rank chunks by cosine similarity, return the
// top k. Linear scan (good enough at this scale).

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { embed } from "./embed.ts";
import { cosineSimilarity } from "./similarity.ts";
import type { Record } from "./ingest.ts";

const STORE_PATH = join(import.meta.dirname, "..", "store.json");

export type Hit = Record & { score: number };

export async function retrieve(question: string, k: number): Promise<Hit[]> {
  const records = JSON.parse(await readFile(STORE_PATH, "utf8")) as Record[];

  const [questionVector] = await embed([question], "query");

  const scored: Hit[] = records.map((r) => ({
    ...r,
    score: cosineSimilarity(questionVector, r.embedding),
  }));

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, k);
}
