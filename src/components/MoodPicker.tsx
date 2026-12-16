import { ToggleButton, ToggleButtonGroup, Typography, Box } from '@mui/material';
import { MOOD_EMOJI, MOOD_LABELS } from '../lib/stats';

const SCORES = [1, 2, 3, 4, 5];

export function MoodPicker({
  value,
  onChange,
}: {
  value: number | null;
  onChange: (score: number) => void;
}) {
  return (
    <Box>
      <ToggleButtonGroup
        value={value ?? undefined}
        exclusive
        onChange={(_, v) => v != null && onChange(v)}
        sx={{ flexWrap: 'wrap', gap: 1, justifyContent: 'center' }}
      >
        {SCORES.map((s) => (
          <ToggleButton
            key={s}
            value={s}
            sx={{
              flexDirection: 'column',
              px: 1.5,
              py: 1,
              borderRadius: 4,
              border: '1px solid',
              borderColor: 'divider',
              '&.Mui-selected': {
                bgcolor: 'primary.light',
                color: 'primary.dark',
                borderColor: 'primary.main',
              },
            }}
          >
            <Box sx={{ fontSize: 28, lineHeight: 1 }}>{MOOD_EMOJI[s]}</Box>
            <Typography variant="caption" sx={{ mt: 0.5 }}>
              {MOOD_LABELS[s]}
            </Typography>
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Box>
  );
}
