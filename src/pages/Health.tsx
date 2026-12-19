import {
  Box,
  Card,
  CardContent,
  Typography,
  Stack,
  Chip,
  Link,
  Alert,
} from '@mui/material';
import ForestRoundedIcon from '@mui/icons-material/ForestRounded';
import { PageHeader } from '../components/PageHeader';
import { useLanguage, translate } from '../i18n';

// Health Education — nature-based wellness knowledge.
//
// Sourcing policy (CONTENT_POLICY.md): every topic below is grounded in
// nature-connected research and open-access environmental & planetary-health
// science. We do not reproduce third-party text; each card is an original
// summary with a source link. Nothing here is medical advice.

interface HealthTopic {
  id: string;
  title: string;
  summary: string;
  takeaways: string[];
  sourceName: string;
  sourceUrl?: string;
  license: string;
}

const TOPICS: HealthTopic[] = [
  {
    id: 'planetary-health',
    title: 'Planetary health: you and the living world',
    summary:
      'Human health and the health of the living world are intertwined. Clean air, clean water, stable climates and diverse ecosystems are the foundation we live on — and caring for nature is, in a real sense, caring for ourselves.',
    takeaways: [
      'Healthy ecosystems provide the conditions for healthy lives.',
      'Small nature-positive choices (growing, conserving, walking) add up.',
      'Biodiversity loss and climate instability affect everyone, everywhere.',
    ],
    sourceName: 'The Lancet Planetary Health (open-access) · IPBES',
    sourceUrl: 'https://www.thelancet.com/journals/lanplh/home',
    license: 'CC (open-access)',
  },
  {
    id: 'green-exercise',
    title: 'Move where life grows',
    summary:
      'Physical activity done in natural settings — green exercise — often feels easier and lifts mood more than the same activity indoors. You do not need a gym: a walk, a stretch in the garden, playing outside all count.',
    takeaways: [
      'Take your walk, run or stretch outdoors when you can.',
      'Even a few minutes among trees or plants helps reset the day.',
      'The best exercise is the one you will actually do — start small.',
    ],
    sourceName: 'Open-access behavioural-science research',
    license: 'Open-access research',
  },
  {
    id: 'daylight-sleep',
    title: 'Daylight, body clocks and rest',
    summary:
      'Morning daylight and outdoor movement help set a healthy body clock. A calm, screen-light wind-down in the evening supports the natural sleep–wake rhythm that nature designed over millions of years.',
    takeaways: [
      'Get outside in the first hour of the day when possible.',
      'Dim screens and lights as bedtime approaches.',
      'Keep wake and sleep times roughly consistent.',
    ],
    sourceName: 'Open-access sleep & circadian research',
    license: 'Open-access research',
  },
  {
    id: 'seasonal-eating',
    title: 'Eat with the seasons',
    summary:
      'Seasonal, plant-forward eating tends to be fresher, lower-cost and lighter on the planet. Local produce follows natural rhythms — and knowing what grows when deepens your connection to place.',
    takeaways: [
      'Build meals around vegetables and fruits in season.',
      'Grow what you can — even herbs on a windowsill.',
      'Cook simply: real food, minimally processed.',
    ],
    sourceName: 'FAO & open-access public-health guidance',
    sourceUrl: 'https://www.fao.org/',
    license: 'Open-access (summarised)',
  },
  {
    id: 'nature-nervous-system',
    title: 'Nature and your nervous system',
    summary:
      'Time in nature — forests, water, gardens, even a single tree on your street — is consistently associated with calmer stress responses and steadier attention. It is one of the most accessible forms of self-care there is.',
    takeaways: [
      'Forest bathing: slow, sensory time among trees — no equipment.',
      'Blue spaces: time near water supports calm and restored attention.',
      'Nature connectedness grows with practice — notice one living thing daily.',
    ],
    sourceName: 'University of Derby Nature Connectedness · open environmental-psychology research',
    sourceUrl: 'https://www.derby.ac.uk/research/nature-connectedness/',
    license: 'Open-access research',
  },
  {
    id: 'seek-care',
    title: 'When to seek professional care',
    summary:
      'Nature-based living complements, never replaces, qualified healthcare. If you are worried about a symptom, a persistent change in mood or sleep, or anything that feels wrong — contact a qualified professional or local emergency services.',
    takeaways: [
      'This app provides education and self-tracking only — no diagnosis.',
      'Trust your instincts: if something feels wrong, get it checked.',
      'In a crisis, contact local emergency services or a trusted helpline.',
    ],
    sourceName: 'Open health-literacy guidance',
    license: 'Open-access (summarised)',
  },
];

export default function Health() {
  const [lang] = useLanguage();
  return (
    <Box>
      <PageHeader
        title={translate(lang, 'page.health.title')}
        subtitle={translate(lang, 'page.health.subtitle')}
      />

      <Alert severity="info" sx={{ mb: 2 }}>
        I'm Alive is a nature-based wellness companion for education and
        self-tracking. It is not a medical device and does not diagnose, treat or
        prescribe. Sources are open-access and nature-connected — never
        pharmaceutical databases.
      </Alert>

      <Stack spacing={2}>
        {TOPICS.map((t) => (
          <Card key={t.id} variant="outlined">
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
                <ForestRoundedIcon color="success" fontSize="small" />
                <Typography variant="h6" fontWeight={700}>
                  {t.title}
                </Typography>
              </Stack>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                {t.summary}
              </Typography>
              <Stack component="ul" spacing={0.5} sx={{ pl: 2.5, mb: 1.5 }}>
                {t.takeaways.map((k) => (
                  <Typography component="li" variant="body2" key={k}>
                    {k}
                  </Typography>
                ))}
              </Stack>
              <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
                <Chip
                  size="small"
                  variant="outlined"
                  label={t.sourceUrl ? (
                    <Link href={t.sourceUrl} target="_blank" rel="noopener noreferrer">
                      {t.sourceName}
                    </Link>
                  ) : (
                    t.sourceName
                  )}
                />
                <Chip size="small" label={t.license} />
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}
