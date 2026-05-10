'use client';

import { MessageBubble } from './MessageBubble';

interface Message {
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
  }>;
  isStreaming?: boolean;
}

interface ChatThreadProps {
  messages: Message[];
  isStreaming: boolean;
}

export function ChatThread({ messages, isStreaming }: ChatThreadProps) {
  return (
    <div className="mx-auto max-w-[720px] space-y-6 px-6 py-6">
      {messages.map((msg) => (
        <MessageBubble key={msg.id} message={msg} />
      ))}

      {/* Streaming indicator */}
      {isStreaming && messages[messages.length - 1]?.role === 'ASSISTANT' && (
        <div className="flex items-center gap-1.5 pl-1">
          <div className="streaming-dot" />
          <div className="streaming-dot" />
          <div className="streaming-dot" />
        </div>
      )}
    </div>
  );
}
