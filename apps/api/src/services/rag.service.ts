import { retrieveContext, ragStream, ragComplete } from '@lexisai/ai';
import type { Citation } from '@lexisai/types';
import type OpenAI from 'openai';

export interface RagStreamResult {
  stream: AsyncIterable<OpenAI.Chat.Completions.ChatCompletionChunk>;
  citations: Citation[];
}

export interface RagCompleteResult {
  response: string;
  citations: Citation[];
}

/**
 * Execute a RAG streaming query against a firm's knowledge base.
 */
export async function executeRagStream(
  query: string,
  firmId: string,
  systemPrompt: string,
  vaultId?: string,
  model?: string,
): Promise<RagStreamResult> {
  return ragStream(query, firmId, systemPrompt, vaultId, model);
}

/**
 * Execute a RAG non-streaming query against a firm's knowledge base.
 */
export async function executeRagComplete(
  query: string,
  firmId: string,
  systemPrompt: string,
  vaultId?: string,
  model?: string,
): Promise<RagCompleteResult> {
  return ragComplete(query, firmId, systemPrompt, vaultId, model);
}

/**
 * Retrieve context only (no LLM call) — useful for "find sources" feature.
 */
export async function findSources(query: string, firmId: string, vaultId?: string) {
  return retrieveContext(query, firmId, vaultId);
}
