import React from 'react';
import { cn } from '../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  glow?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', glow = false, ...props }, ref) => {
    const variants = {
      primary: 'bg-primary-container text-on-primary font-bold hover:bg-primary-dim hover:glow-border',
      secondary: 'bg-surface-high text-primary-container border border-primary-container/20 hover:bg-primary-container/10',
      ghost: 'bg-transparent text-primary-container/60 hover:text-primary-container hover:bg-primary-container/5',
      outline: 'bg-transparent border border-primary-container/40 text-primary-container hover:bg-primary-container/10',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-[10px]',
      md: 'px-5 py-2 text-xs',
      lg: 'px-8 py-3 text-sm',
      xl: 'px-10 py-5 text-xl',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'font-label uppercase tracking-tighter transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed',
          variants[variant],
          sizes[size],
          glow && 'shadow-[0_0_15px_rgba(0,255,65,0.3)] hover:shadow-[0_0_25px_rgba(0,255,65,0.5)]',
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
