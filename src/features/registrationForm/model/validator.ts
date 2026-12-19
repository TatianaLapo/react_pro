import { getDuplicateIndexes } from 'shared/lib';
import { z } from 'zod';

export const validationSchema = z
  .object({
    username: z.string().trim().min(1, 'Имя пользователя обязательно'),
    email: z
      .string()
      .trim()
      .min(1, 'Email обязателен')
      .includes('@', { message: 'Строка должна содержать символ @' })
      .pipe(z.email('Некорректный формат email')),
    pass: z
      .string()
      .trim()
      .min(1, 'Пароль обязателен')
      .min(6, 'Пароль должен содержать минимум 6 символов'),
    verificationPass: z
      .string()
      .trim()
      .min(1, 'Подтверждение пароля обязательно'),
    urls: z
      .array(
        z.object({
          value: z
            .string()
            .trim()
            .min(1, 'URL не может быть пустым')
            .pipe(z.url('Некорректный URL')),
        })
      )
      .min(1, 'Добавьте хотя бы один URL')
      .superRefine((urls, ctx) => {
        const names = urls.map(({ value }) => value.toLowerCase());
        getDuplicateIndexes(names)
          .filter(index => names[index])
          .forEach(index => {
            ctx.addIssue({
              path: [index, 'value'],
              code: 'custom',
              message: 'Такой URL уже добавлен',
            });
          });
      }),
  })
  .refine(
    ({ pass, verificationPass }) =>
      !pass || !verificationPass || Object.is(pass, verificationPass),
    {
      path: ['verificationPass'],
      message: 'Подтверждение пароля должно совпадать с паролем',
    }
  );
