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
  MenuItem,
} from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import { PageHeader } from '../components/PageHeader';
import { EmptyState } from '../components/EmptyState';
import { useJournals } from '../db/hooks';
import { db } from '../db/database';
import { todayKey, prettyDate } from '../lib/date';
import { useLanguage, translate } from '../i18n';
import { MOOD_EMOJI, MOOD_LABELS } from '../lib/stats';

export default function Journal() {
  const journals = useJournals();
  const [lang] = useLanguage();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [mood, setMood] = useState<number>(3);

  async function save() {
    if (!body.trim()) return;
    await db.journals.add({
      date: todayKey(),
      ts: Date.now(),
      title: title.trim() || undefined,
      body: body.trim(),
      mood,
    });
    setTitle('');
    setBody('');
    setMood(3);
    setOpen(false);
  }

  async function remove(id: number) {
    await db.journals.delete(id);
  }

  return (
    <Box>
      <PageHeader
        title={translate(lang, 'page.journal.title')}
        subtitle={translate(lang, 'page.journal.subtitle')}
        action={
          <Button startIcon={<AddRoundedIcon />} variant="contained" onClick={() => setOpen(true)}>
            Write
          </Button>
        }
      />

      {journals.length === 0 ? (
        <EmptyState
          title="Nothing here yet"
          description="Write freely. Entries stay local and never leave your device."
          action={
            <Button variant="contained" onClick={() => setOpen(true)}>
              New entry
            </Button>
          }
        />
      ) : (
        <Stack spacing={1.5}>
          {journals.map((j) => (
            <Card key={j.id} variant="outlined">
              <CardContent>
                <Stack direction="row" alignItems="flex-start" spacing={1}>
                  <Box sx={{ fontSize: 22, lineHeight: 1 }}>
                    {j.mood ? MOOD_EMOJI[j.mood] : '📝'}
                  </Box>
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography fontWeight={700}>
                      {j.title || 'Untitled'}
                      <Typography
                        component="span"
                        variant="caption"
                        color="text.secondary"
                        sx={{ ml: 1, fontWeight: 400 }}
                      >
                        {prettyDate(j.date)}
                      </Typography>
                    </Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ whiteSpace: 'pre-wrap', mt: 0.5 }}
                    >
                      {j.body}
                    </Typography>
                  </Box>
                  <IconButton size="small" onClick={() => remove(j.id!)} aria-label="Delete entry">
                    <DeleteOutlineRoundedIcon fontSize="small" />
                  </IconButton>
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>New journal entry</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Title (optional)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            sx={{ mt: 1 }}
          />
          <TextField
            select
            fullWidth
            label="Mood"
            value={mood}
            onChange={(e) => setMood(Number(e.target.value))}
            sx={{ mt: 2 }}
          >
            {[1, 2, 3, 4, 5].map((s) => (
              <MenuItem key={s} value={s}>
                {MOOD_EMOJI[s]} {MOOD_LABELS[s]}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            fullWidth
            multiline
            minRows={5}
            autoFocus
            placeholder="Write what's on your mind…"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            sx={{ mt: 2 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={save} disabled={!body.trim()}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
