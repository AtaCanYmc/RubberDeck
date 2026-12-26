export interface Messages {
  readonly connect: string;
  readonly connecting: string;
  readonly disconnect: string;
  readonly connection: string;
  readonly board: string;
  readonly language: string;
  readonly haptics: string;
  readonly theme: string;
  readonly themeLight: string;
  readonly themeDark: string;
  readonly more: string;
  readonly close: string;
  readonly settings: string;
  readonly navigation: string;
  readonly navControl: string;
  readonly navAutomate: string;
  readonly navBoard: string;
  readonly needsOrca: string;
  /** Strings of the native Bluetooth dialog; the keys are the plugin's. */
  readonly picker: {
    readonly scanning: string;
    readonly cancel: string;
    readonly availableDevices: string;
    readonly noDeviceFound: string;
  };
  readonly bluetooth: {
    readonly denied: string;
    readonly off: string;
    readonly unsupported: string;
  };
  readonly transports: {
    readonly 'capacitor-ble': string;
    readonly 'web-bluetooth': string;
    readonly 'web-serial': string;
    readonly mock: string;
  };
  readonly status: {
    readonly offline: string;
    readonly ready: string;
    readonly sent: string;
  };
  readonly tabs: {
    readonly trackpad: string;
    readonly media: string;
    readonly presentation: string;
    readonly security: string;
    readonly console: string;
    readonly macros: string;
    readonly device: string;
    readonly firmware: string;
  };
  readonly trackpad: {
    readonly hint: string;
    readonly scrollUp: string;
    readonly scrollDown: string;
    readonly left: string;
    readonly middle: string;
    readonly right: string;
    readonly speed: string;
  };
  readonly media: {
    readonly previous: string;
    readonly playPause: string;
    readonly next: string;
    readonly quieter: string;
    readonly mute: string;
    readonly louder: string;
  };
  readonly slides: {
    readonly previous: string;
    readonly next: string;
    readonly fullscreen: string;
    readonly blank: string;
  };
  readonly security: {
    readonly lock: string;
    readonly lockHint: string;
    readonly lockHolding: string;
    readonly taskManager: string;
    readonly showDesktop: string;
    readonly vibrate: string;
    readonly vibrateHint: string;
    readonly jiggler: string;
    readonly jigglerHint: string;
    readonly on: string;
    readonly off: string;
    readonly toggle: string;
  };
  readonly console: {
    readonly description: string;
    readonly command: string;
    readonly examples: string;
    readonly send: string;
    readonly sending: string;
    readonly log: string;
    readonly clearLog: string;
    readonly emptyLog: string;
    readonly bytes: (used: number, limit: number) => string;
  };
  readonly macros: {
    readonly description: string;
    readonly slots: string;
    readonly body: (slot: number) => string;
    readonly save: (slot: number) => string;
    readonly run: (slot: number) => string;
    readonly quick: string;
    readonly quickHint: string;
    readonly quickRun: string;
  };
  readonly device: {
    readonly description: string;
    readonly layout: string;
    readonly layoutHint: string;
    readonly layoutApply: string;
    readonly name: string;
    readonly nameHint: string;
    readonly nameApply: string;
    readonly passkey: string;
    readonly passkeyHint: string;
    readonly passkeyInvalid: string;
    readonly passkeyApply: string;
    readonly passkeyOff: string;
  };
  readonly firmware: {
    readonly description: string;
    readonly limit: (bytes: number) => string;
    readonly flasher: string;
    readonly repository: string;
    readonly privacyNote: string;
    readonly about: string;
    readonly privacy: string;
  };
}

