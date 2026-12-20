import { useState, type SyntheticEvent } from 'react';
import { Box, Tab, Tabs } from '@mui/material';
import { CustomTabPanel } from 'shared/ui';
import {
  ClickTimer,
  DebouncedLogger,
  FocusTracker,
  PreviousInput,
  WebSocketLogger,
} from 'features/refExamples';

export function RefExamplesTabPanel() {
  const [value, setValue] = useState(0);

  const handleChange = (_event: SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="Вкладки">
          <Tab label="ClickTimer" />
          <Tab label="PreviousInput" />
          <Tab label="FocusTracker" />
          <Tab label="DebouncedLogger" />
          <Tab label="WebSocketLogger" />
        </Tabs>
      </Box>

      <CustomTabPanel value={value} index={0}>
        <ClickTimer />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <PreviousInput />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <FocusTracker />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={3}>
        <DebouncedLogger />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={4}>
        <WebSocketLogger />
      </CustomTabPanel>
    </Box>
  );
}
