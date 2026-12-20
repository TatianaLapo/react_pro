import { Box, Input, Typography } from '@mui/material';
import { useEffect, useRef, useState } from 'react';

export const PreviousInput = () => {
  const [value, setValue] = useState('');
  const prevValueRef = useRef('');

  useEffect(() => {
    prevValueRef.current = value;
  }, [value]);

  return (
    <Box>
      <Typography variant="h3" align="center" sx={{ mb: 6 }}>
        Компонент PreviousInput
      </Typography>

      <Box>
        <Input
          onChange={e => setValue(e.target.value)}
          id="outlined-basic"
          value={value}
        />
        <Typography
          variant="body2"
          align="center"
          sx={{ mb: 6, marginTop: '130px' }}
        >
          {/* eslint-disable-next-line react-hooks/refs */}
          Предыдущее состояние: {prevValueRef.current}
        </Typography>
      </Box>
    </Box>
  );
};
