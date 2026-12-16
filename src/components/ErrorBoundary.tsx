import { Component, type ReactNode } from 'react';
import { Box, Typography, Button } from '@mui/material';
import ReportProblemRoundedIcon from '@mui/icons-material/ReportProblemRounded';

interface Props {
  children: ReactNode;
}

interface State {
  error: Error | null;
}

/**
 * Top-level error boundary so a single render failure shows a calm, recoverable
 * screen instead of a blank page. I'm Alive is local-first: a crash never touches
 * the user's stored data.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error) {
    // Local-only: surface to console; nothing leaves the device.
    console.error('I’m Alive crashed:', error);
  }

  render() {
    if (this.state.error) {
      return (
        <Box
          role="alert"
          sx={{ p: 3, maxWidth: 480, mx: 'auto', textAlign: 'center', mt: 8 }}
        >
          <ReportProblemRoundedIcon color="error" sx={{ fontSize: 40, mb: 1 }} />
          <Typography variant="h6" gutterBottom>
            Something went wrong
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            I’m Alive hit an unexpected error. Your data stays on this device. Try
            reloading — if it keeps happening, use Settings to export your backup.
          </Typography>
          <Button variant="contained" onClick={() => window.location.reload()}>
            Reload
          </Button>
        </Box>
      );
    }
    return this.props.children;
  }
}
