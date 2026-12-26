import type { Messages } from '../i18n';

/**
 * Text to show after a failed connection, or null when the user closed the device picker.
 * Browsers and the Bluetooth plugin report causes only as English messages.
 */
export function describeConnectionError(message: string, t: Messages): string | null {
  if (/cancel|no port selected/i.test(message)) return null;
  if (/permission denied/i.test(message)) return t.bluetooth.denied;
  if (/bluetooth is off/i.test(message)) return t.bluetooth.off;
  if (/BLE unsupported/i.test(message)) return t.bluetooth.unsupported;
  return message;
}
