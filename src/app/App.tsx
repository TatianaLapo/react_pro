import { createTheme, ThemeProvider } from '@mui/material';
import { RegistrationPage } from 'pages/registration';
import { ToastContainer } from 'react-toastify';

const lightTheme = createTheme({
  palette: {
    mode: 'light',
  },
});

function App() {
  return (
    <>
      <ThemeProvider theme={lightTheme}>
        <RegistrationPage />
        <ToastContainer />
      </ThemeProvider>
    </>
  );
}

export default App;
