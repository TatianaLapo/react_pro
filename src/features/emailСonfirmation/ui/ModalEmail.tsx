import { startTransition, useActionState, useCallback, useEffect } from 'react';
import { initialState } from '../model';
import { wizardAction } from '../model/wizardAction';
import {
  Box,
  Button,
  CircularProgress,
  Modal,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';

interface ModalEmailProps {
  open: boolean;
  onClose: () => void;
}

export const ModalEmail = ({ open, onClose }: ModalEmailProps) => {
  const [state, formAction, isPending] = useActionState(
    wizardAction,
    initialState
  );

  const handleClose = useCallback(() => {
    if (isPending) return; // не даём закрыть во время отправки
    onClose();
    const resetData = new FormData();
    resetData.set('intent', 'reset');
    startTransition(() => {
      formAction(resetData);
    });
  }, [isPending, onClose, formAction]);

  useEffect(() => {
    if (state.success) {
      handleClose();
    }
  }, [state.success, handleClose]);

  return (
    <Modal
      open={open}
      onClose={handleClose}
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2, // отступ от краёв на узких экранах
      }}
    >
      <Paper
        component="form"
        action={formAction}
        variant="outlined"
        sx={{ p: 3, maxWidth: 420 }}
      >
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: 'block', mb: 1 }}
        >
          Шаг {state.step} из 2
        </Typography>

        {/* ШАГ 1: Ввод email */}
        {state.step === 1 && (
          <Stack spacing={2}>
            <Typography variant="h6">Подписка на рассылку</Typography>

            <TextField
              name="email"
              label="Email"
              placeholder="name@example.com"
              fullWidth
              variant="outlined"
              defaultValue={state.email}
              disabled={isPending}
              error={!!state.error}
              helperText={state.error}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={isPending}
            >
              Далее
            </Button>
          </Stack>
        )}

        {/* ШАГ 2: Подтверждение подписки */}
        {state.step === 2 && (
          <Stack spacing={2}>
            <Typography variant="h6">Подтвердите подписку</Typography>

            <Typography variant="body1">
              Письма будут приходить на адрес:{' '}
              <Box component="strong">{state.email}</Box>
            </Typography>

            <Stack direction="row" spacing={1.5}>
              <Button
                type="submit"
                name="intent"
                value="back"
                variant="outlined"
                fullWidth
                disabled={isPending}
              >
                Изменить
              </Button>

              <Button
                type="submit"
                name="intent"
                value="confirm"
                variant="contained"
                fullWidth
                disabled={isPending}
                startIcon={
                  isPending ? (
                    <CircularProgress size={18} color="inherit" />
                  ) : null
                }
              >
                {isPending ? 'Отправка...' : 'Подтвердить'}
              </Button>
            </Stack>
          </Stack>
        )}
      </Paper>
    </Modal>
  );
};
