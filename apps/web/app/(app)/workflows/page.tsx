'use client';

import { motion } from 'framer-motion';
import { Zap, Search, Play, Pencil } from 'lucide-react';
import { useState } from 'react';

const PREBUILT = [
  { id: 'w1', name: 'Contract Review', desc: 'Extract clauses, flag risks, suggest redlines' },
  { id: 'w2', name: 'NDA Review', desc: 'Key term extraction and deviation analysis' },
  { id: 'w3', name: 'Due Diligence Report', desc: 'Multi-doc analysis across data rooms' },
  { id: 'w4', name: 'Translate Document', desc: 'Multilingual legal translation' },
  { id: 'w5', name: 'Proofread for Grammar', desc: 'Legal document proofreading' },
  { id: 'w6', name: 'Transcribe Audio', desc: 'Meeting and deposition transcription' },
];

const MY_WORKFLOWS = [
  { id: 'mw1', name: 'Partner Memo Generator', desc: 'Generates partner-ready memos from raw notes' },
  { id: 'mw2', name: 'Client Intake Form', desc: 'Auto-fill intake forms from email threads' },
];

export default function WorkflowsPage() {
  const [activeTab, setActiveTab] = useState<'prebuilt' | 'my'>('prebuilt');
  const workflows = activeTab === 'prebuilt' ? PREBUILT : MY_WORKFLOWS;

  return (
    <div className="px-6 py-8 lg:px-12">
      <p className="text-[12px] text-[#9B9A97]">Workflows</p>
      <h1 className="mt-1 font-serif text-[24px] text-[#1A1A18]">Workflow Agents</h1>

      {/* Tabs */}
      <div className="mt-6 flex gap-1 rounded-lg bg-[#F0EFE9] p-1 w-fit">
        <button
          onClick={() => setActiveTab('prebuilt')}
          className={`rounded-md px-4 py-1.5 text-[13px] font-medium transition-colors ${
            activeTab === 'prebuilt' ? 'bg-white text-[#1A1A18] shadow-sm' : 'text-[#6B6A67] hover:text-[#1A1A18]'
          }`}
        >
          Pre-built
        </button>
        <button
          onClick={() => setActiveTab('my')}
          className={`rounded-md px-4 py-1.5 text-[13px] font-medium transition-colors ${
            activeTab === 'my' ? 'bg-white text-[#1A1A18] shadow-sm' : 'text-[#6B6A67] hover:text-[#1A1A18]'
          }`}
        >
          My Workflows
        </button>
      </div>

      {/* Search */}
      <div className="relative mt-4">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9B9A97]" />
        <input
          type="text"
          placeholder="Search workflows..."
          className="w-full rounded-lg border border-[#E8E7E3] bg-white py-2.5 pl-10 pr-4 text-[14px] placeholder:text-[#9B9A97] focus:outline-none focus:ring-2 focus:ring-[#1A1A18]"
        />
      </div>

      {/* Workflow cards */}
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {workflows.map((wf, i) => (
          <motion.div
            key={wf.id}
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.06 }}
            className="rounded-xl border border-[#E8E7E3] bg-white p-6"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <Zap className="mt-0.5 h-5 w-5 text-[#1A1A18]" />
                <div>
                  <h3 className="text-[15px] font-semibold text-[#1A1A18]">{wf.name}</h3>
                  <p className="mt-1 text-[13px] text-[#6B6A67]">{wf.desc}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="rounded-md p-1.5 text-[#9B9A97] hover:bg-[#F5F4F0] hover:text-[#1A1A18]" aria-label="Edit">
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button className="flex items-center gap-1.5 rounded-lg bg-[#1A1A18] px-3 py-1.5 text-[12px] font-medium text-white hover:bg-[#2D2C29]">
                  <Play className="h-3 w-3" /> Run
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
