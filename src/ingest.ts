// Ingestion: chunk the corpus, embed the chunks, write the index (store.json).
// Chunk size configurable via CHUNK_SIZE / OVERLAP.

import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { chunkText } from "./chunk.ts";
import { embed } from "./embed.ts";

export type Record = {
  id: string;
  source: string; // origin file
  text: string; // chunk content
  embedding: number[];
};

const CORPUS_DIR = join(import.meta.dirname, "..", "corpus");
const STORE_PATH = join(import.meta.dirname, "..", "store.json");

async function main() {
  const files = (await readdir(CORPUS_DIR)).filter((f) => f.endsWith(".md"));

  const chunkSize = Number(process.env.CHUNK_SIZE ?? 120);
  const overlap = Number(process.env.OVERLAP ?? 20);
  console.log(`Chunking: chunkSize=${chunkSize} words, overlap=${overlap} words`);

  const pending: { id: string; source: string; text: string }[] = [];
  for (const file of files) {
    const content = await readFile(join(CORPUS_DIR, file), "utf8");
    chunkText(content, { chunkSize, overlap }).forEach((text, i) => {
      pending.push({ id: `${file}#${i}`, source: file, text });
    });
  }
  console.log(`${files.length} files → ${pending.length} chunks`);

  // Batch embedding (single network call).
  const vectors = await embed(pending.map((c) => c.text), "document");

  const records: Record[] = pending.map((c, i) => ({
    ...c,
    embedding: vectors[i],
  }));
  await writeFile(STORE_PATH, JSON.stringify(records, null, 2));

  console.log(`store.json written: ${records.length} vectors`);
  console.log(`Vector dimension: ${records[0].embedding.length}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
