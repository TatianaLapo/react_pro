import { Box, Input, Typography } from '@mui/material';
import { useEffect, useRef, useState } from 'react';

export const PreviousInput = () => {
  const [value, setValue] = useState('');
  const [value2, setValue2] = useState('');
  const [_countChange, setCountChange] = useState(0);

  const prevValueRef = useRef({
    actualValue: value,
    prevValue: value,
  });

  useEffect(() => {
    if (!Object.is(prevValueRef.current.actualValue, value)) {
      prevValueRef.current = {
        prevValue: prevValueRef.current.actualValue,
        actualValue: value,
      };
      setCountChange(prev => prev + 1); //Добавила т.к. нужен рендер
      //после того как изменилось значение или будет отставание
    }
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
          Предыдущее состояние: {prevValueRef.current.prevValue}
        </Typography>
        <Input
          onChange={e => setValue2(e.target.value)}
          id="outlined-basic2"
          value={value2}
        />
      </Box>
    </Box>
  );
};
