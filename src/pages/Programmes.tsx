import { Box, Card, CardContent, Typography, Stack, Button, LinearProgress, Chip } from '@mui/material';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import RadioButtonUncheckedRoundedIcon from '@mui/icons-material/RadioButtonUncheckedRounded';
import SelfImprovementRoundedIcon from '@mui/icons-material/SelfImprovementRounded';
import { PageHeader } from '../components/PageHeader';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';
import { PROGRAMMES } from '../lib/content';

type ProgressMap = Record<string, boolean>;

export default function Programmes() {
  const setting = useLiveQuery(() => db.settings.get('programmeProgress'), [], undefined);
  const progress: ProgressMap = (setting?.value as ProgressMap) ?? {};

  async function toggle(key: string) {
    const next = { ...progress, [key]: !progress[key] };
    if (!next[key]) delete next[key];
    await db.settings.put({ key: 'programmeProgress', value: next });
  }

  return (
    <Box>
      <PageHeader title="Programmes" subtitle="Structured, self-paced wellness plans" />

      <Stack spacing={2}>
        {PROGRAMMES.map((p) => {
          const done = p.modules.filter((m) => progress[`${p.id}:${m.id}`]).length;
          const pct = Math.round((done / p.modules.length) * 100);
          return (
            <Card key={p.id} variant="outlined">
              <CardContent>
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
                  <SelfImprovementRoundedIcon color="primary" />
                  <Typography fontWeight={700}>{p.title}</Typography>
                  <Box sx={{ flexGrow: 1 }} />
                  <Chip size="small" label={`${done}/${p.modules.length}`} color={pct === 100 ? 'success' : 'default'} />
                </Stack>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  {p.description}
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={pct}
                  sx={{ height: 6, borderRadius: 3, mb: 1.5, '& .MuiLinearProgress-bar': { bgcolor: 'primary.main' } }}
                />
                <Stack spacing={0.5}>
                  {p.modules.map((m) => {
                    const key = `${p.id}:${m.id}`;
                    const isDone = !!progress[key];
                    return (
                      <Button
                        key={m.id}
                        startIcon={isDone ? <CheckCircleRoundedIcon color="success" /> : <RadioButtonUncheckedRoundedIcon />}
                        onClick={() => toggle(key)}
                        sx={{ justifyContent: 'flex-start', textTransform: 'none', color: 'text.primary' }}
                      >
                        {m.title}
                      </Button>
                    );
                  })}
                </Stack>
              </CardContent>
            </Card>
          );
        })}
      </Stack>
    </Box>
  );
}
