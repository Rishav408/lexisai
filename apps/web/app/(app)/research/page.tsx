'use client';

import { Search, Bot } from 'lucide-react';
import { ChatComposer } from '@/components/assistant/ChatComposer';

export default function ResearchPage() {
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-[#E8E7E3] bg-white px-6 py-3">
        <p className="text-[12px] text-[#9B9A97]">Research /</p>
        <h1 className="mt-1 text-[20px] font-semibold text-[#1A1A18]">Legal Research</h1>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center px-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F0EFE9]">
          <Search className="h-6 w-6 text-[#1A1A18]" />
        </div>
        <h2 className="mt-4 font-serif text-[24px] text-[#1A1A18]">Research any legal topic</h2>
        <p className="mt-2 max-w-[400px] text-center text-[14px] text-[#6B6A67]">
          Ask complex legal, regulatory, and tax questions. LexisAI will retrieve and synthesize
          relevant authority across jurisdictions.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {['Case law analysis', 'Statutory interpretation', 'Regulatory guidance', 'Comparative law'].map((topic) => (
            <button
              key={topic}
              className="rounded-full border border-[#E8E7E3] bg-white px-4 py-2 text-[13px] text-[#1A1A18] hover:bg-[#F0EFE9]"
            >
              {topic}
            </button>
          ))}
        </div>
      </div>

      <div className="px-6 pb-6">
        <ChatComposer onSend={(msg) => console.log('Research:', msg)} isStreaming={false} />
      </div>
    </div>
  );
}
