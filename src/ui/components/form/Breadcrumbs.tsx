import { cn } from '../../../utils/cn';

export interface BreadcrumbItem {
  label: string;
  step: number;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  current: number;
  onNavigate?: (step: number) => void;
  className?: string;
  showProgress?: boolean;
}

// Numbered step navigation with optional progress bar to better match wizard UI.
export function Breadcrumbs({ items, current, onNavigate, className, showProgress = true }: BreadcrumbsProps) {
  const pct = ((current - 1) / (items.length - 1)) * 100;
  return (
    <div className={cn('w-full', className)}>
      <ol className="flex items-center justify-between gap-2 relative">
        {items.map((it) => {
          const isActive = it.step === current;
          const isPast = it.step < current;
          const clickable = isPast && !!onNavigate;
          return (
            <li key={it.step} className="flex-1 flex flex-col items-center min-w-0">
              <button
                type="button"
                aria-current={isActive ? 'step' : undefined}
                disabled={!clickable}
                onClick={() => clickable && onNavigate?.(it.step)}
                className={cn(
                  'flex flex-col items-center gap-1 focus:outline-none group',
                  clickable && 'cursor-pointer'
                )}
              >
                <span
                  className={cn(
                    'w-8 h-8 inline-flex items-center justify-center rounded-full text-xs font-semibold ring-1 transition-colors',
                    isActive && 'bg-primaria text-white ring-primaria shadow-sm',
                    !isActive && isPast && 'bg-primaria/10 text-primaria ring-primaria/30',
                    !isActive && !isPast && 'bg-white text-preto/40 ring-preto/15'
                  )}
                >
                  {it.step}
                </span>
                <span
                  className={cn(
                    'text-[11px] font-medium tracking-wide uppercase select-none max-w-[4.5rem] text-center leading-tight',
                    isActive && 'text-primaria',
                    !isActive && isPast && 'text-preto/70',
                    !isActive && !isPast && 'text-preto/40'
                  )}
                >
                  {it.label}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      {showProgress && (
        <div className="relative mt-4 h-1 rounded-full bg-preto/10 overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 bg-primaria transition-all"
            style={{ width: `${pct}%` }}
            aria-hidden="true"
          />
        </div>
      )}
    </div>
  );
}
