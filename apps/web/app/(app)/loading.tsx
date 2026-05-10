export default function AppLoading() {
  return (
    <div className="flex h-full flex-col gap-4 p-8">
      {/* Header skeleton */}
      <div className="h-4 w-24 animate-pulse rounded bg-[#E8E7E3]" />
      <div className="h-8 w-64 animate-pulse rounded bg-[#E8E7E3]" />
      <div className="h-4 w-40 animate-pulse rounded bg-[#E8E7E3]" />

      {/* Card skeletons */}
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-32 animate-pulse rounded-xl bg-[#E8E7E3]" />
        ))}
      </div>

      {/* Table skeleton */}
      <div className="mt-6 space-y-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-12 animate-pulse rounded-lg bg-[#E8E7E3]" />
        ))}
      </div>
    </div>
  );
}
