import { forwardRef } from 'react';
import { cn } from '../../../utils/cn';
import { FieldError } from 'react-hook-form';
import { MdVisibility, MdVisibilityOff } from 'react-icons/md';
import { useState } from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: FieldError | string;
  hint?: string;
  passwordToggle?: boolean; // show eye icon
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, hint, type, passwordToggle, ...rest }, ref) => {
    const [show, setShow] = useState(false);
    const isPassword = type === 'password' && passwordToggle;
    const inputType = isPassword ? (show ? 'text' : 'password') : type;
    return (
      <div className={cn('flex flex-col gap-1', className)}>
        {label && (
          <label className="text-[13px] font-semibold text-preto tracking-wide" htmlFor={rest.id}>{label}</label>
        )}
        <div className="relative">
          <input
            ref={ref}
            type={inputType}
            className={cn(
              'w-full rounded-lg border border-preto/15 bg-white px-3 h-11 text-sm placeholder:text-preto/40 focus:outline-none focus:ring-4 focus:ring-primaria/20 focus:border-primaria shadow-[0_1px_2px_rgba(0,0,0,0.04)] pr-10 transition-colors',
              error && 'border-red-500 focus:ring-red-500 focus:border-red-500'
            )}
            {...rest}
          />
          {isPassword && (
            <button
              type="button"
              onClick={() => setShow(s => !s)}
              className="absolute inset-y-0 right-2 flex items-center text-preto/60 hover:text-preto"
              tabIndex={-1}
              aria-label={show ? 'Ocultar senha' : 'Mostrar senha'}
            >
              {show ? <MdVisibilityOff /> : <MdVisibility />}
            </button>
          )}
        </div>
        {hint && !error && <p className="text-[11px] text-preto/60">{hint}</p>}
        {error && (
          <p className="text-[11px] text-red-600">{typeof error === 'string' ? error : error.message}</p>
        )}
      </div>
    );
  }
);
Input.displayName = 'Input';
