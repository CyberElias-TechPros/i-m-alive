import type { ReactNode } from 'react';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import ForestRoundedIcon from '@mui/icons-material/ForestRounded';
import SentimentSatisfiedRoundedIcon from '@mui/icons-material/SentimentSatisfiedRounded';
import DirectionsRunRoundedIcon from '@mui/icons-material/DirectionsRunRounded';
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded';
import RestaurantRoundedIcon from '@mui/icons-material/RestaurantRounded';
import BedtimeRoundedIcon from '@mui/icons-material/BedtimeRounded';
import LocalFloristRoundedIcon from '@mui/icons-material/LocalFloristRounded';
import HealthAndSafetyRoundedIcon from '@mui/icons-material/HealthAndSafetyRounded';
import PublicRoundedIcon from '@mui/icons-material/PublicRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import BookRoundedIcon from '@mui/icons-material/BookRounded';
import SelfImprovementRoundedIcon from '@mui/icons-material/SelfImprovementRounded';
import InsightsRoundedIcon from '@mui/icons-material/InsightsRounded';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';
import GavelRoundedIcon from '@mui/icons-material/GavelRounded';

export interface NavItem {
  path: string;
  label: string;
  labelKey: string;
  icon: ReactNode;
  primary: boolean;
  description: string;
  /** Hidden from the menu unless the signed-in role satisfies it. */
  minRole?: 'reviewer';
}

// I'm Alive — the 10 interconnected wellness domains from the replanned vision.
// Personal wellness works without an account; collaboration and review come later.
export const NAV: NavItem[] = [
  {
    path: '/',
    label: 'My Life',
    labelKey: 'nav.myLife',
    icon: <HomeRoundedIcon />,
    primary: true,
    description: 'Your personal wellness dashboard',
  },
  {
    path: '/nature',
    label: 'Nature & Environment',
    labelKey: 'nav.nature',
    icon: <ForestRoundedIcon />,
    primary: true,
    description: 'Reconnect with plants, animals and the outdoors',
  },
  {
    path: '/mood',
    label: 'Mind & Emotional',
    labelKey: 'nav.mind',
    icon: <SentimentSatisfiedRoundedIcon />,
    primary: true,
    description: 'Mood, reflection and emotional resilience',
  },
  {
    path: '/movement',
    label: 'Movement',
    labelKey: 'nav.movement',
    icon: <DirectionsRunRoundedIcon />,
    primary: true,
    description: 'Natural movement and physical function',
  },
  {
    path: '/learn',
    label: 'Learn & Discover',
    labelKey: 'nav.learn',
    icon: <MenuBookRoundedIcon />,
    primary: true,
    description: 'Open-access wellness learning',
  },
  {
    path: '/nutrition',
    label: 'Food & Nutrition',
    labelKey: 'nav.nutrition',
    icon: <RestaurantRoundedIcon />,
    primary: false,
    description: 'Nourishing, affordable, culturally appropriate food',
  },
  {
    path: '/sleep',
    label: 'Rest & Sleep',
    labelKey: 'nav.sleep',
    icon: <BedtimeRoundedIcon />,
    primary: false,
    description: 'Sleep, recovery and daily rhythms',
  },
  {
    path: '/garden',
    label: 'Grow & Garden',
    labelKey: 'nav.garden',
    icon: <LocalFloristRoundedIcon />,
    primary: false,
    description: 'Gardening, soil and food growing',
  },
  {
    path: '/health',
    label: 'Health Education',
    labelKey: 'nav.health',
    icon: <HealthAndSafetyRoundedIcon />,
    primary: false,
    description: 'Everyday health literacy and prevention',
  },
  {
    path: '/commons',
    label: 'The Commons',
    labelKey: 'nav.commons',
    icon: <PublicRoundedIcon />,
    primary: false,
    description: 'Community, contribution and open project',
  },
  {
    path: '/habits',
    label: 'Habits & Routines',
    labelKey: 'nav.habits',
    icon: <CheckCircleRoundedIcon />,
    primary: false,
    description: 'Gentle daily rhythms (part of My Life)',
  },
  {
    path: '/journal',
    label: 'Journal',
    labelKey: 'nav.journal',
    icon: <BookRoundedIcon />,
    primary: false,
    description: 'Private reflections (part of My Life)',
  },
  {
    path: '/programmes',
    label: 'Programmes',
    labelKey: 'nav.programmes',
    icon: <SelfImprovementRoundedIcon />,
    primary: false,
    description: 'Nature-based wellness plans',
  },
  {
    path: '/progress',
    label: 'Progress',
    labelKey: 'nav.progress',
    icon: <InsightsRoundedIcon />,
    primary: false,
    description: 'See your trends over time (part of My Life)',
  },
  {
    path: '/review',
    label: 'Review & Moderation',
    labelKey: 'nav.review',
    icon: <GavelRoundedIcon />,
    primary: false,
    description: 'Review queue, discussion & roles',
    minRole: 'reviewer',
  },
  {
    path: '/settings',
    label: 'Settings',
    labelKey: 'nav.settings',
    icon: <SettingsRoundedIcon />,
    primary: false,
    description: 'Data, privacy & export',
  },
];

export const PRIMARY_NAV = NAV.filter((n) => n.primary);
