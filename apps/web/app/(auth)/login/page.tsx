'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: wire to NextAuth signIn
    console.log('Login:', { email, password });
  };

  return (
    <div className="flex min-h-screen">
      {/* Left panel — dark branding (desktop only) */}
      <div className="hidden w-1/2 items-center justify-center bg-[#1A1A18] lg:flex">
        <div className="text-center">
          <h1 className="font-serif text-[36px] text-white">LexisAI</h1>
          <p className="mt-4 font-serif text-[20px] italic text-white/60">
            &ldquo;Practice Made Perfect&rdquo;
          </p>
        </div>
      </div>

      {/* Right panel — login form */}
      <div className="flex w-full items-center justify-center bg-white px-6 lg:w-1/2">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-[400px]"
        >
          {/* Mobile logo */}
          <div className="mb-8 lg:hidden">
            <Link href="/" className="font-serif text-[28px] text-[#1A1A18]">LexisAI</Link>
          </div>

          <h2 className="font-serif text-[28px] text-[#1A1A18]">Welcome back</h2>
          <p className="mt-1 text-[14px] text-[#6B6A67]">
            Sign in to your LexisAI workspace
          </p>

          {/* OAuth buttons */}
          <div className="mt-8 space-y-3">
            <button className="flex w-full items-center justify-center gap-3 rounded-md border border-[#E8E7E3] px-4 py-2.5 text-[14px] font-medium text-[#1A1A18] transition-colors hover:bg-[#F5F4F0]">
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              Continue with Google
            </button>

            <button className="flex w-full items-center justify-center gap-3 rounded-md border border-[#E8E7E3] px-4 py-2.5 text-[14px] font-medium text-[#1A1A18] transition-colors hover:bg-[#F5F4F0]">
              <svg className="h-5 w-5" viewBox="0 0 23 23">
                <path fill="#f3f3f3" d="M0 0h23v23H0z" />
                <path fill="#f35325" d="M1 1h10v10H1z" />
                <path fill="#81bc06" d="M12 1h10v10H12z" />
                <path fill="#05a6f0" d="M1 12h10v10H1z" />
                <path fill="#ffba08" d="M12 12h10v10H12z" />
              </svg>
              Continue with Microsoft
            </button>
          </div>

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-[#E8E7E3]" />
            <span className="text-[12px] text-[#9B9A97]">or</span>
            <div className="h-px flex-1 bg-[#E8E7E3]" />
          </div>

          {/* Email + password form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="mb-1.5 block text-[13px] font-medium text-[#1A1A18]">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-md border border-[#E8E7E3] px-3 py-2.5 text-[14px] text-[#1A1A18] placeholder:text-[#9B9A97] focus:outline-none focus:ring-2 focus:ring-[#1A1A18]"
                placeholder="name@firm.com"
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
                  placeholder="••••••••"
                  required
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
              <div className="mt-1.5 text-right">
                <Link href="#" className="text-[12px] text-[#6B6A67] hover:text-[#1A1A18]">
                  Forgot password?
                </Link>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-md bg-[#1A1A18] px-4 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#2D2C29]"
            >
              Sign in
            </button>
          </form>

          <p className="mt-6 text-center text-[13px] text-[#6B6A67]">
            Don&apos;t have an account?{' '}
            <Link href="/signup" className="font-medium text-[#1A1A18] hover:underline">
              Contact us
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
