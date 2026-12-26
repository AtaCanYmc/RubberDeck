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

Each panel is one molded body (`.deck`) cut into keys by 3px seams. The rules behind it:

- **Signal orange means a command is going to the computer.** It appears on a pressed key while a board is connected, on the hold-to-lock progress, and in the status line. Do not use it for decoration. The dot in the logo is the one exception.
- **One primary key per body.** It uses `primary` (bone in dark, petrol in light), which also marks the current selection.
- **Tokens only.** Colors live in `src/index.css` as `:root` (dark) and `html.light` values, mapped to Tailwind names such as `bg-plate` and `text-ink-2`. Components contain no hex values and no theme conditions.
- **Archivo for the interface, JetBrains Mono for commands and logs.**
- **Every visible string is in `src/i18n/`.** Protocol and validation errors are still English.

Primitives in `src/components/ui/`:

- `Key.tsx`: A segment of a `.deck` body that sends one command.
- `Button.tsx`: Standalone actions (`primary`, `secondary`, `quiet`).
- `Segmented.tsx`: A choice between two or more exclusive options.
- `PanelHeader.tsx`: Panel title with an optional one-line description.

The status line in `Header.tsx` reports whether presses reach the computer, the last command sent, and the last error. On phones, `NavBar.tsx` shows four panels and puts the rest, plus settings, in the **More** sheet.

## Site Entries

Vite builds two HTML entries into `dist/`, which GitHub Pages serves under `/RubberDeck/`:

| Entry | Published path | Role |
| :--- | :--- | :--- |
| `index.html` | `/RubberDeck/` | The control deck and PWA start URL. Capacitor loads the same entry. |
| `about.html` | `/RubberDeck/about.html` | Product page. Its encoder imports `src/protocol/` directly, so it cannot drift from the deck. |

The deck stays at the root so installed PWAs keep their start URL. `about.html` is excluded from the service worker precache and from its navigation fallback in `vite.config.ts`.

The native build uses the Vite mode `capacitor` (`npm run cap:sync`). Its base path is `/` because Capacitor serves `dist/` from the webview root, and it has no service worker because the app already bundles its assets.
