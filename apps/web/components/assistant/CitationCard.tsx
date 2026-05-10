'use client';

import { FileText } from 'lucide-react';

interface CitationCardProps {
  documentName: string;
  content: string;
  pageNumbers?: number[];
  score: number;
}

export function CitationCard({ documentName, content, pageNumbers = [], score }: CitationCardProps) {
  return (
    <div className="rounded-lg border border-[#E8E7E3] bg-white p-3 transition-shadow hover:shadow-sm">
      <div className="flex items-start gap-2">
        <FileText className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#6B6A67]" />
        <div className="min-w-0">
          <p className="truncate text-[13px] font-medium text-[#1A1A18]">{documentName}</p>
          <p className="mt-1 line-clamp-2 text-[12px] text-[#6B6A67]">{content}</p>
          {pageNumbers.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {pageNumbers.map((p) => (
                <span
                  key={p}
                  className="rounded bg-[#F0EFE9] px-1.5 py-0.5 text-[10px] font-medium text-[#6B6A67]"
                >
                  {p}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="mt-2 flex items-center justify-end">
        <span className="text-[10px] text-[#9B9A97]">{Math.round(score * 100)}% match</span>
      </div>
    </div>
  );
}
