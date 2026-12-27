import type { WizardState } from './types';

export const initialState: WizardState = {
  step: 1,
  email: '',
  error: null,
  success: false,
};
