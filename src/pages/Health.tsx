import { Box, Card, CardContent, Typography, Stack, Chip, Button } from '@mui/material';
import HealthAndSafetyRoundedIcon from '@mui/icons-material/HealthAndSafetyRounded';
import { Link as RouterLink } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';

const PLANNED = [
  'Everyday health-literacy explainers',
  'Prevention & hygiene guides',
  'How to read health information',
  'Navigating professional care',
  'Emergency & crisis signposting',
];

export default function Health() {
  return (
    <Box>
      <PageHeader
        title="Health Education"
        subtitle="Everyday health literacy, prevention and navigating care"
      />
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Stack direction="row" spacing={1.5} alignItems="flex-start">
            <HealthAndSafetyRoundedIcon color="primary" sx={{ fontSize: 32 }} />
            <Box>
              <Typography fontWeight={700}>Understand, don't self-diagnose</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                I'm Alive supports health literacy and education. It is not a diagnostic
                tool and never presents itself as a replacement for a healthcare
                professional. Higher-risk content always carries an evidence label and,
                where needed, qualified review.
              </Typography>
            </Box>
          </Stack>
        </CardContent>
      </Card>

      <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1 }}>
        Planned for this domain
      </Typography>
      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 2 }}>
        {PLANNED.map((p) => (
          <Chip key={p} label={p} variant="outlined" color="primary" />
        ))}
      </Stack>

      <Card variant="outlined">
        <CardContent>
          <Typography variant="caption" color="text.secondary">
            Roadmap: Phase 2–4. All health content follows CONTENT_POLICY.md (evidence
            classification, prohibited claims, safety guardrails).
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mt: 1.5 }}>
            <Button component={RouterLink} to="/learn" variant="contained">
              Learn & Discover
            </Button>
            <Button component={RouterLink} to="/mood" variant="outlined">
              Mind & Emotional
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
