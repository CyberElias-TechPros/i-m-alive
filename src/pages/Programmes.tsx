import { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Stack,
  Button,
  LinearProgress,
  Chip,
  TextField,
  Alert,
  IconButton,
  Divider,
} from '@mui/material';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import RadioButtonUncheckedRoundedIcon from '@mui/icons-material/RadioButtonUncheckedRounded';
import SelfImprovementRoundedIcon from '@mui/icons-material/SelfImprovementRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import DeleteRoundedIcon from '@mui/icons-material/DeleteRounded';
import { PageHeader } from '../components/PageHeader';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';
import { PROGRAMMES } from '../lib/content';
import {
  getCustomProgrammes,
  removeCustomProgramme,
  saveCustomProgramme,
  type CustomProgramme,
} from '../lib/programmes';
import { useLanguage, translate } from '../i18n';

type ProgressMap = Record<string, boolean>;

interface ProgrammeLike {
  id: string;
  title: string;
  description: string;
  modules: { id: string; title: string }[];
  custom?: boolean;
}

export default function Programmes() {
  const setting = useLiveQuery(() => db.settings.get('programmeProgress'), [], undefined);
  const custom = useLiveQuery(() => getCustomProgrammes(), [], [] as CustomProgramme[]);
  const progress: ProgressMap = (setting?.value as ProgressMap) ?? {};
  const [lang] = useLanguage();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [moduleLines, setModuleLines] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  async function toggle(key: string) {
    const next = { ...progress, [key]: !progress[key] };
    if (!next[key]) delete next[key];
    await db.settings.put({ key: 'programmeProgress', value: next });
  }

  async function handleCreate() {
    setError(null);
    try {
      const p = await saveCustomProgramme(title, description, moduleLines);
      setTitle('');
      setDescription('');
      setModuleLines('');
      setNotice(`“${p.title}” created — tick modules as you go.`);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not create the programme.');
    }
  }

  async function handleDelete(p: CustomProgramme) {
    await removeCustomProgramme(p.id);
    setNotice(`“${p.title}” removed.`);
  }

  const all: ProgrammeLike[] = [
    ...PROGRAMMES,
    ...(custom ?? []).map((p) => ({ ...p, custom: true })),
  ];

  return (
    <Box>
      <PageHeader
        title={translate(lang, 'page.programmes.title')}
        subtitle={translate(lang, 'page.programmes.subtitle')}
      />

      {notice && (
        <Alert severity="info" sx={{ mb: 2 }} onClose={() => setNotice(null)}>
          {notice}
        </Alert>
      )}

      <Stack spacing={2}>
        {all.map((p) => {
          const done = p.modules.filter((m) => progress[`${p.id}:${m.id}`]).length;
          const pct = Math.round((done / p.modules.length) * 100);
          return (
            <Card key={p.id} variant="outlined">
              <CardContent>
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
                  <SelfImprovementRoundedIcon color="primary" />
                  <Typography fontWeight={700}>{p.title}</Typography>
                  {p.custom && <Chip size="small" variant="outlined" label="Yours" />}
                  <Box sx={{ flexGrow: 1 }} />
                  <Chip size="small" label={`${done}/${p.modules.length}`} color={pct === 100 ? 'success' : 'default'} />
                  {p.custom && (
                    <IconButton
                      size="small"
                      aria-label={`Delete programme ${p.title}`}
                      onClick={() => handleDelete(p as CustomProgramme)}
                    >
                      <DeleteRoundedIcon fontSize="small" />
                    </IconButton>
                  )}
                </Stack>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  {p.description}
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={pct}
                  sx={{ height: 6, borderRadius: 3, mb: 1.5, '& .MuiLinearProgress-bar': { bgcolor: 'primary.main' } }}
                />
                <Stack spacing={0.5}>
                  {p.modules.map((m) => {
                    const key = `${p.id}:${m.id}`;
                    const isDone = !!progress[key];
                    return (
                      <Button
                        key={m.id}
                        startIcon={isDone ? <CheckCircleRoundedIcon color="success" /> : <RadioButtonUncheckedRoundedIcon />}
                        onClick={() => toggle(key)}
                        sx={{ justifyContent: 'flex-start', textTransform: 'none', color: 'text.primary' }}
                      >
                        {m.title}
                      </Button>
                    );
                  })}
                </Stack>
              </CardContent>
            </Card>
          );
        })}
      </Stack>

      <Divider sx={{ my: 3 }} />

      <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1 }}>
        Build your own programme
      </Typography>
      <Card variant="outlined">
        <CardContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
            Compose a self-paced plan that fits your life. It is saved on this
            device only — no account needed.
          </Typography>
          <Stack spacing={1.5}>
            <TextField
              label="Programme title"
              size="small"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <TextField
              label="Description (optional)"
              size="small"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <TextField
              label="Modules — one per line"
              size="small"
              multiline
              minRows={3}
              value={moduleLines}
              onChange={(e) => setModuleLines(e.target.value)}
              helperText="e.g. “Walk 20 minutes daily”, “Screen-free evenings”"
            />
            {error && (
              <Alert severity="error" onClose={() => setError(null)}>
                {error}
              </Alert>
            )}
            <Button
              variant="contained"
              startIcon={<AddRoundedIcon />}
              disabled={!title.trim() || !moduleLines.trim()}
              onClick={handleCreate}
            >
              Create programme
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
