'use client';

import { useState, useRef, useEffect } from 'react';
import { Paperclip, Globe, Mic, Wand2, ArrowUp } from 'lucide-react';

interface ChatComposerProps {
  onSend: (message: string) => void;
  isStreaming: boolean;
}

export function ChatComposer({ onSend, isStreaming }: ChatComposerProps) {
  const [value, setValue] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = '56px';
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
  }, [value]);

  const handleSubmit = () => {
    if (!value.trim() || isStreaming) return;
    onSend(value.trim());
    setValue('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="mx-auto w-full max-w-[720px]">
      <div className="rounded-2xl border border-[#E8E7E3] bg-white p-4 shadow-sm">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask a question, upload a document, or describe what you need..."
          className="w-full resize-none border-0 bg-transparent text-[14px] text-[#1A1A18] placeholder:text-[#9B9A97] focus:outline-none"
          style={{ minHeight: '56px' }}
          disabled={isStreaming}
        />

        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-center gap-1">
            <button
              className="rounded-md p-2 text-[#9B9A97] transition-colors hover:bg-[#F5F4F0] hover:text-[#1A1A18]"
              aria-label="Attach file"
            >
              <Paperclip className="h-4 w-4" />
            </button>
            <button
              className="rounded-md p-2 text-[#9B9A97] transition-colors hover:bg-[#F5F4F0] hover:text-[#1A1A18]"
              aria-label="Knowledge source"
            >
              <Globe className="h-4 w-4" />
            </button>
            <button
              className="rounded-md p-2 text-[#9B9A97] transition-colors hover:bg-[#F5F4F0] hover:text-[#1A1A18]"
              aria-label="Voice input"
            >
              <Mic className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[13px] text-[#9B9A97] transition-colors hover:bg-[#F5F4F0] hover:text-[#1A1A18]">
              <Wand2 className="h-3.5 w-3.5" />
              Magic Prompt
            </button>
            <button
              onClick={handleSubmit}
              disabled={!value.trim() || isStreaming}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1A1A18] text-white transition-opacity disabled:opacity-30"
              aria-label="Send"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
