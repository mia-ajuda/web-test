import { useFormContext } from 'react-hook-form';
import { Chip } from '../../../components/form/Chip';
import { Input } from '../../../components/form/Input';
import { Checkbox } from '../../../components/form/Checkbox';
import { validateCPF, validateCNPJ } from '../../../../utils/validators';
import { BaseFields, RegisterUserType } from '../types';

interface Props { userType: RegisterUserType; setValue: any; }

export function StepPersonal({ userType, setValue }: Props) {
  const { register, formState: { errors } } = useFormContext<BaseFields>();
  return (
    <div className="flex flex-col gap-5">
      <header className="space-y-1">
        <h2 className="text-lg font-semibold text-preto">Dados Pessoais</h2>
        <p className="text-xs text-preto/60">Informe os dados para personalizar sua experiência.</p>
      </header>
      <div className="flex gap-2">
        <Chip label="Pessoa" selected={userType === 'person'} onClick={() => setValue('userType', 'person')} />
        <Chip label="Instituição" selected={userType === 'institution'} onClick={() => setValue('userType', 'institution')} />
      </div>
      {userType === 'person' && (
        <div className="flex flex-col gap-4">
          <Input
            label="CPF"
            id="cpf"
            placeholder="Ex: 999.999.999-99"
            {...register('cpf', { required: 'Informe o CPF', validate: v => validateCPF(v ?? '') || 'CPF inválido' })}
            error={errors.cpf}
          />
          <Input
            label="Data de Nascimento"
            id="birthDate"
            type="date"
            {...register('birthDate')}
            error={errors.birthDate}
          />
          <Input
            label="Telefone"
            id="phone"
            placeholder="Ex: (99)99999-9999"
            {...register('phone')}
            error={errors.phone}
          />
          <Checkbox
            {...register('mentalHealthProfessional')}
            label="Sou profissional de saúde mental"
          />
        </div>
      )}
      {userType === 'institution' && (
        <div className="flex flex-col gap-4">
          <Input
            label="Nome da Instituição"
            id="institutionName"
            placeholder="Ex: Maria Silva"
            {...register('institutionName', { required: 'Informe o nome' })}
            error={errors.institutionName}
          />
          <Input
            label="CNPJ"
            id="cnpj"
            placeholder="Ex: 99.999.999/0001-99"
            {...register('cnpj', { required: 'Informe o CNPJ', validate: v => validateCNPJ(v ?? '') || 'CNPJ inválido' })}
            error={errors.cnpj}
          />
          <Input
            label="Telefone"
            id="phone"
            placeholder="Ex: (99)99999-9999"
            {...register('phone')}
            error={errors.phone}
          />
          <Checkbox
            {...register('acceptTerms', { required: 'Necessário aceitar os termos' })}
            label={<span>Li e concordo com os <button type="button" className="font-bold text-primaria underline-offset-2 hover:underline">Termos de Uso</button> e as <button type="button" className="font-bold text-primaria underline-offset-2 hover:underline">Políticas de privacidade</button>.</span> as any}
          />
          {errors.acceptTerms && <p className="text-[11px] text-red-600">{errors.acceptTerms.message as string}</p>}
        </div>
      )}
    </div>
  );
}
