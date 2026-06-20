// Split text into overlapping word windows.

export type ChunkOptions = {
  chunkSize: number; // words per chunk
  overlap: number; // words shared between adjacent chunks
};

export function chunkText(
  text: string,
  { chunkSize, overlap }: ChunkOptions,
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const chunks: string[] = [];
  const step = chunkSize - overlap;

  for (let start = 0; start < words.length; start += step) {
    chunks.push(words.slice(start, start + chunkSize).join(" "));
    if (start + chunkSize >= words.length) break;
  }

  return chunks;
}
