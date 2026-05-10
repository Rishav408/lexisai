'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Database, Plus, Search, Lock, Users } from 'lucide-react';

const MOCK_VAULTS = [
  { id: 'v1', name: 'AKS Litigation Documents', files: 3, queries: 12, shared: false },
  { id: 'v2', name: 'M&A Due Diligence — TechCorp', files: 47, queries: 8, shared: true },
  { id: 'v3', name: 'NDA Templates Library', files: 12, queries: 3, shared: false },
];

export default function VaultPage() {
  return (
    <div className="px-6 py-8 lg:px-12">
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[12px] text-[#9B9A97]">Vault</p>
          <h1 className="mt-1 font-serif text-[24px] text-[#1A1A18]">Your Vaults</h1>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-[#1A1A18] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#2D2C29]">
          <Plus className="h-4 w-4" />
          New Vault
        </button>
      </div>

      {/* Search */}
      <div className="relative mt-6">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9B9A97]" />
        <input
          type="text"
          placeholder="Search vaults..."
          className="w-full rounded-lg border border-[#E8E7E3] bg-white py-2.5 pl-10 pr-4 text-[14px] text-[#1A1A18] placeholder:text-[#9B9A97] focus:outline-none focus:ring-2 focus:ring-[#1A1A18]"
        />
      </div>

      {/* Vault grid */}
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {MOCK_VAULTS.map((vault, i) => (
          <motion.div
            key={vault.id}
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.08 }}
          >
            <Link
              href={`/app/vault/${vault.id}`}
              className="group block rounded-xl border border-[#E8E7E3] bg-white p-6 transition-shadow hover:shadow-md"
            >
              <Database className="h-6 w-6 text-[#1A1A18]" />
              <h3 className="mt-3 text-[16px] font-semibold text-[#1A1A18] group-hover:underline">
                {vault.name}
              </h3>
              <p className="mt-1 text-[12px] text-[#6B6A67]">
                {vault.files} files · {vault.queries} queries
              </p>
              <div className="mt-3 flex items-center gap-1.5">
                {vault.shared ? (
                  <span className="flex items-center gap-1 rounded-full bg-sky-50 px-2 py-0.5 text-[11px] font-medium text-sky-700">
                    <Users className="h-3 w-3" /> Shared
                  </span>
                ) : (
                  <span className="flex items-center gap-1 rounded-full bg-[#F0EFE9] px-2 py-0.5 text-[11px] font-medium text-[#6B6A67]">
                    <Lock className="h-3 w-3" /> Private
                  </span>
                )}
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
