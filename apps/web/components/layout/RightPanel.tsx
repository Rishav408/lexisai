'use client';

import { useUiStore } from '@/stores/uiStore';
import { X } from 'lucide-react';

interface RightPanelProps {
  title: string;
  children: React.ReactNode;
}

export function RightPanel({ title, children }: RightPanelProps) {
  const { rightPanelOpen, setRightPanelOpen } = useUiStore();

  if (!rightPanelOpen) return null;

  return (
    <aside className="hidden w-[280px] flex-shrink-0 border-l border-[#E8E7E3] bg-white lg:block">
      <div className="flex h-14 items-center justify-between border-b border-[#E8E7E3] px-4">
        <h3 className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#9B9A97]">
          {title}
        </h3>
        <button
          onClick={() => setRightPanelOpen(false)}
          className="rounded-md p-1 text-[#9B9A97] hover:bg-[#F5F4F0] hover:text-[#1A1A18]"
          aria-label="Close panel"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="overflow-y-auto p-4">{children}</div>
    </aside>
  );
}
