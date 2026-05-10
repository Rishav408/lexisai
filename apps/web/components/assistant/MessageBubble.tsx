'use client';

import { Copy, Share2, Pencil } from 'lucide-react';

interface MessageBubbleProps {
  message: {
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
  };
}

export function MessageBubble({ message }: MessageBubbleProps) {
  if (message.role === 'USER') {
    return (
      <div>
        <p className="text-[10px] font-medium uppercase tracking-[0.08em] text-[#9B9A97]">Query</p>
        <div className="mt-2 rounded-xl bg-white p-4 text-[14px] leading-relaxed text-[#1A1A18]">
          {message.content}
          <div className="mt-3 flex items-center gap-2">
            <button className="rounded-md p-1.5 text-[#9B9A97] hover:bg-[#F5F4F0] hover:text-[#1A1A18]" aria-label="Copy">
              <Copy className="h-3.5 w-3.5" />
            </button>
            <button className="rounded-md p-1.5 text-[#9B9A97] hover:bg-[#F5F4F0] hover:text-[#1A1A18]" aria-label="Share">
              <Share2 className="h-3.5 w-3.5" />
            </button>
            <button className="rounded-md p-1.5 text-[#9B9A97] hover:bg-[#F5F4F0] hover:text-[#1A1A18]" aria-label="Edit">
              <Pencil className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Assistant message
  return (
    <div className="text-[14px] leading-relaxed text-[#1A1A18]">
      {/* Render content with inline citation chips */}
      {renderContentWithCitations(message.content)}
    </div>
  );
}

function renderContentWithCitations(content: string): React.ReactNode {
  // Replace [N] patterns with citation chips
  const parts = content.split(/(\[\d+\])/g);

  return parts.map((part, i) => {
    const match = part.match(/^\[(\d+)\]$/);
    if (match) {
      return (
        <span
          key={i}
          className="mx-0.5 inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded bg-[#E8E7E3] text-[10px] font-semibold text-[#1A1A18] hover:bg-[#D4D3CF]"
        >
          {match[1]}
        </span>
      );
    }
    // Handle newlines
    return part.split('\n').map((line, j) => (
      <span key={`${i}-${j}`}>
        {j > 0 && <br />}
        {line}
      </span>
    ));
  });
}
