import { Box, Button, Typography } from '@mui/material';
import { useRef } from 'react';
import type { ClickData } from '../model/types';

export const ClickTimer = () => {
  const clickDataRef = useRef<ClickData>({
    startTime: null,
    clickCount: 0,
  });

  const clickHandler = () => {
    clickDataRef.current.clickCount += 1; // При старте тоже считаем клик

    if (!clickDataRef.current.startTime) {
      clickDataRef.current.startTime = Date.now();
      return;
    }
    const diffMs = Date.now() - clickDataRef.current.startTime; // разница в миллисекундах (например, 1540)
    const diffSeconds = (diffMs / 1000).toFixed(2); // в секундах с округлением (например, "1.54")

    console.log(
      `Прошло: (${diffSeconds} сек), всего ${clickDataRef.current.clickCount} кликов`
    );
  };

  return (
    <Box>
      <Typography variant="h3" align="center" sx={{ mb: 6 }}>
        Компонент ClickTimer
      </Typography>

      <Box>
        <Button type="button" variant="outlined" onClick={clickHandler}>
          Считаем клики
        </Button>
      </Box>
    </Box>
  );
};
