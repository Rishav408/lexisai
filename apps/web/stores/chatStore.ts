import { create } from 'zustand';

interface ChatMessage {
  id: string;
  role: 'USER' | 'ASSISTANT';
  content: string;
  citations: Array<{
    id: string;
    documentName: string;
    chunkContent: string;
    score: number;
    documentId: string;
    vaultId: string;
    pageNumber?: number;
  }>;
  isStreaming?: boolean;
  createdAt: string;
}

interface ChatState {
  activeThreadId: string | null;
  setActiveThread: (id: string | null) => void;
  messages: ChatMessage[];
  setMessages: (messages: ChatMessage[]) => void;
  addMessage: (message: ChatMessage) => void;
  updateLastMessage: (content: string) => void;
  isStreaming: boolean;
  setIsStreaming: (streaming: boolean) => void;
  selectedModel: string;
  setSelectedModel: (model: string) => void;
  selectedVaultId: string | null;
  setSelectedVaultId: (id: string | null) => void;
}

export const useChatStore = create<ChatState>((set) => ({
  activeThreadId: null,
  setActiveThread: (id) => set({ activeThreadId: id }),
  messages: [],
  setMessages: (messages) => set({ messages }),
  addMessage: (message) => set((s) => ({ messages: [...s.messages, message] })),
  updateLastMessage: (content) =>
    set((s) => {
      const msgs = [...s.messages];
      const last = msgs[msgs.length - 1];
      if (last) {
        msgs[msgs.length - 1] = { ...last, content: last.content + content };
      }
      return { messages: msgs };
    }),
  isStreaming: false,
  setIsStreaming: (streaming) => set({ isStreaming: streaming }),
  selectedModel: 'gpt-4o',
  setSelectedModel: (model) => set({ selectedModel: model }),
  selectedVaultId: null,
  setSelectedVaultId: (id) => set({ selectedVaultId: id }),
}));
