import { embed, batchEmbed, vectorToString } from '@lexisai/ai';

/**
 * Embed a query string for vector search.
 */
export async function embedQuery(text: string): Promise<number[]> {
  return embed(text);
}

/**
 * Batch embed multiple texts (for document ingestion).
 */
export async function embedBatch(texts: string[]): Promise<number[][]> {
  return batchEmbed(texts);
}

export { vectorToString };
