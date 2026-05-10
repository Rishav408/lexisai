import { openai, CHAT_MODEL } from '../lib/openai';
import type OpenAI from 'openai';

export interface LLMStreamOptions {
  model?: string;
  systemPrompt: string;
  userMessage: string;
  temperature?: number;
  maxTokens?: number;
}

export interface LLMCompleteOptions extends LLMStreamOptions {
  stream?: false;
}

/**
 * Create a streaming chat completion.
 */
export async function streamCompletion(
  options: LLMStreamOptions,
): Promise<AsyncIterable<OpenAI.Chat.Completions.ChatCompletionChunk>> {
  const { model = CHAT_MODEL, systemPrompt, userMessage, temperature = 0.2, maxTokens } = options;

  const stream = await openai.chat.completions.create({
    model,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userMessage },
    ],
    stream: true,
    temperature,
    ...(maxTokens && { max_tokens: maxTokens }),
  });

  return stream;
}

/**
 * Create a non-streaming chat completion.
 */
export async function completeChat(
  options: LLMCompleteOptions,
): Promise<{ content: string; usage: { promptTokens: number; completionTokens: number } }> {
  const { model = CHAT_MODEL, systemPrompt, userMessage, temperature = 0.2, maxTokens } = options;

  const response = await openai.chat.completions.create({
    model,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userMessage },
    ],
    stream: false,
    temperature,
    ...(maxTokens && { max_tokens: maxTokens }),
  });

  return {
    content: response.choices[0]?.message?.content ?? '',
    usage: {
      promptTokens: response.usage?.prompt_tokens ?? 0,
      completionTokens: response.usage?.completion_tokens ?? 0,
    },
  };
}
