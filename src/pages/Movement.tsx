import { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Button,
  Typography,
  Stack,
  TextField,
  IconButton,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import DirectionsRunRoundedIcon from '@mui/icons-material/DirectionsRunRounded';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import FitnessCenterRoundedIcon from '@mui/icons-material/FitnessCenterRounded';
import { PageHeader } from '../components/PageHeader';
import { EmptyState } from '../components/EmptyState';
import { useActivities, useExercises } from '../db/hooks';
import { db } from '../db/database';
import { todayKey, prettyDate } from '../lib/date';
import { useLanguage, translate } from '../i18n';

const SUGGESTED = ['Walk', 'Yoga', 'Cycle', 'Stretch', 'Swim', 'Dance'];

export default function Movement() {
  const activities = useActivities();
  const exercises = useExercises();
  const [lang] = useLanguage();
  const [open, setOpen] = useState(false);
  const [type, setType] = useState('Walk');
  const [duration, setDuration] = useState(20);
  const [note, setNote] = useState('');

  async function save() {
    await db.activities.add({
      date: todayKey(),
      ts: Date.now(),
      type,
      durationMin: duration,
      note: note.trim() || undefined,
    });
    setNote('');
    setOpen(false);
  }

  async function remove(id: number) {
    await db.activities.delete(id);
  }

  const weekMins = activities
    .filter((a) => Date.now() - a.ts < 7 * 864e5)
    .reduce((s, a) => s + a.durationMin, 0);

  return (
    <Box>
      <PageHeader
        title={translate(lang, 'page.movement.title')}
        subtitle={translate(lang, 'page.movement.subtitle')}
        action={
          <Button variant="contained" startIcon={<AddRoundedIcon />} onClick={() => setOpen(true)}>
            Log
          </Button>
        }
      />

      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Stack direction="row" alignItems="center" spacing={1}>
            <DirectionsRunRoundedIcon color="primary" />
            <Box>
              <Typography fontWeight={700}>{weekMins} min</Typography>
              <Typography variant="caption" color="text.secondary">
                moved in the last 7 days
              </Typography>
            </Box>
          </Stack>
        </CardContent>
      </Card>

      {activities.length === 0 ? (
        <EmptyState
          title="No movement logged"
          description="Any movement counts — a short walk is a win."
          action={<Button variant="contained" onClick={() => setOpen(true)}>Log activity</Button>}
        />
      ) : (
        <Stack spacing={1.5}>
          {activities.map((a) => (
            <Card key={a.id} variant="outlined">
              <CardContent sx={{ py: 1.5, '&:last-child': { pb: 1.5 } }}>
                <Stack direction="row" alignItems="center" spacing={1.5}>
                  <DirectionsRunRoundedIcon color="primary" />
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography fontWeight={600}>
                      {a.type} · {a.durationMin} min
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {prettyDate(a.date)}
                      {a.note ? ` · ${a.note}` : ''}
                    </Typography>
                  </Box>
                  <IconButton size="small" onClick={() => remove(a.id!)} aria-label="Delete">
                    <DeleteOutlineRoundedIcon fontSize="small" />
                  </IconButton>
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>Log movement</DialogTitle>
        <DialogContent>
          <Stack spacing={1.5} sx={{ mt: 1 }}>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {SUGGESTED.map((s) => (
                <Chip key={s} label={s} clickable color={type === s ? 'primary' : 'default'} onClick={() => setType(s)} />
              ))}
            </Stack>
            <TextField
              label="Type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              fullWidth
            />
            <TextField
              label="Duration (minutes)"
              type="number"
              value={duration}
              onChange={(e) => setDuration(Math.max(1, Number(e.target.value)))}
              fullWidth
            />
            <TextField
              label="Note (optional)"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              fullWidth
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={save}>Save</Button>
        </DialogActions>
      </Dialog>

      <Card sx={{ mt: 2 }}>
        <CardContent>
          <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
            <FitnessCenterRoundedIcon color="primary" />
            <Typography fontWeight={700}>Offline exercise library</Typography>
          </Stack>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Bodyweight, no-equipment movements — gentle place to start. Inspired by the
            MoveKit dataset (CC BY 4.0). Stop if anything hurts; this is general
            education, not a prescription.
          </Typography>
          <Stack spacing={1}>
            {exercises.map((ex) => (
              <Accordion key={ex.id} disableGutters elevation={0} sx={{ bgcolor: 'action.hover', '&:before': { display: 'none' } }}>
                <AccordionSummary expandIcon={<ExpandMoreRoundedIcon />}>
                  <Stack direction="row" alignItems="center" spacing={1} sx={{ flexWrap: 'wrap' }}>
                    <Typography fontWeight={600}>{ex.name}</Typography>
                    <Chip size="small" label={ex.category} variant="outlined" />
                    <Chip size="small" label={ex.difficulty} variant="outlined" />
                    <Chip size="small" label={`${ex.durationMin} min`} variant="outlined" />
                  </Stack>
                </AccordionSummary>
                <AccordionDetails>
                  <Stack spacing={0.5} sx={{ mb: 1 }}>
                    {ex.instructions.map((step, i) => (
                      <Typography key={i} variant="body2" color="text.secondary">
                        {i + 1}. {step}
                      </Typography>
                    ))}
                  </Stack>
                  <Typography variant="caption" color="text.secondary">
                    Works: {ex.muscleGroups.join(', ')}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Stack>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
            Inspired by MoveKit (CC BY 4.0). Bundled offline; descriptions are original
            summaries.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
