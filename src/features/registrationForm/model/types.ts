import { z } from 'zod';
import type { validationSchema } from './validator';

export type RegistrationValues = z.infer<typeof validationSchema>;
