import { handler, parseErrorWithZod } from 'shared/lib';
import type { WizardState } from './types';
import { validationSchema } from './validator';
import { toast } from 'react-toastify';
import { initialState } from './initialValues';

export async function wizardAction(
  prevState: WizardState,
  formData: FormData
): Promise<WizardState> {
  const intent = formData.get('intent');

  // Возврат на Шаг 1 для изменения email
  if (intent === 'back') {
    return {
      ...prevState,
      step: 1,
      error: null,
    };
  }

  // ШАГ 1: Валидация email
  if (prevState.step === 1) {
    const rawEmail = String(formData.get('email') ?? '');
    const parsed = validationSchema.safeParse({ email: rawEmail });

    if (!parsed.success) {
      return {
        ...prevState,
        email: rawEmail,
        error: parsed.error.issues[0]?.message ?? 'Ошибка валидации',
      };
    }

    return {
      step: 2,
      email: rawEmail, //parsed.data,
      error: null,
      success: false,
    };
  }

  // ШАГ 2: Отправка на сервер
  if (prevState.step === 2 && intent === 'confirm') {
    try {
      await handler({ email: prevState.email });
      toast.success('Подписка оформлена!');
      return {
        ...prevState,
        error: null,
        success: true,
      };
    } catch (error) {
      const errorMessage = parseErrorWithZod(error).message;
      toast.error(errorMessage);
      return {
        ...prevState,
        error: errorMessage,
        success: false,
      };
    }
  }

  //Сброс
  if (intent === 'reset') {
    return initialState;
  }

  return prevState;
}
