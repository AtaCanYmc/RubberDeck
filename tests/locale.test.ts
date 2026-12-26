import { describe, expect, it } from 'vitest';
import { resolveLocale } from '../src/i18n';

describe('resolveLocale', () => {
  it('prefers the saved choice', () => {
    expect(resolveLocale('de', ['tr-TR'])).toBe('de');
  });

  it('uses the first device language the app supports', () => {
    expect(resolveLocale(null, ['ja-JP', 'tr-TR', 'en-US'])).toBe('tr');
  });

  it('falls back to English', () => {
    expect(resolveLocale('xx', ['ja-JP'])).toBe('en');
  });
});
