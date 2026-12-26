[← Back to Docs Index](README.md)

# Getting Started

## Try the Mock Device

1. Open https://atacanymc.github.io/RubberDeck/.
2. Choose **Demo** in the connection selector and press **Connect**.
3. Use any panel. Nothing leaves the page, and framed commands receive a simulated acknowledgement.

## Connect a Board

Flash the board first. RubberDeck does not write firmware.

- RubberOtter: https://atacanymc.github.io/RubberOtter/
- RubberOrca: https://atacanymc.github.io/RubberOrca/

Then connect:

1. Plug the board into the computer you want to control.
2. Open the deck in a [supported browser](transports.md#transport-matrix) on your phone or on any computer.
3. Select **RubberOtter** or **RubberOrca** in the header. The profile sets the payload limit and the visible panels, so it must match the board.
4. Choose **Bluetooth** or **USB**.
5. Press **Connect** and pick the board in the browser prompt.

The connection button shows the device name once the link is open.

## Send a Command

Open **Console**, enter a command, and press **Send command**:

```text
type "git status" && delay 150 && enter
```

Keystrokes go to whichever window has focus on the computer the board is plugged into. Check the focus before you send.

The log shows the outgoing command as `TX` and the reply as `RX`. The [protocol reference](protocol.md) lists the quick commands and their text equivalents.

## Store a Macro on RubberOrca

1. Open **Macros** and select a slot from `m0` to `m15`.
2. Enter the commands and press **Save**. The deck sends `macro define m0 { ... }`.
3. Press **Run** to execute it. The deck sends `macro run m0`.

Slots are stored in the board's flash and survive a restart.

## Install the PWA

- Desktop Chrome or Edge: use the install icon in the address bar.
- Android Chrome: open the browser menu and choose the install or home screen option.

After the first visit the deck opens without a network connection.

## Build the Mobile App

iOS Safari has no Web Bluetooth, so iPhone and iPad need the native build. It requires Node.js 24 or newer, and Xcode 27 or newer (iOS 16 or newer on the device) or Android Studio.

```bash
git clone https://github.com/AtaCanYmc/RubberDeck.git
cd RubberDeck
npm ci
npx cap add ios
npm run cap:sync
npm run cap:open:ios
```

For Android, use `npx cap add android` and `npm run cap:open:android`. Add the [native permissions](app-store-review.md) before running on a device.

Run `npm run cap:sync` again after every web change. It makes a native-specific build; the output of `npm run build` is for GitHub Pages and opens as a blank screen in the native app.
