import { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Stack,
  Chip,
  Divider,
  Button,
  TextField,
  FormControl,
  Select,
  MenuItem,
  Alert,
} from '@mui/material';
import PublicRoundedIcon from '@mui/icons-material/PublicRounded';
import UploadRoundedIcon from '@mui/icons-material/UploadRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import { useLiveQuery } from 'dexie-react-hooks';
import { PageHeader } from '../components/PageHeader';
import { db, type Contribution } from '../db/database';
import { toContributionsJSON, parseContributionsJSON } from '../lib/contribio';
import { useLanguage, translate } from '../i18n';

const DOCS = [
  'GOVERNANCE.md — roles, permissions, contribution workflow',
  'CONTRIBUTING.md — how to contribute',
  'CONTENT_POLICY.md — evidence classification & prohibited claims',
  'EDITORIAL_POLICY.md — review & versioning',
  'CODE_OF_CONDUCT.md — community standards',
  'PRIVACY.md & SECURITY.md — data & safety commitments',
  'DATA_SOURCES.md — open datasets, APIs & attribution',
];

const TYPE_LABELS: Record<Contribution['type'], string> = {
  learning: 'Learning item',
  nature: 'Nature activity',
  correction: 'Correction',
};

export default function Commons() {
  const [lang] = useLanguage();
  const contributions = useLiveQuery(
    () => db.contributions.orderBy('createdAt').reverse().toArray(),
    [],
  );
  const list = contributions ?? [];

  const [type, setType] = useState<Contribution['type']>('learning');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [source, setSource] = useState('');
  const [url, setUrl] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  async function submit() {
    if (!title.trim() || !body.trim()) return;
    await db.contributions.add({
      type,
      title: title.trim(),
      body: body.trim(),
      source: source.trim() || undefined,
      url: url.trim() || undefined,
      status: 'pending',
      createdAt: Date.now(),
    });
    setTitle('');
    setBody('');
    setSource('');
    setUrl('');
    setNotice('Saved locally. Export it to send to the maintainers for review.');
  }

  function exportContributions() {
    if (list.length === 0) return;
    const blob = new Blob([toContributionsJSON(list)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `im-alive-contributions-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    setNotice('Contributions exported as JSON.');
  }

  function importContributions(file: File) {
    void (async () => {
      try {
        const text = await file.text();
        const incoming = parseContributionsJSON(text);
        await db.contributions.bulkAdd(
          incoming.map(({ id: _id, ...rest }) => rest),
        );
        setNotice(`Imported ${incoming.length} contribution(s).`);
      } catch {
        setNotice('Could not import that file — it may not be a contributions export.');
      }
    })();
  }

  return (
    <Box>
      <PageHeader
        title={translate(lang, 'page.commons.title')}
        subtitle={translate(lang, 'page.commons.subtitle')}
      />

      {notice && (
        <Alert severity="info" sx={{ mb: 2 }} onClose={() => setNotice(null)}>
          {notice}
        </Alert>
      )}

      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Stack direction="row" spacing={1.5} alignItems="flex-start">
            <PublicRoundedIcon color="success" sx={{ fontSize: 32 }} />
            <Box>
              <Typography fontWeight={700}>An open wellness commons</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                I'm Alive is built so people can learn from, use, improve and contribute
                to it. Personal wellness stays private and local-first; the contribution
                workspace below works entirely on this device — no account, no server.
              </Typography>
            </Box>
          </Stack>
        </CardContent>
      </Card>

      <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1 }}>
        Contribute content
      </Typography>
      <Card variant="outlined" sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
            Propose a learning item, a nature activity, or a correction. Everything
            is saved locally first; export the bundle to share it with maintainers,
            who review it before it ships in a content pack (see GOVERNANCE.md).
          </Typography>
          <Stack spacing={1.5}>
            <FormControl size="small">
              <Select
                value={type}
                onChange={(e) => setType(e.target.value as Contribution['type'])}
                aria-label="Contribution type"
              >
                <MenuItem value="learning">Learning item</MenuItem>
                <MenuItem value="nature">Nature activity</MenuItem>
                <MenuItem value="correction">Correction</MenuItem>
              </Select>
            </FormControl>
            <TextField
              label="Title"
              size="small"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <TextField
              label="What would you like to add or correct?"
              size="small"
              multiline
              minRows={3}
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
            {type !== 'correction' && (
              <>
                <TextField
                  label="Source (attribution — required for review)"
                  size="small"
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  helperText="e.g. open-access research, extension service, community knowledge"
                />
                <TextField
                  label="Source link (optional)"
                  size="small"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                />
              </>
            )}
            <Button
              variant="contained"
              disabled={!title.trim() || !body.trim()}
              onClick={submit}
            >
              Save contribution
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <Card variant="outlined" sx={{ mb: 2 }}>
        <CardContent>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={{ mb: 1 }}
          >
            <Typography fontWeight={700}>
              Your contributions ({list.length})
            </Typography>
            <Stack direction="row" spacing={1}>
              <Button
                size="small"
                variant="outlined"
                startIcon={<DownloadRoundedIcon />}
                disabled={list.length === 0}
                onClick={exportContributions}
              >
                Export
              </Button>
              <Button
                size="small"
                variant="outlined"
                startIcon={<UploadRoundedIcon />}
                component="label"
              >
                Import
                <input
                  type="file"
                  accept="application/json"
                  hidden
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) importContributions(f);
                    e.target.value = '';
                  }}
                />
              </Button>
            </Stack>
          </Stack>
          {list.length === 0 ? (
            <Typography variant="body2" color="text.secondary">
              Nothing yet — your proposals will appear here.
            </Typography>
          ) : (
            <Stack spacing={1}>
              {list.map((c) => (
                <Box
                  key={c.id}
                  sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, p: 1.5 }}
                >
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                    <Chip size="small" label={TYPE_LABELS[c.type]} />
                    <Chip
                      size="small"
                      variant="outlined"
                      color={c.status === 'exported' ? 'success' : 'default'}
                      label={c.status === 'exported' ? 'Exported' : 'Pending review'}
                    />
                  </Stack>
                  <Typography fontWeight={600} variant="body2">
                    {c.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {c.body}
                  </Typography>
                  {c.source && (
                    <Typography variant="caption" color="text.secondary">
                      Source: {c.source}
                      {c.url ? ` — ${c.url}` : ''}
                    </Typography>
                  )}
                </Box>
              ))}
            </Stack>
          )}
        </CardContent>
      </Card>

      <Divider sx={{ my: 1 }} />

      <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1 }}>
        Project governance & policies
      </Typography>
      <Stack spacing={0.5}>
        {DOCS.map((d) => (
          <Typography key={d} variant="body2" color="text.secondary">
            • {d}
          </Typography>
        ))}
      </Stack>

      <Card variant="outlined" sx={{ mt: 2 }}>
        <CardContent>
          <Typography variant="caption" color="text.secondary">
            Status: the local-first app, offline content library and contribution
            workspace are live now. Review queues, accounts and content packs are
            built in Phase 4; until then, shipped content is curated and sourced from
            open-access, nature-based references credited in ATTRIBUTIONS.md.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
