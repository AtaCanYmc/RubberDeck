import {
  DEVICE_PROFILES,
  encodeFramedPacket,
  validateCommandForProfile,
  type DeviceProfileId,
} from '../protocol';

function byId<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) {
    throw new Error(`Missing element #${id}.`);
  }
  return el as T;
}

const form = byId<HTMLFormElement>('encoder');
const command = byId<HTMLInputElement>('command');
const profileSelect = byId<HTMLSelectElement>('profile');
const status = byId<HTMLParagraphElement>('status');
const frameList = byId<HTMLOListElement>('frame');

function byteCell(value: number, showCharacter: boolean): HTMLElement {
  const cell = document.createElement('b');
  cell.textContent = value.toString(16).padStart(2, '0').toUpperCase();
  if (showCharacter) {
    const character = document.createElement('i');
    const printable = value > 0x20 && value < 0x7f;
    character.textContent = printable ? String.fromCharCode(value) : '\u00a0';
    cell.append(character);
  }
  return cell;
}

function field(name: string, bytes: Uint8Array): HTMLLIElement {
  const item = document.createElement('li');
  const label = document.createElement('span');
  label.textContent = name;
  const cells = document.createElement('div');
  cells.className = 'bytes';
  const isPayload = name === 'Command';
  item.classList.toggle('payload', isPayload);
  cells.append(...Array.from(bytes, (value) => byteCell(value, isPayload)));
  item.append(label, cells);
  return item;
}

function render(): void {
  const profile = DEVICE_PROFILES[profileSelect.value as DeviceProfileId];
  const text = command.value.trim();
  const result = validateCommandForProfile(text, profile);
  status.classList.toggle('bad', !result.valid);

  if (!result.valid) {
    status.textContent = result.error ?? 'Invalid command.';
    frameList.replaceChildren();
    return;
  }

  const frame = encodeFramedPacket(text, 1, profile);
  const end = frame.length;
  status.textContent = `${result.payloadBytes} of ${profile.maxPayloadBytes} command bytes used. ${end} bytes on the wire.`;
  frameList.replaceChildren(
    field('Start', frame.slice(0, 1)),
    field('Version', frame.slice(1, 2)),
    field('Sequence', frame.slice(2, 3)),
    field('Length', frame.slice(3, 5)),
    field('Command', frame.slice(5, end - 2)),
    field('Checksum', frame.slice(end - 2, end - 1)),
    field('End', frame.slice(end - 1))
  );
}

for (const profile of Object.values(DEVICE_PROFILES)) {
  profileSelect.add(new Option(profile.label, profile.id));
}

form.addEventListener('submit', (event) => event.preventDefault());
form.addEventListener('input', render);
form.addEventListener('click', (event) => {
  const sample = (event.target as HTMLElement).dataset.command;
  if (sample) {
    command.value = sample;
    render();
  }
});

form.hidden = false;
render();
