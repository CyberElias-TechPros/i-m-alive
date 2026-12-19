import { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Stack,
  Button,
  Divider,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Switch,
  FormControlLabel,
  FormControl,
  Select,
  MenuItem,
  Chip,
} from '@mui/material';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import UploadRoundedIcon from '@mui/icons-material/UploadRounded';
import DeleteForeverRoundedIcon from '@mui/icons-material/DeleteForeverRounded';
import NotificationsRoundedIcon from '@mui/icons-material/NotificationsRounded';
import { PageHeader } from '../components/PageHeader';
import { AccountCard } from '../components/AccountCard';
import { exportData, importData, clearAll, db, type WellMeDump } from '../db/database';
import { toLibraryJSON, parseLibraryJSON } from '../lib/libraryio';
import { useDailyReminder } from '../db/hooks';
import type { NotificationPermissionState } from '../lib/notify';
import { LANGS, useLanguage, translate, type Lang } from '../i18n';

export default function Settings() {
  const [confirmClear, setConfirmClear] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const { enabled, hour, permission, setReminder, setReminderHour } =
    useDailyReminder();
  const [lang, setLangFn] = useLanguage();

  const permLabel: Record<NotificationPermissionState, string> = {
    unsupported: 'Not supported',
    default: 'Not yet allowed',
    granted: 'Allowed',
    denied: 'Blocked',
  };
  const permColor: Record<
    NotificationPermissionState,
    'default' | 'success' | 'warning' | 'error'
  > = {
    unsupported: 'default',
    default: 'warning',
    granted: 'success',
    denied: 'error',
  };

  function download() {
    void (async () => {
      const dump = await exportData();
      const blob = new Blob([JSON.stringify(dump, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `wellme-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setNotice('Your data has been exported to a file.');
    })();
  }

  function importFromFile(file: File) {
    void (async () => {
      try {
        const text = await file.text();
        const dump = JSON.parse(text) as WellMeDump;
        if (typeof dump.version !== 'number' || dump.version < 1) {
          throw new Error('Unsupported backup version');
        }
        await importData(dump);
        setNotice('Backup restored successfully.');
      } catch {
        setNotice('Could not import that file — it may not be an I’m Alive backup.');
      }
    })();
  }

  function exportLibrary() {
    void (async () => {
      const [foods, exercises] = await Promise.all([
        db.foods.toArray(),
        db.exercises.toArray(),
      ]);
      const blob = new Blob([toLibraryJSON(foods, exercises)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `im-alive-library-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      setNotice('Offline library exported as JSON.');
    })();
  }

  function importLibrary(file: File) {
    void (async () => {
      try {
        const text = await file.text();
        const bundle = parseLibraryJSON(text);
        await db.transaction('rw', [db.foods, db.exercises], async () => {
          await db.foods.clear();
          await db.exercises.clear();
          await db.foods.bulkPut(bundle.foods);
          await db.exercises.bulkPut(bundle.exercises);
        });
        setNotice(
          `Library updated with ${bundle.foods.length} foods and ${bundle.exercises.length} exercises.`,
        );
      } catch {
        setNotice(
          'Could not import that file — it may not be an I’m Alive library export.',
        );
      }
    })();
  }

  async function doClear() {
    await clearAll();
    setConfirmClear(false);
    setNotice('All local data has been cleared.');
  }

  return (
    <Box>
      <PageHeader
        title={translate(lang, 'page.settings.title')}
        subtitle={translate(lang, 'page.settings.subtitle')}
      />

      {notice && (
        <Alert severity="info" sx={{ mb: 2 }} onClose={() => setNotice(null)}>
          {notice}
        </Alert>
      )}

      <AccountCard />

      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography fontWeight={700} gutterBottom>
            Language
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
            The app works fully in either language. Content is added through the
            Commons over time.
          </Typography>
          <FormControl size="small">
            <Select
              value={lang}
              onChange={(e) => setLangFn(e.target.value as Lang)}
              aria-label="Language"
            >
              {LANGS.map((l) => (
                <MenuItem key={l.code} value={l.code}>
                  {l.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </CardContent>
      </Card>

      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography fontWeight={700} gutterBottom>
            Data & privacy
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            I'm Alive stores everything locally in your browser (IndexedDB). No
            account is required — every feature works offline on this device, for
            free. Nothing ever leaves this device unless you explicitly sign in to
            the optional sync above and tap Back up. Use export to keep a file
            backup or move to another device.
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            <Button startIcon={<DownloadRoundedIcon />} variant="contained" onClick={download}>
              Export backup
            </Button>
            <Button
              startIcon={<UploadRoundedIcon />}
              variant="outlined"
              component="label"
            >
              Import backup
              <input
                type="file"
                accept="application/json"
                hidden
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) importFromFile(f);
                  e.target.value = '';
                }}
              />
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography fontWeight={700} gutterBottom>
            Offline library
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            The food and exercise reference ships inside the app (USDA FoodData
            Central, CC0 · MoveKit, CC BY 4.0). Export it to edit or to add the full
            datasets, then import it back. Replacing the library affects only the
            reference data, not your personal logs.
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            <Button
              startIcon={<DownloadRoundedIcon />}
              variant="contained"
              onClick={exportLibrary}
            >
              Export library
            </Button>
            <Button
              startIcon={<UploadRoundedIcon />}
              variant="outlined"
              component="label"
            >
              Import library
              <input
                type="file"
                accept="application/json"
                hidden
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) importLibrary(f);
                  e.target.value = '';
                }}
              />
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
            <NotificationsRoundedIcon color="primary" />
            <Typography fontWeight={700}>Gentle reminders</Typography>
          </Stack>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
            A once-a-day, on-device nudge to step outside. No server, no tracking —
            only sent while the app is open and only with your permission.
          </Typography>
          <Stack direction="row" alignItems="center" spacing={2} flexWrap="wrap" useFlexGap>
            <FormControlLabel
              control={
                <Switch
                  checked={enabled}
                  onChange={(e) => setReminder(e.target.checked)}
                />
              }
              label="Daily nature reminder"
            />
            <FormControl size="small">
              <Select
                value={hour}
                onChange={(e) => setReminderHour(Number(e.target.value))}
                disabled={!enabled}
                aria-label="Reminder hour"
              >
                {Array.from({ length: 24 }, (_, h) => (
                  <MenuItem key={h} value={h}>
                    {String(h).padStart(2, '0')}:00
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <Chip
              size="small"
              label={permLabel[permission]}
              color={permColor[permission]}
              variant="outlined"
            />
          </Stack>
          {enabled && permission === 'denied' && (
            <Alert severity="info" sx={{ mt: 1.5 }}>
              Notifications are blocked in your browser — your in-app nudges still
              work.
            </Alert>
          )}
          {permission === 'unsupported' && (
            <Alert severity="info" sx={{ mt: 1.5 }}>
              This device or browser doesn’t support notifications — in-app nudges
              still work.
            </Alert>
          )}
        </CardContent>
      </Card>

      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography fontWeight={700} gutterBottom color="error">
            Danger zone
          </Typography>
          <Button
            startIcon={<DeleteForeverRoundedIcon />}
            color="error"
            variant="outlined"
            onClick={() => setConfirmClear(true)}
          >
            Clear all data
          </Button>
        </CardContent>
      </Card>

      <Divider sx={{ my: 2 }} />
      <Alert severity="warning">
        I'm Alive is a free, open-source, nature-based holistic wellness companion
        for education and self-tracking. It is not a medical device and does not
        provide diagnosis or treatment. If you are in crisis or have a health
        concern, please contact a qualified professional or local emergency services.
      </Alert>

      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2 }}>
        I'm Alive · local-first PWA · AGPL-3.0-or-later & open for collaboration.
        Content credits in ATTRIBUTIONS.md.
      </Typography>

      <Dialog open={confirmClear} onClose={() => setConfirmClear(false)}>
        <DialogTitle>Clear all data?</DialogTitle>
        <DialogContent>
          <Typography variant="body2">
            This permanently deletes every mood, habit, journal entry and log stored
            on this device. This cannot be undone unless you have an export.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmClear(false)}>Cancel</Button>
          <Button color="error" variant="contained" onClick={doClear}>
            Delete everything
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
