import { z } from 'zod';
import type { validationSchema } from './validator';

export type RegistrationValues = z.infer<typeof validationSchema>;

export type LoginRequest = {};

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

export type RegistrationApiValues = {
  name: string;
  email: string;
  password: string;
};
