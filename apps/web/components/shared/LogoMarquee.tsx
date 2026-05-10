'use client';

interface LogoMarqueeProps {
  items: string[];
  speed?: number;
}

export function LogoMarquee({ items, speed = 40 }: LogoMarqueeProps) {
  // Double items for seamless looping
  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden">
      <div
        className="flex items-center gap-12 animate-marquee whitespace-nowrap"
        style={{ animationDuration: `${speed}s` }}
      >
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="text-sm font-medium text-[#1A1A18]/40 select-none tracking-wide flex-shrink-0"
            style={{
              fontSize: item.length <= 3 ? '18px' : item.length <= 6 ? '15px' : '13px',
              fontWeight: item === item.toUpperCase() ? 700 : 500,
              letterSpacing: item === item.toUpperCase() ? '0.1em' : '0.02em',
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
