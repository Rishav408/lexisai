/**
 * Sliding window text chunker.
 *
 * Uses a rough character-based approximation: ~4 chars per token.
 * For production, swap with tiktoken for exact token counts.
 */

export interface TextChunk {
  content: string;
  chunkIndex: number;
  startChar: number;
  endChar: number;
}

const CHARS_PER_TOKEN = 4;

export interface ChunkOptions {
  /** Target chunk size in tokens */
  chunkTokens?: number;
  /** Overlap between consecutive chunks in tokens */
  overlapTokens?: number;
}

/**
 * Split text into overlapping chunks using a sliding window.
 */
export function chunkText(text: string, options: ChunkOptions = {}): TextChunk[] {
  const { chunkTokens = 512, overlapTokens = 64 } = options;

  const chunkChars = chunkTokens * CHARS_PER_TOKEN;
  const overlapChars = overlapTokens * CHARS_PER_TOKEN;
  const stepChars = chunkChars - overlapChars;

  if (text.length === 0) return [];

  const chunks: TextChunk[] = [];
  let start = 0;
  let index = 0;

  while (start < text.length) {
    const end = Math.min(start + chunkChars, text.length);

    // Try to break at a sentence/word boundary
    let breakPoint = end;
    if (end < text.length) {
      const searchStr = text.substring(start, end + 100);
      const lastBreak = Math.max(
        searchStr.lastIndexOf('. ', end - start),
        searchStr.lastIndexOf('\n', end - start),
        searchStr.lastIndexOf(' ', end - start),
      );
      if (lastBreak > stepChars / 2) {
        breakPoint = start + lastBreak + 1;
      }
    }

    const content = text.substring(start, breakPoint).trim();
    if (content.length > 0) {
      chunks.push({ content, chunkIndex: index++, startChar: start, endChar: breakPoint });
    }

    start += stepChars;
    if (start >= text.length || breakPoint >= text.length) break;
  }

  return chunks;
}

/**
 * Estimate token count (approximation).
 */
export function estimateTokens(text: string): number {
  return Math.ceil(text.length / CHARS_PER_TOKEN);
}
