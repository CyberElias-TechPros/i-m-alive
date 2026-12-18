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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Slider,
  Divider,
} from '@mui/material';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import BedtimeRoundedIcon from '@mui/icons-material/BedtimeRounded';
import { PageHeader } from '../components/PageHeader';
import { EmptyState } from '../components/EmptyState';
import { useSleepLogs } from '../db/hooks';
import { db } from '../db/database';
import { todayKey } from '../lib/date';
import { useLanguage, translate } from '../i18n';
import { sleepHours } from '../lib/stats';

const QUALITY_LABELS = ['', 'Poor', 'Fair', 'Okay', 'Good', 'Great'];

export default function Sleep() {
  const logs = useSleepLogs();
  const [lang] = useLanguage();
  const [open, setOpen] = useState(false);
  const [bedtime, setBedtime] = useState('22:30');
  const [wakeTime, setWakeTime] = useState('07:00');
  const [quality, setQuality] = useState(3);
  const [note, setNote] = useState('');

  async function save() {
    await db.sleepLogs.add({
      date: todayKey(),
      ts: Date.now(),
      bedtime,
      wakeTime,
      quality,
      note: note.trim() || undefined,
    });
    setNote('');
    setOpen(false);
  }

  async function remove(id: number) {
    await db.sleepLogs.delete(id);
  }

  return (
    <Box>
      <PageHeader
        title={translate(lang, 'page.sleep.title')}
        subtitle={translate(lang, 'page.sleep.subtitle')}
        action={
          <Button variant="contained" startIcon={<BedtimeRoundedIcon />} onClick={() => setOpen(true)}>
            Log night
          </Button>
        }
      />

      {logs.length === 0 ? (
        <EmptyState
          title="No sleep logs yet"
          description="Track your nights to spot rest patterns over time."
          action={<Button variant="contained" onClick={() => setOpen(true)}>Log your first night</Button>}
        />
      ) : (
        <Stack spacing={1.5}>
          {logs.map((s) => (
            <Card key={s.id} variant="outlined">
              <CardContent sx={{ py: 1.5, '&:last-child': { pb: 1.5 } }}>
                <Stack direction="row" alignItems="center" spacing={1.5}>
                  <BedtimeRoundedIcon color="primary" />
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography fontWeight={600}>
                      {sleepHours(s.bedtime, s.wakeTime)}h · {QUALITY_LABELS[s.quality]}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Bed {s.bedtime} → wake {s.wakeTime}
                    </Typography>
                    {s.note && (
                      <Typography variant="body2" color="text.secondary">
                        {s.note}
                      </Typography>
                    )}
                  </Box>
                  <IconButton size="small" onClick={() => remove(s.id!)} aria-label="Delete">
                    <DeleteOutlineRoundedIcon fontSize="small" />
                  </IconButton>
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>Log last night</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label="Bedtime"
              type="time"
              value={bedtime}
              onChange={(e) => setBedtime(e.target.value)}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />
            <TextField
              label="Wake time"
              type="time"
              value={wakeTime}
              onChange={(e) => setWakeTime(e.target.value)}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />
            <Box>
              <Typography variant="body2" gutterBottom>
                Sleep quality: {QUALITY_LABELS[quality]}
              </Typography>
              <Slider
                value={quality}
                min={1}
                max={5}
                step={1}
                marks
                valueLabelDisplay="auto"
                onChange={(_, v) => setQuality(v as number)}
                color="primary"
              />
            </Box>
            <TextField
              fullWidth
              label="Note (optional)"
              multiline
              minRows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={save}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
