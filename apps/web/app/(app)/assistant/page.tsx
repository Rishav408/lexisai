'use client';

import { ChatComposer } from '@/components/assistant/ChatComposer';
import { Bot } from 'lucide-react';

const SUGGESTED_PROMPTS = [
  'Summarize a contract',
  'Research case law on AKS causation',
  'Draft an NDA clause',
  'Review this document for risks',
];

export default function AssistantPage() {
  return (
    <div className="flex h-full flex-col">
      {/* Top bar */}
      <div className="border-b border-[#E8E7E3] bg-white px-6 py-3">
        <p className="text-[12px] text-[#9B9A97]">Assistant /</p>
        <h1 className="mt-1 text-[20px] font-semibold text-[#1A1A18]">New Thread</h1>
        <p className="text-[13px] text-[#6B6A67]">Assist · No sources yet</p>
      </div>

      {/* Empty state */}
      <div className="flex flex-1 flex-col items-center justify-center px-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F0EFE9]">
          <Bot className="h-6 w-6 text-[#1A1A18]" />
        </div>
        <h2 className="mt-4 font-serif text-[24px] text-[#1A1A18]">What can I help you with?</h2>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {SUGGESTED_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              className="rounded-full border border-[#E8E7E3] bg-white px-4 py-2 text-[13px] text-[#1A1A18] transition-colors hover:bg-[#F0EFE9]"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Composer */}
      <div className="px-6 pb-6">
        <ChatComposer onSend={(msg) => console.log('Send:', msg)} isStreaming={false} />
      </div>
    </div>
  );
}
