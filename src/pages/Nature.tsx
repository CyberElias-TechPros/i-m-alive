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
  TextField,
  Divider,
  IconButton,
} from '@mui/material';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import ForestRoundedIcon from '@mui/icons-material/ForestRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import AddLocationRoundedIcon from '@mui/icons-material/AddLocationRounded';
import DeleteRoundedIcon from '@mui/icons-material/DeleteRounded';
import { PageHeader } from '../components/PageHeader';
import { useNatureLogs } from '../db/hooks';
import { db, type Place } from '../db/database';
import { useLiveQuery } from 'dexie-react-hooks';
import { todayKey } from '../lib/date';
import { NATURE_ACTIVITIES } from '../lib/content';
import { useLanguage, translate } from '../i18n';

export default function Nature() {
  const logs = useNatureLogs();
  const [lang] = useLanguage();
  const [quickDone, setQuickDone] = useState(false);

  // Personal nature places — offline discovery, no map tiles, no API keys.
  const places = useLiveQuery(() => db.places.orderBy('createdAt').reverse().toArray(), []) ?? [];
  const [placeName, setPlaceName] = useState('');
  const [placeLat, setPlaceLat] = useState('');
  const [placeLng, setPlaceLng] = useState('');
  const [placeNote, setPlaceNote] = useState('');
  const [placeError, setPlaceError] = useState<string | null>(null);

  async function addPlace() {
    const lat = Number(placeLat);
    const lng = Number(placeLng);
    if (!placeName.trim()) return setPlaceError('Give the place a name.');
    if (!Number.isFinite(lat) || lat < -90 || lat > 90)
      return setPlaceError('Latitude must be between -90 and 90.');
    if (!Number.isFinite(lng) || lng < -180 || lng > 180)
      return setPlaceError('Longitude must be between -180 and 180.');
    setPlaceError(null);
    await db.places.add({
      name: placeName.trim(),
      lat,
      lng,
      note: placeNote.trim() || undefined,
      createdAt: Date.now(),
    });
    setPlaceName('');
    setPlaceLat('');
    setPlaceLng('');
    setPlaceNote('');
  }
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

      <Divider sx={{ my: 3 }}>
        <Chip icon={<AddLocationRoundedIcon />} label="My nature places" />
      </Divider>

      <Card variant="outlined" sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
            Pin the outdoor spots that matter to you — a park bench, a forest
            trail, your garden corner. Coordinates are stored on this device
            only and drawn on a schematic offline map: no map tiles, no API
            keys, works fully offline.
          </Typography>

          {places.length > 0 && (
            <Box
              component="svg"
              viewBox="0 0 600 300"
              role="img"
              aria-label={`Offline world map showing ${places.length} saved place(s)`}
              sx={{
                width: '100%',
                borderRadius: 2,
                border: '1px solid',
                borderColor: 'divider',
                bgcolor: 'action.hover',
                color: 'primary.main',
                mb: 2,
              }}
            >
              {/* Graticule (30° grid) */}
              {[-60, -30, 0, 30, 60].map((lat) => (
                <line
                  key={`h${lat}`}
                  x1={0}
                  x2={600}
                  y1={((90 - lat) / 180) * 300}
                  y2={((90 - lat) / 180) * 300}
                  stroke="currentColor"
                  strokeOpacity={lat === 0 ? 0.45 : 0.15}
                  strokeDasharray={lat === 0 ? undefined : '4 4'}
                />
              ))}
              {[-120, -60, 0, 60, 120].map((lng) => (
                <line
                  key={`v${lng}`}
                  x1={((lng + 180) / 360) * 600}
                  x2={((lng + 180) / 360) * 600}
                  y1={0}
                  y2={300}
                  stroke="currentColor"
                  strokeOpacity={0.15}
                  strokeDasharray="4 4"
                />
              ))}
              {places.map((p) => {
                const x = ((p.lng + 180) / 360) * 600;
                const y = ((90 - p.lat) / 180) * 300;
                return (
                  <g key={p.id}>
                    <circle cx={x} cy={y} r={6} fill="currentColor" fillOpacity={0.25} />
                    <circle cx={x} cy={y} r={3.5} fill="currentColor" />
                    <title>{`${p.name} (${p.lat.toFixed(2)}, ${p.lng.toFixed(2)})`}</title>
                  </g>
                );
              })}
            </Box>
          )}

          <Stack spacing={1.5}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
              <TextField
                label="Place name"
                size="small"
                value={placeName}
                onChange={(e) => setPlaceName(e.target.value)}
                sx={{ flexGrow: 1 }}
              />
              <TextField
                label="Latitude"
                size="small"
                type="number"
                inputProps={{ min: -90, max: 90, step: 'any' }}
                value={placeLat}
                onChange={(e) => setPlaceLat(e.target.value)}
                sx={{ width: 140 }}
              />
              <TextField
                label="Longitude"
                size="small"
                type="number"
                inputProps={{ min: -180, max: 180, step: 'any' }}
                value={placeLng}
                onChange={(e) => setPlaceLng(e.target.value)}
                sx={{ width: 140 }}
              />
            </Stack>
            <TextField
              label="Note (optional)"
              size="small"
              value={placeNote}
              onChange={(e) => setPlaceNote(e.target.value)}
            />
            {placeError && (
              <Alert severity="error" onClose={() => setPlaceError(null)}>
                {placeError}
              </Alert>
            )}
            <Button
              variant="contained"
              startIcon={<AddLocationRoundedIcon />}
              disabled={!placeName.trim() || !placeLat.trim() || !placeLng.trim()}
              onClick={addPlace}
            >
              Save place
            </Button>
          </Stack>

          {places.length > 0 && (
            <Stack spacing={1} sx={{ mt: 2 }}>
              {places.map((p) => (
                <Stack
                  key={p.id}
                  direction="row"
                  spacing={1}
                  alignItems="center"
                  sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, p: 1 }}
                >
                  <AddLocationRoundedIcon color="primary" fontSize="small" />
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="body2" fontWeight={600}>
                      {p.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {p.lat.toFixed(3)}, {p.lng.toFixed(3)}
                      {p.note ? ` — ${p.note}` : ''}
                    </Typography>
                  </Box>
                  <IconButton
                    size="small"
                    aria-label={`Delete place ${p.name}`}
                    onClick={() => void db.places.delete(p.id!)}
                  >
                    <DeleteRoundedIcon fontSize="small" />
                  </IconButton>
                </Stack>
              ))}
            </Stack>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
