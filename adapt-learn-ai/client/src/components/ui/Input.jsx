import React from 'react';
import { cn } from '../../lib/utils';

const Input = React.forwardRef(({ 
  className, 
  type = 'text',
  error,
  label,
  ...props 
}, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-slate-700 mb-1.5 tracking-tight">
          {label}
        </label>
      )}
      <input
        type={type}
        className={cn(
          "flex h-10 w-full px-3 py-2 text-sm bg-white border border-slate-200 tracking-tight",
          "placeholder:text-slate-400",
          "focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-1 focus:border-transparent",
          "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-slate-50",
          "transition-all duration-150",
          error && "border-red-300 focus:ring-red-500",
          className
        )}
        ref={ref}
        {...props}
      />
      {error && (
        <p className="mt-1.5 text-xs text-red-600 tracking-tight">{error}</p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
