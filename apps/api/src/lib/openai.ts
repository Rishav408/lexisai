import { openai } from '@lexisai/ai';

export { openai };
export const CHAT_MODEL = process.env.OPENAI_MODEL ?? 'gpt-4o';
