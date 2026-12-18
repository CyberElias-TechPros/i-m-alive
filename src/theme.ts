import { createTheme } from '@mui/material/styles';

// Calm, nature-inspired "low-anxiety" wellness palette — forest greens,
// warm earth, and water teal, grounded in a soft leafy background.
export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#2F6B4F', light: '#5C9A78', dark: '#1E4733' },
    secondary: { main: '#D98E4A' },
    success: { main: '#4F9D69' },
    info: { main: '#4F8A9B' },
    background: { default: '#F3F7F1', paper: '#FFFFFF' },
    text: { primary: '#1C2A22', secondary: '#58685E' },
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
