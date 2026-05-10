import OpenAI from 'openai';

const openaiSingleton = (): OpenAI => {
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
};

type OpenAIClient = ReturnType<typeof openaiSingleton>;

const globalForOpenAI = globalThis as unknown as {
  openai: OpenAIClient | undefined;
};

export const openai = globalForOpenAI.openai ?? openaiSingleton();

if (process.env.NODE_ENV !== 'production') globalForOpenAI.openai = openai;

export const EMBEDDING_MODEL =
  process.env.OPENAI_EMBEDDING_MODEL ?? 'text-embedding-3-large';
export const CHAT_MODEL = process.env.OPENAI_CHAT_MODEL ?? 'gpt-4o';
export const EMBEDDING_DIMENSIONS = 1536;
