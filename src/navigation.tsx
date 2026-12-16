import type { ReactNode } from 'react';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import ForestRoundedIcon from '@mui/icons-material/ForestRounded';
import SentimentSatisfiedRoundedIcon from '@mui/icons-material/SentimentSatisfiedRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import InsightsRoundedIcon from '@mui/icons-material/InsightsRounded';
import DirectionsRunRoundedIcon from '@mui/icons-material/DirectionsRunRounded';
import RestaurantRoundedIcon from '@mui/icons-material/RestaurantRounded';
import BedtimeRoundedIcon from '@mui/icons-material/BedtimeRounded';
import BookRoundedIcon from '@mui/icons-material/BookRounded';
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded';
import SelfImprovementRoundedIcon from '@mui/icons-material/SelfImprovementRounded';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';

export interface NavItem {
  path: string;
  label: string;
  icon: ReactNode;
  primary: boolean;
  description: string;
}

// WellMe 1.0 modules. Nature is the through-line of the whole app, so it sits
// right after Home and in the persistent bottom bar.
export const NAV: NavItem[] = [
  {
    path: '/',
    label: 'Home',
    icon: <HomeRoundedIcon />,
    primary: true,
    description: 'Your nature-connected day',
  },
  {
    path: '/nature',
    label: 'Nature',
    icon: <ForestRoundedIcon />,
    primary: true,
    description: 'Reconnect with the natural world',
  },
  {
    path: '/mood',
    label: 'Mind & Mood',
    icon: <SentimentSatisfiedRoundedIcon />,
    primary: true,
    description: 'Check in with how you feel',
  },
  {
    path: '/movement',
    label: 'Movement',
    icon: <DirectionsRunRoundedIcon />,
    primary: false,
    description: 'Move gently, often outdoors',
  },
  {
    path: '/nutrition',
    label: 'Nutrition',
    icon: <RestaurantRoundedIcon />,
    primary: false,
    description: 'Eat with the seasons',
  },
  {
    path: '/sleep',
    label: 'Sleep',
    icon: <BedtimeRoundedIcon />,
    primary: false,
    description: 'Rest & recovery',
  },
  {
    path: '/habits',
    label: 'Habits',
    icon: <CheckCircleRoundedIcon />,
    primary: true,
    description: 'Gentle daily rhythms',
  },
  {
    path: '/journal',
    label: 'Journal',
    icon: <BookRoundedIcon />,
    primary: false,
    description: 'Private reflections',
  },
  {
    path: '/learning',
    label: 'Learn',
    icon: <MenuBookRoundedIcon />,
    primary: false,
    description: 'Open-access wellness reading',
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
    primary: true,
    description: 'See your trends over time',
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
