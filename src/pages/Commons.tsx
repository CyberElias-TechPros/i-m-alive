import { Box, Card, CardContent, Typography, Stack, Chip, Divider } from '@mui/material';
import PublicRoundedIcon from '@mui/icons-material/PublicRounded';
import { PageHeader } from '../components/PageHeader';

const DOCS = [
  'GOVERNANCE.md — roles, permissions, contribution workflow',
  'CONTRIBUTING.md — how to contribute',
  'CONTENT_POLICY.md — evidence classification & prohibited claims',
  'EDITORIAL_POLICY.md — review & versioning',
  'CODE_OF_CONDUCT.md — community standards',
  'PRIVACY.md & SECURITY.md — data & safety commitments',
  'DATA_SOURCES.md — open datasets, APIs & attribution',
];

export default function Commons() {
  return (
    <Box>
      <PageHeader
        title="The Commons"
        subtitle="Community, contribution and the open project"
      />
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Stack direction="row" spacing={1.5} alignItems="flex-start">
            <PublicRoundedIcon color="success" sx={{ fontSize: 32 }} />
            <Box>
              <Typography fontWeight={700}>An open wellness commons</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                I'm Alive is built so people can learn from, use, improve and contribute
                to it. Personal wellness stays private and local-first; community
                collaboration is a deliberate, permissioned layer that comes later in the
                roadmap.
              </Typography>
            </Box>
          </Stack>
        </CardContent>
      </Card>

      <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1 }}>
        How collaboration will work
      </Typography>
      <Stack spacing={1} sx={{ mb: 2 }}>
        <Chip label="Submit articles, recipes, translations, corrections" variant="outlined" />
        <Chip label="Editorial + specialist review by risk level" variant="outlined" />
        <Chip label="Attribution, version history & corrections" variant="outlined" />
        <Chip label="Clear distinction: community vs reviewed content" variant="outlined" />
      </Stack>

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
            Status: local-first app is live now. The contribution workspace, review
            queues and accounts are planned for Phase 4. Until then, content is curated
            and sourced from open-access references credited in ATTRIBUTIONS.md.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
