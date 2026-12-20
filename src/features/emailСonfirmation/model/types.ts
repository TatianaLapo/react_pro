export type WizardState = {
  step: 1 | 2;
  email: string;
  error: string | null;
  success: boolean;
};