export const en: Messages = {
  connect: 'Connect',
  connecting: 'Connecting',
  disconnect: 'Disconnect',
  connection: 'Connection type',
  board: 'Board',
  language: 'Language',
  haptics: 'Vibrate on press',
  theme: 'Theme',
  themeLight: 'Light',
  themeDark: 'Dark',
  more: 'More',
  close: 'Close',
  settings: 'Settings',
  navigation: 'Panels',
  navControl: 'Control',
  navAutomate: 'Automate',
  navBoard: 'Board',
  needsOrca: 'This needs a RubberOrca. If that is your board, select it at the top.',
  picker: {
    scanning: 'Looking for your board…',
    cancel: 'Cancel',
    availableDevices: 'Choose your board',
    noDeviceFound: 'No board found',
  },
  bluetooth: {
    denied: 'Bluetooth access is off for RubberDeck. Turn it on in Settings.',
    off: 'Bluetooth is off. Turn it on and connect again.',
    unsupported: 'This device has no Bluetooth. Choose Demo to try the app.',
  },
  transports: {
    'capacitor-ble': 'Bluetooth',
    'web-bluetooth': 'Bluetooth',
    'web-serial': 'USB',
    mock: 'Demo',
  },
  status: {
    offline: 'Not connected. Connect a board to send commands.',
    ready: 'Ready',
    sent: 'Sent',
  },
  tabs: {
    trackpad: 'Trackpad',
    media: 'Media',
    presentation: 'Slides',
    security: 'Security',
    console: 'Console',
    macros: 'Macros',
    device: 'Device',
    firmware: 'Firmware',
  },
  trackpad: {
    hint: 'Drag to move. Double-tap to click.',
    scrollUp: 'Scroll up',
    scrollDown: 'Scroll down',
    left: 'Left',
    middle: 'Middle',
    right: 'Right',
    speed: 'Pointer speed',
  },
  media: {
    previous: 'Previous',
    playPause: 'Play or pause',
    next: 'Next',
    quieter: 'Quieter',
    mute: 'Mute',
    louder: 'Louder',
  },
  slides: {
    previous: 'Previous',
    next: 'Next slide',
    fullscreen: 'Full screen',
    blank: 'Blank screen',
  },
  security: {
    lock: 'Lock computer',
    lockHint: 'Hold to lock, or press Enter',
    lockHolding: 'Keep holding',
    taskManager: 'Task Manager',
    showDesktop: 'Show desktop',
    vibrate: 'Test board vibration',
    vibrateHint: '100 ms pulse',
    jiggler: 'Mouse jiggler',
    jigglerHint: 'Moves the pointer slightly so the computer stays awake.',
    on: 'On',
    off: 'Off',
    toggle: 'Toggle',
  },
  console: {
    description: 'Send commands directly to the board.',
    command: 'Command',
    examples: 'Examples',
    send: 'Send command',
    sending: 'Sending',
    log: 'Log',
    clearLog: 'Clear log',
    emptyLog: 'Nothing sent yet. Commands and board replies appear here.',
    bytes: (used, limit) => `${used} of ${limit} bytes`,
  },
  macros: {
    description: 'Store commands on the board and run them with one press.',
    slots: 'Macro slots',
    body: (slot) => `Commands in m${slot}`,
    save: (slot) => `Save to m${slot}`,
    run: (slot) => `Run m${slot}`,
    quick: 'Quick macro',
    quickHint: 'Types b, 4 and 2 with short pauses.',
    quickRun: 'Run',
  },
  device: {
    description: 'Saved on the RubberOrca and kept after a restart.',
    layout: 'Keyboard layout',
    layoutHint: 'Match the layout set on the computer.',
    layoutApply: 'Apply layout',
    name: 'Bluetooth name',
    nameHint: 'Up to 24 characters.',
    nameApply: 'Save name',
    passkey: 'Pairing code',
    passkeyHint: 'Six digits, from 100000 to 999999.',
    passkeyInvalid: 'Enter six digits, from 100000 to 999999.',
    passkeyApply: 'Set code',
    passkeyOff: 'Turn off pairing code',
  },
  firmware: {
    description: 'RubberDeck does not include firmware. Each board has its own web flasher.',
    limit: (bytes) => `Up to ${bytes} bytes per command`,
    flasher: 'Open flasher',
    repository: 'Source code',
    privacyNote: 'RubberDeck works offline and collects no data.',
    about: 'About RubberDeck',
    privacy: 'Privacy policy',
  },
};
