import { useState } from 'react';
import {
  Alert,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import PersonAddRoundedIcon from '@mui/icons-material/PersonAddRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import CloudSyncRoundedIcon from '@mui/icons-material/CloudSyncRounded';
import { useLiveQuery } from 'dexie-react-hooks';
import { createAccount, getAccount, removeAccount } from '../lib/account';
import {
  syncEnabled,
  requestOtp,
  verifyOtp,
  signOut,
  currentEmail,
  currentUserId,
  pushDump,
  pullDump,
  deleteDump,
} from '../lib/sync';
import { ensureProfile, fetchRole, type Role } from '../lib/collab';
import { exportData, importData } from '../db/database';

/**
 * Optional account card.
 *
 * The whole app works with NO account — local-first and free. This profile only
 * exists for users who later want their data reachable from another device
 * (cross-device sync ships with the collaboration phase). Nothing here gates
 * features, and no data leaves the device unless the user explicitly signs in
 * and taps Back up / Restore.
 */
export function AccountCard() {
  const profile = useLiveQuery(() => getAccount(), []);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleCreate() {
    setBusy(true);
    setError(null);
    try {
      await createAccount(name, email);
      setName('');
      setEmail('');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not create the profile.');
    } finally {
      setBusy(false);
    }
  }

  async function handleRemove() {
    setBusy(true);
    await removeAccount();
    setBusy(false);
  }

  return (
    <Card variant="outlined" sx={{ mb: 2, borderColor: 'primary.main' }}>
      <CardContent>
        <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
          {profile ? (
            <PersonRoundedIcon color="primary" />
          ) : (
            <PersonAddRoundedIcon color="primary" />
          )}
          <Typography variant="h6" fontWeight={700}>
            Account (optional)
          </Typography>
        </Stack>

        {profile ? (
          <>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              Signed in as <strong>{profile.displayName}</strong> ({profile.email}).
              Your data still lives on this device — the profile is only for
              reaching it from another device when sync arrives.
            </Typography>
            <Button
              variant="outlined"
              color="error"
              disabled={busy}
              onClick={handleRemove}
            >
              Remove account profile
            </Button>
          </>
        ) : (
          <>
            <Alert severity="info" sx={{ mb: 1.5 }}>
              No account needed. Every feature — check-ins, habits, journal, garden,
              recommendations, export — works offline, on this device, for free.
              Create a profile only if you want your data accessible from another
              device later.
            </Alert>
            <Stack spacing={1.5}>
              <TextField
                label="Display name"
                size="small"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
              />
              <TextField
                label="Email"
                type="email"
                size="small"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
              {error && (
                <Alert severity="error" onClose={() => setError(null)}>
                  {error}
                </Alert>
              )}
              <Button
                variant="contained"
                disabled={busy || !name.trim() || !email.trim()}
                onClick={handleCreate}
              >
                Create optional profile
              </Button>
            </Stack>
          </>
        )}
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1.5 }}>
          The profile is stored only on this device. Cross-device sync below is
          opt-in: you sign in with an email code and choose when data leaves this
          device.
        </Typography>

        {syncEnabled() && (
          <>
            <Divider sx={{ my: 2 }} />
            <SyncPanel />
          </>
        )}
      </CardContent>
    </Card>
  );
}

