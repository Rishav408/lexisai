'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Bot, Database, Zap, ArrowRight, Clock } from 'lucide-react';

const QUICK_ACTIONS = [
  { icon: Bot, title: 'New Assistant Thread', desc: 'Ask questions, draft documents', href: '/app/assistant', color: 'bg-violet-50' },
  { icon: Database, title: 'Open Vault', desc: 'Analyze your documents', href: '/app/vault', color: 'bg-sky-50' },
  { icon: Zap, title: 'Run a Workflow', desc: 'Automate multi-step tasks', href: '/app/workflows', color: 'bg-amber-50' },
];

const RECENT_THREADS = [
  { title: 'AKS Causation Standard Analysis', tool: 'Assistant', toolColor: 'bg-violet-100 text-violet-700', date: '2h ago', href: '/app/assistant/thread-demo-001' },
  { title: 'NDA Review — TechCorp Agreement', tool: 'Vault', toolColor: 'bg-sky-100 text-sky-700', date: 'Yesterday', href: '/app/vault' },
  { title: 'M&A Due Diligence Report', tool: 'Workflow', toolColor: 'bg-amber-100 text-amber-700', date: '3 days ago', href: '/app/workflows' },
  { title: 'Corporate Restructuring Memo', tool: 'Assistant', toolColor: 'bg-violet-100 text-violet-700', date: '5 days ago', href: '/app/assistant' },
];

export default function DashboardPage() {
  return (
    <div className="px-6 py-8 lg:px-12">
      {/* Breadcrumb */}
      <p className="text-[12px] text-[#9B9A97]">Home</p>

      {/* Welcome */}
      <h1 className="mt-2 font-serif text-[28px] text-[#1A1A18]">Good morning, Demo User</h1>
      <p className="mt-1 text-[14px] text-[#6B6A67]">What would you like to work on today?</p>

      {/* Quick actions */}
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {QUICK_ACTIONS.map((action, i) => (
          <motion.div
            key={action.title}
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            <Link
              href={action.href}
              className="group block rounded-xl border border-[#E8E7E3] bg-white p-6 transition-shadow hover:shadow-md"
            >
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${action.color}`}>
                <action.icon className="h-5 w-5 text-[#1A1A18]" />
              </div>
              <h3 className="mt-4 text-[16px] font-semibold text-[#1A1A18] group-hover:underline">
                {action.title}
              </h3>
              <p className="mt-1 text-[13px] text-[#6B6A67]">{action.desc}</p>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Recent threads */}
      <div className="mt-12">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-[16px] font-semibold text-[#1A1A18]">
            <Clock className="h-4 w-4 text-[#6B6A67]" />
            Recent Threads
          </h2>
          <Link href="/app/history" className="text-[13px] text-[#6B6A67] hover:text-[#1A1A18]">
            View all →
          </Link>
        </div>

        <div className="mt-4 overflow-hidden rounded-xl border border-[#E8E7E3] bg-white">
          {RECENT_THREADS.map((thread, i) => (
            <Link
              key={thread.title}
              href={thread.href}
              className={`flex items-center justify-between px-5 py-3.5 transition-colors hover:bg-[#F5F4F0] ${
                i < RECENT_THREADS.length - 1 ? 'border-b border-[#E8E7E3]' : ''
              }`}
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="truncate text-[14px] text-[#1A1A18]">{thread.title}</span>
                <span className={`flex-shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${thread.toolColor}`}>
                  {thread.tool}
                </span>
              </div>
              <div className="flex items-center gap-4 flex-shrink-0">
                <span className="text-[12px] text-[#9B9A97]">{thread.date}</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#9B9A97]" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
