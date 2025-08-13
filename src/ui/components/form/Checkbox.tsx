import { forwardRef } from 'react';
import { cn } from '../../../utils/cn';

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, ...rest }, ref) => {
    return (
      <label className={cn('flex items-start gap-2 text-sm text-preto/80 cursor-pointer select-none', className)}>
        <input
          ref={ref}
          type="checkbox"
          className="mt-0.5 size-4 rounded-md border-preto/30 text-primaria focus:ring-4 focus:ring-primaria/20 focus:outline-none"
          {...rest}
        />
        <span>{label}</span>
      </label>
    );
  }
);
Checkbox.displayName = 'Checkbox';
