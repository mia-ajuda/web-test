import { useFormContext } from 'react-hook-form';
import { Input } from '../../../components/form/Input';
import { Checkbox } from '../../../components/form/Checkbox';
import { validateEmail } from '../../../../utils/validators';
import { BaseFields } from '../types';

interface Props { errors: any }

export function StepAccess({ errors }: Props) {
  const { register, watch } = useFormContext<BaseFields>();
  const pwd = watch('password');
  return (
    <div className="flex flex-col gap-5">
      <header className="space-y-1">
        <h2 className="text-lg font-semibold text-preto">Dados de Acesso</h2>
        <p className="text-xs text-preto/60">Crie suas credenciais iniciais para acessar a plataforma.</p>
      </header>
      <Input label="Nome completo" id="name" {...register('name', { required: 'Informe seu nome' })} error={errors.name} />
      <Input label="E-mail" id="email" type="email" {...register('email', { required: 'Informe o e-mail', validate: (v) => validateEmail(v) || 'E-mail inválido' })} error={errors.email} />
      <Input label="Senha" id="password" type="password" passwordToggle {...register('password', { required: 'Informe a senha', minLength: { value: 6, message: 'Mínimo 6 caracteres' } })} error={errors.password} />
      <Input label="Confirmar senha" id="confirmPassword" type="password" passwordToggle {...register('confirmPassword', { required: 'Confirme a senha', validate: (v) => v === pwd || 'Senhas não conferem' })} error={errors.confirmPassword} />
      <Checkbox {...register('acceptTerms', { required: 'Necessário aceitar os termos' })} label="Aceito os termos de uso" />
      {errors.acceptTerms && <p className="text-[11px] text-red-600">{errors.acceptTerms.message as string}</p>}
    </div>
  );
}
