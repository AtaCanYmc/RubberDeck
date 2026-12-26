# Roadmap

Milestones reflect concrete engineering work tracked by version tag. Scope may adjust based on hardware protocol changes in RubberOtter and RubberOrca.

## v0.1.x: Core Control Console

- [x] RubberOtter v1 framed wire protocol codec, XOR checksum, and 6-byte ACK parser (`src/protocol/`).
- [x] Device profile definitions and capability gating for `rubberotter` and `rubberorca`.
- [x] Sequential command queue with ACK matching and timeout handling.
- [x] Decoupled transports for Web Bluetooth, Web Serial, Capacitor BLE, and Mock testing.
- [x] Standalone PWA build with GitHub Pages deployment and Capacitor 9 mobile configuration.
- [x] Repository governance, CI verification, and automated release pipeline.

## v1.0.0: App Store Release

- [x] Redesigned interface with dark and light themes on phone, tablet, and desktop.
- [x] Interface, permission text, and store listing in English, Turkish, German, French, and Spanish.
- [x] iOS project with privacy manifest, icon, launch screen, and screenshots.
- [ ] Bluetooth connection checked on an iPhone with a RubberOtter and a RubberOrca board.
- [ ] App Store submission.

## v1.1.0: Macro Management and Diagnostics

- [ ] Import and export for RubberOrca NVS macro banks (`m0..m15`) as JSON.
- [ ] Live packet inspector showing raw TX/RX frames, sequence IDs, and ACK error codes.
- [ ] Reconnect recovery for transient BLE GATT drops on Android and iOS.
- [ ] Expanded unit tests for transport adapters and command queue edge cases.

## Later

- [ ] Signed Android APK and iOS TestFlight build pipelines via Capacitor 9.
- [ ] Protocol v1 stability freeze verified against both RubberOtter and RubberOrca hardware revisions.
- [ ] Keyboard shortcut bindings for desktop PWA trackpad, presentation, and media panels.
