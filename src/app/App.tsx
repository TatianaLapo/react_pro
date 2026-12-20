import { createTheme, ThemeProvider } from '@mui/material';
import { RefExamplesPage } from 'pages/refExamples';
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
        <RefExamplesPage />
        <ToastContainer />
      </ThemeProvider>
    </>
  );
}

export default App;
