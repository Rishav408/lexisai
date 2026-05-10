// ─────────────────────────────────────────
// Chat / Thread / Message types
// ─────────────────────────────────────────

export interface Citation {
  id: string;
  documentName: string;
  chunkContent: string;
  pageNumber?: number;
  score: number;
  documentId: string;
  vaultId: string;
}

export interface Message {
  id: string;
  threadId: string;
  role: 'USER' | 'ASSISTANT';
  content: string;
  citations: Citation[];
  tokens: number;
  createdAt: string;
}

export interface Thread {
  id: string;
  userId: string;
  firmId: string;
  title: string;
  model: string;
  knowledgeSource: string | null;
  matterId: string | null;
  createdAt: string;
  updatedAt: string;
  messages?: Message[];
  _count?: { messages: number };
}

export interface StreamChunk {
  type: 'token' | 'citation' | 'done' | 'error';
  content?: string;
  citations?: Citation[];
  error?: string;
  messageId?: string;
}

export interface ChatRequest {
  threadId: string;
  message: string;
  model?: string;
  vaultId?: string;
  useRag?: boolean;
}

export interface CreateThreadRequest {
  title?: string;
  model?: string;
  knowledgeSource?: string;
  matterId?: string;
}
