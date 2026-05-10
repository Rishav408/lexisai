'use client';

import Link from 'next/link';
import { FileText, Upload, ChevronRight } from 'lucide-react';
import { UploadZone } from '@/components/vault/UploadZone';

const MOCK_DOCS = [
  { id: 'd1', name: 'Master_NDA_AcmeCorp_2024.pdf', status: 'READY', pages: 12, chunks: 24, date: 'Aug 15, 2024' },
  { id: 'd2', name: 'Employment_Agreement_v3.docx', status: 'READY', pages: 8, chunks: 16, date: 'Aug 12, 2024' },
  { id: 'd3', name: 'IP_Assignment_Draft.pdf', status: 'PROCESSING', pages: null, chunks: 0, date: 'Aug 18, 2024' },
];

export default function VaultDetailPage() {
  return (
    <div className="px-6 py-8 lg:px-12">
      <p className="text-[12px] text-[#9B9A97]">
        <Link href="/app/vault" className="hover:text-[#1A1A18]">Vault</Link> / AKS Litigation Documents
      </p>
      <div className="mt-2 flex items-center justify-between">
        <h1 className="font-serif text-[24px] text-[#1A1A18]">AKS Litigation Documents</h1>
        <Link
          href="/app/vault/v1/review"
          className="flex items-center gap-1 rounded-lg bg-[#1A1A18] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#2D2C29]"
        >
          Review Table <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <UploadZone onUpload={(files) => console.log('Upload:', files)} />

      <div className="mt-6 overflow-hidden rounded-xl border border-[#E8E7E3] bg-white">
        <div className="grid grid-cols-[1fr_100px_80px_80px_100px] gap-4 border-b border-[#E8E7E3] px-5 py-2.5 text-[11px] font-medium uppercase tracking-wider text-[#9B9A97]">
          <span>Name</span><span>Status</span><span>Pages</span><span>Chunks</span><span>Uploaded</span>
        </div>
        {MOCK_DOCS.map((doc) => (
          <div key={doc.id} className="grid grid-cols-[1fr_100px_80px_80px_100px] items-center gap-4 border-b border-[#E8E7E3] px-5 py-3 last:border-0 hover:bg-[#F5F4F0]">
            <div className="flex items-center gap-2 min-w-0">
              <FileText className="h-4 w-4 flex-shrink-0 text-[#6B6A67]" />
              <span className="truncate text-[14px] text-[#1A1A18]">{doc.name}</span>
            </div>
            <span className={`inline-flex w-fit rounded-full px-2 py-0.5 text-[11px] font-medium ${
              doc.status === 'READY' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
            }`}>{doc.status}</span>
            <span className="text-[13px] text-[#6B6A67]">{doc.pages ?? '—'}</span>
            <span className="text-[13px] text-[#6B6A67]">{doc.chunks}</span>
            <span className="text-[12px] text-[#9B9A97]">{doc.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
