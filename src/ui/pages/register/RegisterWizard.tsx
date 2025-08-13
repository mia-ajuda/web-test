import { useCallback, useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { Breadcrumbs } from '../../components/form/Breadcrumbs';
import { Button } from '../../components/Button';
import { StepAccess } from './steps/StepAccess';
import { StepPersonal } from './steps/StepPersonal';
import { StepAdditional } from './steps/StepAdditional';
import { BaseFields } from './types';

const DEFAULT_VALUES: Partial<BaseFields> = {
  userType: 'person',
  acceptTerms: false,
  healthConditions: [],
  acceptRiskTerms: false,
  birthDate: undefined,
  phone: '',
  mentalHealthProfessional: false,
};

export function RegisterWizard() {
  const [current, setCurrent] = useState(1);
  const methods = useForm<BaseFields>({ defaultValues: DEFAULT_VALUES as any, mode: 'onBlur', shouldUnregister: false });
  const { handleSubmit, watch, setValue, formState: { errors } } = methods;
  const userType = watch('userType');

  const breadcrumbItems = [
    { label: 'Acesso', step: 1 },
    { label: userType === 'person' ? 'Perfil' : 'Dados', step: 2 },
    { label: 'Complemento', step: 3 },
  ];

  const goTo = useCallback((step: number) => {
    setCurrent(step);
  }, []);

  const onSubmit = (data: BaseFields) => {
    // In a real app call API
    console.log('REGISTER SUBMIT', data);
    alert('Cadastro enviado!');
  };

  const next = () => {
    if (current === 2 && userType === 'institution') {
      // final submission for institution
      handleSubmit(onSubmit)();
    } else if (current === 3) {
      handleSubmit(onSubmit)();
    } else {
      setCurrent(c => c + 1);
    }
  };
  const prev = () => setCurrent(c => Math.max(1, c - 1));

  return (
    <FormProvider {...methods}>
      <div className="max-w-xl mx-auto flex flex-col gap-8">
        <Breadcrumbs
          items={breadcrumbItems.filter(b => userType === 'person' || b.step !== 3)}
          current={current}
          onNavigate={(s) => s < current && goTo(s)}
        />
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-8 bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-preto/10 p-6 md:p-8"
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              // Avoid accidental submit mid-step
              e.preventDefault();
            }
          }}
        >
          {current === 1 && (
            <StepAccess errors={errors} />
          )}
          {current === 2 && (
            <StepPersonal userType={userType} setValue={setValue} />
          )}
          {current === 3 && userType === 'person' && (
            <StepAdditional />
          )}

          <div className="flex items-center justify-between gap-4 pt-2">
            <Button type="button" variant="ghost" disabled={current === 1} onClick={prev}>Voltar</Button>
            <div className="flex gap-3">
              {((current === 2 && userType === 'institution') || (current === 3 && userType === 'person')) ? (
                <Button
                  type="button"
                  onClick={next}
                  disabled={current === 3 && userType === 'person' && !methods.getValues('acceptRiskTerms')}
                >Enviar</Button>
              ) : (
                <Button type="button" onClick={next}>Continuar</Button>
              )}
            </div>
          </div>
        </form>
      </div>
    </FormProvider>
  );
}
