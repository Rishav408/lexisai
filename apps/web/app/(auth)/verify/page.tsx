import Link from 'next/link';
import { MailCheck } from 'lucide-react';

export default function VerifyPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F5F4F0] px-6">
      <div className="w-full max-w-[400px] text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white">
          <MailCheck className="h-8 w-8 text-[#1A1A18]" />
        </div>
        <h1 className="mt-6 font-serif text-[28px] text-[#1A1A18]">Check your email</h1>
        <p className="mt-2 text-[14px] text-[#6B6A67]">
          We&apos;ve sent a verification link to your email address. Click the link to complete your registration.
        </p>
        <Link
          href="/login"
          className="mt-8 inline-block rounded-md bg-[#1A1A18] px-6 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#2D2C29]"
        >
          Back to Login
        </Link>
      </div>
    </div>
  );
}
