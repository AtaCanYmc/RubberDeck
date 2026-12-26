import { useId, useState } from 'react';
import { QUICK_CMD } from '../../protocol';
import { useCommandQueue } from '../../hooks/useCommandQueue';
import { triggerHaptic } from '../../services/haptics';
import { selectMessages, useDeckStore } from '../../store/useDeckStore';
import { Button } from '../ui/Button';
import { PanelHeader } from '../ui/PanelHeader';

export function MacroPanel() {
  const id = useId();
  const t = useDeckStore(selectMessages);
  const { isBusy, profile, sendFramedCommand, sendQuickCommand } = useCommandQueue();
  const hapticsEnabled = useDeckStore((s) => s.hapticsEnabled);
  const [slot, setSlot] = useState(0);
  const [body, setBody] = useState('type "status" && enter');

  const slots = Array.from({ length: profile.capabilities.maxNvsMacros }, (_, i) => i);

  return (
    <section>
      <PanelHeader title={t.tabs.macros} description={t.macros.description} />

      {profile.capabilities.nvsMacros ? (
        <>
          <div role="group" aria-label={t.macros.slots} className="deck grid-cols-4 sm:grid-cols-8">
            {slots.map((index) => (
              <button
                key={index}
                type="button"
                aria-pressed={slot === index}
                onClick={() => {
                  void triggerHaptic(hapticsEnabled);
                  setSlot(index);
                }}
                className={`key h-16 text-lg font-semibold tabular-nums ${
                  slot === index ? 'key-primary' : ''
                }`}
              >
                m{index}
              </button>
            ))}
          </div>

          <label htmlFor={id} className="mt-6 mb-2 block text-sm font-semibold">
            {t.macros.body(slot)}
          </label>
          <textarea
            id={id}
            rows={2}
            value={body}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            onChange={(e) => setBody(e.target.value)}
            className="field field-code block w-full p-4 font-mono text-base sm:text-sm"
          />
          <div className="mt-4 grid grid-cols-2 gap-2 sm:flex">
            <Button
              variant="primary"
              disabled={isBusy || body.trim().length === 0}
              onClick={() => void sendFramedCommand(`macro define m${slot} { ${body.trim()} }`)}
            >
              {t.macros.save(slot)}
            </Button>
            <Button
              disabled={isBusy}
              onClick={() => void sendFramedCommand(`macro run m${slot}`)}
            >
              {t.macros.run(slot)}
            </Button>
          </div>
        </>
      ) : (
        <p className="rounded-2xl bg-plate p-5 text-ink-2">{t.needsOrca}</p>
      )}

      <div className="mt-8 flex items-center justify-between gap-6 border-t border-line pt-6">
        <div>
          <h3 className="font-semibold">{t.macros.quick}</h3>
          <p className="text-sm text-ink-2">{t.macros.quickHint}</p>
        </div>
        <Button onClick={() => void sendQuickCommand(QUICK_CMD.GAME_CS_BUY)}>
          {t.macros.quickRun}
        </Button>
      </div>
    </section>
  );
}
