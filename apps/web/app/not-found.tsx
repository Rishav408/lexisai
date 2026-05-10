import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F5F4F0] px-6">
      <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#9B9A97]">404</p>
      <h1 className="mt-4 font-serif text-[48px] text-[#1A1A18]">Page not found</h1>
      <p className="mt-3 text-[16px] text-[#6B6A67]">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-[#1A1A18] px-6 py-3 text-[14px] font-medium text-white hover:bg-[#2D2C29]"
      >
        Back to Home
      </Link>
    </div>
  );
}
