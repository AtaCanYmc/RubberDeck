# AGENTS.md

RubberDeck: single-package React 19 + TypeScript + Vite 6 control PWA, also wrapped as a Capacitor 9 mobile app. No monorepo/workspaces. Node >= 22, npm >= 10 (CI uses Node 22); the Capacitor 9 CLI (`npx cap`, `npm run cap:sync`) needs Node >= 24. Entry `src/main.tsx` -> `src/App.tsx`. Second Vite entry `about.html` (product page, code in `src/site/`) is kept out of the PWA precache and navigation fallback. Human-facing conventions live in [CONTRIBUTING.md](CONTRIBUTING.md); architecture in [docs/architecture.md](docs/architecture.md).

## Commands (verified)

Install with `npm ci`. Verification order matches CI (`.github/workflows/ci.yml`); zero errors required:

```bash
npm run lint       # eslint src tests (ESLint 9 flat config, eslint.config.js)
npm run typecheck  # tsc --noEmit
npm test           # vitest run
npm run build      # tsc --noEmit && vite build; emits dist/ + PWA service worker (vite-plugin-pwa)
```

- Single test: `npx vitest run tests/packetCodec.test.ts`; name filter `npx vitest run -t "substring"`; watch `npm run test:watch`.
- Dev server `npm run dev`; `npm run preview` serves the production build. Vite `base` is `/RubberDeck/` in production, `/` in dev and in mode `capacitor` (native build, PWA plugin disabled); deployed to GitHub Pages at `/RubberDeck/`.
- Protocol or transport changes must add/adjust Vitest tests in `tests/`.
- There is no formatter (no Prettier/Biome); style is `.editorconfig` (LF, UTF-8, 2-space, final newline, trim trailing whitespace) + `.gitattributes` LF + ESLint.

## TypeScript / lint strictness

- `strict`, `noUnusedLocals`, `noUnusedParameters`, `noImplicitAny`, `noFallthroughCasesInSwitch`, `isolatedModules`, `noEmit`; target ES2022; `moduleResolution: Bundler`; types `vite/client`, `web-bluetooth`. `tsconfig` includes `src`, `tests`, `vite.config.ts`, `capacitor.config.ts`.
- ESLint: `@typescript-eslint/no-explicit-any` = error; `@typescript-eslint/no-unused-vars` error with `argsIgnorePattern: '^_'`; react-hooks recommended rules. No `any`.
- `tsconfig`/`eslint` cover `src` + `tests`; `dist`, `android`, `ios`, `node_modules` ignored.

## Architecture boundaries

1. **`src/protocol/` is pure TypeScript**: zero DOM, browser, React, or Capacitor runtime imports; it must stay testable in plain Node under Vitest. Only type-only imports from `src/transport/types.ts`. The barrel `src/protocol/index.ts` re-exports constants/profiles/byteMap/packetCodec/commandValidator but **not** `commandQueue`; import `CommandQueue` from `src/protocol/commandQueue`.
2. **`src/transport/`**: everything implements `Transport` (`src/transport/types.ts`): `connect`, `disconnect`, `write`, `onData`, `onStateChange`, `isSupported`, `scan?`, `stopScan?`. `TransportKind` = `web-bluetooth` | `web-serial` | `capacitor-ble` | `mock`. `createTransport(kind)` has an exhaustive switch; `getAvailableTransports()` always appends `mock`. Web Bluetooth needs Chromium + secure context and filters on BLE service UUID; Web Serial is Chromium-only; iOS Safari uses `CapacitorBleTransport`. UI layers never branch on browser/native internals.
3. **Capability gating, not board names**: `DeviceProfile.capabilities` + `maxPayloadBytes`, `DeviceProfileId` `rubberotter` (384 B, US/no NVS) | `rubberorca` (1024 B, 16 NVS macros `m0..m15`, `tr_q`, BLE name/passkey). Gate UI/features via `capabilities`, not hardcoded names. `src/protocol/profiles.ts`.
4. **Command flow**: `useCommandQueue` (`src/hooks/useCommandQueue.ts`) -> `CommandQueue.enqueueFramed(command, profile)`; per-profile `validateCommandForProfile` first, then `encodeFramedPacket` -> transport write -> `parseAckPacket`; strictly sequential FIFO; 8-bit seq starts at 1, wraps mod 256; default `ackTimeoutMs` 3000; ACK `ok=false` rejects with `describeAckError`. Quick commands (`sendQuickCommand`, 0x11-0x85) and relative mouse `sendMouseMove` (0x80 dx dy) bypass framing/ACK. `useDeviceConnection.ts` keeps module-level singletons; `getActiveCommandQueue()`; connects/disconnects tear down + `dispose()`. Failed connect tears down.
5. **State**: Zustand `useDeckStore` (`src/store/useDeckStore.ts`); `selectActiveProfile`; default profile `rubberorca`, default transport `web-bluetooth`, falls back to first available; logs capped at 200; `localStorage` keys `rubberdeck-theme`, `rubberdeck-locale`; switching off `rubberorca` while on `device` tab redirects to `trackpad`. Panels in `src/components/panels`, keyed off `activeTab`; UI primitives in `src/components/ui`; read store with selectors.
6. **Firmware exclusion is intentional**: no `.hex`/`.bin`, no flashing code; `FirmwareLinksPanel` links external RubberOtter/RubberOrca flasher repos; "firmware" tab exists only as links.
7. **Haptics**: `src/services/haptics.ts`; Capacitor Haptics on native (`Capacitor.isNativePlatform()`), `navigator.vibrate` on web, errors swallowed.

