import type { ReactNode } from 'react';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import SentimentSatisfiedRoundedIcon from '@mui/icons-material/SentimentSatisfiedRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import ForestRoundedIcon from '@mui/icons-material/ForestRounded';
import InsightsRoundedIcon from '@mui/icons-material/InsightsRounded';
import BookRoundedIcon from '@mui/icons-material/BookRounded';
import RestaurantRoundedIcon from '@mui/icons-material/RestaurantRounded';
import BedtimeRoundedIcon from '@mui/icons-material/BedtimeRounded';
import DirectionsRunRoundedIcon from '@mui/icons-material/DirectionsRunRounded';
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

// The 10 WellMe 1.0 modules from the project blueprint.
export const NAV: NavItem[] = [
  {
    path: '/',
    label: 'Home',
    icon: <HomeRoundedIcon />,
    primary: true,
    description: 'Your daily dashboard',
  },
  {
    path: '/mood',
    label: 'Mind & Mood',
    icon: <SentimentSatisfiedRoundedIcon />,
    primary: true,
    description: 'Check in with how you feel',
  },
  {
    path: '/habits',
    label: 'Habits',
    icon: <CheckCircleRoundedIcon />,
    primary: true,
    description: 'Build gentle daily routines',
  },
  {
    path: '/nature',
    label: 'Nature',
    icon: <ForestRoundedIcon />,
    primary: true,
    description: 'Outdoor activities & challenges',
  },
  {
    path: '/progress',
    label: 'Progress',
    icon: <InsightsRoundedIcon />,
    primary: true,
    description: 'See your trends over time',
  },
  {
    path: '/journal',
    label: 'Journal',
    icon: <BookRoundedIcon />,
    primary: false,
    description: 'Private reflections',
  },
  {
    path: '/nutrition',
    label: 'Nutrition',
    icon: <RestaurantRoundedIcon />,
    primary: false,
    description: 'Hydration & meals',
  },
  {
    path: '/sleep',
    label: 'Sleep',
    icon: <BedtimeRoundedIcon />,
    primary: false,
    description: 'Rest & recovery',
  },
  {
    path: '/movement',
    label: 'Movement',
    icon: <DirectionsRunRoundedIcon />,
    primary: false,
    description: 'Stay active your way',
  },
  {
    path: '/learning',
    label: 'Learn',
    icon: <MenuBookRoundedIcon />,
    primary: false,
    description: 'Curated wellness reading',
  },
  {
    path: '/programmes',
    label: 'Programmes',
    icon: <SelfImprovementRoundedIcon />,
    primary: false,
    description: 'Structured wellness plans',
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
