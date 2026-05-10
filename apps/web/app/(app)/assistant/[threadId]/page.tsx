'use client';

import { ChatThread } from '@/components/assistant/ChatThread';
import { ChatComposer } from '@/components/assistant/ChatComposer';
import { CitationCard } from '@/components/assistant/CitationCard';
import { RightPanel } from '@/components/layout/RightPanel';
import { MoreHorizontal } from 'lucide-react';

// Mock thread data matching Harvey Screenshot 1
const MOCK_MESSAGES = [
  {
    id: 'msg-1',
    role: 'USER' as const,
    content: 'Here are three opinions that involve the AKS and FCA. Generate a table that focuses on how each opinion analyzes the "causation" standard under the AKS. Include columns for: the AKS causation standard, the Court\'s reasoning, and a comparison of how each court interprets causation differently.',
    citations: [],
  },
  {
    id: 'msg-2',
    role: 'ASSISTANT' as const,
    content: `Based on the three opinions provided, here is a comparative analysis of the AKS causation standard: [1] [2] [3]

**AKS Causation Standard Analysis**

The Anti-Kickback Statute (AKS) requires the government to establish that remuneration was paid "to induce" referrals of services covered by federal healthcare programs. The three opinions analyze this causation requirement differently:

| Opinion | AKS Causation Standard | Court's Reasoning | Comparison |
|---------|----------------------|-------------------|------------|
| US ex rel. Greenfield v. Medco | "One purpose" test — the government need only show that inducing referrals was *one purpose* of the payment, not the primary purpose | The court held that the AKS is violated when any *one purpose* of the remuneration is to induce referrals, rejecting the defendant's argument that the primary purpose must be corrupt [1] | Most permissive standard for the government; lowest burden of proof |
| US ex rel. Bawduniak v. Biogen | "Material factor" test — the kickback must be a *material factor* in the prescribing decision | Applied a stricter causation standard requiring the government to show the alleged kickback actually influenced prescribing behavior, not merely that it could have [2] | Middle ground; requires showing actual influence |
| US v. Carrel | "But-for" causation — the referral would not have occurred *but for* the illegal remuneration | Adopted the strictest reading, requiring proof that the referral would not have been made without the kickback payment [3] | Strictest standard; most favorable to defendants |

**Key Takeaway**: The circuit split on AKS causation creates significant uncertainty. Practitioners should assess which standard applies in their jurisdiction when evaluating FCA exposure connected to alleged AKS violations.`,
    citations: [
      { id: 'c1', documentName: 'US ex rel. Greenfield v. Medco Health.pdf', chunkContent: 'The Anti-Kickback Statute is violated when any one purpose of the remuneration...', score: 0.94, documentId: 'doc-1', vaultId: 'vault-1' },
      { id: 'c2', documentName: 'US ex rel. Bawduniak v. Biogen Inc.pdf', chunkContent: 'The court applied a material factor test requiring the government to demonstrate...', score: 0.91, documentId: 'doc-2', vaultId: 'vault-1' },
      { id: 'c3', documentName: 'United States v. Carrel.pdf', chunkContent: 'Under the but-for causation standard, the government must prove that...', score: 0.87, documentId: 'doc-3', vaultId: 'vault-1' },
    ],
  },
];

const MOCK_SOURCES = [
  { name: 'US ex rel. Greenfield v. Medco Health.pdf', pages: [1, 2, 3, 4, 5] },
  { name: 'US ex rel. Bawduniak v. Biogen Inc.pdf', pages: [1, 2, 3] },
  { name: 'United States v. Carrel.pdf', pages: [1, 2, 4, 5, 6] },
];

export default function ThreadPage() {
  return (
    <div className="flex h-full">
      {/* Main content */}
      <div className="flex flex-1 flex-col">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-[#E8E7E3] bg-white px-6 py-3">
          <div>
            <p className="text-[12px] text-[#9B9A97]">Assistant /</p>
            <h1 className="mt-1 text-[20px] font-semibold text-[#1A1A18]">
              Table on AKS Causation Standard Analysis
            </h1>
            <p className="text-[13px] text-[#6B6A67]">Assist · 3 sources · Created Aug 18, 2024</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="rounded-full bg-[#1A1A18] px-4 py-1.5 text-[13px] font-medium text-white hover:bg-[#2D2C29]">
              Export
            </button>
            <button className="rounded-md p-2 text-[#6B6A67] hover:bg-[#F5F4F0]" aria-label="More options">
              <MoreHorizontal className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto">
          <ChatThread messages={MOCK_MESSAGES} isStreaming={false} />
        </div>

        {/* Composer */}
        <div className="px-6 pb-6">
          <ChatComposer onSend={(msg) => console.log('Send:', msg)} isStreaming={false} />
        </div>
      </div>

      {/* Sources panel */}
      <RightPanel title="Sources">
        <div className="space-y-3">
          {MOCK_SOURCES.map((source) => (
            <CitationCard
              key={source.name}
              documentName={source.name}
              content=""
              pageNumbers={source.pages}
              score={0.92}
            />
          ))}
        </div>
      </RightPanel>
    </div>
  );
}
