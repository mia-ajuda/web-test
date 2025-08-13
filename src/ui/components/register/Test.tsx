import React from 'react';
import { cn } from '../../../utils/cn';

/**
 * Test component generated from Figma node (step 3 additional info card variant)
 * Shows selectable health condition chips, terms acknowledgment, and final action button.
 * Tailwind used per project conventions.
 */

export interface ConditionOption {
  id: string;
  label: string;
}

const DEFAULT_CONDITIONS: ConditionOption[] = [
  { id: 'resp', label: 'Doença respiratória' },
  { id: 'diab', label: 'Diabetes' },
  { id: 'cardio', label: 'Doenças cardiovasculares' },
  { id: 'hiv', label: 'HIV' },
  { id: 'hiper', label: 'Hipertensão' },
];

export interface TestProps {
  conditions?: ConditionOption[];
  value?: string[];
  onChange?: (ids: string[]) => void;
  onSubmit?: () => void;
  submitting?: boolean;
}

export function Test({
  conditions = DEFAULT_CONDITIONS,
  value,
  onChange,
  onSubmit,
  submitting,
}: TestProps) {
  const [internal, setInternal] = React.useState<string[]>(value || []);
  const selected = value ?? internal;

  const toggle = (id: string) => {
    const next = selected.includes(id)
      ? selected.filter((x) => x !== id)
      : [...selected, id];
    if (!value) setInternal(next);
    onChange?.(next);
  };

  return (
    <div className="bg-background rounded-3xl p-4 md:p-8 relative">
      <header className="flex flex-col gap-1 mb-6">
        <h1 className="text-[21px] font-bold text-preto text-center md:text-left">Cadastro</h1>
        <nav aria-label="Etapas" className="flex items-center gap-2 text-[12px]">
          <span>Dados da Conta</span>
          <span className="material-icons text-[18px] leading-none">chevron_right</span>
          <span>Dados Pessoais</span>
          <span className="material-icons text-[18px] leading-none">chevron_right</span>
          <span className="font-bold text-primaria">Adicionais</span>
        </nav>
      </header>

      <section className="space-y-5">
        <div className="space-y-2">
          <h2 className="text-[18px] font-bold text-preto">Informações Adicionais</h2>
          <p className="text-[14px] font-semibold text-preto mt-4">Possui alguma das condições?*</p>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-4">
            {conditions.slice(0, 2).map((c) => (
              <ConditionChip key={c.id} option={c} selected={selected.includes(c.id)} onClick={() => toggle(c.id)} />
            ))}
          </div>
          <div className="flex flex-wrap gap-4">
            {conditions.slice(2, 4).map((c) => (
              <ConditionChip key={c.id} option={c} selected={selected.includes(c.id)} onClick={() => toggle(c.id)} />
            ))}
          </div>
          <div className="flex flex-wrap gap-4">
            {conditions.slice(4).map((c) => (
              <ConditionChip key={c.id} option={c} selected={selected.includes(c.id)} onClick={() => toggle(c.id)} />
            ))}
          </div>
        </div>
        <p className="text-[10px] text-preto">*Informação para mapeamento de grupos de risco</p>

        <label className="relative flex items-start gap-3 text-[12px] leading-snug cursor-pointer select-none py-2">
          <input type="checkbox" className="mt-0.5 size-4 rounded border-preto/40" />
          <span>
            Li e concordo com os <button type="button" className="font-bold text-primaria underline-offset-2 hover:underline">Termos de Uso</button> e as{' '}
            <button type="button" className="font-bold text-primaria underline-offset-2 hover:underline">Políticas de privacidade</button>.
          </span>
        </label>

        <div className="pt-4">
          <button
            type="button"
            onClick={onSubmit}
            disabled={submitting}
            className={cn(
              'w-full h-11 rounded-lg bg-primaria text-white font-medium text-[18px] flex items-center justify-center shadow-sm hover:bg-primaria/90 transition-colors disabled:opacity-60'
            )}
          >
            {submitting && <span className="mr-2 inline-block size-4 animate-spin rounded-full border-2 border-white border-t-transparent" />}
            Finalizar
          </button>
        </div>
      </section>
    </div>
  );
}

interface ConditionChipProps {
  option: ConditionOption;
  selected: boolean;
  onClick: () => void;
}

function ConditionChip({ option, selected, onClick }: ConditionChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'bg-white px-4 py-2 rounded shadow-sm text-[14px] font-medium whitespace-nowrap',
        'transition-colors border border-preto/15',
        selected ? 'ring-2 ring-primaria/40 text-primaria' : 'text-preto'
      )}
    >
      {option.label}
    </button>
  );
}

export default Test;
