import type { ReactNode } from 'react';
import { ExternalLink } from 'lucide-react';
import { DEVICE_PROFILES } from '../../protocol';
import { selectMessages, useDeckStore } from '../../store/useDeckStore';
import { PanelHeader } from '../ui/PanelHeader';

// Native webviews cannot hand their own origin to the system browser, so they link to the published pages.
const SITE_BASE_URL =
  import.meta.env.MODE === 'capacitor' ? 'https://atacanymc.github.io/RubberDeck/' : import.meta.env.BASE_URL;

function DeckLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="key flex min-h-14 items-center justify-between gap-3 px-5 text-sm font-semibold"
    >
      {children}
      <ExternalLink className="h-4 w-4 shrink-0 text-ink-3" aria-hidden="true" />
    </a>
  );
}

export function FirmwareLinksPanel() {
  const t = useDeckStore(selectMessages);

  return (
    <section>
      <PanelHeader title={t.tabs.firmware} description={t.firmware.description} />

      <div className="grid gap-4 sm:grid-cols-2">
        {Object.values(DEVICE_PROFILES).map((profile) => (
          <div key={profile.id} className="deck">
            <div className="rounded-[0.3rem] bg-plate px-5 py-6">
              <h3 className="text-xl font-semibold font-stretch-[112%]">{profile.label}</h3>
              <p className="mt-2 text-sm text-ink-2">{profile.mcu}</p>
              <p className="text-sm text-ink-2">{t.firmware.limit(profile.maxPayloadBytes)}</p>
            </div>
            <DeckLink href={profile.flasherUrl}>{t.firmware.flasher}</DeckLink>
            <DeckLink href={profile.repoUrl}>{t.firmware.repository}</DeckLink>
          </div>
        ))}
      </div>

      <div className="mt-8 border-t border-line pt-5 text-sm text-ink-2">
        <p>{t.firmware.privacyNote}</p>
        <p className="mt-1 flex flex-wrap gap-x-6">
          {[
            { href: `${SITE_BASE_URL}about.html`, label: t.firmware.about },
            { href: `${SITE_BASE_URL}privacy.html`, label: t.firmware.privacy },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-ink underline decoration-line underline-offset-4 hover:decoration-current"
            >
              {link.label}
            </a>
          ))}
        </p>
      </div>
    </section>
  );
}
