import type { Metadata } from 'next';
import { inter, lora } from '@/lib/fonts';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'LexisAI — AI for Legal Professionals',
    template: '%s | LexisAI',
  },
  description:
    'LexisAI is the leading AI platform for law firms and legal teams. Analyze contracts, research case law, and automate legal workflows with enterprise-grade security.',
  keywords: ['legal AI', 'law firm AI', 'contract analysis', 'legal research', 'AI assistant'],
  openGraph: {
    title: 'LexisAI — Practice Made Perfect',
    description: 'AI designed for legal and professional services.',
    url: 'https://lexisai.com',
    siteName: 'LexisAI',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${lora.variable}`}>
      <body
        className="min-h-screen antialiased"
        style={{ backgroundColor: '#F5F4F0', fontFamily: 'var(--font-inter), system-ui, sans-serif' }}
      >
        {children}
      </body>
    </html>
  );
}
