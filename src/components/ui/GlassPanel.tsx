import type { ReactNode } from 'react';

interface GlassPanelProps {
  variant?: 'light' | 'dark';
  className?: string;
  children: ReactNode;
}

export function GlassPanel({
  variant = 'light',
  className = '',
  children,
}: GlassPanelProps) {
  const surfaceClass = variant === 'dark' ? 'glass-panel-dark' : 'glass-panel-light';

  return (
    <div className={`${surfaceClass} rounded-[14px] ${className}`}>
      {children}
    </div>
  );
}
