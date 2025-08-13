import { useFormContext } from 'react-hook-form';
import { Chip } from '../../../components/form/Chip';
import { Checkbox } from '../../../components/form/Checkbox';
import { BaseFields } from '../types';

export function StepAdditional() {
  const { register, setValue, watch, formState: { errors } } = useFormContext<BaseFields>();
  const healthConditions = watch('healthConditions') || [];
  const toggleHealth = (id: string) => {
    const next = healthConditions.includes(id) ? healthConditions.filter((c: string) => c !== id) : [...healthConditions, id];
    setValue('healthConditions', next, { shouldDirty: true });
  };

  const HEALTH_OPTIONS: { id: string; label: string }[] = [
    { id: 'resp', label: 'Doença respiratória' },
    { id: 'diab', label: 'Diabetes' },
    { id: 'cardio', label: 'Doenças cardiovasculares' },
    { id: 'hiv', label: 'HIV' },
    { id: 'hiper', label: 'Hipertensão' },
  ];

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-1">
        <h2 className="text-lg font-bold text-preto text-center md:text-left">Informações Adicionais</h2>
        <p className="text-[12px] text-preto/60 text-center md:text-left">Última etapa para completar seu cadastro.</p>
      </header>
      <div className="space-y-4">
        <p className="text-[14px] font-semibold text-preto">Possui alguma das condições? <span className="text-preto/60 font-normal">(marque se aplicar)</span></p>
        <div className="flex flex-wrap gap-3">
          {HEALTH_OPTIONS.map(opt => (
            <Chip
              key={opt.id}
              label={opt.label}
              selected={healthConditions.includes(opt.id)}
              onClick={() => toggleHealth(opt.id)}
              className="normal-case text-[12px] font-medium"
            />
          ))}
        </div>
        <p className="text-[10px] text-preto/60">* Informação para mapeamento de grupos de risco.</p>
      </div>
      <div className="flex flex-col gap-2">
        <Checkbox
          {...register('acceptRiskTerms', { required: 'Necessário aceitar os termos' })}
          label={<span>Li e concordo com os <button type="button" className="font-bold text-primaria underline-offset-2 hover:underline">Termos de Uso</button> e as <button type="button" className="font-bold text-primaria underline-offset-2 hover:underline">Políticas de Privacidade</button>.</span> as any}
        />
        {errors.acceptRiskTerms && <p className="text-[11px] text-red-600">{errors.acceptRiskTerms.message as string}</p>}
      </div>
    </div>
  );
}
