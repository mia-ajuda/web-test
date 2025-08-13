import { Input, InputProps } from './Input';
import { useForm } from 'react-hook-form';

export default {
  title: 'Form/Input',
  component: Input,
  args: { label: 'E-mail', placeholder: 'Digite seu e-mail' }
};

export const Default = {};
export const Password = { args: { label: 'Senha', type: 'password', passwordToggle: true } };
export const WithError = {
  render: (args: InputProps) => {
    const { register } = useForm<{ email: string }>({});
    return <Input {...args} {...register('email')} error={'Mensagem de erro'} />;
  }
};
