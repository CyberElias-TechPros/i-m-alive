import { Box, Card, CardContent, Typography, Stack, Chip, Button } from '@mui/material';
import LocalFloristRoundedIcon from '@mui/icons-material/LocalFloristRounded';
import { Link as RouterLink } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';

const PLANNED = [
  'Plant care & growth tracker',
  'Seasonal planting calendar',
  'Compost & soil log',
  'Food-growing guides',
  'Local plant identification (via Pl@ntNet/GBIF, with safety warnings)',
];

export default function Garden() {
  return (
    <Box>
      <PageHeader
        title="Grow & Garden"
        subtitle="Home gardening, soil, composting and food growing"
      />
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Stack direction="row" spacing={1.5} alignItems="flex-start">
            <LocalFloristRoundedIcon color="success" sx={{ fontSize: 32 }} />
            <Box>
              <Typography fontWeight={700}>Nourishment starts in the soil</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                Growing even a little of your own food is one of the most direct,
                nature-connected ways to improve everyday wellbeing. This domain will
                bring gardening and food-growing knowledge into I'm Alive.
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
          <Chip key={p} label={p} variant="outlined" color="success" />
        ))}
      </Stack>

      <Card variant="outlined">
        <CardContent>
          <Typography variant="caption" color="text.secondary">
            Roadmap: this domain is part of Phase 3 (Nature & Environment). It stays
            local-first, with plant identification only via vetted APIs and clear
            "suggestion, not safety advice" warnings.
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mt: 1.5 }}>
            <Button component={RouterLink} to="/nature" variant="contained" color="success">
              Explore Nature
            </Button>
            <Button component={RouterLink} to="/nutrition" variant="outlined">
              Food & Nutrition
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
