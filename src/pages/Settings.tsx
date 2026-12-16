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
} from '@mui/material';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import UploadRoundedIcon from '@mui/icons-material/UploadRounded';
import DeleteForeverRoundedIcon from '@mui/icons-material/DeleteForeverRounded';
import { PageHeader } from '../components/PageHeader';
import { exportData, importData, clearAll, type WellMeDump } from '../db/database';

export default function Settings() {
  const [confirmClear, setConfirmClear] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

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
        if (dump.version !== 1) throw new Error('Unsupported backup version');
        await importData(dump);
        setNotice('Backup restored successfully.');
      } catch {
        setNotice('Could not import that file — it may not be a WellMe backup.');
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
      <PageHeader title="Settings" subtitle="Your data, your device" />

      {notice && (
        <Alert severity="info" sx={{ mb: 2 }} onClose={() => setNotice(null)}>
          {notice}
        </Alert>
      )}

      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography fontWeight={700} gutterBottom>
            Data & privacy
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            WellMe stores everything locally in your browser (IndexedDB). There is
            no account and no server. Use export to keep a backup or move to another
            device.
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
        WellMe is a free, open-source, nature-based holistic wellness companion for
        education and self-tracking. It is not a medical device and does not provide
        diagnosis or treatment. If you are in crisis or have a health concern, please
        contact a qualified professional or local emergency services.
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
