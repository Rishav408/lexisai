export function TopBar({ children }: { children?: React.ReactNode }) {
  return (
    <header className="flex h-14 items-center justify-between border-b border-[#E8E7E3] bg-white px-6">
      {children}
    </header>
  );
}
