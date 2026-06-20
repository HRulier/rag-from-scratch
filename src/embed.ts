// Embeddings via the Voyage API (direct fetch, no SDK).

import "dotenv/config";

const VOYAGE_URL = "https://api.voyageai.com/v1/embeddings";
const MODEL = "voyage-3.5-lite";

// inputType enables asymmetric retrieval: "document" for content to index,
// "query" for the request. Improves question/passage matching.
export async function embed(
  texts: string[],
  inputType?: "query" | "document",
): Promise<number[][]> {
  const apiKey = process.env.VOYAGE_API_KEY;
  if (!apiKey) {
    throw new Error("VOYAGE_API_KEY missing. Add your key to the .env file");
  }

  const res = await fetch(VOYAGE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({ input: texts, model: MODEL, input_type: inputType }),
  });

  if (!res.ok) {
    throw new Error(`Voyage responded ${res.status}: ${await res.text()}`);
  }

  const json = (await res.json()) as { data: { embedding: number[] }[] };
  // The API preserves order: data[i] corresponds to texts[i].
  return json.data.map((d) => d.embedding);
}
