import { useState } from 'react';
import {
  Alert,
  Button,
  Card,
  CardContent,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import PersonAddRoundedIcon from '@mui/icons-material/PersonAddRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import { useLiveQuery } from 'dexie-react-hooks';
import { createAccount, getAccount, removeAccount } from '../lib/account';

/**
 * Optional account card.
 *
 * The whole app works with NO account — local-first and free. This profile only
 * exists for users who later want their data reachable from another device
 * (cross-device sync ships with the collaboration phase). Nothing here gates
 * features, and no data leaves the device.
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
          Profiles are stored only on this device today. Cross-device sync ships
          with the collaboration phase and will be opt-in.
        </Typography>
      </CardContent>
    </Card>
  );
}
