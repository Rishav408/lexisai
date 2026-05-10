'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Shield, CheckCircle, Lock, Eye, Server, Key, Clock, FileText } from 'lucide-react';

const CERTS = [
  { name: 'SOC2 Type II', desc: 'Annual audit by independent third party verifying security controls', icon: Shield },
  { name: 'CCPA', desc: 'Full compliance with the California Consumer Privacy Act', icon: CheckCircle },
  { name: 'ISO 27001', desc: 'Information security management system certification', icon: Shield },
  { name: 'GDPR', desc: 'European General Data Protection Regulation compliance', icon: CheckCircle },
];

const FEATURES = [
  { name: 'SAML SSO', desc: 'Enterprise single sign-on with your identity provider', icon: Key },
  { name: 'Audit Logs', desc: 'Complete activity tracking for compliance and governance', icon: FileText },
  { name: 'IP Allow-Listing', desc: 'Restrict access to approved network ranges', icon: Lock },
  { name: 'Data Lifecycle', desc: 'Automated data retention and deletion policies', icon: Clock },
  { name: 'End-to-End Encryption', desc: 'AES-256 encryption at rest and TLS 1.3 in transit', icon: Server },
  { name: 'Access Controls', desc: 'Role-based access with granular permissions', icon: Eye },
];

const COMPLIANCE_TABLE = [
  { regulation: 'SOC 2 Type II', dataProtection: '✓', accessControl: '✓', auditLogs: '✓', encryption: '✓' },
  { regulation: 'GDPR', dataProtection: '✓', accessControl: '✓', auditLogs: '✓', encryption: '✓' },
  { regulation: 'CCPA', dataProtection: '✓', accessControl: '✓', auditLogs: '✓', encryption: '✓' },
  { regulation: 'ISO 27001', dataProtection: '✓', accessControl: '✓', auditLogs: '✓', encryption: '✓' },
  { regulation: 'HIPAA (optional)', dataProtection: '✓', accessControl: '✓', auditLogs: '✓', encryption: '✓' },
];

export default function SecurityPage() {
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
              Enterprise-grade security
            </motion.h1>
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.15 }}
              className="mt-4 max-w-[480px] text-[16px] text-white/70"
            >
              Built from the ground up to meet the security and compliance requirements of the world&apos;s most demanding organizations.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Certification badges */}
      <section className="bg-[#F5F4F0] px-6 py-20 lg:px-20">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CERTS.map((cert, i) => (
              <motion.div
                key={cert.name}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl bg-white p-8 text-center"
              >
                <cert.icon className="mx-auto h-10 w-10 text-[#1A1A18]" />
                <h3 className="mt-4 text-[16px] font-semibold text-[#1A1A18]">{cert.name}</h3>
                <p className="mt-2 text-[13px] text-[#6B6A67]">{cert.desc}</p>
                <Link href="#" className="mt-3 inline-block text-[12px] text-[#1A1A18] hover:underline">
                  Details →
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-[#F5F4F0] px-6 pb-20 lg:px-20">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="font-serif text-[32px] text-[#1A1A18]">Security Features</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature, i) => (
              <motion.div
                key={feature.name}
                initial={{ y: 15, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="rounded-xl bg-white p-6"
              >
                <feature.icon className="h-6 w-6 text-[#1A1A18]" />
                <h3 className="mt-3 text-[15px] font-semibold text-[#1A1A18]">{feature.name}</h3>
                <p className="mt-1 text-[13px] text-[#6B6A67]">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance table */}
      <section className="bg-[#F5F4F0] px-6 pb-24 lg:px-20">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="font-serif text-[32px] text-[#1A1A18]">Compliance Coverage</h2>
          <div className="mt-8 overflow-x-auto rounded-xl border border-[#E8E7E3] bg-white">
            <table className="w-full min-w-[600px] text-[13px]">
              <thead>
                <tr className="border-b border-[#E8E7E3]">
                  <th className="px-4 py-3 text-left text-[11px] font-medium uppercase tracking-wider text-[#9B9A97]">Regulation</th>
                  <th className="px-4 py-3 text-center text-[11px] font-medium uppercase tracking-wider text-[#9B9A97]">Data Protection</th>
                  <th className="px-4 py-3 text-center text-[11px] font-medium uppercase tracking-wider text-[#9B9A97]">Access Control</th>
                  <th className="px-4 py-3 text-center text-[11px] font-medium uppercase tracking-wider text-[#9B9A97]">Audit Logs</th>
                  <th className="px-4 py-3 text-center text-[11px] font-medium uppercase tracking-wider text-[#9B9A97]">Encryption</th>
                </tr>
              </thead>
              <tbody>
                {COMPLIANCE_TABLE.map((row) => (
                  <tr key={row.regulation} className="border-b border-[#E8E7E3] last:border-0 hover:bg-[#F5F4F0]">
                    <td className="px-4 py-3 font-medium text-[#1A1A18]">{row.regulation}</td>
                    <td className="px-4 py-3 text-center text-emerald-600">{row.dataProtection}</td>
                    <td className="px-4 py-3 text-center text-emerald-600">{row.accessControl}</td>
                    <td className="px-4 py-3 text-center text-emerald-600">{row.auditLogs}</td>
                    <td className="px-4 py-3 text-center text-emerald-600">{row.encryption}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
