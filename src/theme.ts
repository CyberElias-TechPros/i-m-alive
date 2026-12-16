import { createTheme } from '@mui/material/styles';

// Calm, nature-inspired "low-anxiety" wellness palette.
export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#2E7D5B', light: '#5BA981', dark: '#1F5A3F' },
    secondary: { main: '#E8A33D' },
    success: { main: '#3C9D6E' },
    info: { main: '#5B8FB5' },
    background: { default: '#F7F9F6', paper: '#FFFFFF' },
    text: { primary: '#1F2D27', secondary: '#5C6B63' },
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily:
      '"Inter", "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
    h4: { fontWeight: 700, letterSpacing: '-0.02em' },
    h5: { fontWeight: 700, letterSpacing: '-0.01em' },
    h6: { fontWeight: 700 },
    subtitle1: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: { boxShadow: '0 2px 14px rgba(31,90,63,0.06)' },
      },
    },
    MuiButton: { defaultProps: { disableElevation: true } },
    MuiAppBar: {
      styleOverrides: {
        root: { backgroundImage: 'none' },
      },
    },
  },
});
