import type { HTMLAttributes } from 'react';
import { cn } from '../../utils/cn.ts';

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-slate-800 bg-slate-900/80 p-5 shadow-sm backdrop-blur',
        className,
      )}
      {...props}
    />
  );
}
