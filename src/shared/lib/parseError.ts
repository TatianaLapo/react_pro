import { z } from 'zod';

const ErrorSchema = z.looseObject({
  message: z.string(),
});

export const parseErrorWithZod = (error: unknown) => {
  const result = ErrorSchema.safeParse(error);

  if (result.success) {
    return result.data;
  }

  return {
    message: 'Unknown error',
  };
};
