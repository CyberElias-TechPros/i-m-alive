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

export function greeting(lang: 'en' | 'fr' | 'de' | 'es' = 'en'): string {
  const h = new Date().getHours();
  const bands: Record<string, [string, string, string]> = {
    en: ['Good morning', 'Good afternoon', 'Good evening'],
    fr: ['Bonjour', 'Bon après-midi', 'Bonsoir'],
    de: ['Guten Morgen', 'Guten Tag', 'Guten Abend'],
    es: ['Buenos días', 'Buenas tardes', 'Buenas noches'],
  };
  const [morning, afternoon, evening] = bands[lang] ?? bands.en;
  if (h < 12) return morning;
  if (h < 18) return afternoon;
  return evening;
}
