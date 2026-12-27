import { z } from 'zod';
import type { validationSchema } from './validator';

export type loginValues = z.infer<typeof validationSchema>;

export interface SignResponseSuccess {
  user: {
    id: string;
    email: string;
  };
  accessToken: string;
}

export interface SignResponseError {
  statusCode: number;
  message: string[];
  error: string;
}