/** Opt-in cross-device sync: sign in with an email code, then back up / restore. */
function SyncPanel() {
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [stage, setStage] = useState<'email' | 'code' | 'in'>('email');
  const [sessionEmail, setSessionEmail] = useState<string | null>(null);
  const [role, setRole] = useState<Role | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [confirmRestore, setConfirmRestore] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  async function boot() {
    const id = await currentUserId();
    if (id) {
      setStage('in');
      setSessionEmail(await currentEmail());
      // Make sure the collaboration profile row exists (first account to ever
      // sign in becomes the admin — see supabase/migrations/0002).
      try {
        const local = await getAccount();
        await ensureProfile(local?.displayName);
        setRole(await fetchRole());
      } catch {
        /* collaboration profile is optional; sign-in still works */
      }
    }
  }
  void boot();

  async function sendCode() {
    setBusy(true);
    setError(null);
    try {
      await requestOtp(email);
      setStage('code');
      setNotice('Check your email for a 6-digit code.');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not send the code.');
    } finally {
      setBusy(false);
    }
  }

  async function verify() {
    setBusy(true);
    setError(null);
    try {
      await verifyOtp(email, code);
      setStage('in');
      setSessionEmail(await currentEmail());
      try {
        const local = await getAccount();
        await ensureProfile(local?.displayName);
        setRole(await fetchRole());
      } catch {
        /* collaboration profile is optional; sign-in still works */
      }
      setNotice('Signed in. Your data stays on this device until you back it up.');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Invalid code.');
    } finally {
      setBusy(false);
    }
  }

  async function backUp() {
    setBusy(true);
    setError(null);
    try {
      const dump = await exportData();
      const at = await pushDump(dump);
      setNotice(`Backed up at ${new Date(at).toLocaleString()}.`);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Backup failed.');
    } finally {
      setBusy(false);
    }
  }

  async function restore() {
    setBusy(true);
    setError(null);
    setConfirmRestore(false);
    try {
      const pulled = await pullDump();
      if (!pulled) {
        setNotice('No backup found for this account yet.');
        return;
      }
      await importData(pulled.dump);
      setNotice(
        `Restored backup from ${new Date(pulled.updatedAt).toLocaleString()}. ` +
          'This device now matches the backup.',
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Restore failed.');
    } finally {
      setBusy(false);
    }
  }

  async function deleteBackup() {
    setBusy(true);
    setConfirmDelete(false);
    try {
      await deleteDump();
      setNotice('Backup deleted from the server. Your local data is untouched.');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not delete the backup.');
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    await signOut();
    setStage('email');
    setSessionEmail(null);
    setRole(null);
    setCode('');
    setNotice('Signed out. Everything still works locally.');
  }

  return (
    <Stack spacing={1.5} alignItems="stretch">
      <Stack direction="row" alignItems="center" spacing={1}>
        <CloudSyncRoundedIcon color="primary" fontSize="small" />
        <Typography fontWeight={700}>Sync across devices (opt-in)</Typography>
      </Stack>
      <Typography variant="body2" color="text.secondary">
        Sign in with your email to back up this device and restore on another one.
        Nothing is uploaded unless you tap <strong>Back up now</strong>. Without
        sign-in, the app is identical — local, offline and free.
      </Typography>

      {notice && (
        <Alert severity="success" onClose={() => setNotice(null)}>
          {notice}
        </Alert>
      )}
      {error && (
        <Alert severity="error" onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {stage === 'email' && (
        <Stack spacing={1.5}>
          <TextField
            label="Email for sign-in code"
            size="small"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
          <Button
            variant="contained"
            disabled={busy || !email.trim()}
            onClick={sendCode}
          >
            Send sign-in code
          </Button>
        </Stack>
      )}

      {stage === 'code' && (
        <Stack spacing={1.5}>
          <TextField
            label="6-digit code"
            size="small"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            inputProps={{ inputMode: 'numeric', pattern: '[0-9]*', maxLength: 6 }}
          />
          <Stack direction="row" spacing={1}>
            <Button variant="contained" disabled={busy || code.length < 6} onClick={verify}>
              Verify & sign in
            </Button>
            <Button variant="text" onClick={() => setStage('email')}>
              Use a different email
            </Button>
          </Stack>
        </Stack>
      )}

      {stage === 'in' && (
        <Stack spacing={1.5}>
          <Typography variant="body2">
            Signed in as <strong>{sessionEmail}</strong>
            {role && (
              <>
                {' '}
                · role: <strong>{role}</strong>
              </>
            )}
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            <Button variant="contained" disabled={busy} onClick={backUp}>
              Back up now
            </Button>
            <Button
              variant="outlined"
              disabled={busy}
              onClick={() => setConfirmRestore(true)}
            >
              Restore from backup
            </Button>
            <Button variant="text" disabled={busy} onClick={logout}>
              Sign out
            </Button>
            <Button
              variant="text"
              color="error"
              disabled={busy}
              onClick={() => setConfirmDelete(true)}
            >
              Delete backup
            </Button>
          </Stack>
          <Typography variant="caption" color="text.secondary">
            Restore replaces the data on this device with the backup. Back up first
            if you want to keep the current device state.
          </Typography>
        </Stack>
      )}

      <Dialog open={confirmDelete} onClose={() => setConfirmDelete(false)}>
        <DialogTitle>Delete your backup?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            This removes the copy stored on the server. Your data on this device
            is not affected. You can create a new backup at any time.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmDelete(false)}>Cancel</Button>
          <Button color="error" variant="contained" onClick={deleteBackup}>
            Delete backup
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={confirmRestore} onClose={() => setConfirmRestore(false)}>
        <DialogTitle>Restore from backup?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            This replaces everything on this device with the backup stored in your
            account. Anything logged here since the last backup will be lost — back
            up first if unsure.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmRestore(false)}>Cancel</Button>
          <Button color="primary" variant="contained" onClick={restore}>
            Replace & restore
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
}
