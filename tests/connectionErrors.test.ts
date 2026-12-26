import { describe, expect, it } from 'vitest';
import { MESSAGES } from '../src/i18n';
import { describeConnectionError } from '../src/services/connectionErrors';

const t = MESSAGES.tr;

describe('describeConnectionError', () => {
  it.each(['requestDevice cancelled.', 'User cancelled the requestDevice() chooser.', 'No port selected by the user.'])(
    'treats "%s" as a closed picker',
    (message) => expect(describeConnectionError(message, t)).toBeNull()
  );

  it('translates known Bluetooth causes', () => {
    expect(describeConnectionError('BLE permission denied', t)).toBe(t.bluetooth.denied);
    expect(describeConnectionError('Bluetooth is off.', t)).toBe(t.bluetooth.off);
    expect(describeConnectionError('BLE unsupported', t)).toBe(t.bluetooth.unsupported);
  });

  it('keeps unknown causes', () => {
    expect(describeConnectionError('GATT server disconnected', t)).toBe('GATT server disconnected');
  });
});
