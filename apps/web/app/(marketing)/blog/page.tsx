'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const POSTS = [
  { category: 'Product', date: 'May 6, 2026', title: 'Introducing LexisAI Agents: AI That Works End-to-End', excerpt: 'Our new Workflow Agents bring autonomous multi-step reasoning to legal work, handling entire processes from intake to output.' },
  { category: 'Engineering', date: 'Apr 22, 2026', title: 'How LexisAI Rebuilds Its Design System From the Ground Up', excerpt: 'A deep dive into our engineering journey migrating to a component-driven architecture with a unified token system.' },
  { category: 'Engineering', date: 'Apr 10, 2026', title: 'Enterprise-Grade RAG Systems for Legal AI', excerpt: 'Technical exploration of our retrieval-augmented generation pipeline — from chunking strategies to hybrid search.' },
  { category: 'Product', date: 'Mar 28, 2026', title: 'A More Unified LexisAI Experience', excerpt: 'How we brought Assistant, Vault, and Workflows together into a single cohesive workspace.' },
  { category: 'Company', date: 'Mar 15, 2026', title: 'Top 5 Product Releases of 2025', excerpt: 'A retrospective on the most impactful features we shipped last year and what they mean for the future.' },
  { category: 'Product', date: 'Mar 1, 2026', title: 'The Brief: May 2026 Product Updates', excerpt: 'Monthly roundup of new features, improvements, and fixes across the LexisAI platform.' },
];

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#F5F4F0] px-6 pb-12 pt-32 lg:px-20">
        <div className="mx-auto max-w-[1400px]">
          <h1 className="font-serif text-[48px] text-[#1A1A18]">Blog</h1>
          <p className="mt-2 text-[16px] text-[#6B6A67]">
            Product updates, engineering insights, and company news
          </p>
        </div>
      </section>

      {/* Posts grid */}
      <section className="bg-[#F5F4F0] px-6 pb-24 lg:px-20">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {POSTS.map((post, i) => (
              <motion.article
                key={post.title}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group rounded-2xl bg-white p-8 transition-shadow hover:shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-[#F0EFE9] px-3 py-1 text-[11px] font-medium text-[#1A1A18]">
                    {post.category}
                  </span>
                  <span className="text-[12px] text-[#9B9A97]">{post.date}</span>
                </div>
                <h3 className="mt-4 text-[18px] font-semibold leading-tight text-[#1A1A18] group-hover:underline">
                  {post.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#6B6A67]">{post.excerpt}</p>
                <Link href="#" className="mt-4 inline-block text-[13px] font-medium text-[#1A1A18] hover:underline">
                  Read more →
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
