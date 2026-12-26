import { useEffect, useRef, useState } from 'react';
import { AppWindow, Lock, Monitor, Vibrate } from 'lucide-react';
import { QUICK_CMD } from '../../protocol';
import { useCommandQueue } from '../../hooks/useCommandQueue';
import { selectMessages, useDeckStore } from '../../store/useDeckStore';
import { Button } from '../ui/Button';
import { Key } from '../ui/Key';
import { PanelHeader } from '../ui/PanelHeader';

const HOLD_MS = 550;
const ICON = 'h-5 w-5 shrink-0';

export function SecurityPanel() {
  const t = useDeckStore(selectMessages);
  const { sendQuickCommand, sendFramedCommand } = useCommandQueue();
  const [progress, setProgress] = useState<number | null>(null);
  const frame = useRef<number | null>(null);

  const cancelHold = () => {
    if (frame.current !== null) {
      window.cancelAnimationFrame(frame.current);
      frame.current = null;
    }
    setProgress(null);
  };

  useEffect(() => cancelHold, []);

  const startHold = () => {
    if (frame.current !== null) return;
    const start = performance.now();
    setProgress(0);

    const tick = (now: number) => {
      const elapsed = now - start;
      if (elapsed >= HOLD_MS) {
        cancelHold();
        void sendQuickCommand(QUICK_CMD.SEC_LOCK_WORKSTATION);
        return;
      }
      setProgress(Math.max(0, elapsed / HOLD_MS));
      frame.current = window.requestAnimationFrame(tick);
    };

    frame.current = window.requestAnimationFrame(tick);
  };

  return (
    <section>
      <PanelHeader title={t.tabs.security} />

      <div className="deck">
        <button
          type="button"
          onPointerDown={startHold}
          onPointerUp={cancelHold}
          onPointerLeave={cancelHold}
          onPointerCancel={cancelHold}
          onContextMenu={(e) => e.preventDefault()}
          onKeyDown={(e) => {
            if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
              e.preventDefault();
              void sendQuickCommand(QUICK_CMD.SEC_LOCK_WORKSTATION);
            }
          }}
          className="key key-primary relative flex h-36 items-center gap-5 overflow-hidden px-6 text-left"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 origin-left bg-signal"
            style={{ transform: `scaleX(${progress ?? 0})` }}
          />
          <Lock className="relative h-9 w-9 shrink-0" aria-hidden="true" />
          <span className="relative">
            <span className="block text-lg font-semibold">{t.security.lock}</span>
            <span className="block text-sm">
              {progress === null ? t.security.lockHint : t.security.lockHolding}
            </span>
          </span>
        </button>

        <div className="grid grid-cols-2 gap-[3px]">
          <Key
            layout="row"
            icon={<AppWindow className={ICON} aria-hidden="true" />}
            label={t.security.taskManager}
            hint="Ctrl + Shift + Esc"
            onClick={() => void sendQuickCommand(QUICK_CMD.SEC_TASK_MANAGER)}
            className="min-h-24 py-3"
          />
          <Key
            layout="row"
            icon={<Monitor className={ICON} aria-hidden="true" />}
            label={t.security.showDesktop}
            hint="Win + D"
            onClick={() => void sendQuickCommand(QUICK_CMD.SEC_SHOW_DESKTOP)}
            className="min-h-24 py-3"
          />
        </div>
        <Key
          layout="row"
          icon={<Vibrate className={ICON} aria-hidden="true" />}
          label={t.security.vibrate}
          hint={t.security.vibrateHint}
          onClick={() => void sendQuickCommand(QUICK_CMD.SEC_VIBRATE_PULSE)}
          className="min-h-20 py-3"
        />
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <div>
          <h3 className="font-semibold">{t.security.jiggler}</h3>
          <p className="text-sm text-ink-2">{t.security.jigglerHint}</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => void sendFramedCommand('jiggler on')}>{t.security.on}</Button>
          <Button onClick={() => void sendFramedCommand('jiggler off')}>{t.security.off}</Button>
          <Button
            variant="quiet"
            onClick={() => void sendQuickCommand(QUICK_CMD.SEC_JIGGLER_TOGGLE)}
          >
            {t.security.toggle}
          </Button>
        </div>
      </div>
    </section>
  );
}
