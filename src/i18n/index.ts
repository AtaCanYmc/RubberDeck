import { de } from './de';
import { en, type Messages } from './en';
import { es } from './es';
import { fr } from './fr';
import { tr } from './tr';

export type { Messages } from './en';

export type Locale = 'en' | 'tr' | 'de' | 'fr' | 'es';

export const LOCALES: readonly { readonly id: Locale; readonly label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'tr', label: 'Türkçe' },
  { id: 'de', label: 'Deutsch' },
  { id: 'fr', label: 'Français' },
  { id: 'es', label: 'Español' },
];

export const MESSAGES: Record<Locale, Messages> = {
  en,
  tr,
  de,
  fr,
  es,
};

/** The saved choice, else the first device language the app speaks, else English. */
export function resolveLocale(saved: string | null, deviceLanguages: readonly string[]): Locale {
  const candidates = [saved, ...deviceLanguages.map((tag) => tag.split('-')[0])];
  return LOCALES.find((l) => l.id === candidates.find((c) => LOCALES.some((x) => x.id === c)))?.id ?? 'en';
}
