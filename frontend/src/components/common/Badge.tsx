import type { ReactNode } from 'react';
import { cn } from '../../utils/cn.ts';

interface BadgeProps {
  children: ReactNode;
  tone?: 'emerald' | 'red' | 'amber' | 'sky' | 'slate';
  className?: string;
}

export function Badge({ children, tone = 'slate', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide',
        tone === 'emerald' && 'border-emerald-500/30 bg-emerald-500/15 text-emerald-300',
        tone === 'red' && 'border-red-500/30 bg-red-500/15 text-red-300',
        tone === 'amber' && 'border-amber-500/30 bg-amber-500/15 text-amber-300',
        tone === 'sky' && 'border-sky-500/30 bg-sky-500/15 text-sky-300',
        tone === 'slate' && 'border-slate-700 bg-slate-800 text-slate-300',
        className,
      )}
    >
      {children}
    </span>
  );
}
