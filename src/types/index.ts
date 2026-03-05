export interface FormData {
  phone: string;
  password: string;
  ageAgreement: boolean;
  bonusAgreement: boolean;
}

export type SubmitStatus = 'idle' | 'success' | 'error' | null;