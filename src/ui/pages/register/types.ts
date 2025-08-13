// Tipos compartilhados do Register Wizard
export type RegisterUserType = 'person' | 'institution';

export interface BaseFields {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
  userType: RegisterUserType;
  cpf?: string;
  institutionName?: string;
  cnpj?: string;
  healthConditions?: string[];
  acceptRiskTerms?: boolean;
  birthDate?: string;
  phone?: string;
  mentalHealthProfessional?: boolean;
}
