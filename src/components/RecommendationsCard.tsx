import {
  Box,
  Card,
  CardContent,
  Typography,
  Stack,
  Button,
  Chip,
  Divider,
} from '@mui/material';
import RecommendIcon from '@mui/icons-material/RecommendRounded';
import ForestRoundedIcon from '@mui/icons-material/ForestRounded';
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded';
import SelfImprovementRoundedIcon from '@mui/icons-material/SelfImprovementRounded';
import { Link as RouterLink } from 'react-router-dom';
import type { Recommendations } from '../lib/recommend';

export function RecommendationsCard({ recs }: { recs: Recommendations }) {
  return (
    <Card sx={{ mb: 2 }} variant="outlined">
      <CardContent>
        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
          <RecommendIcon color="primary" />
          <Typography fontWeight={700}>Recommended for you</Typography>
        </Stack>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
          Based on today — picked from the open-content library.
        </Typography>

        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>
          Try a nature moment
        </Typography>
        <Stack spacing={1} sx={{ mt: 0.5, mb: 1.5 }}>
          {recs.nature.map((a) => (
            <Box key={a.id} sx={{ p: 1.25, borderRadius: 2, bgcolor: 'action.hover' }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <ForestRoundedIcon color="success" fontSize="small" />
                <Typography fontWeight={600}>{a.title}</Typography>
                <Box sx={{ flexGrow: 1 }} />
                <Chip size="small" label={`${a.durationMin} min`} variant="outlined" />
              </Stack>
              <Typography variant="body2" color="text.secondary">
                {a.benefit}
              </Typography>
            </Box>
          ))}
          <Button component={RouterLink} to="/nature" size="small" variant="text" color="success">
            Open Nature →
          </Button>
        </Stack>

        <Divider sx={{ my: 1 }} />

        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>
          Learn something
        </Typography>
        <Stack spacing={1} sx={{ mt: 0.5, mb: 1.5 }}>
          {recs.learning.map((l) => (
            <Box key={l.id} sx={{ p: 1.25, borderRadius: 2, bgcolor: 'action.hover' }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <MenuBookRoundedIcon color="primary" fontSize="small" />
                <Box>
                  <Typography fontWeight={600}>{l.title}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {l.source}
                  </Typography>
                </Box>
              </Stack>
            </Box>
          ))}
          <Button component={RouterLink} to="/learn" size="small" variant="text">
            Open Learn & Discover →
          </Button>
        </Stack>

        {recs.programme && (
          <>
            <Divider sx={{ my: 1 }} />
            <Stack direction="row" spacing={1} alignItems="center">
              <SelfImprovementRoundedIcon color="secondary" />
              <Box sx={{ flexGrow: 1 }}>
                <Typography variant="caption" color="text.secondary">
                  Programme
                </Typography>
                <Typography fontWeight={600}>{recs.programme.title}</Typography>
              </Box>
              <Button
                component={RouterLink}
                to="/programmes"
                size="small"
                variant="contained"
                color="secondary"
              >
                View
              </Button>
            </Stack>
          </>
        )}
      </CardContent>
    </Card>
  );
}
