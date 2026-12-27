import type { InputHTMLAttributes } from 'react';
import { cn } from '../../utils/cn.ts';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className, id, ...props }: InputProps) {
  return (
    <label className="block space-y-1.5" htmlFor={id}>
      {label && <span className="text-xs font-medium text-slate-300">{label}</span>}
      <input
        id={id}
        className={cn(
          'w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500',
          error && 'border-red-500 focus:border-red-500 focus:ring-red-500',
          className,
        )}
        {...props}
      />
      {error && <span className="block text-xs text-red-400">{error}</span>}
    </label>
  );
}
