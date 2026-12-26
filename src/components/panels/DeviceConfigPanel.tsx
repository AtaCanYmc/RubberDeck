import { useId, useState, type ReactNode } from 'react';
import type { KeyboardLayout } from '../../protocol';
import { useCommandQueue } from '../../hooks/useCommandQueue';
import { selectMessages, useDeckStore } from '../../store/useDeckStore';
import { Button } from '../ui/Button';
import { PanelHeader } from '../ui/PanelHeader';
import { Segmented } from '../ui/Segmented';

const LAYOUT_LABELS: Record<KeyboardLayout, string> = { us: 'US', tr_q: 'Türkçe Q' };

interface SettingProps {
  title: string;
  hint: string;
  inputId?: string;
  children: ReactNode;
}

function Setting({ title, hint, inputId, children }: SettingProps) {
  return (
    <div className="grid gap-4 border-t border-line py-6 sm:grid-cols-[1fr_1.4fr] sm:gap-8">
      <div>
        <h3 className="font-semibold">
          {inputId ? <label htmlFor={inputId}>{title}</label> : title}
        </h3>
        <p className="text-sm text-ink-2">{hint}</p>
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

export function DeviceConfigPanel() {
  const id = useId();
  const t = useDeckStore(selectMessages);
  const { isBusy, profile, sendFramedCommand } = useCommandQueue();
  const [layout, setLayout] = useState<KeyboardLayout>('us');
  const [bleName, setBleName] = useState('RubberOrca');
  const [passkey, setPasskey] = useState('');

  if (!profile.capabilities.bleNameConfig && !profile.capabilities.blePasskeyConfig) {
    return (
      <section>
        <PanelHeader title={t.tabs.device} />
        <p className="rounded-2xl bg-plate p-5 text-ink-2">{t.needsOrca}</p>
      </section>
    );
  }

  const code = passkey.trim();
  const isPasskeyValid = /^[1-9]\d{5}$/.test(code);
  const showPasskeyError = code.length > 0 && !isPasskeyValid;

  return (
    <section>
      <PanelHeader title={t.tabs.device} description={t.device.description} />

      <Setting title={t.device.layout} hint={t.device.layoutHint}>
        <Segmented
          label={t.device.layout}
          value={layout}
          options={profile.capabilities.keyboardLayouts.map((value) => ({
            value,
            label: LAYOUT_LABELS[value],
          }))}
          onChange={setLayout}
        />
        <Button disabled={isBusy} onClick={() => void sendFramedCommand(`layout ${layout}`)}>
          {t.device.layoutApply}
        </Button>
      </Setting>

      <Setting title={t.device.name} hint={t.device.nameHint} inputId={`${id}-name`}>
        <input
          id={`${id}-name`}
          type="text"
          maxLength={24}
          value={bleName}
          onChange={(e) => setBleName(e.target.value)}
          className="field h-12 w-full px-4 text-base"
        />
        <Button
          disabled={isBusy || bleName.trim().length === 0}
          onClick={() =>
            void sendFramedCommand(`ble name "${bleName.trim().replace(/"/g, '')}"`)
          }
        >
          {t.device.nameApply}
        </Button>
      </Setting>

      <Setting title={t.device.passkey} hint={t.device.passkeyHint} inputId={`${id}-code`}>
        <input
          id={`${id}-code`}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          maxLength={6}
          value={passkey}
          aria-invalid={showPasskeyError}
          aria-describedby={showPasskeyError ? `${id}-code-error` : undefined}
          onChange={(e) => setPasskey(e.target.value)}
          className="field h-12 w-full px-4 text-base tabular-nums"
        />
        {showPasskeyError && (
          <p id={`${id}-code-error`} className="text-sm text-danger">
            {t.device.passkeyInvalid}
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          <Button
            disabled={isBusy || !isPasskeyValid}
            onClick={() => void sendFramedCommand(`ble passkey ${code}`)}
          >
            {t.device.passkeyApply}
          </Button>
          <Button
            variant="quiet"
            disabled={isBusy}
            onClick={() => void sendFramedCommand('ble passkey off')}
          >
            {t.device.passkeyOff}
          </Button>
        </div>
      </Setting>
    </section>
  );
}
