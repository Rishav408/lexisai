'use client';

import { Users, FileText, BarChart2, Settings } from 'lucide-react';

const MOCK_USERS = [
  { name: 'Admin User', email: 'admin@lexis-demo.com', role: 'Admin', status: 'Active' },
  { name: 'Jane Cooper', email: 'lawyer@lexis-demo.com', role: 'Lawyer', status: 'Active' },
  { name: 'Demo User', email: 'user@lexisai.com', role: 'Lawyer', status: 'Invited' },
];

export default function AdminPage() {
  return (
    <div className="px-6 py-8 lg:px-12">
      <p className="text-[12px] text-[#9B9A97]">Admin</p>
      <h1 className="mt-1 font-serif text-[24px] text-[#1A1A18]">Admin Panel</h1>

      {/* Stats */}
      <div className="mt-6 grid gap-4 md:grid-cols-4">
        {[
          { icon: Users, label: 'Total Users', value: '3' },
          { icon: FileText, label: 'Documents', value: '47' },
          { icon: BarChart2, label: 'Queries This Month', value: '284' },
          { icon: Settings, label: 'Workflows', value: '8' },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-[#E8E7E3] bg-white p-5">
            <stat.icon className="h-5 w-5 text-[#6B6A67]" />
            <p className="mt-3 text-[24px] font-semibold text-[#1A1A18]">{stat.value}</p>
            <p className="text-[12px] text-[#6B6A67]">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Users table */}
      <div className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-[16px] font-semibold text-[#1A1A18]">Users</h2>
          <button className="rounded-lg bg-[#1A1A18] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#2D2C29]">
            Invite User
          </button>
        </div>
        <div className="mt-4 overflow-hidden rounded-xl border border-[#E8E7E3] bg-white">
          <div className="grid grid-cols-[1fr_1fr_100px_80px] gap-4 border-b border-[#E8E7E3] px-5 py-2.5 text-[11px] font-medium uppercase tracking-wider text-[#9B9A97]">
            <span>Name</span><span>Email</span><span>Role</span><span>Status</span>
          </div>
          {MOCK_USERS.map((user) => (
            <div key={user.email} className="grid grid-cols-[1fr_1fr_100px_80px] items-center gap-4 border-b border-[#E8E7E3] px-5 py-3 last:border-0 hover:bg-[#F5F4F0]">
              <span className="text-[14px] font-medium text-[#1A1A18]">{user.name}</span>
              <span className="text-[13px] text-[#6B6A67]">{user.email}</span>
              <span className="text-[13px] text-[#6B6A67]">{user.role}</span>
              <span className={`inline-flex w-fit rounded-full px-2 py-0.5 text-[11px] font-medium ${
                user.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
              }`}>{user.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
