import { z } from 'zod';

export const validationSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Email обязателен')
    .pipe(z.email('Некорректный формат email')),
  password: z
    .string()
    .trim()
    .min(1, 'Пароль обязателен')
    .min(6, 'Пароль должен содержать минимум 6 символов'),
});