## Wire protocol (full spec `docs/protocol.md`)

- Frame `[STX 0x02][VER 0x01][SEQ][LEN_HI][LEN_LO][PAYLOAD N][XOR][ETX 0x03]`, XOR checksum, `FRAME_OVERHEAD_BYTES`=7; payload limit per profile; `PayloadLimitError`. 6-byte ACK `[0x02,0x01,SEQ,OK,CODE,0x03]`, CODE 1 invalid version/command, 2 payload overflow, 3 XOR mismatch (`ACK_ERROR_CODE`). Constants + quick-command map in `src/protocol/constants.ts`, `src/protocol/byteMap.ts`.
- Command chaining `&&` / `;`, `splitCommandChain` preserves `"`-quoted strings and `{...}` macro blocks. RubberOrca-only commands are rejected on `rubberotter`: `layout tr_q`, `ble name`, `ble passkey`, NVS macros `macro define/run m0..m15`.
- BLE GATT service `0000ffe0-...`, characteristic `0000ffe1-...`, writes chunked `BLE_MTU_CHUNK_SIZE`=20; USB CDC 115200 baud. `docs/transports.md`.
- Use `MockTransport` (`src/transport/mockTransport.ts`, kind `mock`, in-app demo + tests): `autoAck`, `ackDelayMs`, `forcedErrorCode`, `maxPayloadBytes`, `writtenPackets`, `configure()`. In tests, `encodeAckPacket` + `transport.connect()`.

## i18n

`src/i18n/`: locales `en`, `tr`, `de`, `fr`, `es` (`LOCALES`, `MESSAGES`, `Locale`). `Messages` type is declared in `en.ts`; every locale is typed `Messages`; every locale must implement **all** keys (tsc enforces) -> when adding a string, update all 5 locale files; keys are flat + `tabs`. `rubberdeck-locale` persisted; without it `resolveLocale` follows the device language.

## Capacitor / mobile

`capacitor.config.ts`: `appId` `io.github.atacanymc.rubberdeck`, `webDir` `dist`, androidScheme `https`, iosScheme `capacitor`, StatusBar. `ios/` is committed (permission text, privacy manifest, icon, launch screen; version in `ios/App/Version.xcconfig`, updated by Release Please); never regenerate it. `android/` is gitignored, generated by `npx cap add android`; sync with `npm run cap:sync` (`vite build --mode capacitor` + `npx cap sync`; never sync a plain `npm run build`, its `/RubberDeck/` paths open blank), open IDE `npm run cap:open:android` / `cap:open:ios`. Keep `@capacitor/cli` on the same major as `@capacitor/core`/`ios`/`android` and the plugins, otherwise iOS Swift package resolution fails. Android Studio / Xcode 27+ needed only for native builds; native builds are **not** run in CI. PWA precaches app shell via Workbox `autoUpdate`; no backend. `src/services/nativeShell.ts` syncs status bar style and the translated Bluetooth picker. Store texts and screenshots: `fastlane/`; steps: `docs/app-store-review.md`, `.app-review-readiness.json`.

## Conventions

- **Conventional Commits** (commits + PRs); Release Please (`release-please-config.json`, `.release-please-manifest.json`, `release-please.yml`) generates `CHANGELOG.md` + version bumps from commits; don't hand-edit `CHANGELOG.md` or `version`. Types: `feat`, `fix`, `perf`, `refactor`, `docs`, `test`, `ci`, `chore` (hidden). Branch from `main`: `feat/`, `fix/`, `docs/`, `refactor/`, `test/`. Scope examples `feat(protocol):`, `fix(transport):`. PR checklist: [.github/PULL_REQUEST_TEMPLATE](.github/PULL_REQUEST_TEMPLATE).
- Update docs for user-facing/architectural changes (`docs/`, `README.md`; index `docs/README.md`; `SECURITY.md`; `ROADMAP.md`). CI `well-document-gate` checks governance files, no em-dash / buzzwords in README, and that relative markdown links resolve. `.markdownlint.json` present.
- No secrets in repo; `.env*` gitignored (`.env.example` allowed); app reads no custom env vars (only built-in `import.meta.env.BASE_URL` and `MODE`, in `FirmwareLinksPanel`); `.env` files unused. `android/`, `dist/`, `node_modules`, `.idea`, `.vscode`, `brag-output/`, `*.tsbuildinfo`, `*.log` gitignored. `brag-output/` holds generated launch-video artifacts.
- `package.json` `overrides` pins `serialize-javascript`; don't drop it when editing dependencies.
