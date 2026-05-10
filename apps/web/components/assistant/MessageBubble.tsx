'use client';

import { Copy, Share2, Pencil } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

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

  return (
    <div className="prose prose-sm max-w-none text-[#1A1A18]
      prose-headings:font-semibold prose-headings:text-[#1A1A18]
      prose-p:text-[14px] prose-p:leading-relaxed prose-p:text-[#1A1A18]
      prose-strong:text-[#1A1A18] prose-strong:font-semibold
      prose-code:rounded prose-code:bg-[#F0EFE9] prose-code:px-1 prose-code:text-[12px]
      prose-table:border prose-table:border-[#E8E7E3]
      prose-th:bg-[#F5F4F0] prose-th:p-2 prose-th:text-left prose-th:text-[12px] prose-th:font-medium
      prose-td:border prose-td:border-[#E8E7E3] prose-td:p-2 prose-td:text-[13px]
      prose-li:text-[14px]">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          p: ({ children }) => (
            <p className="mb-3">
              {typeof children === 'string'
                ? renderCitationChips(children)
                : children}
            </p>
          ),
        }}
      >
        {message.content}
      </ReactMarkdown>
    </div>
  );
}

function renderCitationChips(text: string): React.ReactNode {
  const parts = text.split(/(\[\d+\])/g);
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
    return <span key={i}>{part}</span>;
  });
}
