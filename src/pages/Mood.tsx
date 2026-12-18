import { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Stack,
  Divider,
  Chip,
} from '@mui/material';
import { LineChart } from '@mui/x-charts/LineChart';
import { PageHeader } from '../components/PageHeader';
import { MoodPicker } from '../components/MoodPicker';
import { EmptyState } from '../components/EmptyState';
import { useMoods } from '../db/hooks';
import { db } from '../db/database';
import { lastNDays, prettyDate } from '../lib/date';
import { MOOD_EMOJI, MOOD_LABELS, average } from '../lib/stats';
import { useLanguage, translate } from '../i18n';

export default function Mood() {
  const [lang] = useLanguage();
  const moods = useMoods();
  const [score, setScore] = useState<number | null>(null);
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);

  const days = lastNDays(14);
  const byDate = new Map(moods.map((m) => [m.date, m.score]));
  const series = days.map((d) => byDate.get(d) ?? null);
  const avg = average(moods.slice(0, 7).map((m) => m.score));

  async function save() {
    if (score == null) return;
    setSaving(true);
    await db.moods.add({
      date: days[days.length - 1],
      ts: Date.now(),
      score,
      note: note.trim() || undefined,
    });
    setScore(null);
    setNote('');
    setSaving(false);
  }

  return (
    <Box>
      <PageHeader
        title={translate(lang, 'page.mood.title')}
        subtitle={translate(lang, 'page.mood.subtitle')}
      />

      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography fontWeight={700} gutterBottom>
            New check-in
          </Typography>
          <MoodPicker value={score} onChange={setScore} />
          <TextField
            fullWidth
            size="small"
            multiline
            minRows={2}
            placeholder="What's on your mind? (optional)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            sx={{ mt: 2 }}
          />
          <Button
            variant="contained"
            sx={{ mt: 2 }}
            disabled={score == null || saving}
            onClick={save}
          >
            Save check-in
          </Button>
        </CardContent>
      </Card>

      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography fontWeight={700} gutterBottom>
            Last 14 days
          </Typography>
          {moods.length === 0 ? (
            <EmptyState
              title="No entries yet"
              description="Your mood trend will appear here once you log a few check-ins."
            />
          ) : (
            <Box sx={{ height: 220, width: '100%' }}>
              <LineChart
                height={220}
                series={[{ data: series, label: 'Mood', color: '#2E7D5B', connectNulls: false }]}
                xAxis={[
                  {
                    scaleType: 'point',
                    data: days.map((d) => d.slice(5)),
                    tickLabelStyle: { fontSize: 10 },
                  },
                ]}
                yAxis={[{ min: 1, max: 5 }]}
                sx={{ '.MuiChartsAxis-line': { display: 'none' }, '.MuiChartsAxis-tick': { display: 'none' } }}
              />
            </Box>
          )}
          {avg > 0 && (
            <Typography variant="caption" color="text.secondary">
              Average (last 7): {avg.toFixed(1)} ·{' '}
              {MOOD_EMOJI[Math.round(avg)]} {MOOD_LABELS[Math.round(avg)]}
            </Typography>
          )}
        </CardContent>
      </Card>

      <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1 }}>
        History
      </Typography>
      <Stack spacing={1}>
        {moods.slice(0, 20).map((m) => (
          <Card key={m.id} variant="outlined">
            <CardContent sx={{ py: 1.5, '&:last-child': { pb: 1.5 } }}>
              <Stack direction="row" alignItems="center" spacing={1.5}>
                <Box sx={{ fontSize: 26 }}>{MOOD_EMOJI[m.score]}</Box>
                <Box sx={{ flexGrow: 1 }}>
                  <Typography fontWeight={600}>
                    {MOOD_LABELS[m.score]}
                    <Typography
                      component="span"
                      variant="caption"
                      color="text.secondary"
                      sx={{ ml: 1 }}
                    >
                      {prettyDate(m.date)}
                    </Typography>
                  </Typography>
                  {m.note && (
                    <Typography variant="body2" color="text.secondary">
                      {m.note}
                    </Typography>
                  )}
                </Box>
                <Chip size="small" label={`${m.score}/5`} />
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}
