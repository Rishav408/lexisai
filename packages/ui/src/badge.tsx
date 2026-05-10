import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from './utils';

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-[#1A1A18] text-white',
        secondary: 'border-transparent bg-[#F0EFE9] text-[#1A1A18]',
        outline: 'border-[#E8E7E3] text-[#6B6A67]',
        destructive: 'border-transparent bg-red-100 text-red-700',
        success: 'border-transparent bg-emerald-100 text-emerald-700',
        purple: 'border-transparent bg-violet-100 text-violet-700',
        blue: 'border-transparent bg-sky-100 text-sky-700',
        amber: 'border-transparent bg-amber-100 text-amber-700',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
