[← Back to Docs Index](README.md)

# App Store and Google Play Submission Guide

Pre-submission configuration and review notes for shipping RubberDeck as a Capacitor 9 native app on iOS and Android.

The iOS project is in `ios/`. Bundle ID, permission text, privacy manifest, icon, and launch screen are already configured. Store texts are in `fastlane/metadata/`, screenshots in `fastlane/screenshots/`, for English, Turkish, German, French, and Spanish.

## 1. Submit to the App Store

You need an Apple Developer Program membership, Xcode 27 or newer, and Node.js 24 or newer.

1. In App Store Connect, create an app with the bundle ID `io.github.atacanymc.rubberdeck`, primary language English (U.S.), category Utilities.
2. Run `npm ci`, `npm run cap:sync`, then `npm run cap:open:ios`.
3. In Xcode, select the **App** target, open **Signing & Capabilities**, and choose your team.
4. Test on an iPhone with a real board: allow Bluetooth, connect, send a command, disconnect. Then refuse the permission and check that the app says so.
5. Select **Any iOS Device**, then **Product > Archive**, then **Distribute App > App Store Connect**.
6. Fill in the listing from `fastlane/metadata/` and upload `fastlane/screenshots/`. `fastlane deliver` reads both folders if you use fastlane.
7. Answer the forms below, paste the review notes, and submit.

The version comes from `ios/App/Version.xcconfig`, which Release Please updates. Raise `CURRENT_PROJECT_VERSION` there for every upload of the same version.

| Form | Answer |
| :--- | :--- |
| App Privacy | Data Not Collected |
| Encryption | Already answered in `Info.plist` (`ITSAppUsesNonExemptEncryption` is `false`) |
| Age rating | No to every content question; no web access, chat, ads, social media, or shared location |
| Content rights | No third-party content |
| Sign-in required | No |
| EU trader status | Yours to declare. A trader's address, phone, and email are shown on the EU store page |
| Support URL | `https://atacanymc.github.io/RubberDeck/support.html` |
| Privacy Policy URL | `https://atacanymc.github.io/RubberDeck/privacy.html` |

## 2. App Review Notes

App Review cannot test the board, so attach a video of a real iPhone connecting to one and controlling a computer. The existing [demo video](https://youtu.be/5-odyMa4obA) only fits if it shows this.

```text
RubberDeck is a Bluetooth Low Energy remote for two open-source USB boards,
RubberOtter and RubberOrca. The board is plugged into the user's own computer and
acts as a standard USB keyboard and mouse. The app sends it the commands the user
presses. Nothing is installed on the computer.

TESTING WITHOUT A BOARD
1. At the top, open the menu next to the Connect button and choose "Demo".
2. Tap "Connect". The app now talks to a simulated board inside the app.
3. Every panel works: Trackpad, Media, Slides and Macros in the bottom bar;
   Security, Console, Device and Firmware under "More".
4. Open More > Console to see each command and the simulated reply.

BLUETOOTH
Used only to find and control the user's board (service FFE0, characteristic FFE1).
The permission is requested when the user taps Connect with "Bluetooth" selected.

VIDEO WITH REAL HARDWARE
[Add the link]

PRIVACY
No account, analytics, ads, or tracking. The app sends nothing over the network.
Links under More > Firmware open in Safari.
```

## 3. Android Native Requirements (After `npx cap add android`)

Ensure `android/variables.gradle` targets `targetSdkVersion = 35` or newer.
Configure `android/app/src/main/AndroidManifest.xml` so Play Console does not flag unjustified Location usage:

```xml
<uses-permission android:name="android.permission.BLUETOOTH" android:maxSdkVersion="30" />
<uses-permission android:name="android.permission.BLUETOOTH_ADMIN" android:maxSdkVersion="30" />
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" android:maxSdkVersion="30" />
<uses-permission android:name="android.permission.BLUETOOTH_SCAN" android:usesPermissionFlags="neverForLocation" />
<uses-permission android:name="android.permission.BLUETOOTH_CONNECT" />
<uses-feature android:name="android.hardware.bluetooth_le" android:required="false" />
```

`src/transport/capacitorBle.ts` already initializes `BleClient.initialize({ androidNeverForLocation: true })`.

## 4. Store Privacy Declarations

Because fonts are self-hosted via `@fontsource/*` and all transport communication is local BLE/USB CDC:

- **Apple App Privacy**: Data Not Collected.
- **Google Play Data Safety**: No user data collected or shared.
- **Privacy Policy URL**: `https://atacanymc.github.io/RubberDeck/privacy.html`
