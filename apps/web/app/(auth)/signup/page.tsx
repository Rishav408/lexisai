'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Signup:', { name, email, password });
  };

  return (
    <div className="flex min-h-screen">
      {/* Left panel */}
      <div className="hidden w-1/2 items-center justify-center bg-[#1A1A18] lg:flex">
        <div className="text-center">
          <h1 className="font-serif text-[36px] text-white">LexisAI</h1>
          <p className="mt-4 font-serif text-[20px] italic text-white/60">
            &ldquo;Practice Made Perfect&rdquo;
          </p>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex w-full items-center justify-center bg-white px-6 lg:w-1/2">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-[400px]"
        >
          <div className="mb-8 lg:hidden">
            <Link href="/" className="font-serif text-[28px] text-[#1A1A18]">LexisAI</Link>
          </div>

          <h2 className="font-serif text-[28px] text-[#1A1A18]">Create your account</h2>
          <p className="mt-1 text-[14px] text-[#6B6A67]">
            Join your firm on LexisAI
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-[13px] font-medium text-[#1A1A18]">
                Full name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-md border border-[#E8E7E3] px-3 py-2.5 text-[14px] text-[#1A1A18] placeholder:text-[#9B9A97] focus:outline-none focus:ring-2 focus:ring-[#1A1A18]"
                placeholder="Jane Cooper"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-1.5 block text-[13px] font-medium text-[#1A1A18]">
                Work email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-md border border-[#E8E7E3] px-3 py-2.5 text-[14px] text-[#1A1A18] placeholder:text-[#9B9A97] focus:outline-none focus:ring-2 focus:ring-[#1A1A18]"
                placeholder="jane@firm.com"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-1.5 block text-[13px] font-medium text-[#1A1A18]">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-md border border-[#E8E7E3] px-3 py-2.5 pr-10 text-[14px] text-[#1A1A18] placeholder:text-[#9B9A97] focus:outline-none focus:ring-2 focus:ring-[#1A1A18]"
                  placeholder="Min 8 characters"
                  required
                  minLength={8}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9B9A97] hover:text-[#1A1A18]"
                  aria-label="Toggle password"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-md bg-[#1A1A18] px-4 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#2D2C29]"
            >
              Create account
            </button>
          </form>

          <p className="mt-6 text-center text-[13px] text-[#6B6A67]">
            Already have an account?{' '}
            <Link href="/login" className="font-medium text-[#1A1A18] hover:underline">
              Sign in
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
