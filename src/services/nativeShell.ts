import { Capacitor } from '@capacitor/core';
import { StatusBar, Style } from '@capacitor/status-bar';
import { BleClient } from '@capacitor-community/bluetooth-le';
import type { Messages } from '../i18n';
import type { ThemeMode } from '../store/useDeckStore';

/** Keeps the clock and battery readable: Style.Dark means light text for a dark app. */
export function syncStatusBar(theme: ThemeMode): void {
  if (Capacitor.isNativePlatform()) {
    StatusBar.setStyle({ style: theme === 'dark' ? Style.Dark : Style.Light }).catch(() => {});
  }
}

/** Translates the system dialog that lists nearby boards. */
export function syncDevicePicker(picker: Messages['picker']): void {
  if (Capacitor.isNativePlatform()) {
    BleClient.setDisplayStrings(picker).catch(() => {});
  }
}
