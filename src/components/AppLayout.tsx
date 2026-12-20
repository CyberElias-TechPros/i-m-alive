import { useState, useEffect, useRef } from 'react';
import { Outlet, useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AppBar,
  Box,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  useScrollTrigger,
  Slide,
  Chip,
} from '@mui/material';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import SpaRoundedIcon from '@mui/icons-material/SpaRounded';
import { NAV } from '../navigation';
import { BottomNav } from './BottomNav';
import { useHabitLogs, useHabits } from '../db/hooks';
import { currentStreak, habitDoneDates } from '../lib/stats';
import { lastNDays } from '../lib/date';
import { seedLibraryIfEmpty } from '../db/database';
import { useLanguage, translate } from '../i18n';
import { useAuth } from '../lib/useAuth';
import { canReview } from '../lib/collab';

function HideOnScroll({ children }: { children: React.ReactElement }) {
  const trigger = useScrollTrigger();
  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
}

export function AppLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const habits = useHabits();
  const logs = useHabitLogs();
  const days = lastNDays(7);
  const [lang] = useLanguage();

  // One-time, idempotent seeding of the offline food & exercise library.
  useEffect(() => {
    void seedLibraryIfEmpty().catch(() => {
      /* offline library is optional; ignore seeding errors */
    });
  }, []);

  // Accessibility: on SPA navigation, move focus to the main content so keyboard
  // and screen-reader users land on the new page (skip the initial load).
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    document.getElementById('main-content')?.focus();
  }, [location.pathname]);

  const overallStreak = habits.reduce((best, h) => {
    const s = currentStreak(habitDoneDates(logs, h.id!));
    return Math.max(best, s);
  }, 0);

  const active = NAV.find((n) =>
    n.path === '/' ? location.pathname === '/' : location.pathname.startsWith(n.path),
  );

  // Review & Moderation only appears for signed-in reviewers/admins (refreshes
  // on navigation so a fresh sign-in shows it without a reload).
  const auth = useAuth(location.pathname);
  const drawerNav = NAV.filter((n) => !n.minRole || canReview(auth.role));

  return (
    <Box sx={{ minHeight: '100dvh', pb: 9 }}>
      {/* Accessibility: keyboard users can jump straight to the page content. */}
      <Box
        component="a"
        href="#main-content"
        sx={{
          position: 'absolute',
          left: -9999,
          top: 0,
          zIndex: 2000,
          p: 1.5,
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          textDecoration: 'none',
          fontWeight: 700,
          '&:focus': { left: 0 },
        }}
      >
        {translate(lang, 'app.skipToContent')}
      </Box>
      <HideOnScroll>
        <AppBar position="sticky" color="primary" elevation={0}>
          <Toolbar>
            <IconButton
              edge="start"
              color="inherit"
              aria-label="Open menu"
              onClick={() => setDrawerOpen(true)}
            >
              <MenuRoundedIcon />
            </IconButton>
            <SpaRoundedIcon sx={{ mr: 1 }} />
            <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
              I'm Alive
            </Typography>
            {overallStreak > 0 && (
              <Chip
                size="small"
                icon={<SpaRoundedIcon />}
                label={`${overallStreak}d streak`}
                sx={{
                  bgcolor: 'rgba(255,255,255,0.18)',
                  color: '#fff',
                  fontWeight: 700,
                }}
              />
            )}
          </Toolbar>
        </AppBar>
      </HideOnScroll>

      <Box
        component="main"
        id="main-content"
        tabIndex={-1}
        sx={{ px: { xs: 2, sm: 3 }, py: 2, maxWidth: 720, mx: 'auto' }}
      >
        <Typography variant="overline" color="text.secondary">
          {active?.description ?? ''}
        </Typography>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
        >
          <Outlet />
        </motion.div>
      </Box>

      <BottomNav />

      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box sx={{ width: 280 }} role="presentation">
          <Toolbar>
            <SpaRoundedIcon color="primary" sx={{ mr: 1 }} />
            <Typography variant="h6" color="primary">
              I'm Alive
            </Typography>
          </Toolbar>
          <Divider />
          <List>
            {drawerNav.map((item) => {
              const selected =
                item.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.path);
              return (
                <ListItemButton
                  key={item.path}
                  selected={selected}
                  component={Link}
                  to={item.path}
                  onClick={() => setDrawerOpen(false)}
                >
                  <ListItemIcon sx={{ color: selected ? 'primary.main' : 'inherit' }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={translate(lang, item.labelKey)}
                    secondary={item.description}
                  />
                </ListItemButton>
              );
            })}
          </List>
          <Divider />
          <Box sx={{ p: 2 }}>
            <Typography variant="caption" color="text.secondary">
              Local-first · offline-capable · your data stays on this device.
            </Typography>
          </Box>
        </Box>
      </Drawer>
    </Box>
  );
}
