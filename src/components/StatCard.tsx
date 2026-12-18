import { Card, CardContent, Typography, Box } from '@mui/material';
import type { ReactNode } from 'react';

export function StatCard({
  label,
  value,
  icon,
  color = 'primary',
  hint,
}: {
  label: string;
  value: ReactNode;
  icon?: ReactNode;
  color?: 'primary' | 'secondary' | 'success' | 'info';
  hint?: string;
}) {
  return (
    <Card>
      <CardContent sx={{ py: 1.5, '&:last-child': { pb: 1.5 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
          {icon}
          <Typography variant="caption" color="text.secondary">
            {label}
          </Typography>
        </Box>
        <Typography variant="h5" color={`${color}.main`} fontWeight={700}>
          {value}
        </Typography>
        {hint && (
          <Typography variant="caption" color="text.secondary">
            {hint}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}
