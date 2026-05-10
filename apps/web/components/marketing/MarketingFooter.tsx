import Link from 'next/link';
import { Twitter, Linkedin, Youtube } from 'lucide-react';

const FOOTER_COLS = [
  {
    title: 'PLATFORM',
    links: [
      { label: 'Assistant', href: '/platform#assistant' },
      { label: 'Vault', href: '/platform#vault' },
      { label: 'Knowledge', href: '/platform#knowledge' },
      { label: 'Workflow Agents', href: '/platform#workflows' },
      { label: 'Ecosystem', href: '/platform#ecosystem' },
      { label: 'Partnerships', href: '/platform' },
    ],
  },
  {
    title: 'SOLUTIONS',
    links: [
      { label: 'Innovation', href: '/platform' },
      { label: 'In-House', href: '/platform' },
      { label: 'Transactional', href: '/platform' },
      { label: 'Litigation', href: '/platform' },
      { label: 'Mid-Sized Firms', href: '/platform' },
      { label: 'Collaboration', href: '/platform' },
    ],
  },
  {
    title: 'ABOUT',
    links: [
      { label: 'Customers', href: '/platform' },
      { label: 'Security', href: '/platform' },
      { label: 'Company', href: '/platform' },
      { label: 'Newsroom', href: '/blog' },
      { label: 'Careers', href: '/platform' },
      { label: 'Law Schools', href: '/platform' },
    ],
  },
  {
    title: 'RESOURCES',
    links: [
      { label: 'Blog', href: '/blog' },
      { label: 'Resources Hub', href: '/blog' },
      { label: 'LexisAI Academy', href: '/blog' },
      { label: 'Help Center', href: '/blog' },
      { label: 'Legal', href: '/platform' },
      { label: 'Privacy Policy', href: '/platform' },
      { label: 'Press Kit', href: '/blog' },
    ],
  },
];

export function MarketingFooter() {
  return (
    <footer className="bg-[#1A1A18] px-6 pb-10 pt-20 lg:px-20">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="font-serif text-[20px] text-white">
              LexisAI
            </Link>
            <p className="mt-4 text-[12px] text-[#6B6A67]">
              AI designed for legal and professional services.
            </p>
          </div>

          {/* Link columns */}
          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <h4 className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#9B9A97]">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[14px] text-[#9B9A97] transition-colors duration-150 hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="mt-16 border-t border-[#2D2C29]" />

        {/* Bottom row */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-[12px] text-[#6B6A67]">
            Copyright © {new Date().getFullYear()} LexisAI Corporation. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <span className="text-[12px] text-[#6B6A67]">Follow us</span>
            <a href="#" className="text-white/70 transition-colors hover:text-white" aria-label="X (Twitter)">
              <Twitter className="h-4 w-4" />
            </a>
            <a href="#" className="text-white/70 transition-colors hover:text-white" aria-label="LinkedIn">
              <Linkedin className="h-4 w-4" />
            </a>
            <a href="#" className="text-white/70 transition-colors hover:text-white" aria-label="YouTube">
              <Youtube className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
