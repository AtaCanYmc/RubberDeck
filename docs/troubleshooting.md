[← Back to Docs Index](README.md)

# Troubleshooting

Open **Console** first. Its log records connection errors, sent commands, and every reply from the board.

## Connecting

| Symptom | Cause | Fix |
| :--- | :--- | :--- |
| Only **Mock** is listed | The browser has no Web Bluetooth or Web Serial, or the page is not on HTTPS or `localhost` | Use a [supported browser](transports.md#transport-matrix). On iOS, use the [native build](getting-started.md#build-the-mobile-app). |
| The Bluetooth prompt lists no devices | RubberDeck only shows devices that advertise service `0xFFE0` | Check that the board is powered, flashed, in range, and not connected to another client. |
| USB connection fails to open | Another program holds the serial port | Close serial monitors, IDEs, and flasher tabs, then connect again. |
| The connection drops | The board lost power or moved out of range | Press **Connect** again. There is no automatic reconnect yet. |

## Sending Commands

| Message | Meaning | Fix |
| :--- | :--- | :--- |
| `ACK timeout for sequence N.` | No matching reply arrived within 3 seconds | Check the link, then send a short command such as `enter`. |
| `Invalid protocol version or command (code 1)` | The board did not recognize the command | Check the spelling and that the firmware supports it. |
| `Payload exceeds device limit (code 2)` | The board's buffer is smaller than the selected profile | Select the profile that matches the board. |
| `XOR checksum mismatch (code 3)` | Bytes were corrupted in transit | Move closer or use USB, then send again. |
| `Payload (N B) exceeds ... limit` | The command is too long for the selected profile | Split it into several commands. |
| `... is not supported on RubberOtter.` | The command needs RubberOrca | Select RubberOrca if that is the connected board. |

A timed-out command may still have run. Check the target computer before you send it again.

## Wrong Characters Are Typed

The board sends key positions, so its layout must match the computer's. On RubberOrca, set the layout to `us` or `tr_q` in **Device**. RubberOtter supports `us` only.

## The Deck Looks Out of Date

The service worker serves the cached version first and updates in the background. Close every RubberDeck tab and open it again. If the old version remains, clear the site data for `atacanymc.github.io` in the browser settings. This also resets the saved theme and language.

## Report a Problem

Open a [bug report](https://github.com/AtaCanYmc/RubberDeck/issues/new/choose) with the browser, transport, board profile, and the log lines. Report security problems through [SECURITY.md](../SECURITY.md).
