'use client';

import { BookOpen, Search } from 'lucide-react';
import { motion } from 'framer-motion';

const LIBRARY_ITEMS = [
  { title: 'Contract Clause Library', desc: '120+ standard clause templates across NDA, SLA, MSA', count: '120 items' },
  { title: 'Legal Memo Templates', desc: 'Partner memo, client brief, and advisory letter templates', count: '24 items' },
  { title: 'Compliance Checklists', desc: 'GDPR, SOX, HIPAA compliance verification checklists', count: '18 items' },
  { title: 'Regulatory Updates', desc: 'Latest regulatory changes and their implications', count: '45 items' },
];

export default function LibraryPage() {
  return (
    <div className="px-6 py-8 lg:px-12">
      <p className="text-[12px] text-[#9B9A97]">Library</p>
      <h1 className="mt-1 font-serif text-[24px] text-[#1A1A18]">Knowledge Library</h1>

      <div className="relative mt-6">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9B9A97]" />
        <input
          type="text"
          placeholder="Search library..."
          className="w-full rounded-lg border border-[#E8E7E3] bg-white py-2.5 pl-10 pr-4 text-[14px] placeholder:text-[#9B9A97] focus:outline-none focus:ring-2 focus:ring-[#1A1A18]"
        />
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {LIBRARY_ITEMS.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.08 }}
            className="group rounded-xl border border-[#E8E7E3] bg-white p-6 transition-shadow hover:shadow-md cursor-pointer"
          >
            <BookOpen className="h-5 w-5 text-[#1A1A18]" />
            <h3 className="mt-3 text-[15px] font-semibold text-[#1A1A18] group-hover:underline">{item.title}</h3>
            <p className="mt-1 text-[13px] text-[#6B6A67]">{item.desc}</p>
            <p className="mt-3 text-[12px] text-[#9B9A97]">{item.count}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
