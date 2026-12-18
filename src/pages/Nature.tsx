import { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Stack,
  Button,
  Chip,
  Alert,
} from '@mui/material';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import ForestRoundedIcon from '@mui/icons-material/ForestRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import { PageHeader } from '../components/PageHeader';
import { useNatureLogs } from '../db/hooks';
import { db } from '../db/database';
import { todayKey } from '../lib/date';
import { NATURE_ACTIVITIES } from '../lib/content';
import { useLanguage, translate } from '../i18n';

export default function Nature() {
  const logs = useNatureLogs();
  const [lang] = useLanguage();
  const [quickDone, setQuickDone] = useState(false);
  const doneToday = new Set(
    logs.filter((l) => l.date === todayKey()).map((l) => l.activityId),
  );
  const totalByActivity = new Map<string, number>();
  for (const l of logs) {
    totalByActivity.set(l.activityId, (totalByActivity.get(l.activityId) ?? 0) + 1);
  }

  async function toggle(id: string) {
    const existing = logs.find((l) => l.activityId === id && l.date === todayKey());
    if (existing) {
      await db.natureLogs.delete(existing.id!);
    } else {
      await db.natureLogs.add({ activityId: id, date: todayKey(), ts: Date.now() });
    }
  }

  // One-tap log that closes the loop from a "nature moment" nudge.
  async function quickLog() {
    await db.natureLogs.add({
      activityId: 'nat-outside',
      date: todayKey(),
      ts: Date.now(),
    });
    setQuickDone(true);
  }

  return (
    <Box>
      <PageHeader
        title={translate(lang, 'page.nature.title')}
        subtitle={translate(lang, 'page.nature.subtitle')}
        action={
          <Chip
            icon={<ForestRoundedIcon />}
            label={`${logs.length} done`}
            color="success"
            variant="outlined"
          />
        }
      />

      <Card sx={{ mb: 2, borderColor: 'success.main' }} variant="outlined">
        <CardContent>
          <Stack direction="row" alignItems="center" spacing={1.5}>
            <BoltRoundedIcon color="success" />
            <Box sx={{ flexGrow: 1 }}>
              <Typography fontWeight={700}>Quick log</Typography>
              <Typography variant="body2" color="text.secondary">
                Stepped outside, even for a moment? One tap closes the loop.
              </Typography>
            </Box>
            <Button variant="contained" color="success" onClick={quickLog}>
              I stepped outside
            </Button>
          </Stack>
          {quickDone && (
            <Alert severity="success" sx={{ mt: 1.5 }} onClose={() => setQuickDone(false)}>
              Logged — lovely. Your gentle nudges will notice.
            </Alert>
          )}
        </CardContent>
      </Card>

      <Stack spacing={1.5}>
        {NATURE_ACTIVITIES.map((a) => {
          const done = doneToday.has(a.id);
          const count = totalByActivity.get(a.id) ?? 0;
          return (
            <Card key={a.id} variant="outlined" sx={done ? { borderColor: 'success.main', bgcolor: 'rgba(60,157,110,0.08)' } : undefined}>
              <CardContent sx={{ py: 1.5, '&:last-child': { pb: 1.5 } }}>
                <Stack direction="row" alignItems="center" spacing={1.5}>
                  <ForestRoundedIcon color={done ? 'success' : 'primary'} />
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography fontWeight={600}>{a.title}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {a.description}
                    </Typography>
                    <Typography variant="caption" color="success.main" sx={{ display: 'block', mt: 0.25 }}>
                      ✦ {a.benefit}
                    </Typography>
                    <Stack direction="row" spacing={1} sx={{ mt: 0.5 }} alignItems="center">
                      <Chip size="small" label={a.category} variant="outlined" />
                      <Chip size="small" label={`${a.durationMin} min`} variant="outlined" />
                      {count > 0 && (
                        <Typography variant="caption" color="success.main">
                          done {count}×
                        </Typography>
                      )}
                    </Stack>
                  </Box>
                  <Button
                    variant={done ? 'outlined' : 'contained'}
                    color={done ? 'success' : 'primary'}
                    startIcon={<CheckCircleRoundedIcon />}
                    onClick={() => toggle(a.id)}
                  >
                    {done ? 'Done' : 'Mark done'}
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          );
        })}
      </Stack>
    </Box>
  );
}
