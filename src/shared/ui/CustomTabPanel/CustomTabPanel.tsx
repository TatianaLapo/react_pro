import { type ReactNode } from 'react';
import { Box, type BoxProps } from '@mui/material';

interface CustomTabPanelProps extends BoxProps {
  children?: ReactNode;
  index: number; // Порядковый номер (или строковый ключ) этой панели
  value: number; // Текущая активная вкладка из состояния Tabs
}

export function CustomTabPanel({
  children,
  value,
  index,
  sx,
  ...other
}: CustomTabPanelProps) {
  const isActive = value === index;

  return (
    <Box
      role="tabpanel"
      hidden={!isActive}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
      sx={{ p: 3, ...sx }}
      {...other}
    >
      {isActive && children}
    </Box>
  );
}
