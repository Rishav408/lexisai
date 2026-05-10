'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Shield, CheckCircle, ArrowRight } from 'lucide-react';
import { LogoMarquee } from '@/components/shared/LogoMarquee';
import { AnimatedCounter } from '@/components/shared/AnimatedCounter';

// ─── Animated rotating text ────────────────────────────
const ROTATING_ITEMS = [
  'Legal Research',
  'Deal Management',
  'Due Diligence',
  'Fund Formation',
  'Contract Analysis',
  'Complex Workflows',
  'Document Storage',
];

function RotatingText() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % ROTATING_ITEMS.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-[52px] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -30, opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="absolute left-0 font-serif text-[40px] text-white lg:text-[48px]"
        >
          {ROTATING_ITEMS[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

// ─── Data ──────────────────────────────────────────────
const LOGOS = [
  'A&O SHEARMAN', 'Gleiss Lutz', 'CMS', 'Cuatrecasas', 'Thompson Hine',
  'MERCK', 'Comcast', 'DENTONS', 'BakerHostetler', 'P&G',
  'KKR', 'Reed Smith', 'PwC', "O'Melveny", 'Bridgewater', 'Macfarlanes',
];

const TESTIMONIALS = [
  {
    quote: 'The legal industry is evolving rapidly, and AI is essential to keep pace with growing complexity. LexisAI has transformed how we work.',
    name: 'Dr. Claudia Junker',
    title: 'General Counsel',
    company: 'Deutsche Telekom AG',
    initials: 'CJ',
  },
  {
    quote: 'What we have seen with LexisAI is by far the most successful firm technology adoption story I have ever been a part of.',
    name: 'Rich Robbins',
    title: 'Director of Applied AI',
    company: 'Reed Smith',
    initials: 'RR',
  },
  {
    quote: 'LexisAI has become part of our routine. Having a partner like LexisAI at this stage is a real game-changer.',
    name: 'Marie-Cécile Martin',
    title: 'Head of Legal Operations',
    company: 'Syngenta Group',
    initials: 'MM',
  },
];

const CERTS = [
  { name: 'SOC2 II', icon: Shield },
  { name: 'CCPA', icon: CheckCircle },
  { name: 'ISO 27001', icon: Shield },
  { name: 'GDPR', icon: CheckCircle },
];

// ─── Page ──────────────────────────────────────────────
export default function HomePage() {
  return (
    <>
      {/* ──── HERO ────────────────────────────────── */}
      <section className="relative flex min-h-screen items-end overflow-hidden noise-bg">
        {/* Background gradient */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #1A1A18 0%, #2D2C29 30%, #1F1E1B 60%, #1A1A18 100%)',
          }}
        />

        <div className="relative z-10 w-full px-6 pb-20 pt-32 lg:px-20 lg:pb-24">
          <div className="mx-auto max-w-[1400px]">
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="font-serif text-[48px] font-normal leading-[1.05] text-white sm:text-[64px] lg:text-[80px]"
              style={{ maxWidth: '640px' }}
            >
              Practice
              <br />
              Made Perfect
            </motion.h1>

            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
              className="mt-6 max-w-[480px] text-[16px] leading-relaxed text-white/80"
            >
              Today&apos;s top law firms and in-house legal teams trust LexisAI
              to elevate their craft and navigate complexity.
            </motion.p>

            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}
              className="mt-10"
            >
              <Link
                href="/app/dashboard"
                className="inline-block border border-white/60 px-8 py-3 text-[14px] font-medium text-white transition-colors hover:bg-white hover:text-[#1A1A18]"
              >
                Dashboard
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ──── LOGO MARQUEE ────────────────────────── */}
      <section className="flex h-20 items-center bg-[#F5F4F0] px-6 lg:px-20">
        <div className="mx-auto flex w-full max-w-[1400px] items-center">
          <div className="flex-1 overflow-hidden">
            <LogoMarquee items={LOGOS} speed={40} />
          </div>
          <Link
            href="/platform"
            className="ml-8 flex-shrink-0 text-[14px] text-[#1A1A18] hover:underline"
          >
            Our Customers <ArrowRight className="ml-1 inline h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* ──── PLATFORM INTRO (dark) ───────────────── */}
      <section className="bg-[#1A1A18] px-6 py-24 lg:px-20 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-2">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#9B9A97]">
              THE PLATFORM
            </p>
            <h2 className="mt-4 max-w-[480px] font-serif text-[36px] leading-[1.1] text-white lg:text-[48px]">
              AI designed for legal and professional services.
            </h2>
            <p className="mt-6 max-w-[420px] text-[16px] leading-relaxed text-white/70">
              Advance your expertise on a secure platform that lets you focus on high-value work.
            </p>
            <Link
              href="/platform"
              className="mt-8 inline-block text-[14px] text-white underline underline-offset-4 hover:text-white/80"
            >
              Explore Platform →
            </Link>
          </div>

          <div>
            <p className="text-[14px] text-[#9B9A97]">The top legal teams use LexisAI for</p>
            <div className="mt-4">
              <RotatingText />
            </div>
          </div>
        </div>
      </section>

      {/* ──── TESTIMONIALS ────────────────────────── */}
      <section className="bg-[#F5F4F0] px-6 py-24 lg:px-20 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="rounded-2xl bg-white p-10"
              >
                <span className="text-[48px] leading-none text-[#E8E7E3]">&ldquo;</span>
                <p className="mt-2 text-[16px] leading-[1.7] text-[#1A1A18]">{t.quote}</p>
                <div className="mt-8 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F0EFE9] text-[13px] font-semibold text-[#1A1A18]">
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-[14px] font-medium text-[#1A1A18]">{t.name}</p>
                    <p className="text-[12px] text-[#6B6A67]">
                      {t.title}, {t.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ──── STATS (dark) ────────────────────────── */}
      <section className="bg-[#1A1A18] px-6 py-24 lg:px-20">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-8 lg:grid-cols-4">
          {[
            { end: 20, suffix: '+', label: 'Average hours saved per month' },
            { end: 100000, suffix: '+', label: 'Professionals using LexisAI' },
            { end: 1000, suffix: '+', label: 'Law firms and in-house legal teams' },
            { end: 60, suffix: '+', label: 'AmLaw 100 firms' },
          ].map((stat) => (
            <div key={stat.label} className="text-center lg:text-left">
              <AnimatedCounter
                end={stat.end}
                suffix={stat.suffix}
                className="font-serif text-[48px] text-white lg:text-[64px]"
                duration={2000}
              />
              <p className="mt-2 text-[14px] tracking-wide text-[#9B9A97]">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ──── SECURITY ────────────────────────────── */}
      <section className="bg-[#F5F4F0] px-6 py-24 lg:px-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] text-center">
          <h2 className="font-serif text-[32px] text-[#1A1A18] lg:text-[40px]">
            Enterprise-grade security and controls
          </h2>
          <p className="mx-auto mt-4 max-w-[640px] text-[16px] leading-relaxed text-[#6B6A67]">
            LexisAI meets the highest industry standards for security and compliance.
            We include all default controls that enterprise teams expect: SAML SSO,
            audit logs, IP allow-listing, data lifecycle management, and more.
          </p>
          <Link
            href="/platform"
            className="mt-6 inline-block text-[14px] font-medium text-[#1A1A18] hover:underline"
          >
            More About Security →
          </Link>

          <div className="mt-12 flex flex-wrap justify-center gap-6">
            {CERTS.map((cert) => (
              <motion.div
                key={cert.name}
                whileInView={{ y: 0, opacity: 1 }}
                initial={{ y: 10, opacity: 0 }}
                viewport={{ once: true }}
                className="flex h-[120px] w-[120px] flex-col items-center justify-center rounded-xl bg-white"
              >
                <cert.icon className="h-8 w-8 text-[#1A1A18]" />
                <p className="mt-2 text-[13px] font-semibold text-[#1A1A18]">{cert.name}</p>
                <Link href="/platform" className="mt-1 text-[11px] text-[#6B6A67] hover:underline">
                  Details →
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ──── FINAL CTA ───────────────────────────── */}
      <section className="bg-[#1A1A18] px-6 py-24 text-center lg:px-20 lg:py-32">
        <div className="mx-auto max-w-[640px]">
          <h2 className="font-serif text-[36px] text-white lg:text-[48px]">
            Unlock Professional Class AI for Your Firm
          </h2>
          <Link
            href="/app/dashboard"
            className="mt-10 inline-block border border-white/60 px-8 py-3 text-[14px] font-medium text-white transition-colors hover:bg-white hover:text-[#1A1A18]"
          >
            Dashboard
          </Link>
        </div>
      </section>
    </>
  );
}
