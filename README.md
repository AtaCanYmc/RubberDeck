<div align="center">
  <img src="assets/logo.png" alt="RubberDeck Logo" width="180" />
</div>

# RubberDeck

[![CI](https://github.com/AtaCanYmc/RubberDeck/actions/workflows/ci.yml/badge.svg)](https://github.com/AtaCanYmc/RubberDeck/actions/workflows/ci.yml)
[![Deploy GitHub Pages](https://github.com/AtaCanYmc/RubberDeck/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/AtaCanYmc/RubberDeck/actions/workflows/deploy-pages.yml)
[![Release](https://img.shields.io/github/v/release/AtaCanYmc/RubberDeck)](https://github.com/AtaCanYmc/RubberDeck/releases)
[![Live PWA](https://img.shields.io/badge/PWA-Live-ff5500?logo=pwa&logoColor=white)](https://atacanymc.github.io/RubberDeck/)
[![React 19](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)](package.json)
[![TypeScript 5.8](https://img.shields.io/badge/TypeScript-5.8-3178c6?logo=typescript&logoColor=white)](tsconfig.json)
[![Capacitor 9](https://img.shields.io/badge/Capacitor-9-119eff?logo=capacitor&logoColor=white)](capacitor.config.ts)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

RubberDeck turns a phone or browser tab into the control surface for [RubberOtter](https://github.com/AtaCanYmc/RubberOtter) and [RubberOrca](https://github.com/AtaCanYmc/RubberOrca) USB HID boards. The board plugs into the computer as a keyboard and mouse. RubberDeck sends it commands over Bluetooth LE or USB serial.

**[Open the deck](https://atacanymc.github.io/RubberDeck/)** | [Product page](https://atacanymc.github.io/RubberDeck/about.html) | [Documentation](docs/README.md) | [Demo video](https://youtu.be/5-odyMa4obA)

![RubberDeck console panel showing a sent command and the device acknowledgement](docs/images/deck-console.webp)

## Table of Contents

- [Try It Without Hardware](#try-it-without-hardware)
- [Control Panels](#control-panels)
- [Platform Support](#platform-support)
- [Quick Start](#quick-start)
- [Protocol and Profiles](#protocol-and-profiles)
- [Architecture](#architecture)
- [Capacitor 9 Mobile Build](#capacitor-9-mobile-build)
- [Firmware Flashing](#firmware-flashing)
- [FAQ](#faq)
- [Governance and License](#governance-and-license)

## Try It Without Hardware

1. Open the [live deck](https://atacanymc.github.io/RubberDeck/).
2. Choose **Demo** in the connection selector and press **Connect**.
3. Open **Console** and press **Send command**. The log shows the command, then `ACK seq=1 status=OK`.

The mock transport answers in memory with the same 6-byte acknowledgement a board sends. To use a real board, follow [Getting Started](docs/getting-started.md).

## Control Panels

| Panel | What it does | Boards |
| :--- | :--- | :--- |
| Trackpad | Relative pointer movement, clicks, scroll, adjustable gain | Both |
| Media | Play, pause, next, previous, volume, mute | Both |
| Slides | Next, previous, fullscreen, blank screen | Both |
| Security | Lock workstation, task manager, show desktop, jiggler | Both |
| Console | Typed commands, `&&` and `;` chaining, TX/RX log | Both |
| Macros | One quick macro, plus 16 stored slots `m0..m15` | Stored slots: RubberOrca |
| Device | Keyboard layout, BLE name, BLE passkey | RubberOrca |
| Firmware | Links to the external board flashers | Both |

<p align="center">
  <img src="docs/images/deck-macros.webp" alt="Macro panel with sixteen storage slots" width="68%" />
  <img src="docs/images/deck-mobile.webp" alt="Macro panel on a phone" width="24%" />
</p>

The interface is available in English, Turkish, German, French, and Spanish, with dark and light themes.

## Platform Support

| Platform | Bluetooth LE | USB serial |
| :--- | :--- | :--- |
| Chrome, Edge, Opera on desktop | Yes | Yes |
| Chrome on Android | Yes | No |
| Safari on iOS and iPadOS | Native build required | No |
| Capacitor build for Android or iOS | Yes | No |

Browser transports need HTTPS or `localhost`.

## Quick Start

Prerequisites: Node.js 22 or newer and npm 10 or newer.

```bash
git clone https://github.com/AtaCanYmc/RubberDeck.git
cd RubberDeck
npm ci
npm run dev
```

Run the full local verification suite:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Protocol and Profiles

RubberDeck implements the RubberOtter v1 wire protocol over BLE 5.0 GATT (`0000ffe0-0000-1000-8000-00805f9b34fb` service and `0000ffe1-0000-1000-8000-00805f9b34fb` characteristic) and USB CDC Web Serial at `115200` baud:

- Framed packet: `[STX: 0x02] [VER: 0x01] [SEQ: 1B] [LEN_HI: 1B] [LEN_LO: 1B] [PAYLOAD: N B] [XOR: 1B] [ETX: 0x03]`
- `XOR` covers the payload bytes only.
- 6-byte ACK: `[0x02, 0x01, SEQ, OK, CODE, 0x03]` where `CODE` is `1` for invalid version or command, `2` for payload overflow, and `3` for XOR mismatch.
- Single-byte quick commands: `0x11` through `0x85` and relative mouse packet `0x80 <dx> <dy>`.
- Command chaining: `&&` and `;`.

| Profile | Target Hardware | Max Payload | Capabilities |
| :--- | :--- | :--- | :--- |
| `rubberotter` | ATmega32U4 + HM-10 / ESP32 | `384 B` | Keyboard, mouse, media, jiggler, haptics, quick macros |
| `rubberorca` | ESP32-S3 | `1024 B` | All RubberOtter features plus 16 NVS macros (`m0..m15`), `layout us\|tr_q`, `ble name`, `ble passkey <100000..999999\|off>` |

## Architecture

![RubberDeck Architecture](docs/diagrams/readme-architecture.svg)

Repository layout:

```text
RubberDeck/
├── .github/                  # CI, GitHub Pages, Release Please, Dependabot, templates
├── docs/                     # Architecture, wire protocol, and transport specifications
├── public/                   # Icons, social image, privacy policy, sitemap, llms.txt
├── src/
│   ├── components/
│   │   ├── layout/           # Header.tsx, NavBar.tsx
│   │   ├── panels/           # DeviceConfig, FirmwareLinks, Macro, Media, Presentation, Security, TextConsole, Trackpad
│   │   └── ui/               # Key, Button, Segmented, PanelHeader
│   ├── hooks/                # useDeviceConnection.ts, useCommandQueue.ts
│   ├── i18n/                 # Locale files (en, tr, de, fr, es)
│   ├── protocol/             # Pure TypeScript codec, byteMap, constants, profiles, commandValidator, commandQueue
│   ├── services/             # haptics.ts
│   ├── site/                 # Script and styles for the about.html product page
│   ├── store/                # useDeckStore.ts (Zustand state)
│   ├── transport/            # webBluetooth.ts, webSerial.ts, capacitorBle.ts, mockTransport.ts, types.ts
│   ├── App.tsx               # Root application shell
│   ├── index.css             # Tailwind CSS v4 entry
│   └── main.tsx              # React 19 entry point
├── tests/                    # Vitest unit tests for codec, validator, and command queue
├── about.html                # Product page entry, published at /about.html
├── capacitor.config.ts       # Capacitor 9 Android and iOS configuration
├── eslint.config.js          # ESLint 9 flat configuration
├── index.html                # Control deck entry
├── package.json              # Scripts and dependencies
├── tsconfig.json             # TypeScript compiler configuration
└── vite.config.ts            # Vite 6 + vite-plugin-pwa configuration
```

`src/protocol/` has zero browser, DOM, or Capacitor dependencies so protocol framing, validation, and ACK queueing remain deterministic and testable in Node.

## Capacitor 9 Mobile Build

Native builds need Node.js 24 or newer, and Xcode 27 or newer for iOS. See [docs/transports.md](docs/transports.md) for details, and [docs/app-store-review.md](docs/app-store-review.md) for store submission.

```bash
npx cap add android
npm run cap:sync
npm run cap:open:android
npm run cap:open:ios
```

## Firmware Flashing

RubberDeck excludes firmware binaries, flash manifests, and Web Serial flasher code by design. Flash target devices using their dedicated hardware repositories:

- RubberOtter Flasher: https://atacanymc.github.io/RubberOtter/
- RubberOrca Flasher: https://atacanymc.github.io/RubberOrca/ and repository https://github.com/AtaCanYmc/RubberOrca

## FAQ

### Why does RubberDeck not include firmware flashing?

Separating runtime HID control from firmware flashing keeps the PWA bundle small, avoids bundling board-specific `.hex` or `.bin` artifacts, and prevents accidental writes to device flash from a mobile control surface.

### Which browsers support Web Bluetooth and Web Serial?

Desktop Chromium browsers support both Web Bluetooth and Web Serial over HTTPS or `localhost`. iOS Safari does not expose Web Bluetooth, so use the Capacitor 9 iOS build via `CapacitorBleTransport`.

### Does RubberDeck work offline?

Yes. `vite-plugin-pwa` precaches the static application bundle via Workbox, and all BLE or USB CDC communication runs directly between the client device and local hardware without a backend server.

## Governance and License

- Technical documentation index: [docs/README.md](docs/README.md) ([getting started](docs/getting-started.md), [troubleshooting](docs/troubleshooting.md), [architecture](docs/architecture.md), [protocol](docs/protocol.md), [transports](docs/transports.md), [app-store-review](docs/app-store-review.md))
- Contribution workflow and commit conventions: [CONTRIBUTING.md](CONTRIBUTING.md)
- Vulnerability reporting and response SLA: [SECURITY.md](SECURITY.md)
- Planned milestones: [ROADMAP.md](ROADMAP.md)
- License: [MIT](LICENSE)
