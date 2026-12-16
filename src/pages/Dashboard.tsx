import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  CardActionArea,
  Grid,
  Button,
  Typography,
  Stack,
} from '@mui/material';
import LocalFloristRoundedIcon from '@mui/icons-material/LocalFloristRounded';
import OpacityRoundedIcon from '@mui/icons-material/OpacityRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import BookRoundedIcon from '@mui/icons-material/BookRounded';
import ForestRoundedIcon from '@mui/icons-material/ForestRounded';
import { PageHeader } from '../components/PageHeader';
import { StatCard } from '../components/StatCard';
import { MoodPicker } from '../components/MoodPicker';
import {
  useTodaysMood,
  useHabits,
  useHabitLogs,
  useWaterLogs,
  useJournals,
  useNatureLogs,
} from '../db/hooks';
import { db } from '../db/database';
import { todayKey, greeting, prettyDate } from '../lib/date';
import { MOOD_EMOJI, MOOD_LABELS, currentStreak, habitDoneDates } from '../lib/stats';
import { NAV } from '../navigation';

const QUICK = [
  { path: '/mood', label: 'Mind & Mood', icon: <LocalFloristRoundedIcon /> },
  { path: '/habits', label: 'Habits', icon: <CheckCircleRoundedIcon /> },
  { path: '/nutrition', label: 'Hydration', icon: <OpacityRoundedIcon /> },
  { path: '/journal', label: 'Journal', icon: <BookRoundedIcon /> },
  { path: '/nature', label: 'Nature', icon: <ForestRoundedIcon /> },
  { path: '/sleep', label: 'Sleep', icon: <CheckCircleRoundedIcon /> },
];

export default function Dashboard() {
  const today = todayKey();
  const moods = useTodaysMood();
  const habits = useHabits();
  const logs = useHabitLogs();
  const water = useWaterLogs();
  const journals = useJournals();
  const nature = useNatureLogs();

  const [score, setScore] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);

  const doneToday = habits.filter((h) =>
    logs.some((l) => l.habitId === h.id && l.date === today && l.done),
  ).length;

  const waterMl = water.reduce((a, w) => a + w.amountMl, 0);
  const bestStreak = habits.reduce(
    (b, h) => Math.max(b, currentStreak(habitDoneDates(logs, h.id!))),
    0,
  );

  async function saveMood() {
    if (score == null) return;
    setSaving(true);
    await db.moods.put({ date: today, ts: Date.now(), score });
    setScore(null);
    setSaving(false);
  }

  return (
    <Box>
      <PageHeader title={greeting()} subtitle={prettyDate(today)} />

      <Card sx={{ mb: 2, bgcolor: 'primary.main', color: '#fff' }}>
        <CardContent>
          <Typography variant="subtitle2" sx={{ opacity: 0.9 }}>
            How are you feeling right now?
          </Typography>
          {moods ? (
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 1 }}>
              <Box sx={{ fontSize: 32 }}>{MOOD_EMOJI[moods.score]}</Box>
              <Box>
                <Typography fontWeight={700}>{MOOD_LABELS[moods.score]}</Typography>
                <Typography variant="caption" sx={{ opacity: 0.85 }}>
                  Logged today ·{' '}
                  <RouterLink to="/mood" style={{ color: '#fff' }}>
                    update
                  </RouterLink>
                </Typography>
              </Box>
            </Stack>
          ) : (
            <>
              <Box sx={{ mt: 1 }}>
                <MoodPicker value={score} onChange={setScore} />
              </Box>
              <Button
                variant="contained"
                sx={{ mt: 1, bgcolor: '#fff', color: 'primary.main' }}
                disabled={score == null || saving}
                onClick={saveMood}
              >
                Save check-in
              </Button>
            </>
          )}
        </CardContent>
      </Card>

      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid item xs={6} sm={3}>
          <StatCard
            label="Habits today"
            value={`${doneToday}/${habits.length}`}
            icon={<CheckCircleRoundedIcon fontSize="small" color="success" />}
          />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard
            label="Water"
            value={`${waterMl} ml`}
            icon={<OpacityRoundedIcon fontSize="small" color="info" />}
          />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard
            label="Best streak"
            value={`${bestStreak}d`}
            icon={<LocalFloristRoundedIcon fontSize="small" color="secondary" />}
          />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard
            label="Journal"
            value={`${journals.length}`}
            icon={<BookRoundedIcon fontSize="small" color="primary" />}
            hint="entries"
          />
        </Grid>
      </Grid>

      <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1 }}>
        Jump back in
      </Typography>
      <Grid container spacing={2}>
        {QUICK.map((q) => (
          <Grid item xs={6} sm={4} key={q.path}>
            <Card variant="outlined">
              <CardActionArea component={RouterLink} to={q.path} sx={{ p: 2 }}>
                <Box sx={{ color: 'primary.main', mb: 1 }}>{q.icon}</Box>
                <Typography fontWeight={600}>{q.label}</Typography>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 3 }}>
        All data is stored locally on this device. {NAV.length - 5} more modules in
        the menu.
      </Typography>
    </Box>
  );
}
