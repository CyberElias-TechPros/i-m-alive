import { BottomNavigation, BottomNavigationAction, Paper } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { PRIMARY_NAV } from '../navigation';

export function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  const current =
    PRIMARY_NAV.find((n) =>
      n.path === '/'
        ? location.pathname === '/'
        : location.pathname.startsWith(n.path),
    )?.path ?? '/';

  return (
    <Paper
      elevation={3}
      sx={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1100,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        overflow: 'hidden',
        pb: 'env(safe-area-inset-bottom)',
      }}
    >
      <BottomNavigation
        showLabels
        value={current}
        onChange={(_, value) => navigate(value)}
        sx={{
          '& .MuiBottomNavigationAction-root': { py: 1 },
          '& .MuiBottomNavigationAction-label': { fontSize: 11 },
        }}
      >
        {PRIMARY_NAV.map((item) => (
          <BottomNavigationAction
            key={item.path}
            label={item.label}
            value={item.path}
            icon={item.icon}
          />
        ))}
      </BottomNavigation>
    </Paper>
  );
}
