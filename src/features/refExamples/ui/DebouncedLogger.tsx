import { Box, TextField, Typography } from '@mui/material';
import { useEffect, useRef, useState, type ChangeEvent } from 'react';

export const DebouncedLogger = () => {
  const [value, setValue] = useState('');
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value;
    setValue(nextValue);

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      console.log('Введённый текст:', nextValue);
    }, 1000);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <Box>
      <Typography variant="h3" align="center" sx={{ mb: 6 }}>
        Компонент DebouncedLogger
      </Typography>

      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
        <TextField
          label="Введите текст"
          variant="outlined"
          value={value}
          onChange={handleChange}
          sx={{ width: '100%', maxWidth: 400 }}
        />
      </Box>
    </Box>
  );
};
