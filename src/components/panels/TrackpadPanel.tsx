import { useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { QUICK_CMD } from '../../protocol';
import { useCommandQueue } from '../../hooks/useCommandQueue';
import { selectMessages, useDeckStore } from '../../store/useDeckStore';
import { Key } from '../ui/Key';
import { PanelHeader } from '../ui/PanelHeader';

const MIN_SPEED = 0.5;
const MAX_SPEED = 3;

interface Point {
  readonly x: number;
  readonly y: number;
}

export function TrackpadPanel() {
  const t = useDeckStore(selectMessages);
  const { sendQuickCommand, sendMouseMove } = useCommandQueue();
  const isConnected = useDeckStore((s) => s.connectionState === 'connected');
  const sensitivity = useDeckStore((s) => s.trackpadSensitivity);
  const setSensitivity = useDeckStore((s) => s.setTrackpadSensitivity);

  const lastPos = useRef<Point | null>(null);
  const [touch, setTouch] = useState<Point | null>(null);

  const showTouch = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setTouch({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    lastPos.current = { x: e.clientX, y: e.clientY };
    showTouch(e);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!lastPos.current) {
      return;
    }
    const dx = (e.clientX - lastPos.current.x) * sensitivity;
    const dy = (e.clientY - lastPos.current.y) * sensitivity;
    lastPos.current = { x: e.clientX, y: e.clientY };
    showTouch(e);

    if (Math.abs(dx) >= 1 || Math.abs(dy) >= 1) {
      void sendMouseMove(dx, dy);
    }
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    lastPos.current = null;
    setTouch(null);
  };

  const fill = ((sensitivity - MIN_SPEED) / (MAX_SPEED - MIN_SPEED)) * 100;

  return (
    <section>
      <PanelHeader title={t.tabs.trackpad} />

      <div className="deck">
        <div className="grid h-[clamp(15rem,calc(100dvh-30rem),32rem)] grid-cols-[1fr_4rem] gap-[3px] sm:grid-cols-[1fr_5.5rem]">
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onDoubleClick={() => void sendQuickCommand(QUICK_CMD.MOUSE_LEFT_CLICK)}
            className="relative flex touch-none items-end overflow-hidden rounded-[0.3rem] bg-plate p-5 select-none"
          >
            {touch && (
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full ${
                  isConnected ? 'bg-signal' : 'border-2 border-ink-3'
                }`}
                style={{ left: touch.x, top: touch.y }}
              />
            )}
            <p
              className={`pointer-events-none max-w-[24ch] text-sm text-ink-2 transition-opacity ${
                touch ? 'opacity-0' : ''
              }`}
            >
              {t.trackpad.hint}
            </p>
          </div>

          <div className="grid gap-[3px]">
            <button
              type="button"
              aria-label={t.trackpad.scrollUp}
              title={t.trackpad.scrollUp}
              onClick={() => void sendQuickCommand(QUICK_CMD.MOUSE_SCROLL_UP)}
              className="key key-send flex items-center justify-center"
            >
              <ChevronUp className="h-6 w-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={t.trackpad.scrollDown}
              title={t.trackpad.scrollDown}
              onClick={() => void sendQuickCommand(QUICK_CMD.MOUSE_SCROLL_DOWN)}
              className="key key-send flex items-center justify-center"
            >
              <ChevronDown className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-[1.6fr_1fr_1.6fr] gap-[3px]">
          <Key
            primary
            label={t.trackpad.left}
            onClick={() => void sendQuickCommand(QUICK_CMD.MOUSE_LEFT_CLICK)}
            className="h-20"
          />
          <Key
            label={t.trackpad.middle}
            onClick={() => void sendQuickCommand(QUICK_CMD.MOUSE_MIDDLE_CLICK)}
            className="h-20"
          />
          <Key
            label={t.trackpad.right}
            onClick={() => void sendQuickCommand(QUICK_CMD.MOUSE_RIGHT_CLICK)}
            className="h-20"
          />
        </div>
      </div>

      <label className="mt-4 flex items-center gap-4 text-sm">
        <span className="shrink-0 text-ink-2">{t.trackpad.speed}</span>
        <input
          type="range"
          min={MIN_SPEED}
          max={MAX_SPEED}
          step="0.1"
          value={sensitivity}
          onChange={(e) => setSensitivity(Number(e.target.value))}
          className="range min-w-0 flex-1"
          style={{ '--fill': `${fill}%` } as CSSProperties}
        />
        <span className="w-9 text-right font-semibold tabular-nums">
          {sensitivity.toFixed(1)}×
        </span>
      </label>
    </section>
  );
}
