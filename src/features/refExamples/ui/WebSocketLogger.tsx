import { Box, Button, Typography } from '@mui/material';
import { useEffect, useRef } from 'react';

export const WebSocketLogger = () => {
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    socketRef.current = new WebSocket('wss://ws.postman-echo.com/raw');

    socketRef.current.onmessage = event => {
      const message = JSON.parse(event.data);
      console.log('Новое сообщение:', message);
    };

    return () => {
      socketRef.current?.close();
    };
  }, []);

  const sendMessage = (text: string) => {
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      socketRef.current.send(JSON.stringify({ type: 'chat', text }));
    }
  };
  return (
    <Box>
      <Typography variant="h3" align="center" sx={{ mb: 6 }}>
        Компонент WebSocketLogger
      </Typography>
      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
        <Button variant="contained" onClick={() => sendMessage('hello')}>
          Send
        </Button>
      </Box>
    </Box>
  );
};
