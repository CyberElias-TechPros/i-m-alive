import { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Collapse,
  Divider,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from '@mui/material';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import CancelRoundedIcon from '@mui/icons-material/CancelRounded';
import HistoryRoundedIcon from '@mui/icons-material/HistoryRounded';
import { PageHeader } from '../components/PageHeader';
import { useAuth } from '../lib/useAuth';
import { syncEnabled } from '../lib/sync';
import {
  canReview,
  canManageRoles,
  listQueue,
  listSubmissions,
  review,
  listAudit,
  listProfiles,
  setRole,
  listRevisions,
  listAllComments,
  setCommentStatus,
  type AuditEntry,
  type ModeratedComment,
  type RemoteContribution,
  type RemoteProfile,
  type Revision,
  type Role,
} from '../lib/collab';
import { useLanguage, translate } from '../i18n';

/** Small async loader with manual reload (kept local to this page). */
function useAsync<T>(fn: () => Promise<T>, deps: unknown[]) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);
  const reload = () => setTick((t) => t + 1);
  const fnRef = useRef(fn);
  fnRef.current = fn;
  useEffect(() => {
    let alive = true;
    fnRef.current()
      .then((d) => {
        if (alive) {
          setData(d);
          setError(null);
        }
      })
      .catch((e: unknown) => {
        if (alive) {
          setError(e instanceof Error ? e.message : 'Something went wrong.');
        }
      });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick]);
  return { data, error, reload };
}

function when(iso: string): string {
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return iso;
  }
}

const TYPE_LABELS: Record<RemoteContribution['type'], string> = {
  learning: 'Learning item',
  nature: 'Nature activity',
  correction: 'Correction',
};

const STATUS_COLORS: Record<string, 'warning' | 'success' | 'error' | 'default'> = {
  pending: 'warning',
  exported: 'warning',
  approved: 'success',
  rejected: 'error',
};

const ROLES: Role[] = ['member', 'contributor', 'reviewer', 'admin'];

