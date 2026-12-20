import { z } from 'zod';

export const validationSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Email обязателен')
    .pipe(z.email('Некорректный формат email')),
});
