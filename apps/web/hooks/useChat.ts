'use client';

import { useCallback } from 'react';
import { useChatStore } from '@/stores/chatStore';
import { useStream } from './useStream';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

export function useChat() {
  const {
    messages,
    addMessage,
    updateLastMessage,
    isStreaming,
    setIsStreaming,
    selectedModel,
    selectedVaultId,
    activeThreadId,
  } = useChatStore();

  const { startStream, stopStream } = useStream({
    onToken: (token) => {
      updateLastMessage(token);
    },
    onCitations: (citations) => {
      // Update last message citations
      const msgs = useChatStore.getState().messages;
      const last = msgs[msgs.length - 1];
      if (last && citations) {
        // Citations received before token streaming
      }
    },
    onDone: (_messageId) => {
      setIsStreaming(false);
    },
    onError: (error) => {
      console.error('Stream error:', error);
      setIsStreaming(false);
    },
  });

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim() || isStreaming || !activeThreadId) return;

      // Add user message
      addMessage({
        id: `msg-${Date.now()}`,
        role: 'USER',
        content,
        citations: [],
        createdAt: new Date().toISOString(),
      });

      // Add placeholder for assistant response
      addMessage({
        id: `msg-${Date.now()}-ai`,
        role: 'ASSISTANT',
        content: '',
        citations: [],
        isStreaming: true,
        createdAt: new Date().toISOString(),
      });

      setIsStreaming(true);

      await startStream(`${API_BASE}/api/assistant/chat`, {
        threadId: activeThreadId,
        message: content,
        model: selectedModel,
        vaultId: selectedVaultId,
        useRag: !!selectedVaultId,
      });
    },
    [activeThreadId, isStreaming, selectedModel, selectedVaultId, addMessage, setIsStreaming, startStream],
  );

  return {
    messages,
    sendMessage,
    isStreaming,
    stopStream,
  };
}
