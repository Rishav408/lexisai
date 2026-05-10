'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';

const NAV_LINKS = [
  {
    label: 'Platform',
    hasDropdown: true,
    items: [
      { title: 'Overview', desc: 'A unified view of how LexisAI products work together', href: '/platform' },
      { title: 'Assistant', desc: 'Ask questions, analyze documents, draft faster', href: '/platform#assistant' },
      { title: 'Vault', desc: 'Securely store, organize, and bulk-analyze legal documents', href: '/platform#vault' },
      { title: 'Knowledge', desc: 'Research complex legal, regulatory, and tax questions', href: '/platform#knowledge' },
      { title: 'Workflow Agents', desc: 'Run pre-built agents or build your own', href: '/platform#workflows' },
      { title: 'LexisAI Mobile', desc: 'Get up to speed from anywhere', href: '/platform#mobile' },
      { title: 'Ecosystem', desc: 'Access LexisAI where you already work', href: '/platform#ecosystem' },
    ],
  },
  {
    label: 'Solutions',
    hasDropdown: true,
    items: [
      { title: 'Innovation', desc: 'Scale expertise and impact firmwide', href: '/platform' },
      { title: 'In-House', desc: 'Streamline work and shift focus to strategy', href: '/platform' },
      { title: 'Transactional', desc: 'Accelerate due diligence and contract analysis', href: '/platform' },
      { title: 'Litigation', desc: 'Reduce manual effort, prioritize strategy', href: '/platform' },
      { title: 'Mid-Sized Firms', desc: 'Drive outsize impact with lean team tools', href: '/platform' },
      { title: 'Collaboration', desc: 'Work across organizations in shared spaces', href: '/platform' },
    ],
  },
  { label: 'Customers', href: '/platform', hasDropdown: false },
  { label: 'Security', href: '/platform', hasDropdown: false },
  {
    label: 'Resources',
    hasDropdown: true,
    items: [
      { title: 'Blog', desc: 'Product updates and insights', href: '/blog' },
      { title: 'Resources Hub', desc: 'Videos, webinars, guides, and reports', href: '/blog' },
      { title: 'Press Kit', desc: 'Brand resources', href: '/blog' },
      { title: 'ROI Calculator', desc: "See LexisAI's impact on your firm", href: '/blog' },
      { title: 'LexisAI Academy', desc: 'On-demand training and expert workflows', href: '/blog' },
    ],
  },
  {
    label: 'About',
    hasDropdown: true,
    items: [
      { title: 'Company', desc: 'About LexisAI, leadership, and careers', href: '/platform' },
      { title: 'Newsroom', desc: 'Press releases and announcements', href: '/blog' },
    ],
  },
];

export function MarketingNav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F5F4F0]/95 backdrop-blur-xl border-b border-[#E8E7E3]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between px-6 lg:px-20">
          {/* Logo */}
          <Link href="/" className={`font-serif text-[22px] font-normal tracking-tight transition-colors ${scrolled ? 'text-[#1A1A18]' : 'text-white'}`}>
            LexisAI
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => link.hasDropdown && setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {link.hasDropdown ? (
                  <button
                    className={`flex items-center gap-1 px-3 py-2 text-[14px] transition-opacity hover:opacity-70 ${
                      scrolled ? 'text-[#1A1A18]' : 'text-white'
                    }`}
                  >
                    {link.label}
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <Link
                    href={link.href ?? '/'}
                    className={`px-3 py-2 text-[14px] transition-opacity hover:opacity-70 ${
                      scrolled ? 'text-[#1A1A18]' : 'text-white'
                    }`}
                  >
                    {link.label}
                  </Link>
                )}

                {/* Dropdown */}
                <AnimatePresence>
                  {link.hasDropdown && activeDropdown === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 top-full mt-1 w-[320px] rounded-xl border border-[#E8E7E3] bg-white p-2 shadow-xl"
                    >
                      {link.items?.map((item) => (
                        <Link
                          key={item.title}
                          href={item.href}
                          className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-[#F5F4F0]"
                        >
                          <div className="text-[14px] font-medium text-[#1A1A18]">{item.title}</div>
                          <div className="mt-0.5 text-[12px] text-[#6B6A67]">{item.desc}</div>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Right buttons */}
          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/login"
              className={`rounded-full border px-5 py-2 text-[14px] font-medium transition-colors ${
                scrolled
                  ? 'border-[#1A1A18] text-[#1A1A18] hover:bg-[#1A1A18] hover:text-white'
                  : 'border-white/60 text-white hover:bg-white hover:text-[#1A1A18]'
              }`}
            >
              Login
            </Link>
            <Link
              href="/app/dashboard"
              className={`rounded-full px-5 py-2 text-[14px] font-medium transition-colors ${
                scrolled
                  ? 'bg-[#1A1A18] text-white hover:bg-[#2D2C29]'
                  : 'bg-white text-[#1A1A18] hover:bg-white/90'
              }`}
            >
              Dashboard
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 transition-colors ${scrolled ? 'text-[#1A1A18]' : 'text-white'}`}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-white lg:hidden"
          >
            <div className="flex h-16 items-center justify-between px-6">
              <Link href="/" className="font-serif text-[22px] text-[#1A1A18]">LexisAI</Link>
              <button onClick={() => setMobileOpen(false)} className="p-2 text-[#1A1A18]" aria-label="Close menu">
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="overflow-y-auto px-6 pb-8">
              {NAV_LINKS.map((link) => (
                <div key={link.label} className="border-b border-[#E8E7E3]">
                  {link.hasDropdown ? (
                    <details className="group">
                      <summary className="flex cursor-pointer items-center justify-between py-4 text-[16px] font-medium text-[#1A1A18]">
                        {link.label}
                        <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                      </summary>
                      <div className="pb-4 pl-4">
                        {link.items?.map((item) => (
                          <Link
                            key={item.title}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className="block py-2 text-[14px] text-[#6B6A67] hover:text-[#1A1A18]"
                          >
                            {item.title}
                          </Link>
                        ))}
                      </div>
                    </details>
                  ) : (
                    <Link
                      href={link.href ?? '/'}
                      onClick={() => setMobileOpen(false)}
                      className="block py-4 text-[16px] font-medium text-[#1A1A18]"
                    >
                      {link.label}
                    </Link>
                  )}
                </div>
              ))}

              <div className="mt-8 flex flex-col gap-3">
                <Link
                  href="/login"
                  className="rounded-full border border-[#1A1A18] px-6 py-3 text-center text-[14px] font-medium text-[#1A1A18]"
                >
                  Login
                </Link>
                <Link
                  href="/app/dashboard"
                  className="rounded-full bg-[#1A1A18] px-6 py-3 text-center text-[14px] font-medium text-white"
                >
                  Dashboard
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
