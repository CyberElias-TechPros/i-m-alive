import { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Stack,
  Chip,
  Button,
} from '@mui/material';
import LocalFloristRoundedIcon from '@mui/icons-material/LocalFloristRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import { Link as RouterLink } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { PLANTING_CALENDAR, monthPlan } from '../lib/datasets/planting';
import { useLanguage, translate } from '../i18n';

const PLANNED = [
  'Plant care & growth tracker',
  'Compost & soil log',
  'Food-growing guides',
  'Local plant identification (via Pl@ntNet/GBIF, with safety warnings)',
];

export default function Garden() {
  const [month, setMonth] = useState(new Date().getMonth());
  const plan = monthPlan(month);
  const [lang] = useLanguage();

  return (
    <Box>
      <PageHeader
        title={translate(lang, 'page.garden.title')}
        subtitle={translate(lang, 'page.garden.subtitle')}
      />
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Stack direction="row" spacing={1.5} alignItems="flex-start">
            <LocalFloristRoundedIcon color="success" sx={{ fontSize: 32 }} />
            <Box>
              <Typography fontWeight={700}>Nourishment starts in the soil</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                Growing even a little of your own food is one of the most direct,
                nature-connected ways to improve everyday wellbeing. This domain brings
                gardening and food-growing knowledge into I'm Alive.
              </Typography>
            </Box>
          </Stack>
        </CardContent>
      </Card>

      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
            <CalendarMonthRoundedIcon color="success" />
            <Typography fontWeight={700}>Seasonal planting calendar</Typography>
          </Stack>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
            A generalised guide oriented to a warm / tropical year (e.g. Lagos, Nigeria
            and much of West Africa). Windows vary by microclimate, soil and local
            practice — treat as a starting point, not a rule.
          </Typography>

          <Stack
            direction="row"
            spacing={1}
            sx={{ overflowX: 'auto', pb: 1, mb: 1.5 }}
            useFlexGap
          >
            {PLANTING_CALENDAR.map((mp) => (
              <Chip
                key={mp.month}
                label={mp.name.slice(0, 3)}
                clickable
                color={mp.month === month ? 'success' : 'default'}
                variant={mp.month === month ? 'filled' : 'outlined'}
                onClick={() => setMonth(mp.month)}
              />
            ))}
          </Stack>

          <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 0.5 }}>
            {plan.name}
          </Typography>
          {plan.note && (
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
              {plan.note}
            </Typography>
          )}

          <Stack spacing={1}>
            <Box>
              <Typography variant="caption" color="success.main" fontWeight={700}>
                Sow
              </Typography>
              <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                {plan.sow.length ? (
                  plan.sow.map((c) => (
                    <Chip key={c} label={c} size="small" variant="outlined" color="success" />
                  ))
                ) : (
                  <Typography variant="caption" color="text.secondary">
                    —
                  </Typography>
                )}
              </Stack>
            </Box>
            <Box>
              <Typography variant="caption" color="primary" fontWeight={700}>
                Plant out
              </Typography>
              <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                {plan.plant.length ? (
                  plan.plant.map((c) => (
                    <Chip key={c} label={c} size="small" variant="outlined" />
                  ))
                ) : (
                  <Typography variant="caption" color="text.secondary">
                    —
                  </Typography>
                )}
              </Stack>
            </Box>
            <Box>
              <Typography variant="caption" color="secondary" fontWeight={700}>
                Harvest
              </Typography>
              <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                {plan.harvest.length ? (
                  plan.harvest.map((c) => (
                    <Chip key={c} label={c} size="small" variant="outlined" color="secondary" />
                  ))
                ) : (
                  <Typography variant="caption" color="text.secondary">
                    —
                  </Typography>
                )}
              </Stack>
            </Box>
          </Stack>

          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1.5 }}>
            Source: open-access agricultural extension & gardening guidance (e.g. FAO,
            national extension services). Educational only — verify with local experts.
          </Typography>
        </CardContent>
      </Card>

      <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1 }}>
        Still planned for this domain
      </Typography>
      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 2 }}>
        {PLANNED.map((p) => (
          <Chip key={p} label={p} variant="outlined" color="success" />
        ))}
      </Stack>

      <Card variant="outlined">
        <CardContent>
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
