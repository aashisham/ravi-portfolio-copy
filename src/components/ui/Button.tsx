import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', fullWidth, ...props }, ref) => {
    const variants = {
      primary: 'bg-primary text-white hover:bg-primary-dark border-transparent shadow-sm',
      secondary: 'bg-secondary text-white hover:bg-secondary-dark border-transparent shadow-sm',
      outline: 'bg-transparent border-2 border-primary text-primary hover:bg-primary/10',
      ghost: 'bg-transparent text-primary hover:bg-primary/10',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-[10px] px-[22px] py-[12px] font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cta focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
          variants[variant],
          fullWidth && 'w-full',
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
