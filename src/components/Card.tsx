import React from 'react';
import { cn } from '../lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'terminal';
  accent?: boolean;
}

export const Card: React.FC<CardProps> = ({ className, variant = 'default', accent = false, children, ...props }) => {
  const variants = {
    default: 'bg-surface border border-primary-container/10',
    glass: 'glass-panel',
    terminal: 'bg-surface-low border border-primary-container/20 relative overflow-hidden',
  };

  return (
    <div
      className={cn(
        'relative transition-all duration-300',
        variants[variant],
        accent && 'border-l-4 border-l-primary-container',
        className
      )}
      {...props}
    >
      {variant === 'terminal' && <div className="scanline absolute inset-0 opacity-10 pointer-events-none" />}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};
