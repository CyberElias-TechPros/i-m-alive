import { Box, Card, CardContent, Typography, Stack, Button, Chip } from '@mui/material';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import { Link as RouterLink } from 'react-router-dom';
import type { Suggestion } from '../lib/rules';

const DOMAIN_COLOR: Record<string, 'success' | 'primary' | 'info' | 'secondary' | 'warning'> = {
  Nature: 'success',
  Mind: 'primary',
  Movement: 'info',
  Nutrition: 'secondary',
  Sleep: 'warning',
};

export function SuggestionsCard({ suggestions }: { suggestions: Suggestion[] }) {
  if (suggestions.length === 0) {
    return (
      <Card sx={{ mb: 2, borderColor: 'success.main' }} variant="outlined">
        <CardContent>
          <Stack direction="row" alignItems="center" spacing={1.5}>
            <AutoAwesomeRoundedIcon color="success" />
            <Box>
              <Typography fontWeight={700}>You're tending to yourself well</Typography>
              <Typography variant="body2" color="text.secondary">
                No nudges right now — keep listening to your body and the world around you.
              </Typography>
            </Box>
          </Stack>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card sx={{ mb: 2 }} variant="outlined">
      <CardContent>
        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
          <AutoAwesomeRoundedIcon color="success" />
          <Typography fontWeight={700}>Gentle nudges</Typography>
        </Stack>
        <Stack spacing={1.5}>
          {suggestions.map((s) => (
            <Box
              key={s.id}
              sx={{
                p: 1.5,
                borderRadius: 2,
                bgcolor: 'action.hover',
              }}
            >
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
                <Chip
                  size="small"
                  label={s.domain}
                  color={DOMAIN_COLOR[s.domain] ?? 'primary'}
                  variant="outlined"
                />
                <Typography fontWeight={600}>{s.title}</Typography>
              </Stack>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                {s.detail}
              </Typography>
              {s.cta && (
                <Button
                  component={RouterLink}
                  to={s.cta.path}
                  size="small"
                  variant="contained"
                  color={DOMAIN_COLOR[s.domain] ?? 'primary'}
                >
                  {s.cta.label}
                </Button>
              )}
            </Box>
          ))}
        </Stack>
      </CardContent>
    </Card>
  );
}
