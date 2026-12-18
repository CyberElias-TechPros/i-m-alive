import { Box, Card, CardContent, Typography, Grid, Stack } from '@mui/material';
import { LineChart, BarChart } from '@mui/x-charts';
import { PageHeader } from '../components/PageHeader';
import { StatCard } from '../components/StatCard';
import {
  useMoods,
  useHabits,
  useHabitLogs,
  useWaterLogs,
  useSleepLogs,
  useNatureLogs,
  useJournals,
  useActivities,
} from '../db/hooks';
import { lastNDays } from '../lib/date';
import { MOOD_EMOJI, habitDoneDates, completionRate, average, sleepHours } from '../lib/stats';
import { useLanguage, translate } from '../i18n';

export default function Progress() {
  const [lang] = useLanguage();
  const moods = useMoods();
  const habits = useHabits();
  const logs = useHabitLogs();
  const water = useWaterLogs();
  const sleep = useSleepLogs();
  const nature = useNatureLogs();
  const journals = useJournals();
  const activities = useActivities();

  const days = lastNDays(14);
  const moodByDate = new Map(moods.map((m) => [m.date, m.score]));
  const moodSeries = days.map((d) => moodByDate.get(d) ?? null);

  const week = lastNDays(7);
  const habitRates = habits.map((h) => ({
    name: h.name,
    value: Math.round(completionRate(habitDoneDates(logs, h.id!), week) * 100),
  }));

  const avgHydration = water.length ? Math.round(water.reduce((a, w) => a + w.amountMl, 0) / Math.max(1, new Set(water.map((w) => w.date)).size)) : 0;
  const avgSleep = average(
    sleep.map((s) => sleepHours(s.bedtime, s.wakeTime)),
  );
  const weekMins = activities
    .filter((a) => Date.now() - a.ts < 7 * 864e5)
    .reduce((s, a) => s + a.durationMin, 0);

  return (
    <Box>
      <PageHeader
        title={translate(lang, 'page.progress.title')}
        subtitle={translate(lang, 'page.progress.subtitle')}
      />

      <Grid container spacing={2} sx={{ mb: 2 }}>
        <Grid item xs={6} sm={3}>
          <StatCard label="Avg mood (7d)" value={moods.length ? `${average(moods.slice(0, 7).map((m) => m.score)).toFixed(1)}` : '—'} icon={moods.length ? MOOD_EMOJI[Math.round(average(moods.slice(0, 7).map((m) => m.score)))] : undefined} />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard label="Avg hydration" value={avgHydration ? `${avgHydration}ml` : '—'} color="info" />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard label="Avg sleep" value={avgSleep ? `${avgSleep}h` : '—'} color="secondary" />
        </Grid>
        <Grid item xs={6} sm={3}>
          <StatCard label="Moved (7d)" value={`${weekMins}m`} color="success" />
        </Grid>
      </Grid>

      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography fontWeight={700} gutterBottom>
            Mood · last 14 days
          </Typography>
          <Box sx={{ height: 220, width: '100%' }}>
            <LineChart
              height={220}
              series={[{ data: moodSeries, label: 'Mood', color: '#2E7D5B', connectNulls: false }]}
              xAxis={[{ scaleType: 'point', data: days.map((d) => d.slice(5)), tickLabelStyle: { fontSize: 10 } }]}
              yAxis={[{ min: 1, max: 5 }]}
              sx={{ '.MuiChartsAxis-line': { display: 'none' }, '.MuiChartsAxis-tick': { display: 'none' } }}
            />
          </Box>
        </CardContent>
      </Card>

      {habits.length > 0 && (
        <Card sx={{ mb: 2 }}>
          <CardContent>
            <Typography fontWeight={700} gutterBottom>
              Habit completion · this week
            </Typography>
            <Box sx={{ height: 240, width: '100%' }}>
              <BarChart
                height={240}
                layout="horizontal"
                series={[{ data: habitRates.map((h) => h.value), color: '#2E7D5B', label: '% done' }]}
                yAxis={[{ scaleType: 'band', data: habitRates.map((h) => h.name) }]}
                xAxis={[{ max: 100 }]}
                sx={{ '.MuiChartsAxis-line': { display: 'none' }, '.MuiChartsAxis-tick': { display: 'none' } }}
              />
            </Box>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardContent>
          <Typography fontWeight={700} gutterBottom>
            Totals
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            <StatCard label="Journal entries" value={journals.length} />
            <StatCard label="Nature activities" value={nature.length} color="success" />
            <StatCard label="Sleep logs" value={sleep.length} color="secondary" />
            <StatCard label="Movement logs" value={activities.length} color="info" />
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
