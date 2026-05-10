import { prisma } from '@lexisai/db';
import { embed, vectorToString } from './embed';
import { openai, CHAT_MODEL } from './openai';
import type { Citation } from '@lexisai/types';
import type OpenAI from 'openai';

const TOP_K = 8;

export interface RagContext {
  contextString: string;
  citations: Citation[];
}

/**
 * Retrieve the top-K most relevant chunks from a vault using pgvector cosine similarity.
 */
export async function retrieveContext(
  query: string,
  firmId: string,
  vaultId?: string,
): Promise<RagContext> {
  const queryVector = await embed(query);
  const vectorStr = vectorToString(queryVector);

  let chunks: Array<{
    id: string;
    content: string;
    chunkIndex: number;
    documentId: string;
    documentName: string;
    vaultId: string;
    distance: number;
  }>;

  if (vaultId) {
    chunks = await prisma.$queryRaw`
      SELECT
        c.id,
        c.content,
        c."chunkIndex",
        c."documentId",
        d.name AS "documentName",
        d."vaultId",
        (c.embedding <-> ${vectorStr}::vector) AS distance
      FROM "Chunk" c
      JOIN "Document" d ON d.id = c."documentId"
      WHERE d."firmId" = ${firmId}
        AND d.status = 'READY'
        AND d."vaultId" = ${vaultId}
      ORDER BY c.embedding <-> ${vectorStr}::vector
      LIMIT ${TOP_K}
    `;
  } else {
    chunks = await prisma.$queryRaw`
      SELECT
        c.id,
        c.content,
        c."chunkIndex",
        c."documentId",
        d.name AS "documentName",
        d."vaultId",
        (c.embedding <-> ${vectorStr}::vector) AS distance
      FROM "Chunk" c
      JOIN "Document" d ON d.id = c."documentId"
      WHERE d."firmId" = ${firmId}
        AND d.status = 'READY'
      ORDER BY c.embedding <-> ${vectorStr}::vector
      LIMIT ${TOP_K}
    `;
  }

  const citations: Citation[] = chunks.map((chunk) => ({
    id: chunk.id,
    documentName: chunk.documentName,
    chunkContent: chunk.content.substring(0, 300),
    score: 1 - chunk.distance,
    documentId: chunk.documentId,
    vaultId: chunk.vaultId,
  }));

  const contextString = chunks
    .map(
      (chunk, i) =>
        `[Source ${i + 1}: ${chunk.documentName}]\n${chunk.content}`,
    )
    .join('\n\n---\n\n');

  return { contextString, citations };
}

/**
 * Full RAG pipeline: retrieve → augment → generate.
 */
export async function ragComplete(
  query: string,
  firmId: string,
  systemPrompt: string,
  vaultId?: string,
  model: string = CHAT_MODEL,
): Promise<{ response: string; citations: Citation[] }> {
  const { contextString, citations } = await retrieveContext(query, firmId, vaultId);

  const augmentedSystem = `${systemPrompt}

--- KNOWLEDGE CONTEXT ---
${contextString}
--- END CONTEXT ---

Always cite sources by referencing [Source N] in your response. If the context does not contain relevant information, say so clearly.`;

  const stream = await openai.chat.completions.create({
    model,
    messages: [
      { role: 'system', content: augmentedSystem },
      { role: 'user', content: query },
    ],
    stream: false,
    temperature: 0.1,
  });

  const response = stream.choices[0]?.message?.content ?? '';
  return { response, citations };
}

/**
 * Create a streaming RAG completion.
 * Returns an async iterable of token strings + final citations.
 */
export async function ragStream(
  query: string,
  firmId: string,
  systemPrompt: string,
  vaultId?: string,
  model: string = CHAT_MODEL,
): Promise<{ stream: AsyncIterable<OpenAI.Chat.Completions.ChatCompletionChunk>; citations: Citation[] }> {
  const { contextString, citations } = await retrieveContext(query, firmId, vaultId);

  const augmentedSystem = `${systemPrompt}

--- KNOWLEDGE CONTEXT ---
${contextString}
--- END CONTEXT ---

Always cite sources by referencing [Source N] in your response.`;

  const stream = await openai.chat.completions.create({
    model,
    messages: [
      { role: 'system', content: augmentedSystem },
      { role: 'user', content: query },
    ],
    stream: true,
    temperature: 0.1,
  });

  return { stream, citations };
}
