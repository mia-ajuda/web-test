// CPF validation based on official algorithm
export function validateCPF(raw: string): boolean {
  const cpf = raw.replace(/\D/g, '');
  if (!cpf || cpf.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(cpf)) return false;
  let sum = 0;
  for (let i = 0; i < 9; i++) sum += parseInt(cpf.charAt(i)) * (10 - i);
  let rev = 11 - (sum % 11);
  if (rev === 10 || rev === 11) rev = 0;
  if (rev !== parseInt(cpf.charAt(9))) return false;
  sum = 0;
  for (let i = 0; i < 10; i++) sum += parseInt(cpf.charAt(i)) * (11 - i);
  rev = 11 - (sum % 11);
  if (rev === 10 || rev === 11) rev = 0;
  return rev === parseInt(cpf.charAt(10));
}

export function validateCNPJ(raw: string): boolean {
  const cnpj = raw.replace(/\D/g, '');
  if (!cnpj || cnpj.length !== 14) return false;
  if (/^(\d)\1{13}$/.test(cnpj)) return false;
  let sum = 0;
  let pos = 12;
  for (let i = 0; i < 14; i++) {
    sum += parseInt(cnpj.charAt(i)) * (pos--);
    if (pos < 2) pos = 9;
  }
  const rev = 11 - (sum % 11);
  return rev === parseInt(cnpj.charAt(13));
}

export function validateEmail(email: string): boolean {
  return /^(?:[a-zA-Z0-9_'^&+\-])+(?:\.(?:[a-zA-Z0-9_'^&+\-])+)*@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/.test(email);
}

export function validatePhone(phone: string): boolean {
  if (!phone) return true; // optional
  // Accept formats like (99) 99999-9999 or 99999999999
  return /^(\(?\d{2}\)?\s?)?(9?\d{4})-?\d{4}$/.test(phone.replace(/\s+/g, ''));
}

export function validateCEP(cep: string): boolean {
  if (!cep) return true; // optional for now
  return /^\d{5}-?\d{3}$/.test(cep);
}
