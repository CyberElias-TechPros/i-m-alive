import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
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
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Collapse,
} from '@mui/material';
import PublicRoundedIcon from '@mui/icons-material/PublicRounded';
import UploadRoundedIcon from '@mui/icons-material/UploadRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import ShareRoundedIcon from '@mui/icons-material/ShareRounded';
import ForumRoundedIcon from '@mui/icons-material/ForumRounded';
import { useLiveQuery } from 'dexie-react-hooks';
import { PageHeader } from '../components/PageHeader';
import { db, type Contribution } from '../db/database';
import { toContributionsJSON, parseContributionsJSON } from '../lib/contribio';
import { toContentPack, parseContentPack, mergePackItems } from '../lib/pack';
import { useLanguage, translate } from '../i18n';
import { useAuth } from '../lib/useAuth';
import { syncEnabled } from '../lib/sync';
import {
  submitContribution,
  shareWith,
  revokeShare,
  listSharesOut,
  listSharedWithMe,
  listApproved,
  listComments,
  addComment,
  type DiscussionPost,
  type RemoteContribution,
  type Share,
} from '../lib/collab';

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

type Notice = { severity: 'info' | 'success' | 'error'; text: string } | null;

export default function Commons() {
  const [lang] = useLanguage();
  const location = useLocation();
  const auth = useAuth(location.pathname);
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
  const [notice, setNotice] = useState<Notice>(null);

  // Online commons state (only used when sync is configured).
  const [approved, setApproved] = useState<RemoteContribution[]>([]);
  const [sharesOut, setSharesOut] = useState<Share[]>([]);
  const [sharedWithMe, setSharedWithMe] = useState<RemoteContribution[]>([]);
  const [shareTarget, setShareTarget] = useState<Contribution | null>(null);
  const [shareEmail, setShareEmail] = useState('');
  const [shareError, setShareError] = useState<string | null>(null);
  const [commentsFor, setCommentsFor] = useState<string | null>(null);
  const [comments, setComments] = useState<DiscussionPost[]>([]);
  const [commentBody, setCommentBody] = useState('');

  const online = syncEnabled();

  useEffect(() => {
    if (!online) return;
    let alive = true;
    void listApproved()
      .then((rows) => alive && setApproved(rows))
      .catch(() => alive && setApproved([]));
    if (auth.signedIn) {
      void listSharesOut()
        .then((rows) => alive && setSharesOut(rows))
        .catch(() => undefined);
      void listSharedWithMe()
        .then((rows) => alive && setSharedWithMe(rows))
        .catch(() => undefined);
    } else if (alive) {
      setSharesOut([]);
      setSharedWithMe([]);
    }
    return () => {
      alive = false;
    };
  }, [online, auth.signedIn, location.pathname]);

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
    setNotice({
      severity: 'info',
      text: 'Saved locally. Submit it to the commons below for review, or export the bundle.',
    });
  }

  async function submitRemote(c: Contribution) {
    if (!c.id) return;
    try {
      const remoteId = await submitContribution({
        type: c.type,
        title: c.title,
        body: c.body,
        source: c.source,
        url: c.url,
        license: c.license,
      });
      await db.contributions.update(c.id, { status: 'exported', remoteId });
      setNotice({
        severity: 'success',
        text: 'Submitted — a reviewer will approve or reject it in the queue.',
      });
    } catch (e) {
      setNotice({
        severity: 'error',
        text: e instanceof Error ? e.message : 'Could not submit.',
      });
    }
  }

  async function confirmShare() {
    if (!shareTarget?.remoteId) return;
    try {
      await shareWith(shareTarget.remoteId, shareEmail);
      const rows = await listSharesOut();
      setSharesOut(rows);
      setShareTarget(null);
      setShareEmail('');
      setShareError(null);
      setNotice({ severity: 'success', text: 'Shared. The person can read this entry after signing in with that email.' });
    } catch (e) {
      setShareError(e instanceof Error ? e.message : 'Could not share.');
    }
  }

  async function doRevoke(shareId: string) {
    try {
      await revokeShare(shareId);
      setSharesOut((prev) => prev.filter((s) => s.id !== shareId));
    } catch (e) {
      setNotice({
        severity: 'error',
        text: e instanceof Error ? e.message : 'Could not revoke.',
      });
    }
  }

  async function toggleComments(id: string) {
    if (commentsFor === id) {
      setCommentsFor(null);
      return;
    }
    setCommentsFor(id);
    setCommentBody('');
    try {
      setComments(await listComments(id));
    } catch {
      setComments([]);
    }
  }

  async function sendComment() {
    if (!commentsFor || !commentBody.trim()) return;
    try {
      await addComment(commentsFor, commentBody);
      setCommentBody('');
      setComments(await listComments(commentsFor));
    } catch (e) {
      setNotice({
        severity: 'error',
        text: e instanceof Error ? e.message : 'Could not post the comment.',
      });
    }
  }

  function exportContributions() {
    if (list.length === 0) return;
    const blob = new Blob([toContributionsJSON(list)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `im-alive-contributions-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    setNotice({ severity: 'info', text: 'Contributions exported as JSON.' });
  }

  function importContributions(file: File) {
    void (async () => {
      try {
        const text = await file.text();
        const incoming = parseContributionsJSON(text);
        await db.contributions.bulkAdd(
          incoming.map(({ id: _id, ...rest }) => rest),
        );
        setNotice({
          severity: 'success',
          text: `Imported ${incoming.length} contribution(s).`,
        });
      } catch {
        setNotice({
          severity: 'error',
          text: 'Could not import that file — it may not be a contributions export.',
        });
      }
    })();
  }

  const sharesFor = (c: Contribution) =>
    c.remoteId ? sharesOut.filter((s) => s.contribution_id === c.remoteId) : [];

  function exportPack() {
    if (approved.length === 0) return;
    const text = toContentPack(
      'i-m-alive approved',
      approved.map((c) => ({
        type: c.type,
        title: c.title,
        body: c.body,
        source: c.source ?? undefined,
        url: c.url ?? undefined,
        license: c.license ?? undefined,
      })),
    );
    const blob = new Blob([text], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `im-alive-pack-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    setNotice({ severity: 'info', text: 'Content pack exported.' });
  }

  function importPack(file: File) {
    void (async () => {
      try {
        const text = await file.text();
        const { pack, items } = parseContentPack(text);
        const existing = await db.library.toArray();
        const { added, duplicates } = mergePackItems(existing, items);
        if (added.length > 0) {
          await db.library.bulkAdd(
            added.map((i) => ({ ...i, packName: pack.name, addedAt: Date.now() })),
          );
        }
        setNotice({
          severity: 'success',
          text:
            `Imported ${added.length} new item(s) from “${pack.name}”` +
            (duplicates > 0 ? ` (${duplicates} already in your library).` : '.'),
        });
      } catch (e) {
        setNotice({
          severity: 'error',
          text: e instanceof Error ? e.message : 'Could not import that pack.',
        });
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
        <Alert
          severity={notice.severity}
          sx={{ mb: 2 }}
          onClose={() => setNotice(null)}
        >
          {notice.text}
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
                to it. Personal wellness stays private and local-first; contributions
                are written on this device first, then — only if you choose — submitted
                online for review before they ship.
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
            is saved locally first; submit it online for review (sign-in required)
            or export the bundle to share it with maintainers (see GOVERNANCE.md).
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
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }} flexWrap="wrap" useFlexGap>
                    <Chip size="small" label={TYPE_LABELS[c.type]} />
                    <Chip
                      size="small"
                      variant="outlined"
                      color={c.remoteId ? 'info' : c.status === 'exported' ? 'success' : 'default'}
                      label={c.remoteId ? 'Submitted' : c.status === 'exported' ? 'Exported' : 'Pending review'}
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
                  <Stack direction="row" spacing={1} sx={{ mt: 1 }} flexWrap="wrap" useFlexGap>
                    {auth.signedIn && !c.remoteId && (
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<SendRoundedIcon />}
                        onClick={() => submitRemote(c)}
                      >
                        Submit to the commons
                      </Button>
                    )}
                    {c.remoteId && auth.signedIn && (
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<ShareRoundedIcon />}
                        onClick={() => {
                          setShareTarget(c);
                          setShareEmail('');
                          setShareError(null);
                        }}
                      >
                        Share…
                      </Button>
                    )}
                  </Stack>
                  {sharesFor(c).length > 0 && (
                    <Stack spacing={0.5} sx={{ mt: 1 }}>
                      {sharesFor(c).map((s) => (
                        <Stack key={s.id} direction="row" spacing={1} alignItems="center">
                          <Typography variant="caption" color="text.secondary" sx={{ flexGrow: 1 }}>
                            Shared with {s.grantee_email}
                          </Typography>
                          <Button size="small" color="error" onClick={() => doRevoke(s.id)}>
                            Revoke
                          </Button>
                        </Stack>
                      ))}
                    </Stack>
                  )}
                </Box>
              ))}
            </Stack>
          )}
        </CardContent>
      </Card>

      {online && (
        <>
          <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1 }}>
            Online commons — approved content
          </Typography>
          <Card variant="outlined" sx={{ mb: 2 }}>
            <CardContent>
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                sx={{ mb: 1 }}
              >
                <Typography fontWeight={700}>Approved content</Typography>
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<DownloadRoundedIcon />}
                  disabled={approved.length === 0}
                  onClick={exportPack}
                >
                  Export pack
                </Button>
              </Stack>
              {approved.length === 0 ? (
                <Typography variant="body2" color="text.secondary">
                  Nothing approved yet. Contributions appear here once a reviewer
                  approves them.
                </Typography>
              ) : (
                <Stack spacing={1.5}>
                  {approved.map((c) => (
                    <Box
                      key={c.id}
                      sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, p: 1.5 }}
                    >
                      <Stack direction="row" spacing={1} sx={{ mb: 0.5 }} flexWrap="wrap" useFlexGap>
                        <Chip size="small" label={TYPE_LABELS[c.type] ?? c.type} />
                        <Chip size="small" color="success" label="approved" />
                        <Chip size="small" variant="outlined" label={`v${c.version}`} />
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
                      <Button
                        size="small"
                        startIcon={<ForumRoundedIcon />}
                        sx={{ mt: 0.5 }}
                        onClick={() => toggleComments(c.id)}
                        aria-expanded={commentsFor === c.id}
                      >
                        {commentsFor === c.id ? 'Hide discussion' : 'Discussion'}
                      </Button>
                      <Collapse in={commentsFor === c.id}>
                        <Stack spacing={1} sx={{ mt: 1 }}>
                          {comments.map((cm) => (
                            <Box
                              key={cm.id}
                              sx={{
                                bgcolor: 'action.hover',
                                borderRadius: 2,
                                p: 1,
                                opacity: cm.status === 'hidden' ? 0.5 : 1,
                              }}
                            >
                              <Typography variant="caption" color="text.secondary">
                                {new Date(cm.created_at).toLocaleString()}
                                {cm.status === 'hidden' ? ' · hidden by a moderator' : ''}
                              </Typography>
                              <Typography variant="body2">{cm.body}</Typography>
                            </Box>
                          ))}
                          {comments.length === 0 && (
                            <Typography variant="body2" color="text.secondary">
                              No comments yet.
                            </Typography>
                          )}
                          {auth.signedIn ? (
                            <Stack direction="row" spacing={1}>
                              <TextField
                                size="small"
                                placeholder="Add a comment…"
                                value={commentBody}
                                onChange={(e) => setCommentBody(e.target.value)}
                                sx={{ flexGrow: 1 }}
                              />
                              <Button
                                variant="contained"
                                disabled={!commentBody.trim()}
                                onClick={sendComment}
                              >
                                Post
                              </Button>
                            </Stack>
                          ) : (
                            <Typography variant="caption" color="text.secondary">
                              Sign in to join the discussion.
                            </Typography>
                          )}
                        </Stack>
                      </Collapse>
                    </Box>
                  ))}
                </Stack>
              )}
            </CardContent>
          </Card>

          {auth.signedIn && (
            <>
              <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1 }}>
                Shared with me
              </Typography>
              <Card variant="outlined" sx={{ mb: 2 }}>
                <CardContent>
                  {sharedWithMe.length === 0 ? (
                    <Typography variant="body2" color="text.secondary">
                      Nobody has shared an entry with your email yet. Sharing is
                      per-entry and revocable — see your contributions above.
                    </Typography>
                  ) : (
                    <Stack spacing={1}>
                      {sharedWithMe.map((c) => (
                        <Box
                          key={c.id}
                          sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, p: 1.5 }}
                        >
                          <Chip size="small" label={TYPE_LABELS[c.type] ?? c.type} sx={{ mb: 0.5 }} />
                          <Typography fontWeight={600} variant="body2">
                            {c.title}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {c.body}
                          </Typography>
                        </Box>
                      ))}
                    </Stack>
                  )}
                </CardContent>
              </Card>
            </>
          )}
        </>
      )}

      <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1 }}>
        Content packs
      </Typography>
      <Card variant="outlined" sx={{ mb: 2 }}>
        <CardContent>
          <Stack direction="row" spacing={1.5} alignItems="flex-start">
            <UploadRoundedIcon color="primary" sx={{ fontSize: 28, mt: 0.5 }} />
            <Box>
              <Typography fontWeight={700}>Import a content pack</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Packs are versioned JSON files (exported from the approved
                content above, or shared by contributors). Importing merges
                new items into your local library on the Learn & Discover page —
                duplicates are skipped, nothing is ever deleted.
              </Typography>
              <Button size="small" variant="outlined" component="label" startIcon={<UploadRoundedIcon />}>
                Choose pack file
                <input
                  type="file"
                  accept="application/json"
                  hidden
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) importPack(f);
                    e.target.value = '';
                  }}
                />
              </Button>
            </Box>
          </Stack>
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
            Status: local-first app, offline library, contribution workspace and
            the online review queue are live. Reviewers approve or reject
            submissions (every decision is audited), discussion is moderated,
            and approved content ships in versioned content packs. Shipped
            content stays curated and sourced from open-access, nature-based
            references credited in ATTRIBUTION.md.
          </Typography>
        </CardContent>
      </Card>

      <Dialog open={!!shareTarget} onClose={() => setShareTarget(null)}>
        <DialogTitle>Share this entry</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
            Grant ONE person read access to “{shareTarget?.title}”. They see it
            after signing in with that exact email. You can revoke access at any
            time. Nothing else on your account is shared.
          </Typography>
          <TextField
            autoFocus
            fullWidth
            size="small"
            label="Their email"
            type="email"
            value={shareEmail}
            onChange={(e) => setShareEmail(e.target.value)}
          />
          {shareError && (
            <Alert severity="error" sx={{ mt: 1 }} onClose={() => setShareError(null)}>
              {shareError}
            </Alert>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShareTarget(null)}>Cancel</Button>
          <Button variant="contained" disabled={!shareEmail.trim()} onClick={confirmShare}>
            Share
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
