'use client';

import { motion } from 'framer-motion';
import { AnimatedCounter } from '@/components/shared/AnimatedCounter';

const CLIENTS = [
  'A&O SHEARMAN', 'Gleiss Lutz', 'CMS', 'Cuatrecasas', 'Thompson Hine',
  'MERCK', 'Comcast', 'DENTONS', 'BakerHostetler', 'P&G',
  'KKR', 'Reed Smith', 'PwC', "O'Melveny", 'Bridgewater', 'Macfarlanes',
];

const CASE_STUDIES = [
  { quote: 'LexisAI reduced our document review time by 70%, allowing our team to focus on strategic advisory work.', customer: 'A&O Shearman', person: 'Managing Partner', href: '#' },
  { quote: 'The AI assistant has become indispensable for our transactional practice. Deal turnaround times dropped significantly.', customer: 'Reed Smith', person: 'Head of M&A', href: '#' },
  { quote: 'LexisAI\'s Vault feature transformed how we handle due diligence across multiple jurisdictions simultaneously.', customer: 'CMS', person: 'Innovation Director', href: '#' },
];

export default function CustomersPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[50vh] items-end overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A1A18] via-[#2D2C29] to-[#1A1A18]" />
        <div className="relative z-10 w-full px-6 pb-16 pt-32 lg:px-20">
          <div className="mx-auto max-w-[1400px]">
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="max-w-[640px] font-serif text-[48px] leading-[1.05] text-white lg:text-[64px]"
            >
              Our Customers
            </motion.h1>
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.15 }}
              className="mt-4 max-w-[480px] text-[16px] text-white/70"
            >
              Trusted by the world&apos;s leading law firms and legal teams
            </motion.p>
          </div>
        </div>
      </section>

      {/* Client logos grid */}
      <section className="bg-[#F5F4F0] px-6 py-20 lg:px-20">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {CLIENTS.map((name, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex h-16 items-center justify-center rounded-xl bg-white text-[14px] font-semibold text-[#1A1A18]/40"
                style={{
                  fontWeight: name === name.toUpperCase() ? 700 : 500,
                  letterSpacing: name === name.toUpperCase() ? '0.08em' : '0',
                }}
              >
                {name}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case studies */}
      <section className="bg-[#F5F4F0] px-6 pb-24 lg:px-20">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="font-serif text-[32px] text-[#1A1A18]">Customer Stories</h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {CASE_STUDIES.map((cs, i) => (
              <motion.div
                key={cs.customer}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl bg-white p-8"
              >
                <span className="text-[36px] text-[#E8E7E3]">&ldquo;</span>
                <p className="text-[15px] leading-[1.7] text-[#1A1A18]">{cs.quote}</p>
                <p className="mt-4 text-[13px] font-medium text-[#1A1A18]">{cs.customer}</p>
                <p className="text-[12px] text-[#6B6A67]">{cs.person}</p>
                <a href={cs.href} className="mt-3 inline-block text-[13px] text-[#1A1A18] hover:underline">
                  Customer Story →
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#1A1A18] px-6 py-20 lg:px-20">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-8 lg:grid-cols-4">
          {[
            { end: 20, suffix: '+', label: 'Average hours saved per month' },
            { end: 100000, suffix: '+', label: 'Professionals using LexisAI' },
            { end: 1000, suffix: '+', label: 'Law firms and in-house legal teams' },
            { end: 60, suffix: '+', label: 'AmLaw 100 firms' },
          ].map((stat) => (
            <div key={stat.label} className="text-center lg:text-left">
              <AnimatedCounter end={stat.end} suffix={stat.suffix} className="font-serif text-[48px] text-white lg:text-[64px]" />
              <p className="mt-2 text-[14px] text-[#9B9A97]">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
