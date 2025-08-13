import { cn } from '../../../utils/cn';

export interface ChipProps {
  label: string;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
}

export function Chip({ label, selected, onClick, className }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'px-4 h-9 rounded-full border text-[11px] font-semibold tracking-wide uppercase transition-colors focus:outline-none focus:ring-4 focus:ring-primaria/20 shadow-sm',
        selected ? 'bg-primaria text-white border-primaria shadow-[0_2px_4px_rgba(0,0,0,0.08)]' : 'bg-white border-preto/25 text-preto/60 hover:bg-preto/5',
        className
      )}
    >
      {label}
    </button>
  );
}
