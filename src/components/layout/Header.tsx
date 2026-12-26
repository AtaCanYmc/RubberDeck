import { DEVICE_PROFILES, type DeviceProfileId } from '../../protocol';
import type { TransportKind } from '../../transport';
import { useDeviceConnection } from '../../hooks/useDeviceConnection';
import { triggerHaptic } from '../../services/haptics';
import { selectMessages, useDeckStore } from '../../store/useDeckStore';
import { Button } from '../ui/Button';

function Mark() {
  return (
    <svg viewBox="10 12 44 40" className="h-7 w-auto shrink-0" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="3.5" strokeLinecap="square">
        <rect x="14" y="16" width="36" height="22" rx="4" />
        <path d="M23 27h5m8 0h5M20 47h20" />
      </g>
      <circle cx="48" cy="47" r="3.5" fill="var(--signal)" />
    </svg>
  );
}

/** One line that always says whether presses reach the computer, and what the last one did. */
function StatusLine({ connected, connecting }: { connected: boolean; connecting: boolean }) {
  const t = useDeckStore(selectMessages);
  const lastError = useDeckStore((s) => s.lastError);
  const deviceName = useDeckStore((s) => s.connectedDevice?.name);
  const last = useDeckStore((s) => s.logs.findLast((e) => e.direction === 'tx' || e.direction === 'error'));

  let tone = 'text-ink-2';
  let content = <>{t.status.offline}</>;
  if (connecting) {
    content = <>{t.connecting}…</>;
  } else if (lastError) {
    tone = 'text-danger';
    content = <>{lastError}</>;
  } else if (connected && last?.direction === 'error') {
    tone = 'text-danger';
    content = <>{last.message}</>;
  } else if (connected && last) {
    content = (
      <>
        {t.status.sent} <code className="font-mono text-ink">{last.message}</code>
      </>
    );
  } else if (connected) {
    content = (
      <>
        {deviceName}: {t.status.ready}
      </>
    );
  }

  return (
    <p role="status" className={`min-w-0 flex-1 text-xs leading-snug sm:text-sm ${tone}`}>
      <span key={last?.id} className={`line-clamp-2 break-words ${last ? (connected ? 'sent' : 'not-sent') : ''}`}>
        {content}
      </span>
    </p>
  );
}

export function Header() {
  const t = useDeckStore(selectMessages);
  const profileId = useDeckStore((s) => s.profileId);
  const setProfileId = useDeckStore((s) => s.setProfileId);
  const hapticsEnabled = useDeckStore((s) => s.hapticsEnabled);
  const {
    transportKind,
    availableTransports,
    connectionState,
    isConnected,
    setTransportKind,
    connect,
    disconnect,
  } = useDeviceConnection();
  const connecting = connectionState === 'connecting' || connectionState === 'scanning';

  const toggleConnection = () => {
    void triggerHaptic(hapticsEnabled);
    void (isConnected ? disconnect() : connect());
  };

  const selectClass =
    'select h-11 rounded-xl bg-transparent px-2.5 text-sm font-semibold text-ink hover:bg-key disabled:opacity-60';

  return (
    <header className="pt-safe sticky top-0 z-30 short:static border-b border-line bg-canvas">
      <div className="px-safe mx-auto flex h-16 max-w-6xl items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <Mark />
          <h1 className="text-lg font-bold tracking-tight font-stretch-[112%] max-[429px]:sr-only">
            RubberDeck
          </h1>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <select
            name="transport"
            aria-label={t.connection}
            value={transportKind}
            disabled={isConnected}
            onChange={(e) => setTransportKind(e.target.value as TransportKind)}
            className={selectClass}
          >
            {availableTransports.map((kind) => (
              <option key={kind} value={kind}>
                {t.transports[kind]}
              </option>
            ))}
          </select>
          <Button
            variant={isConnected ? 'secondary' : 'primary'}
            aria-busy={connecting}
            onClick={toggleConnection}
          >
            {isConnected ? t.disconnect : t.connect}
          </Button>
        </div>
      </div>

      <div className="bg-plate">
        <div className="px-safe mx-auto flex min-h-11 max-w-6xl items-center gap-3">
          <StatusLine connected={isConnected} connecting={connecting} />
          <select
            name="board"
            aria-label={t.board}
            value={profileId}
            onChange={(e) => {
              void triggerHaptic(hapticsEnabled);
              setProfileId(e.target.value as DeviceProfileId);
            }}
            className={`${selectClass} -mr-2.5 shrink-0`}
          >
            {Object.values(DEVICE_PROFILES).map((profile) => (
              <option key={profile.id} value={profile.id}>
                {profile.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
}
