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
  LinearProgress,
  Divider,
} from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import WaterDropRoundedIcon from '@mui/icons-material/WaterDropRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import RestaurantRoundedIcon from '@mui/icons-material/RestaurantRounded';
import { PageHeader } from '../components/PageHeader';
import { useWaterLogs, useMeals } from '../db/hooks';
import { db } from '../db/database';
import { todayKey, prettyDate } from '../lib/date';
import type { MealType } from '../db/database';

const GOAL_ML = 2000;
const QUICK = [250, 500, 750];
const MEALS: MealType[] = ['breakfast', 'lunch', 'dinner', 'snack'];

export default function Nutrition() {
  const water = useWaterLogs();
  const meals = useMeals();
  const today = todayKey();

  const [meal, setMeal] = useState<MealType>('breakfast');
  const [desc, setDesc] = useState('');

  const totalMl = water.reduce((a, w) => a + w.amountMl, 0);
  const pct = Math.min(100, Math.round((totalMl / GOAL_ML) * 100));

  async function addWater(ml: number) {
    await db.waterLogs.add({ date: today, ts: Date.now(), amountMl: ml });
  }

  async function addMeal() {
    if (!desc.trim()) return;
    await db.meals.add({ date: today, ts: Date.now(), meal, description: desc.trim() });
    setDesc('');
  }

  async function removeMeal(id: number) {
    await db.meals.delete(id);
  }

  return (
    <Box>
      <PageHeader title="Nutrition" subtitle="Hydration & meals" />

      <Card sx={{ mb: 2, bgcolor: 'info.main', color: '#fff' }}>
        <CardContent>
          <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
            <WaterDropRoundedIcon />
            <Typography fontWeight={700}>Hydration</Typography>
            <Box sx={{ flexGrow: 1 }} />
            <Typography fontWeight={700}>
              {totalMl} / {GOAL_ML} ml
            </Typography>
          </Stack>
          <LinearProgress
            variant="determinate"
            value={pct}
            sx={{ height: 10, borderRadius: 5, bgcolor: 'rgba(255,255,255,0.3)', '& .MuiLinearProgress-bar': { bgcolor: '#fff' } }}
          />
          <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
            {QUICK.map((ml) => (
              <Button
                key={ml}
                variant="contained"
                size="small"
                sx={{ bgcolor: '#fff', color: 'info.main' }}
                onClick={() => addWater(ml)}
              >
                +{ml}
              </Button>
            ))}
            <Box sx={{ flexGrow: 1 }} />
            <Chip label={`${pct}%`} sx={{ bgcolor: 'rgba(255,255,255,0.25)', color: '#fff' }} />
          </Stack>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
            <RestaurantRoundedIcon color="primary" />
            <Typography fontWeight={700}>Today's meals</Typography>
          </Stack>
          <Stack direction="row" spacing={1} sx={{ mb: 1.5 }} flexWrap="wrap" useFlexGap>
            {MEALS.map((m) => (
              <Chip
                key={m}
                label={m}
                clickable
                color={meal === m ? 'primary' : 'default'}
                onClick={() => setMeal(m)}
              />
            ))}
          </Stack>
          <Stack direction="row" spacing={1}>
            <TextField
              fullWidth
              size="small"
              placeholder={`What did you have for ${meal}?`}
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            />
            <Button variant="contained" startIcon={<AddRoundedIcon />} onClick={addMeal} disabled={!desc.trim()}>
              Log
            </Button>
          </Stack>

          <Divider sx={{ my: 2 }} />
          {meals.length === 0 ? (
            <Typography variant="body2" color="text.secondary">
              No meals logged today yet.
            </Typography>
          ) : (
            <Stack spacing={1}>
              {meals.map((m) => (
                <Stack key={m.id} direction="row" alignItems="center" spacing={1}>
                  <Chip size="small" label={m.meal} color="primary" variant="outlined" />
                  <Typography variant="body2" sx={{ flexGrow: 1 }}>
                    {m.description}
                  </Typography>
                  <IconButton size="small" onClick={() => removeMeal(m.id!)} aria-label="Remove">
                    <DeleteOutlineRoundedIcon fontSize="small" />
                  </IconButton>
                </Stack>
              ))}
            </Stack>
          )}
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2 }}>
            Educational content only — not personalised dietary advice. {prettyDate(today)}.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
