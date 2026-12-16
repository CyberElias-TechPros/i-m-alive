import { Box, Card, CardContent, Typography, Stack, Chip } from '@mui/material';
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded';
import { PageHeader } from '../components/PageHeader';
import { LEARNING_ITEMS } from '../lib/content';

export default function Learning() {
  return (
    <Box>
      <PageHeader title="Learn" subtitle="Curated, open-access wellness reading" />

      <Stack spacing={1.5}>
        {LEARNING_ITEMS.map((item) => (
          <Card key={item.id} variant="outlined">
            <CardContent sx={{ py: 1.5, '&:last-child': { pb: 1.5 } }}>
              <Stack direction="row" spacing={1.5} alignItems="flex-start">
                <MenuBookRoundedIcon color="primary" />
                <Box sx={{ flexGrow: 1 }}>
                  <Typography fontWeight={700}>{item.title}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ my: 0.5 }}>
                    {item.summary}
                  </Typography>
                  <Stack direction="row" spacing={1}>
                    <Chip size="small" label={item.topic} color="primary" variant="outlined" />
                    <Chip size="small" label={item.source} variant="outlined" />
                  </Stack>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Stack>

      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2 }}>
        These are open-access references for education only and are not a substitute
        for professional medical advice.
      </Typography>
    </Box>
  );
}
