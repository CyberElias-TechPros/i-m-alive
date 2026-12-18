import { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Button,
  Typography,
  Stack,
  Checkbox,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Chip,
  Divider,
  LinearProgress,
} from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import { PageHeader } from '../components/PageHeader';
import { EmptyState } from '../components/EmptyState';
import { useHabits, useHabitLogs } from '../db/hooks';
import { db } from '../db/database';
import { todayKey, lastNDays } from '../lib/date';
import { useLanguage, translate } from '../i18n';
import { currentStreak, habitDoneDates, completionRate } from '../lib/stats';

const COLORS = ['#2E7D5B', '#E8A33D', '#5B8FB5', '#9C6ADE', '#E0607E', '#3C9D6E'];

export default function Habits() {
  const habits = useHabits();
  const logs = useHabitLogs();
  const today = todayKey();
  const [lang] = useLanguage();
  const days = lastNDays(7);

  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [color, setColor] = useState(COLORS[0]);

  async function toggle(habitId: number, done: boolean) {
    const existing = logs.find((l) => l.habitId === habitId && l.date === today);
    if (existing) {
      await db.habitLogs.update(existing.id!, { done });
    } else {
      await db.habitLogs.add({ habitId, date: today, done });
    }
  }

  async function addHabit() {
    if (!name.trim()) return;
    await db.habits.add({
      name: name.trim(),
      description: desc.trim() || undefined,
      color,
      createdAt: Date.now(),
    });
    setName('');
    setDesc('');
    setColor(COLORS[0]);
    setOpen(false);
  }

  async function remove(id: number) {
    await db.habits.update(id, { archived: true });
    await db.habitLogs.where('habitId').equals(id).delete();
  }

  return (
    <Box>
      <PageHeader
        title={translate(lang, 'page.habits.title')}
        subtitle={translate(lang, 'page.habits.subtitle')}
        action={
          <Button startIcon={<AddRoundedIcon />} variant="contained" onClick={() => setOpen(true)}>
            New
          </Button>
        }
      />

      {habits.length === 0 ? (
        <EmptyState
          title="No habits yet"
          description="Add a small, sustainable habit to start a streak."
          action={
            <Button variant="contained" onClick={() => setOpen(true)}>
              Create your first habit
            </Button>
          }
        />
      ) : (
        <Stack spacing={1.5}>
          {habits.map((h) => {
            const done = logs.some(
              (l) => l.habitId === h.id && l.date === today && l.done,
            );
            const streak = currentStreak(habitDoneDates(logs, h.id!));
            const rate = completionRate(habitDoneDates(logs, h.id!), days);
            return (
              <Card key={h.id} variant="outlined">
                <CardContent sx={{ py: 1.5, '&:last-child': { pb: 1.5 } }}>
                  <Stack direction="row" alignItems="center" spacing={1.5}>
                    <Checkbox
                      checked={done}
                      onChange={(e) => toggle(h.id!, e.target.checked)}
                      sx={{ color: h.color, '&.Mui-checked': { color: h.color } }}
                    />
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography fontWeight={600}>{h.name}</Typography>
                      {h.description && (
                        <Typography variant="caption" color="text.secondary">
                          {h.description}
                        </Typography>
                      )}
                      <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.5 }}>
                        <Chip size="small" label={`${streak}d streak`} color={streak > 0 ? 'success' : 'default'} />
                        <Typography variant="caption" color="text.secondary">
                          {Math.round(rate * 100)}% this week
                        </Typography>
                      </Stack>
                    </Box>
                    <IconButton size="small" onClick={() => remove(h.id!)} aria-label="Remove habit">
                      <DeleteOutlineRoundedIcon fontSize="small" />
                    </IconButton>
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={rate * 100}
                    sx={{ mt: 1, height: 6, borderRadius: 3, bgcolor: 'action.hover', '& .MuiLinearProgress-bar': { bgcolor: h.color } }}
                  />
                </CardContent>
              </Card>
            );
          })}
        </Stack>
      )}

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>New habit</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            fullWidth
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            sx={{ mt: 1 }}
          />
          <TextField
            fullWidth
            label="Description (optional)"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            sx={{ mt: 2 }}
          />
          <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
            {COLORS.map((c) => (
              <IconButton
                key={c}
                onClick={() => setColor(c)}
                aria-label={`Select colour ${c}`}
                aria-pressed={color === c}
                sx={{
                  bgcolor: c,
                  border: color === c ? '2px solid #1F2D27' : '2px solid transparent',
                }}
              />
            ))}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={addHabit} disabled={!name.trim()}>
            Add
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
