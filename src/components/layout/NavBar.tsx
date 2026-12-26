import { useRef } from 'react';
import {
  Cpu,
  Download,
  Ellipsis,
  Layers,
  MousePointer2,
  Play,
  Presentation,
  Shield,
  Terminal,
  X,
} from 'lucide-react';
import type { Messages } from '../../i18n';
import type { DeviceProfile } from '../../protocol';
import { triggerHaptic } from '../../services/haptics';
import {
  type ActiveTab,
  selectActiveProfile,
  selectMessages,
  useDeckStore,
} from '../../store/useDeckStore';
import { Preferences } from './Preferences';

interface NavItem {
  readonly id: ActiveTab;
  readonly icon: typeof MousePointer2;
}

interface NavGroup {
  readonly label: 'navControl' | 'navAutomate' | 'navBoard';
  readonly items: readonly NavItem[];
}

const GROUPS: readonly NavGroup[] = [
  {
    label: 'navControl',
    items: [
      { id: 'trackpad', icon: MousePointer2 },
      { id: 'media', icon: Play },
      { id: 'presentation', icon: Presentation },
      { id: 'security', icon: Shield },
    ],
  },
  {
    label: 'navAutomate',
    items: [
      { id: 'macros', icon: Layers },
      { id: 'console', icon: Terminal },
    ],
  },
  {
    label: 'navBoard',
    items: [
      { id: 'device', icon: Cpu },
      { id: 'firmware', icon: Download },
    ],
  },
];

/** Panels reachable with the thumb on a phone. The rest open from "More". */
const PHONE_TABS: readonly ActiveTab[] = ['trackpad', 'media', 'presentation', 'macros'];

function isAvailable(id: ActiveTab, { capabilities }: DeviceProfile): boolean {
  return id !== 'device' || capabilities.bleNameConfig || capabilities.blePasskeyConfig;
}

interface NavRowProps {
  item: NavItem;
  t: Messages;
  active: boolean;
  onSelect: (id: ActiveTab) => void;
}

function NavRow({ item, t, active, onSelect }: NavRowProps) {
  const Icon = item.icon;
  return (
    <button
      type="button"
      aria-current={active ? 'page' : undefined}
      onClick={() => onSelect(item.id)}
      className={`flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-sm transition-colors ${
        active
          ? 'bg-primary font-semibold text-on-primary'
          : 'font-medium text-ink-2 hover:bg-key hover:text-ink'
      }`}
    >
      <Icon className="h-[1.125rem] w-[1.125rem] shrink-0" aria-hidden="true" />
      {t.tabs[item.id]}
    </button>
  );
}

export function NavBar() {
  const t = useDeckStore(selectMessages);
  const activeTab = useDeckStore((s) => s.activeTab);
  const setActiveTab = useDeckStore((s) => s.setActiveTab);
  const hapticsEnabled = useDeckStore((s) => s.hapticsEnabled);
  const profile = useDeckStore(selectActiveProfile);
  const sheet = useRef<HTMLDialogElement>(null);

  const items = GROUPS.flatMap((group) => group.items).filter((i) => isAvailable(i.id, profile));
  const phoneItems = items.filter((i) => PHONE_TABS.includes(i.id));
  const sheetItems = items.filter((i) => !PHONE_TABS.includes(i.id));
  const moreActive = !PHONE_TABS.includes(activeTab);

  const select = (tab: ActiveTab) => {
    sheet.current?.close();
    if (tab === activeTab) return;
    void triggerHaptic(hapticsEnabled);
    setActiveTab(tab);
    window.scrollTo({ top: 0 });
  };

  // Focus the sheet itself: Safari otherwise outlines the close button after a tap.
  const openSheet = () => {
    sheet.current?.showModal();
    sheet.current?.focus();
  };

  const phoneTab = (active: boolean) =>
    `flex min-w-0 flex-1 flex-col items-center gap-1 pt-2 pb-1.5 text-[0.6875rem] font-semibold font-stretch-[88%] ${
      active ? 'text-ink' : 'text-ink-3'
    }`;
  const phoneIcon = (active: boolean) =>
    `flex h-8 w-14 items-center justify-center rounded-full transition-colors ${
      active ? 'bg-primary text-on-primary' : ''
    }`;

  return (
    <>
      <aside className="scroller sticky top-[6.8125rem] hidden max-h-[calc(100dvh-6.8125rem)] w-60 shrink-0 flex-col justify-between gap-8 self-start overflow-y-auto py-7 pr-4 pl-1 short:static short:max-h-none md:flex md:min-h-[calc(100dvh-6.8125rem)]">
        <nav aria-label={t.navigation} className="space-y-5">
          {GROUPS.map((group) => (
            <div key={group.label}>
              <p className="mb-1 px-3 text-xs text-ink-3">{t[group.label]}</p>
              {group.items
                .filter((item) => isAvailable(item.id, profile))
                .map((item) => (
                  <NavRow
                    key={item.id}
                    item={item}
                    t={t}
                    active={activeTab === item.id}
                    onSelect={select}
                  />
                ))}
            </div>
          ))}
        </nav>
        <div className="px-3">
          <Preferences />
        </div>
      </aside>

      <nav
        aria-label={t.navigation}
        className="pb-safe fixed inset-x-0 bottom-0 z-20 border-t border-line bg-canvas md:hidden"
      >
        <div className="mx-auto flex max-w-lg px-1">
          {phoneItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => select(item.id)}
                className={phoneTab(active)}
              >
                <span className={phoneIcon(active)}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                {t.tabs[item.id]}
              </button>
            );
          })}
          <button
            type="button"
            aria-haspopup="dialog"
            aria-current={moreActive ? 'page' : undefined}
            onClick={openSheet}
            className={phoneTab(moreActive)}
          >
            <span className={phoneIcon(moreActive)}>
              <Ellipsis className="h-5 w-5" aria-hidden="true" />
            </span>
            {t.more}
          </button>
        </div>
      </nav>

      <dialog
        ref={sheet}
        tabIndex={-1}
        aria-label={t.more}
        className="sheet outline-none"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="px-4 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <div className="mb-2 flex items-center justify-between pl-3">
            <h2 className="text-lg font-semibold">{t.more}</h2>
            <button
              type="button"
              aria-label={t.close}
              onClick={() => sheet.current?.close()}
              className="flex h-11 w-11 items-center justify-center rounded-xl text-ink-2 hover:bg-key hover:text-ink"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          {sheetItems.map((item) => (
            <NavRow
              key={item.id}
              item={item}
              t={t}
              active={activeTab === item.id}
              onSelect={select}
            />
          ))}
          <div className="mt-4 border-t border-line px-3 pt-4">
            <h3 className="mb-3 text-sm font-semibold">{t.settings}</h3>
            <Preferences />
          </div>
        </div>
      </dialog>
    </>
  );
}
