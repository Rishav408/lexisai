'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useUiStore } from '@/stores/uiStore';
import {
  Bot, Search, Database, Zap, Clock, BookOpen,
  HelpCircle, Settings, CircleUser, ChevronLeft,
  LayoutGrid,
} from 'lucide-react';
import { motion } from 'framer-motion';

const NAV_ITEMS = [
  { label: 'Assistant', icon: Bot, href: '/app/assistant' },
  { label: 'Research', icon: Search, href: '/app/research' },
  { label: 'Vault', icon: Database, href: '/app/vault' },
  { label: 'Workflows', icon: Zap, href: '/app/workflows' },
  { label: 'History', icon: Clock, href: '/app/history' },
  { label: 'Library', icon: BookOpen, href: '/app/library' },
];

const BOTTOM_ITEMS = [
  { label: 'Help', icon: HelpCircle, href: '#' },
  { label: 'Settings', icon: Settings, href: '/app/settings' },
];

export function Sidebar() {
  const { sidebarOpen, toggleSidebar } = useUiStore();
  const pathname = usePathname();

  return (
    <motion.aside
      animate={{ width: sidebarOpen ? 220 : 56 }}
      transition={{ duration: 0.2, ease: 'easeInOut' }}
      className="flex h-screen flex-col border-r border-[#E8E7E3] bg-white"
    >
      {/* Logo + collapse */}
      <div className="flex h-14 items-center justify-between px-3">
        {sidebarOpen ? (
          <Link href="/app/dashboard" className="font-serif text-[16px] text-[#1A1A18] pl-1">
            LexisAI
          </Link>
        ) : (
          <Link href="/app/dashboard" className="mx-auto font-serif text-[16px] text-[#1A1A18]">
            L
          </Link>
        )}
        <button
          onClick={toggleSidebar}
          className={`flex h-7 w-7 items-center justify-center rounded-md text-[#6B6A67] hover:bg-[#F0EFE9] transition-transform ${
            !sidebarOpen ? 'rotate-180 mx-auto' : ''
          }`}
          aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
      </div>

      {/* Workspace selector */}
      {sidebarOpen && (
        <div className="px-3 pb-2">
          <button className="flex w-full items-center gap-2 rounded-md border border-[#E8E7E3] px-2.5 py-1.5 text-[13px] text-[#1A1A18] hover:bg-[#F5F4F0]">
            <LayoutGrid className="h-3.5 w-3.5 text-[#6B6A67]" />
            <span className="truncate">Select</span>
          </button>
        </div>
      )}

      {/* Main nav */}
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-2 py-2">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.label}
              href={item.href}
              title={!sidebarOpen ? item.label : undefined}
              className={`group flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[14px] transition-colors ${
                isActive
                  ? 'bg-[#F0EFE9] font-medium text-[#1A1A18] border-l-2 border-[#1A1A18] -ml-[2px] pl-[calc(0.625rem+2px)]'
                  : 'text-[#1A1A18] hover:bg-[#F5F4F0]'
              } ${!sidebarOpen ? 'justify-center px-0' : ''}`}
            >
              <item.icon className={`h-4 w-4 flex-shrink-0 ${isActive ? 'text-[#1A1A18]' : 'text-[#6B6A67]'}`} />
              {sidebarOpen && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Bottom items */}
      <div className="space-y-0.5 border-t border-[#E8E7E3] px-2 py-2">
        {BOTTOM_ITEMS.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            title={!sidebarOpen ? item.label : undefined}
            className={`flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[14px] text-[#6B6A67] hover:bg-[#F5F4F0] hover:text-[#1A1A18] transition-colors ${
              !sidebarOpen ? 'justify-center px-0' : ''
            }`}
          >
            <item.icon className="h-4 w-4 flex-shrink-0" />
            {sidebarOpen && <span className="truncate">{item.label}</span>}
          </Link>
        ))}

        {/* User */}
        <div
          className={`flex items-center gap-2.5 rounded-md px-2.5 py-2 ${
            !sidebarOpen ? 'justify-center px-0' : ''
          }`}
        >
          <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#F0EFE9] text-[11px] font-semibold text-[#1A1A18]">
            DU
          </div>
          {sidebarOpen && (
            <span className="truncate text-[13px] text-[#6B6A67]">user@lexisai.com</span>
          )}
        </div>
      </div>
    </motion.aside>
  );
}
