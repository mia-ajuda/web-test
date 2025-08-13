import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '../../utils/cn';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', loading, disabled, children, ...rest }, ref) => {
    const base = 'inline-flex items-center justify-center rounded-md text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 transition-colors h-11 px-5';
    const variants: Record<string, string> = {
      primary: 'bg-primaria text-white hover:bg-primaria/90 focus-visible:ring-primaria disabled:bg-primaria/50',
      secondary: 'bg-white text-preto border border-preto/10 hover:bg-preto/5 focus-visible:ring-primaria',
      ghost: 'bg-transparent hover:bg-preto/5 text-preto focus-visible:ring-primaria'
    };
    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], className)}
        disabled={disabled || loading}
        {...rest}
      >
        {loading && (
          <span className="mr-2 inline-block size-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
        )}
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';
