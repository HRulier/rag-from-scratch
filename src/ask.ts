// Full pipeline: retrieval + grounded generation.
// Usage: npx tsx src/ask.ts "my question"

import "dotenv/config";
import { retrieve } from "./retrieve.ts";

const question = process.argv.slice(2).join(" ");
if (!question) {
  console.error('Usage: npx tsx src/ask.ts "my question"');
  process.exit(1);
}

const hits = await retrieve(question, 5);

console.log(`\nQuestion: ${question}\n`);
console.log("Retrieved chunks:");
for (const h of hits) {
  console.log(`  ${h.score.toFixed(3)}  ${h.source}  « ${h.text.slice(0, 60)}… »`);
}

// Numbered sources so the model can cite them as [n] in its answer.
const context = hits
  .map((h, i) => `[${i + 1}] (source: ${h.source})\n${h.text}`)
  .join("\n\n");

const prompt = `Tu es un assistant qui répond à propos du produit Nimbus.
Réponds à la question en t'appuyant UNIQUEMENT sur le contexte ci-dessous.
Si la réponse ne s'y trouve pas, réponds exactement : "Je ne sais pas, ce n'est pas dans la documentation."
Cite tes sources entre crochets, par ex. [1] ou [3].

Contexte :
${context}

Question : ${question}`;

// Generation via Anthropic's Messages API (direct fetch).
const apiKey = process.env.ANTHROPIC_API_KEY;
if (!apiKey) throw new Error("ANTHROPIC_API_KEY missing in .env");

const res = await fetch("https://api.anthropic.com/v1/messages", {
  method: "POST",
  headers: {
    "content-type": "application/json",
    "x-api-key": apiKey,
    "anthropic-version": "2023-06-01",
  },
  body: JSON.stringify({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    messages: [{ role: "user", content: prompt }],
  }),
});

if (!res.ok) {
  throw new Error(`Anthropic responded ${res.status}: ${await res.text()}`);
}

const json = (await res.json()) as { content: { text: string }[] };

console.log("\n── Answer ──────────────────────────────────────────────");
console.log(json.content[0].text);
console.log("────────────────────────────────────────────────────────\n");
