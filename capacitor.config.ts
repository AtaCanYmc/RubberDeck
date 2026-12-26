import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.github.atacanymc.rubberdeck',
  appName: 'RubberDeck',
  webDir: 'dist',
  // Shown behind the webview until the first paint.
  backgroundColor: '#0b1a20',
  server: {
    androidScheme: 'https',
    iosScheme: 'capacitor',
  },
  plugins: {
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#0b1a20',
    },
  },
};

export default config;
