import { useEffect } from 'react';
import { Header } from './components/layout/Header';
import { NavBar } from './components/layout/NavBar';
import { DeviceConfigPanel } from './components/panels/DeviceConfigPanel';
import { FirmwareLinksPanel } from './components/panels/FirmwareLinksPanel';
import { MacroPanel } from './components/panels/MacroPanel';
import { MediaPanel } from './components/panels/MediaPanel';
import { PresentationPanel } from './components/panels/PresentationPanel';
import { SecurityPanel } from './components/panels/SecurityPanel';
import { TextConsolePanel } from './components/panels/TextConsolePanel';
import { TrackpadPanel } from './components/panels/TrackpadPanel';
import { MESSAGES } from './i18n';
import { syncDevicePicker, syncStatusBar } from './services/nativeShell';
import { useDeckStore } from './store/useDeckStore';

export function App() {
  const activeTab = useDeckStore((s) => s.activeTab);
  const isConnected = useDeckStore((s) => s.connectionState === 'connected');
  const locale = useDeckStore((s) => s.locale);
  const theme = useDeckStore((s) => s.theme);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('light', theme === 'light');
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', getComputedStyle(root).getPropertyValue('--canvas').trim());
    syncStatusBar(theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = locale;
    syncDevicePicker(MESSAGES[locale].picker);
  }, [locale]);

  return (
    <div data-live={isConnected} className="min-h-dvh">
      <Header />

      <div className="px-safe mx-auto flex max-w-6xl">
        <NavBar />

        <main className="min-w-0 flex-1 pt-6 pb-[calc(6.5rem+env(safe-area-inset-bottom))] md:py-8 md:pl-8">
          {activeTab === 'trackpad' && <TrackpadPanel />}
          {activeTab === 'media' && <MediaPanel />}
          {activeTab === 'presentation' && <PresentationPanel />}
          {activeTab === 'security' && <SecurityPanel />}
          {activeTab === 'console' && <TextConsolePanel />}
          {activeTab === 'macros' && <MacroPanel />}
          {activeTab === 'device' && <DeviceConfigPanel />}
          {activeTab === 'firmware' && <FirmwareLinksPanel />}
        </main>
      </div>
    </div>
  );
}

export default App;
