# Roadmap

Current release: [1.0.0](https://github.com/AtaCanYmc/RubberDeck/releases/tag/rubberdeck-v1.0.0), published 2026-12-26. The [changelog](CHANGELOG.md) lists what each version contains.

Milestones are ordered by priority and carry no dates. Scope may change with the RubberOtter and RubberOrca firmware. Each open item states what must be true before it is checked off.

| Milestone | Goal | Status |
| :--- | :--- | :--- |
| [1.0.0](#100-control-deck) | Control both boards from a browser or a native build | Released |
| [Store availability](#next-store-availability) | Install the app without building it from source | In progress |
| [1.1.0](#110-reliable-connections) | Recover from dropped links and test the transports | Planned |
| [1.2.0](#120-macros-and-diagnostics) | Back up macros and inspect traffic | Planned |
| [Later](#later) | Desktop shortcuts, automated builds, protocol freeze | Not scheduled |

## 1.0.0: Control Deck

- [x] RubberOtter v1 packet codec, checksum, and 6-byte ACK parser with no browser dependencies.
- [x] Command queue with ACK matching, timeouts, and per-board validation.
- [x] Web Bluetooth, Web Serial, native Bluetooth, and mock transports.
- [x] Offline PWA on GitHub Pages, with a product page and user guides.
- [x] Redesigned interface with dark and light themes on phone, tablet, and desktop.
- [x] Interface, permission text, and store listing in English, Turkish, German, French, and Spanish.
- [x] iOS project with privacy manifest, icon, launch screen, and screenshots.

## Next: Store Availability

Native builds have not been verified against physical boards. That check comes before any submission. The [store guide](docs/app-store-review.md) covers the submission steps.

### iOS

- [ ] **Hardware check.** Every panel works from an iPhone over Bluetooth with a RubberOtter and with a RubberOrca.
- [ ] **Review video.** A recording shows an iPhone controlling a computer through a board.
- [ ] **Store forms.** Privacy labels, age rating, and EU trader status are complete in App Store Connect.
- [ ] **Submission.** A signed build is uploaded and approved.

### Android

- [ ] **Android project.** The app builds with the documented Bluetooth permissions and runs on a phone.
- [ ] **Hardware check.** Every panel works over Bluetooth with both boards.
- [ ] **Closed test.** The Data safety form is complete and 12 testers have used the build for 14 days.
- [ ] **Submission.** The app is approved on Google Play.

## 1.1.0: Reliable Connections

- [ ] **Reconnect.** After an unexpected Bluetooth drop, the deck tries to restore the link and shows its progress. Pressing Disconnect never triggers a reconnect.
- [ ] **No silent replay.** Commands interrupted by a drop are reported as failed and are not sent again, because the board may already have typed them.
- [ ] **Transport tests.** Vitest covers connect, chunked writes, disconnect, and failure for each transport.
- [ ] **Queue tests.** Vitest covers timeouts, late ACKs, disposal with a command pending, and sequence wraparound.
- [ ] **Saved preferences.** Board, trackpad gain, and haptics survive a restart, as theme and language already do.

## 1.2.0: Macros and Diagnostics

- [ ] **Macro backup.** Macros `m0` to `m15` can be exported to and imported from a JSON file. Import validates every slot and asks before it overwrites the board.
- [ ] **Packet inspector.** The console shows raw outgoing and incoming bytes with sequence numbers and ACK codes. Today it shows the command text and the parsed ACK.

Export needs a source for macro contents. RubberDeck can define and run macros but does not read them back, so this item starts by choosing between a firmware read command and a local copy.

## Later

- [ ] **Keyboard shortcuts** for the trackpad, slides, and media panels on desktop.
- [ ] **Automated native builds** that produce a signed Android package and a TestFlight build from CI.
- [ ] **Protocol v1 freeze** once both boards pass the same conformance checks on hardware.

## Out of Scope

- **Firmware flashing.** It stays in the [RubberOtter](https://github.com/AtaCanYmc/RubberOtter) and [RubberOrca](https://github.com/AtaCanYmc/RubberOrca) repositories.
- **Accounts, analytics, and cloud sync.** Commands travel only between the deck and the board.

## Suggest a Change

Open a [feature request](https://github.com/AtaCanYmc/RubberDeck/issues/new/choose) with the board, the platform, and the task you want to complete.
