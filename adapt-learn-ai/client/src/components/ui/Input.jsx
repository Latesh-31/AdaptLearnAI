import React from 'react';
import { clsx } from 'clsx';

export const Input = React.forwardRef(
  (
    {
      className,
      error,
      label,
      helperText,
      ...props
    },
    ref
  ) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-gray-900 mb-1.5">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={clsx(
            'w-full px-4 py-2 text-sm',
            'border border-gray-200 rounded-lg',
            'bg-white text-gray-900 placeholder-gray-500',
            'transition-all duration-150',
            'focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-brand-500 focus:border-brand-500',
            'hover:border-gray-300',
            error && 'border-red-300 focus:ring-red-500 focus:border-red-500',
            'disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed disabled:border-gray-100',
            className
          )}
          {...props}
        />
        {error && (
          <p className="mt-1.5 text-sm font-medium text-red-600">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p className="mt-1.5 text-sm text-gray-500">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
