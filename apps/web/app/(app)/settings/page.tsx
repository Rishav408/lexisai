'use client';

import { useState } from 'react';
import { User, Shield, Bell, Palette, SlidersHorizontal } from 'lucide-react';

const SETTINGS_TABS = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'preferences', label: 'Preferences', icon: SlidersHorizontal },
  { id: 'appearance', label: 'Appearance', icon: Palette },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="px-6 py-8 lg:px-12">
      <h1 className="font-serif text-[24px] text-[#1A1A18]">Settings</h1>

      <div className="mt-8 flex flex-col gap-8 lg:flex-row">
        {/* Sub-nav */}
        <nav className="w-full space-y-0.5 lg:w-[200px]">
          {SETTINGS_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-[14px] transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#F0EFE9] font-medium text-[#1A1A18]'
                  : 'text-[#6B6A67] hover:bg-[#F5F4F0] hover:text-[#1A1A18]'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Profile panel */}
        {activeTab === 'profile' && (
          <div className="flex-1 rounded-xl border border-[#E8E7E3] bg-white p-8">
            {/* Avatar */}
            <div className="flex items-center gap-4">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#F0EFE9] text-[24px] font-semibold text-[#1A1A18]">
                DU
              </div>
              <div>
                <p className="text-[16px] font-semibold text-[#1A1A18]">Demo User</p>
                <p className="text-[13px] text-[#6B6A67]">user@lexisai.com</p>
              </div>
            </div>

            <div className="mt-8 space-y-5">
              <div>
                <label className="mb-1.5 block text-[13px] font-medium text-[#1A1A18]">Full Name</label>
                <input
                  type="text"
                  defaultValue="Demo User"
                  className="w-full max-w-[400px] rounded-md border border-[#E8E7E3] px-3 py-2.5 text-[14px] text-[#1A1A18] focus:outline-none focus:ring-2 focus:ring-[#1A1A18]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[13px] font-medium text-[#1A1A18]">Email</label>
                <input
                  type="email"
                  defaultValue="user@lexisai.com"
                  readOnly
                  className="w-full max-w-[400px] rounded-md border border-[#E8E7E3] bg-[#F5F4F0] px-3 py-2.5 text-[14px] text-[#6B6A67] cursor-not-allowed"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[13px] font-medium text-[#1A1A18]">Role</label>
                <span className="inline-flex rounded-full bg-[#F0EFE9] px-3 py-1 text-[12px] font-medium text-[#1A1A18]">
                  Admin
                </span>
              </div>
              <div>
                <label className="mb-1.5 block text-[13px] font-medium text-[#1A1A18]">Firm</label>
                <input
                  type="text"
                  defaultValue="LexisAI Demo Firm"
                  readOnly
                  className="w-full max-w-[400px] rounded-md border border-[#E8E7E3] bg-[#F5F4F0] px-3 py-2.5 text-[14px] text-[#6B6A67] cursor-not-allowed"
                />
              </div>
            </div>

            <button className="mt-8 rounded-md bg-[#1A1A18] px-6 py-2.5 text-[14px] font-medium text-white hover:bg-[#2D2C29]">
              Save Changes
            </button>
          </div>
        )}

        {activeTab === 'security' && (
          <div className="flex-1 rounded-xl border border-[#E8E7E3] bg-white p-8">
            <h2 className="text-[18px] font-semibold text-[#1A1A18]">Security Settings</h2>
            <p className="mt-2 text-[14px] text-[#6B6A67]">Manage your password and two-factor authentication.</p>
            <div className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-[13px] font-medium text-[#1A1A18]">Current Password</label>
                <input type="password" className="w-full max-w-[400px] rounded-md border border-[#E8E7E3] px-3 py-2.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#1A1A18]" />
              </div>
              <div>
                <label className="mb-1.5 block text-[13px] font-medium text-[#1A1A18]">New Password</label>
                <input type="password" className="w-full max-w-[400px] rounded-md border border-[#E8E7E3] px-3 py-2.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#1A1A18]" />
              </div>
              <button className="rounded-md bg-[#1A1A18] px-6 py-2.5 text-[14px] font-medium text-white hover:bg-[#2D2C29]">
                Update Password
              </button>
            </div>
          </div>
        )}

        {activeTab !== 'profile' && activeTab !== 'security' && (
          <div className="flex flex-1 items-center justify-center rounded-xl border border-[#E8E7E3] bg-white p-12 text-center">
            <div>
              <p className="text-[16px] text-[#6B6A67]">Coming soon</p>
              <p className="mt-1 text-[13px] text-[#9B9A97]">{SETTINGS_TABS.find(t => t.id === activeTab)?.label} settings will be available in a future update.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
