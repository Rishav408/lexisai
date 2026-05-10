'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Bot, Database, Search, Zap, Smartphone, Globe } from 'lucide-react';

const FEATURES = [
  { icon: Bot, name: 'Assistant', desc: 'Ask questions, analyze documents, and draft legal content with AI that understands legal reasoning and precedent.', href: '#assistant' },
  { icon: Database, name: 'Vault', desc: 'Securely upload, organize, and perform bulk analysis across your legal document repositories.', href: '#vault' },
  { icon: Search, name: 'Knowledge', desc: 'Research complex legal, regulatory, and tax questions with deep knowledge retrieval.', href: '#knowledge' },
  { icon: Zap, name: 'Workflow Agents', desc: 'Run pre-built agents for contract review, due diligence, and NDA analysis — or build your own.', href: '#workflows' },
  { icon: Smartphone, name: 'LexisAI Mobile', desc: 'Stay productive on the go with mobile-optimized access to your workspace.', href: '#mobile' },
  { icon: Globe, name: 'Ecosystem', desc: 'Integrate LexisAI with the tools you already use — Microsoft 365, Google Workspace, and more.', href: '#ecosystem' },
];

export default function PlatformPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[50vh] items-end overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A1A18] via-[#2D2C29] to-[#1A1A18]" />
        <div className="relative z-10 w-full px-6 pb-16 pt-32 lg:px-20">
          <div className="mx-auto max-w-[1400px]">
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#9B9A97]"
            >
              THE PLATFORM
            </motion.p>
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="mt-4 max-w-[640px] font-serif text-[48px] leading-[1.05] text-white lg:text-[64px]"
            >
              The LexisAI Platform
            </motion.h1>
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mt-4 max-w-[480px] text-[16px] text-white/70"
            >
              A unified AI workspace for every legal task
            </motion.p>
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section className="bg-[#F5F4F0] px-6 py-24 lg:px-20">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature, i) => (
              <motion.div
                key={feature.name}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl bg-white p-8 transition-shadow hover:shadow-lg"
              >
                <feature.icon className="h-8 w-8 text-[#1A1A18]" />
                <h3 className="mt-4 text-[18px] font-semibold text-[#1A1A18]">{feature.name}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#6B6A67]">{feature.desc}</p>
                <Link
                  href={feature.href}
                  className="mt-4 inline-block text-[13px] font-medium text-[#1A1A18] hover:underline"
                >
                  Learn more →
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
