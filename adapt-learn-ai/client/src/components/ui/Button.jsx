import React from 'react';
import { Loader2 } from 'lucide-react';
import { clsx } from 'clsx';

export const Button = React.forwardRef(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      disabled = false,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles = clsx(
      'inline-flex items-center justify-center font-medium transition-all duration-150',
      'focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-brand-500',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      'whitespace-nowrap'
    );

    const variants = {
      primary: clsx(
        'bg-brand-500 text-white border border-brand-500',
        'hover:bg-brand-600 hover:border-brand-600',
        'active:bg-brand-700'
      ),
      secondary: clsx(
        'bg-white text-gray-900 border border-gray-200',
        'hover:bg-gray-50 hover:border-gray-300',
        'active:bg-gray-100'
      ),
      ghost: clsx(
        'bg-transparent text-gray-600 border border-transparent',
        'hover:bg-gray-100',
        'active:bg-gray-200'
      ),
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-sm rounded-md gap-1.5',
      md: 'px-4 py-2 text-sm rounded-lg gap-2',
      lg: 'px-6 py-3 text-base rounded-lg gap-2.5',
    };

    return (
      <button
        ref={ref}
        className={clsx(
          baseStyles,
          variants[variant],
          sizes[size],
          className
        )}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && (
          <Loader2 className="w-4 h-4 animate-spin" strokeWidth={2} />
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
