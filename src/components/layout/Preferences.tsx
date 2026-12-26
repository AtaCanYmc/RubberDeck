import { useId } from 'react';
import { LOCALES, type Locale } from '../../i18n';
import { triggerHaptic } from '../../services/haptics';
import { selectMessages, useDeckStore } from '../../store/useDeckStore';
import { Segmented } from '../ui/Segmented';

export function Preferences() {
  const id = useId();
  const t = useDeckStore(selectMessages);
  const theme = useDeckStore((s) => s.theme);
  const setTheme = useDeckStore((s) => s.setTheme);
  const locale = useDeckStore((s) => s.locale);
  const setLocale = useDeckStore((s) => s.setLocale);
  const hapticsEnabled = useDeckStore((s) => s.hapticsEnabled);
  const setHapticsEnabled = useDeckStore((s) => s.setHapticsEnabled);

  return (
    <div className="space-y-3 text-sm">
      <Segmented
        label={t.theme}
        value={theme}
        options={[
          { value: 'dark', label: t.themeDark },
          { value: 'light', label: t.themeLight },
        ]}
        onChange={setTheme}
      />

      <div className="flex items-center justify-between gap-2">
        <label htmlFor={`${id}-lang`} className="text-ink-2">
          {t.language}
        </label>
        <select
          id={`${id}-lang`}
          value={locale}
          onChange={(e) => setLocale(e.target.value as Locale)}
          className="select h-11 rounded-xl bg-transparent px-2.5 font-semibold text-ink hover:bg-key"
        >
          {LOCALES.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={hapticsEnabled}
        onClick={() => {
          setHapticsEnabled(!hapticsEnabled);
          void triggerHaptic(!hapticsEnabled);
        }}
        className="flex min-h-11 w-full items-center justify-between gap-3 rounded-xl text-left text-ink-2 hover:text-ink"
      >
        {t.haptics}
        <span
          aria-hidden="true"
          className={`flex h-6 w-10 shrink-0 items-center rounded-full p-1 transition-colors ${
            hapticsEnabled ? 'justify-end bg-primary' : 'bg-line'
          }`}
        >
          <span
            className={`h-4 w-4 rounded-full ${hapticsEnabled ? 'bg-on-primary' : 'bg-ink'}`}
          />
        </span>
      </button>
    </div>
  );
}
