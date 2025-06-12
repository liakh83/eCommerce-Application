import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  typography: {
    fontFamily: 'Roboto, Helvetica, Arial, sans-serif',
    h3: {
      fontSize: '20px',
      fontWeight: 600,
      letterSpacing: '0.06em',
    },
    body2: {
      fontSize: '14px',
      fontWeight: 300,
      lineHeight: 1.4,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        ':root': {
          '--color-base': '#fff',
          '--color-light': '#f5f5f5',
          '--mui-primary': '#1976d2',
          '--color-dark': '#000',
        },
        body: {
          width: '100%',
          height: '100%',
        },
      },
    },
  },
});
