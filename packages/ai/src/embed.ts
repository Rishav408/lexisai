import { openai, EMBEDDING_MODEL, EMBEDDING_DIMENSIONS } from './openai';

/**
 * Embed a single string into a vector.
 */
export async function embed(text: string): Promise<number[]> {
  const response = await openai.embeddings.create({
    model: EMBEDDING_MODEL,
    input: text.trim().replace(/\n+/g, ' '),
    dimensions: EMBEDDING_DIMENSIONS,
  });

  const embedding = response.data[0]?.embedding;
  if (!embedding) throw new Error('No embedding returned from OpenAI');

  return embedding;
}

/**
 * Batch embed up to 100 texts per call.
 * Returns embeddings in the same order as input.
 */
export async function batchEmbed(texts: string[]): Promise<number[][]> {
  const results: number[][] = [];
  const BATCH_SIZE = 100;

  for (let i = 0; i < texts.length; i += BATCH_SIZE) {
    const batch = texts.slice(i, i + BATCH_SIZE).map((t) => t.trim().replace(/\n+/g, ' '));

    const response = await openai.embeddings.create({
      model: EMBEDDING_MODEL,
      input: batch,
      dimensions: EMBEDDING_DIMENSIONS,
    });

    // API returns results sorted by index
    const sorted = response.data.sort((a, b) => a.index - b.index);
    results.push(...sorted.map((r) => r.embedding));
  }

  return results;
}

/**
 * Format a float array as a pgvector-compatible string: [0.1, 0.2, ...]
 */
export function vectorToString(v: number[]): string {
  return `[${v.join(',')}]`;
}