export default function Review() {
  const [lang] = useLanguage();
  const auth = useAuth();
  const [tab, setTab] = useState(0);
  const [note, setNote] = useState('');

  const profiles = useAsync<RemoteProfile[]>(
    () => listProfiles(),
    [auth.signedIn, auth.role],
  );
  const queue = useAsync<RemoteContribution[]>(
    () => listQueue(),
    [auth.signedIn, auth.role],
  );
  const submissions = useAsync<RemoteContribution[]>(
    () => listSubmissions(),
    [auth.signedIn, auth.role],
  );
  const comments = useAsync<ModeratedComment[]>(
    () => listAllComments(),
    [auth.signedIn, auth.role],
  );
  const audit = useAsync<AuditEntry[]>(() => listAudit(), [
    auth.signedIn,
    auth.role,
  ]);

  async function decide(c: RemoteContribution, decision: 'approved' | 'rejected') {
    try {
      await review(c.id, decision, note || undefined);
      setNote('');
      queue.reload();
      submissions.reload();
      audit.reload();
    } catch (e) {
      alert(e instanceof Error ? e.message : 'Could not record the decision.');
    }
  }

  // ----- access gate -------------------------------------------------------
  if (!syncEnabled()) {
    return (
      <Box>
        <PageHeader
          title={translate(lang, 'page.review.title')}
          subtitle={translate(lang, 'page.review.subtitle')}
        />
        <Alert severity="info">
          The collaboration backend is not configured for this deployment, so
          review tools are unavailable. The app works fully without it.
        </Alert>
      </Box>
    );
  }

  if (!auth.signedIn) {
    return (
      <Box>
        <PageHeader
          title={translate(lang, 'page.review.title')}
          subtitle={translate(lang, 'page.review.subtitle')}
        />
        <Alert severity="info">
          Sign in from <strong>Settings → Account</strong> to access the review
          queue. The first account to sign in becomes the project admin.
        </Alert>
      </Box>
    );
  }

  if (!canReview(auth.role)) {
    return (
      <Box>
        <PageHeader
          title={translate(lang, 'page.review.title')}
          subtitle={translate(lang, 'page.review.subtitle')}
        />
        <Alert severity="info">
          Your role is <strong>{auth.role ?? 'member'}</strong>. Review &
          Moderation is available to <strong>reviewer</strong> and{' '}
          <strong>admin</strong> accounts — ask an admin to change your role.
        </Alert>
        <Card variant="outlined" sx={{ mt: 2 }}>
          <CardContent>
            <Typography fontWeight={700} sx={{ mb: 1 }}>
              Roles
            </Typography>
            <Stack spacing={0.5}>
              <Typography variant="body2" color="text.secondary">
                • <strong>member</strong> — uses the app; contributions reviewed
                before shipping.
              </Typography>
              <Typography variant="body2" color="text.secondary">
                • <strong>contributor</strong> — recognised contributor badge.
              </Typography>
              <Typography variant="body2" color="text.secondary">
                • <strong>reviewer</strong> — approves/rejects contributions and
                moderates discussion.
              </Typography>
              <Typography variant="body2" color="text.secondary">
                • <strong>admin</strong> — everything above plus role management.
              </Typography>
            </Stack>
          </CardContent>
        </Card>
      </Box>
    );
  }

  const nameMap = new Map(profiles.data?.map((p) => [p.id, p.display_name ?? '']));

  return (
    <Box>
      <PageHeader
        title={translate(lang, 'page.review.title')}
        subtitle={translate(lang, 'page.review.subtitle')}
      />

      <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
        <Chip size="small" color="primary" label={`Signed in as ${auth.email}`} />
        <Chip size="small" label={`Role: ${auth.role ?? 'member'}`} />
      </Stack>

      {queue.error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {queue.error}
        </Alert>
      )}

      <Tabs
        value={tab}
        onChange={(_, v) => setTab(v)}
        variant="scrollable"
        allowScrollButtonsMobile
        sx={{ mb: 2, borderBottom: 1, borderColor: 'divider' }}
      >
        <Tab label={`Queue (${queue.data?.length ?? 0})`} />
        <Tab label="Submissions" />
        <Tab label="Discussion" />
        <Tab label="People" />
        <Tab label="Audit" />
      </Tabs>

      {/* ---------------------------------------------------------------- */}
      {tab === 0 && (
        <Stack spacing={2}>
          <TextField
            size="small"
            label="Decision note (optional)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            helperText="Stored with the decision in the audit log"
          />
          {(queue.data ?? []).length === 0 && (
            <Alert severity="success">
              The queue is empty — everything has been reviewed.
            </Alert>
          )}
          {(queue.data ?? []).map((c) => (
            <Card key={c.id} variant="outlined">
              <CardContent>
                <Stack direction="row" spacing={1} sx={{ mb: 1 }} flexWrap="wrap" useFlexGap>
                  <Chip size="small" label={TYPE_LABELS[c.type] ?? c.type} />
                  <Chip
                    size="small"
                    color={STATUS_COLORS[c.status] ?? 'default'}
                    label={c.status}
                  />
                  <Chip size="small" variant="outlined" label={`v${c.version}`} />
                  <Box sx={{ flexGrow: 1 }} />
                  <Typography variant="caption" color="text.secondary">
                    {nameMap.get(c.user_id) || 'Unknown'} · {when(c.created_at)}
                  </Typography>
                </Stack>
                <Typography fontWeight={700}>{c.title}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  {c.body}
                </Typography>
                {c.source && (
                  <Typography variant="caption" color="text.secondary" display="block">
                    Source: {c.source}
                    {c.url ? ` — ${c.url}` : ''}
                  </Typography>
                )}
                <Stack direction="row" spacing={1} sx={{ mt: 1.5 }}>
                  <Button
                    size="small"
                    variant="contained"
                    color="success"
                    startIcon={<CheckCircleRoundedIcon />}
                    onClick={() => decide(c, 'approved')}
                  >
                    Approve
                  </Button>
                  <Button
                    size="small"
                    variant="outlined"
                    color="error"
                    startIcon={<CancelRoundedIcon />}
                    onClick={() => decide(c, 'rejected')}
                  >
                    Reject
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}

      {/* ---------------------------------------------------------------- */}
      {tab === 1 && (
        <Stack spacing={2}>
          {(submissions.data ?? []).map((c) => (
            <SubmissionRow
              key={c.id}
              c={c}
              submitter={nameMap.get(c.user_id) ?? c.user_id.slice(0, 8)}
            />
          ))}
          {(submissions.data ?? []).length === 0 && (
            <Alert severity="info">No submissions visible to you yet.</Alert>
          )}
        </Stack>
      )}

      {/* ---------------------------------------------------------------- */}
      {tab === 2 && (
        <Stack spacing={2}>
          {(comments.data ?? []).map((c) => (
            <Card key={c.id} variant="outlined">
              <CardContent>
                <Stack direction="row" spacing={1} sx={{ mb: 0.5 }} alignItems="center">
                  <Chip
                    size="small"
                    color={c.status === 'visible' ? 'success' : 'default'}
                    label={c.status}
                  />
                  <Typography variant="caption" color="text.secondary">
                    on “{c.contributionTitle ?? c.contribution_id.slice(0, 8)}” ·{' '}
                    {when(c.created_at)}
                  </Typography>
                  <Box sx={{ flexGrow: 1 }} />
                  <Button
                    size="small"
                    onClick={() => {
                      void setCommentStatus(
                        c.id,
                        c.status === 'visible' ? 'hidden' : 'visible',
                      ).then(() => comments.reload());
                    }}
                  >
                    {c.status === 'visible' ? 'Hide' : 'Unhide'}
                  </Button>
                </Stack>
                <Typography variant="body2">{c.body}</Typography>
              </CardContent>
            </Card>
          ))}
          {(comments.data ?? []).length === 0 && (
            <Alert severity="info">No discussion comments yet.</Alert>
          )}
        </Stack>
      )}

      {/* ---------------------------------------------------------------- */}
      {tab === 3 && (
        <Stack spacing={1.5}>
          {(profiles.data ?? []).map((p) => (
            <Card key={p.id} variant="outlined">
              <CardContent>
                <Stack
                  direction="row"
                  spacing={1.5}
                  alignItems="center"
                  flexWrap="wrap"
                  useFlexGap
                >
                  <Typography fontWeight={600} sx={{ flexGrow: 1 }}>
                    {p.display_name ?? 'Unnamed account'}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {p.id.slice(0, 8)}…
                  </Typography>
                  {canManageRoles(auth.role) ? (
                    <FormControl size="small" sx={{ minWidth: 160 }}>
                      <InputLabel id={`role-${p.id}`}>Role</InputLabel>
                      <Select
                        labelId={`role-${p.id}`}
                        label="Role"
                        value={p.role}
                        onChange={(e) => {
                          void setRole(p.id, e.target.value as Role)
                            .then(() => {
                              profiles.reload();
                              audit.reload();
                            })
                            .catch((err: unknown) =>
                              alert(
                                err instanceof Error
                                  ? err.message
                                  : 'Could not change the role.',
                              ),
                            );
                        }}
                      >
                        {ROLES.map((r) => (
                          <MenuItem key={r} value={r}>
                            {r}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  ) : (
                    <Chip size="small" label={p.role} />
                  )}
                </Stack>
              </CardContent>
            </Card>
          ))}
          <Typography variant="caption" color="text.secondary">
            Every role change is recorded in the Audit tab. The first account to
            sign in on a fresh database becomes the admin.
          </Typography>
        </Stack>
      )}

      {/* ---------------------------------------------------------------- */}
      {tab === 4 && (
        <Stack spacing={1}>
          {(audit.data ?? []).map((a) => (
            <Card key={a.id} variant="outlined">
              <CardContent>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Chip size="small" label={a.action} />
                  <Typography variant="caption" color="text.secondary">
                    {when(a.created_at)}
                  </Typography>
                </Stack>
                {Boolean(a.detail?.note || a.detail?.title || a.detail?.to) && (
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                    {[
                      a.detail?.title ? `“${a.detail.title}”` : null,
                      a.detail?.note ? `note: ${a.detail.note}` : null,
                      a.detail?.to ? `→ ${a.detail.to}` : null,
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </Typography>
                )}
              </CardContent>
            </Card>
          ))}
          {(audit.data ?? []).length === 0 && (
            <Alert severity="info">No audit entries yet.</Alert>
          )}
        </Stack>
      )}
    </Box>
  );
}

/** One submission with expandable version history. */
function SubmissionRow({
  c,
  submitter,
}: {
  c: RemoteContribution;
  submitter: string;
}) {
  const [open, setOpen] = useState(false);
  const [revisions, setRevisions] = useState<Revision[] | null>(null);

  function toggle() {
    const next = !open;
    setOpen(next);
    if (next && revisions === null) {
      void listRevisions(c.id)
        .then(setRevisions)
        .catch(() => setRevisions([]));
    }
  }

  return (
    <Card variant="outlined">
      <CardContent>
        <Stack direction="row" spacing={1} sx={{ mb: 1 }} flexWrap="wrap" useFlexGap>
          <Chip size="small" label={TYPE_LABELS[c.type] ?? c.type} />
          <Chip
            size="small"
            color={STATUS_COLORS[c.status] ?? 'default'}
            label={c.status}
          />
          <Chip size="small" variant="outlined" label={`v${c.version}`} />
          <Box sx={{ flexGrow: 1 }} />
          <Typography variant="caption" color="text.secondary">
            {submitter} · {when(c.created_at)}
          </Typography>
        </Stack>
        <Typography fontWeight={700}>{c.title}</Typography>
        <Typography variant="body2" color="text.secondary">
          {c.body}
        </Typography>
        {c.review_note && (
          <Alert severity={c.status === 'approved' ? 'success' : 'warning'} sx={{ mt: 1 }}>
            {c.status === 'approved' ? 'Approved' : 'Rejected'}: {c.review_note}
          </Alert>
        )}
        <Divider sx={{ my: 1 }} />
        <Button
          size="small"
          startIcon={<HistoryRoundedIcon />}
          onClick={toggle}
          aria-expanded={open}
        >
          {open ? 'Hide history' : `History${revisions ? ` (${revisions.length})` : ''}`}
        </Button>
        <Collapse in={open}>
          <Stack spacing={1} sx={{ mt: 1 }}>
            {(revisions ?? []).length === 0 && (
              <Typography variant="body2" color="text.secondary">
                No earlier versions.
              </Typography>
            )}
            {(revisions ?? []).map((r) => (
              <Box
                key={r.id}
                sx={{
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 2,
                  p: 1.5,
                }}
              >
                <Typography variant="caption" color="text.secondary">
                  v{r.revision} · {when(r.created_at)}
                </Typography>
                <Typography fontWeight={600} variant="body2">
                  {r.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {r.body}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Collapse>
      </CardContent>
    </Card>
  );
}
