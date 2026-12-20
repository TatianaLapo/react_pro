import { Box, Button, Input, Typography } from '@mui/material';
import { type FocusEvent, useRef, useState } from 'react';
import type { FocusTrackerData } from '../model/types';

export const FocusTracker = () => {
  const [value, setValue] = useState('');
  const [value2, setValue2] = useState('');
  const input1Ref = useRef<HTMLInputElement>(null);
  const input2Ref = useRef<HTMLInputElement>(null);
  const ref = useRef<FocusTrackerData>({
    clickCount: 0,
    actualInputTarget: null,
  });

  const handleFocus = (event: FocusEvent<HTMLInputElement>) => {
    if (
      event.relatedTarget &&
      ref.current.actualInputTarget !== event.currentTarget //проверяем нажатие кнопки если фокус уже на 1 поле
    ) {
      // Фокус действительно перешел с другого элемента
      ref.current!.clickCount += 1;
      ref.current.actualInputTarget = event.currentTarget;
      console.log('Смена фокуса:', ref.current.clickCount);
    }
  };

  const clickHandler = () => {
    input1Ref.current?.focus();
  };

  return (
    <Box>
      <Typography variant="h3" align="center" sx={{ mb: 6 }}>
        Компонент FocusTracker
      </Typography>

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 4,
          mb: 4,
        }}
      >
        <Input
          inputRef={input1Ref}
          onChange={e => setValue(e.target.value)}
          onFocus={handleFocus}
          id="outlined-basic"
          value={value}
        />
        <Input
          inputRef={input2Ref}
          onChange={e => setValue2(e.target.value)}
          onFocus={handleFocus}
          id="outlined-basic2"
          value={value2}
        />
        <Button
          type="button"
          variant="outlined"
          onClick={clickHandler}
          //   sx={{ mb: 6, marginBottom: '130px' }}
        >
          Сфокусировать на первом
        </Button>
      </Box>
    </Box>
  );
};
