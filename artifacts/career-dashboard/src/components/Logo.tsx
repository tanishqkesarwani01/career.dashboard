import React from 'react';
import { cn } from '@/lib/utils';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
}

const sizeMap = {
  sm: { box: 'w-7 h-7 rounded-lg', grid: 'gap-0.5 p-1', dot: 'w-2 h-2 rounded-sm', text: 'text-sm' },
  md: { box: 'w-10 h-10 rounded-xl', grid: 'gap-1 p-1.5', dot: 'w-3 h-3 rounded-sm', text: 'text-base' },
  lg: { box: 'w-16 h-16 rounded-2xl', grid: 'gap-1.5 p-2', dot: 'w-5 h-5 rounded-md', text: 'text-2xl' },
  xl: { box: 'w-20 h-20 rounded-2xl', grid: 'gap-1.5 p-2.5', dot: 'w-6 h-6 rounded-md', text: 'text-3xl' },
};

export function Logo({ size = 'md', showText = false, className }: LogoProps) {
  const s = sizeMap[size];
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <div
        className={cn('flex items-center justify-center shadow-lg shrink-0', s.box)}
        style={{ background: '#252637', border: '1px solid #3a3b52' }}
      >
        <div className={cn('grid grid-cols-2', s.grid)}>
          <div className={s.dot} style={{ background: '#f59e0b' }} />
          <div className={s.dot} style={{ background: '#f59e0b', opacity: 0.4 }} />
          <div className={s.dot} style={{ background: '#f59e0b', opacity: 0.6 }} />
          <div className={s.dot} style={{ background: '#f59e0b', opacity: 0.85 }} />
        </div>
      </div>
      {showText && (
        <span
          className={cn('font-bold tracking-tight font-mono', s.text)}
          style={{ color: '#e2e8f0' }}
        >
          career<span style={{ color: '#f59e0b' }}>.</span>dashboard
        </span>
      )}
    </div>
  );
}
