import { useId, useState, type FormEvent } from 'react';
import { validateCommandForProfile } from '../../protocol';
import { useCommandQueue } from '../../hooks/useCommandQueue';
import { type LogDirection, selectMessages, useDeckStore } from '../../store/useDeckStore';
import { Button } from '../ui/Button';
import { PanelHeader } from '../ui/PanelHeader';

const EXAMPLES = ['type "hello" && enter', 'delay 250', 'press gui 50', 'jiggler toggle'] as const;

const LOG_TONE: Record<LogDirection, string> = {
  tx: 'text-signal-text',
  rx: 'text-ok',
  info: 'text-ink-3',
  error: 'text-danger',
};

export function TextConsolePanel() {
  const id = useId();
  const t = useDeckStore(selectMessages);
  const [command, setCommand] = useState('type "hello" && enter');
  const { isBusy, profile, sendFramedCommand } = useCommandQueue();
  const logs = useDeckStore((s) => s.logs);
  const clearLogs = useDeckStore((s) => s.clearLogs);

  const validation = validateCommandForProfile(command, profile);
  const overLimit = validation.payloadBytes > profile.maxPayloadBytes;
  const showError = !validation.valid && command.trim().length > 0;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validation.valid || isBusy) {
      return;
    }
    await sendFramedCommand(command);
  };

  return (
    <section>
      <PanelHeader title={t.tabs.console} description={t.console.description} />

      <form onSubmit={(e) => void handleSubmit(e)}>
        <div className="mb-2 flex items-baseline justify-between gap-4 text-sm">
          <label htmlFor={id} className="font-semibold">
            {t.console.command}
          </label>
          <span className={`tabular-nums ${overLimit ? 'text-danger' : 'text-ink-2'}`}>
            {t.console.bytes(validation.payloadBytes, profile.maxPayloadBytes)}
          </span>
        </div>
        <textarea
          id={id}
          rows={3}
          value={command}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          aria-invalid={showError}
          aria-describedby={showError ? `${id}-error` : undefined}
          onChange={(e) => setCommand(e.target.value)}
          className="field field-code block w-full p-4 font-mono text-base sm:text-sm"
        />
        {showError && (
          <p id={`${id}-error`} className="mt-2 text-sm text-danger">
            {validation.error}
          </p>
        )}

        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <div role="group" aria-label={t.console.examples} className="flex flex-wrap gap-1.5">
            {EXAMPLES.map((example) => (
              <button
                key={example}
                type="button"
                onClick={() => setCommand(example)}
                className="min-h-10 rounded-lg bg-plate px-3 font-mono text-xs text-ink-2 transition-colors hover:bg-key-hover hover:text-ink"
              >
                {example}
              </button>
            ))}
          </div>
          <Button
            type="submit"
            variant="primary"
            disabled={!validation.valid || isBusy}
            className="max-sm:w-full"
          >
            {isBusy ? t.console.sending : t.console.send}
          </Button>
        </div>
      </form>

      <div className="mt-8 flex min-h-11 items-center justify-between">
        <h3 className="font-semibold">{t.console.log}</h3>
        {logs.length > 0 && (
          <Button variant="quiet" onClick={clearLogs}>
            {t.console.clearLog}
          </Button>
        )}
      </div>
      <div
        tabIndex={0}
        role="region"
        aria-label={t.console.log}
        className="scroller mt-1 h-72 overflow-y-auto rounded-2xl bg-plate p-4"
      >
        {logs.length === 0 ? (
          <p className="max-w-[44ch] text-sm text-ink-2">{t.console.emptyLog}</p>
        ) : (
          <ul className="space-y-2 font-mono text-xs leading-relaxed">
            {logs.map((entry) => (
              <li key={entry.id} className="grid grid-cols-[auto_2.75rem_1fr] gap-x-3">
                <span className="text-ink-3 tabular-nums">{entry.timestamp}</span>
                <span className={LOG_TONE[entry.direction]}>{entry.direction}</span>
                <span className={`break-words ${entry.direction === 'info' ? 'text-ink-2' : ''}`}>
                  {entry.message}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
