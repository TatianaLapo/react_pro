import { Box, Button } from '@mui/material';
import { useState } from 'react';
import { ModalEmail } from './ModalEmail';

export const EmailConfirmation = () => {
  const [openModal, setOpenModal] = useState(false);

  return (
    <Box>
      <Button onClick={() => setOpenModal(true)}>
        Подписаться на рассылку
      </Button>
      <ModalEmail open={openModal} onClose={() => setOpenModal(false)} />
    </Box>
  );
};
