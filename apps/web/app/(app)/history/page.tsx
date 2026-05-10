'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Trash2, ExternalLink } from 'lucide-react';

type ToolType = 'All' | 'Assistant' | 'Vault' | 'Workflow';

const MOCK_HISTORY = [
  { id: 'h1', title: 'AKS Causation Standard Analysis', tool: 'Assistant' as const, date: '2h ago', href: '/app/assistant/thread-demo-001' },
  { id: 'h2', title: 'NDA Review — TechCorp Agreement', tool: 'Vault' as const, date: 'Yesterday', href: '/app/vault' },
  { id: 'h3', title: 'M&A Due Diligence Report', tool: 'Workflow' as const, date: '3 days ago', href: '/app/workflows' },
  { id: 'h4', title: 'Corporate Restructuring Memo Draft', tool: 'Assistant' as const, date: '3 days ago', href: '/app/assistant' },
  { id: 'h5', title: 'Patent License Agreement Analysis', tool: 'Vault' as const, date: '5 days ago', href: '/app/vault' },
  { id: 'h6', title: 'Regulatory Compliance Check', tool: 'Workflow' as const, date: '5 days ago', href: '/app/workflows' },
  { id: 'h7', title: 'Employment Law Research — CA', tool: 'Assistant' as const, date: '6 days ago', href: '/app/assistant' },
  { id: 'h8', title: 'GDPR Data Processing Assessment', tool: 'Vault' as const, date: '7 days ago', href: '/app/vault' },
];

const TOOL_COLORS: Record<string, string> = {
  Assistant: 'bg-violet-100 text-violet-700',
  Vault: 'bg-sky-100 text-sky-700',
  Workflow: 'bg-amber-100 text-amber-700',
};

export default function HistoryPage() {
  const [filter, setFilter] = useState<ToolType>('All');

  const filtered = filter === 'All'
    ? MOCK_HISTORY
    : MOCK_HISTORY.filter((item) => item.tool === filter);

  return (
    <div className="px-6 py-8 lg:px-12">
      <h1 className="font-serif text-[24px] text-[#1A1A18]">History</h1>

      {/* Filter bar */}
      <div className="mt-6 flex gap-1 rounded-lg bg-[#F0EFE9] p-1 w-fit">
        {(['All', 'Assistant', 'Vault', 'Workflow'] as ToolType[]).map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`rounded-md px-4 py-1.5 text-[13px] font-medium transition-colors ${
              filter === t ? 'bg-white text-[#1A1A18] shadow-sm' : 'text-[#6B6A67] hover:text-[#1A1A18]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="mt-6 overflow-hidden rounded-xl border border-[#E8E7E3] bg-white">
        <div className="grid grid-cols-[1fr_100px_120px_80px] gap-4 border-b border-[#E8E7E3] px-5 py-2.5 text-[11px] font-medium uppercase tracking-wider text-[#9B9A97]">
          <span>Title</span><span>Tool</span><span>Date</span><span>Actions</span>
        </div>
        {filtered.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.03 }}
            className="grid grid-cols-[1fr_100px_120px_80px] items-center gap-4 border-b border-[#E8E7E3] px-5 py-3 last:border-0 hover:bg-[#F5F4F0]"
          >
            <Link href={item.href} className="truncate text-[14px] text-[#1A1A18] hover:underline">
              {item.title}
            </Link>
            <span className={`inline-flex w-fit rounded-full px-2.5 py-0.5 text-[11px] font-medium ${TOOL_COLORS[item.tool]}`}>
              {item.tool}
            </span>
            <span className="text-[12px] text-[#9B9A97]">{item.date}</span>
            <div className="flex items-center gap-1">
              <Link href={item.href} className="rounded-md p-1.5 text-[#9B9A97] hover:bg-[#F0EFE9] hover:text-[#1A1A18]" aria-label="Open">
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
              <button className="rounded-md p-1.5 text-[#9B9A97] hover:bg-red-50 hover:text-red-600" aria-label="Delete">
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
