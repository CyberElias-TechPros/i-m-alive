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

export interface NavItem {
  path: string;
  label: string;
  icon: ReactNode;
  primary: boolean;
  description: string;
}

// I'm Alive — the 10 interconnected wellness domains from the replanned vision.
// Personal wellness works without an account; collaboration and review come later.
export const NAV: NavItem[] = [
  {
    path: '/',
    label: 'My Life',
    icon: <HomeRoundedIcon />,
    primary: true,
    description: 'Your personal wellness dashboard',
  },
  {
    path: '/nature',
    label: 'Nature & Environment',
    icon: <ForestRoundedIcon />,
    primary: true,
    description: 'Reconnect with plants, animals and the outdoors',
  },
  {
    path: '/mood',
    label: 'Mind & Emotional',
    icon: <SentimentSatisfiedRoundedIcon />,
    primary: true,
    description: 'Mood, reflection and emotional resilience',
  },
  {
    path: '/movement',
    label: 'Movement',
    icon: <DirectionsRunRoundedIcon />,
    primary: true,
    description: 'Natural movement and physical function',
  },
  {
    path: '/learn',
    label: 'Learn & Discover',
    icon: <MenuBookRoundedIcon />,
    primary: true,
    description: 'Open-access wellness learning',
  },
  {
    path: '/nutrition',
    label: 'Food & Nutrition',
    icon: <RestaurantRoundedIcon />,
    primary: false,
    description: 'Nourishing, affordable, culturally appropriate food',
  },
  {
    path: '/sleep',
    label: 'Rest & Sleep',
    icon: <BedtimeRoundedIcon />,
    primary: false,
    description: 'Sleep, recovery and daily rhythms',
  },
  {
    path: '/garden',
    label: 'Grow & Garden',
    icon: <LocalFloristRoundedIcon />,
    primary: false,
    description: 'Gardening, soil and food growing',
  },
  {
    path: '/health',
    label: 'Health Education',
    icon: <HealthAndSafetyRoundedIcon />,
    primary: false,
    description: 'Everyday health literacy and prevention',
  },
  {
    path: '/commons',
    label: 'The Commons',
    icon: <PublicRoundedIcon />,
    primary: false,
    description: 'Community, contribution and open project',
  },
  {
    path: '/habits',
    label: 'Habits & Routines',
    icon: <CheckCircleRoundedIcon />,
    primary: false,
    description: 'Gentle daily rhythms (part of My Life)',
  },
  {
    path: '/journal',
    label: 'Journal',
    icon: <BookRoundedIcon />,
    primary: false,
    description: 'Private reflections (part of My Life)',
  },
  {
    path: '/programmes',
    label: 'Programmes',
    icon: <SelfImprovementRoundedIcon />,
    primary: false,
    description: 'Nature-based wellness plans',
  },
  {
    path: '/progress',
    label: 'Progress',
    icon: <InsightsRoundedIcon />,
    primary: false,
    description: 'See your trends over time (part of My Life)',
  },
  {
    path: '/settings',
    label: 'Settings',
    icon: <SettingsRoundedIcon />,
    primary: false,
    description: 'Data, privacy & export',
  },
];

export const PRIMARY_NAV = NAV.filter((n) => n.primary);
