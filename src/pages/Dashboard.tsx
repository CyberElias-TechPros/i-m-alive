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
import RestaurantRoundedIcon from '@mui/icons-material/RestaurantRounded';
import OpacityRoundedIcon from '@mui/icons-material/OpacityRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import ForestRoundedIcon from '@mui/icons-material/ForestRounded';
import BookRoundedIcon from '@mui/icons-material/BookRounded';
import DirectionsRunRoundedIcon from '@mui/icons-material/DirectionsRunRounded';
import BedtimeRoundedIcon from '@mui/icons-material/BedtimeRounded';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import SentimentSatisfiedRoundedIcon from '@mui/icons-material/SentimentSatisfiedRounded';
import HealthAndSafetyRoundedIcon from '@mui/icons-material/HealthAndSafetyRounded';
import PublicRoundedIcon from '@mui/icons-material/PublicRounded';
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded';
import { PageHeader } from '../components/PageHeader';
import { StatCard } from '../components/StatCard';
import { MoodPicker } from '../components/MoodPicker';
import { SuggestionsCard } from '../components/SuggestionsCard';
import { RecommendationsCard } from '../components/RecommendationsCard';
import {
  useTodaysMood,
  useHabits,
  useHabitLogs,
  useWaterLogs,
  useJournals,
  useNatureLogs,
  useSuggestions,
  useRecommendations,
} from '../db/hooks';
import { db } from '../db/database';
import { todayKey, greeting, prettyDate } from '../lib/date';
import { MOOD_EMOJI, MOOD_LABELS, currentStreak, habitDoneDates } from '../lib/stats';
import { useLanguage, translate } from '../i18n';

const QUICK = [
  { path: '/', label: 'My Life', labelKey: 'nav.myLife', icon: <HomeRoundedIcon /> },
  { path: '/nature', label: 'Nature', labelKey: 'nav.nature', icon: <ForestRoundedIcon /> },
  { path: '/mood', label: 'Mind & Emotional', labelKey: 'nav.mind', icon: <SentimentSatisfiedRoundedIcon /> },
  { path: '/movement', label: 'Movement', labelKey: 'nav.movement', icon: <DirectionsRunRoundedIcon /> },
  { path: '/nutrition', label: 'Food & Nutrition', labelKey: 'nav.nutrition', icon: <RestaurantRoundedIcon /> },
  { path: '/sleep', label: 'Rest & Sleep', labelKey: 'nav.sleep', icon: <BedtimeRoundedIcon /> },
  { path: '/garden', label: 'Grow & Garden', labelKey: 'nav.garden', icon: <LocalFloristRoundedIcon /> },
  { path: '/health', label: 'Health Education', labelKey: 'nav.health', icon: <HealthAndSafetyRoundedIcon /> },
  { path: '/learn', label: 'Learn & Discover', labelKey: 'nav.learn', icon: <MenuBookRoundedIcon /> },
  { path: '/commons', label: 'The Commons', labelKey: 'nav.commons', icon: <PublicRoundedIcon /> },
];

export default function Dashboard() {
  const today = todayKey();
  const moods = useTodaysMood();
  const habits = useHabits();
  const logs = useHabitLogs();
  const water = useWaterLogs();
  const journals = useJournals();
  const nature = useNatureLogs();
  const suggestions = useSuggestions();
  const recs = useRecommendations();
  const [lang] = useLanguage();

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
  const natureDone = nature.filter((n) => n.date === today).length;

  async function saveMood() {
    if (score == null) return;
    setSaving(true);
    await db.moods.put({ date: today, ts: Date.now(), score });
    setScore(null);
    setSaving(false);
  }

  return (
    <Box>
      <PageHeader
        title={greeting()}
        subtitle="Live well. Understand life. Reconnect with nature."
      />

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

      <SuggestionsCard suggestions={suggestions} />

      <RecommendationsCard recs={recs} />

      <Card sx={{ mb: 2, borderColor: 'success.main' }} variant="outlined">
        <CardContent>
          <Stack direction="row" alignItems="center" spacing={1.5}>
            <ForestRoundedIcon color="success" />
            <Box sx={{ flexGrow: 1 }}>
              <Typography fontWeight={700}>A nature moment today?</Typography>
              <Typography variant="body2" color="text.secondary">
                {natureDone > 0
                  ? `${natureDone} already today — lovely.`
                  : 'Five minutes outside can reset your whole day.'}
              </Typography>
            </Box>
            <Button
              variant="contained"
              color="success"
              component={RouterLink}
              to="/nature"
            >
              Open Nature
            </Button>
          </Stack>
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
            label="Nature"
            value={`${nature.length}`}
            icon={<ForestRoundedIcon fontSize="small" color="success" />}
            hint="moments"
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
                <Typography fontWeight={600}>{translate(lang, q.labelKey)}</Typography>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 3 }}>
        All data is stored locally on this device. I'm Alive is free and
        open-source (AGPL-3.0-or-later).
      </Typography>
    </Box>
  );
}
