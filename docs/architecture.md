[← Back to Docs Index](README.md)

# Architecture

RubberDeck separates hardware wire protocol logic, transport I/O, client state, and UI panels into distinct unidirectional layers.

## Layer Overview

![RubberDeck Layer Overview](diagrams/architecture-layers.svg)

[Interactive HTML](diagrams/architecture-layers.html)

## Non-Negotiable Boundaries

1. **Pure Protocol Layer (`src/protocol/`)**: Contains zero DOM, browser, React, or Capacitor imports. All packet encoding, XOR checksum calculation, profile validation, and ACK queueing run directly in Node under Vitest (`tests/`).
2. **Transport Decoupling (`src/transport/`)**: Every transport implements the `Transport` interface (`connect`, `disconnect`, `write`, `onData`, `onStateChange`). Upper layers never branch on browser or native BLE internals.
3. **Capability-Gated UI (`src/components/`)**: Panels and navigation tabs read `DeviceProfile.capabilities` from `useDeckStore` rather than hardcoding board names. Switching from `rubberorca` to `rubberotter` automatically hides NVS macro slots and device configuration views.
4. **Firmware Exclusion**: RubberDeck does not bundle `.hex`/`.bin` images or flashing logic. External flashers live in the RubberOtter and RubberOrca repositories and are linked via `FirmwareLinksPanel.tsx`.

## Framed Command Sequence

![Framed Command Sequence](diagrams/framed-command-sequence.svg)

[Interactive HTML](diagrams/framed-command-sequence.html)

## UI Design System (`src/components/ui/`)

Reusable tactile primitives encapsulate surface styling and active feedback without coupling to transport state:

- `HardwareCard.tsx`: Layered matte graphite containers (`#121215` / `#18181B`) with `1px` hairline borders and top inner bevels.
- `TactileButton.tsx`: Physical press-state buttons (`default`, `signal`, `ghost`, `danger`, `keycap`) aligned with `triggerHaptic`.
- `StatusLed.tsx`: Physical 4px to 6px state indicators (`green`, `amber`, `red`, `signal`, `off`).
- `SectionLabel.tsx`: Monospace hardware legend header with optional telemetry slot.

## Site Entries

Vite builds two HTML entries into `dist/`, which GitHub Pages serves under `/RubberDeck/`:

| Entry | Published path | Role |
| :--- | :--- | :--- |
| `index.html` | `/RubberDeck/` | The control deck and PWA start URL. Capacitor loads the same entry. |
| `about.html` | `/RubberDeck/about.html` | Product page. Its encoder imports `src/protocol/` directly, so it cannot drift from the deck. |

The deck stays at the root so installed PWAs keep their start URL. `about.html` is excluded from the service worker precache and from its navigation fallback in `vite.config.ts`.

The native build uses the Vite mode `capacitor` (`npm run cap:sync`). Its base path is `/` because Capacitor serves `dist/` from the webview root, and it has no service worker because the app already bundles its assets.
