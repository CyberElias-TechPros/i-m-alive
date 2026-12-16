import { Box, Typography, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export default function NotFound() {
  return (
    <Box sx={{ textAlign: 'center', py: 8 }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Lost in the woods
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        That page doesn't exist. Let's get you back to calm.
      </Typography>
      <Button variant="contained" component={RouterLink} to="/">
        Back to home
      </Button>
    </Box>
  );
}
