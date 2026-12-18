import { format, subDays } from 'date-fns';

export function dateKey(d: Date): string {
  return format(d, 'yyyy-MM-dd');
}

export function todayKey(): string {
  return dateKey(new Date());
}

/** Returns the last `n` date keys, oldest first, ending today. */
export function lastNDays(n: number): string[] {
  const out: string[] = [];
  const now = new Date();
  for (let i = n - 1; i >= 0; i--) {
    out.push(dateKey(subDays(now, i)));
  }
  return out;
}

export function prettyDate(key: string): string {
  // key is yyyy-MM-dd
  const [y, m, d] = key.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return format(dt, 'EEE, MMM d');
}

export function greeting(lang: 'en' | 'fr' = 'en'): string {
  const h = new Date().getHours();
  if (lang === 'fr') {
    if (h < 12) return 'Bonjour';
    if (h < 18) return 'Bon après-midi';
    return 'Bonsoir';
  }
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}
