import { SkipBack, SkipForward, Volume1, Volume2, VolumeX } from 'lucide-react';
import { QUICK_CMD } from '../../protocol';
import { useCommandQueue } from '../../hooks/useCommandQueue';
import { selectMessages, useDeckStore } from '../../store/useDeckStore';
import { Key } from '../ui/Key';
import { PanelHeader } from '../ui/PanelHeader';

const ICON = 'h-6 w-6';

/** The key toggles, so it shows both states like the key on a keyboard. */
function PlayPauseIcon() {
  return (
    <svg viewBox="0 0 40 24" className="h-10 w-auto" fill="currentColor" aria-hidden="true">
      <path d="M3 3.6v16.8a1 1 0 0 0 1.5.86l14-8.4a1 1 0 0 0 0-1.72l-14-8.4A1 1 0 0 0 3 3.6Z" />
      <rect x="24" y="3" width="4.5" height="18" rx="1" />
      <rect x="32.5" y="3" width="4.5" height="18" rx="1" />
    </svg>
  );
}

export function MediaPanel() {
  const t = useDeckStore(selectMessages);
  const { sendQuickCommand } = useCommandQueue();

  return (
    <section>
      <PanelHeader title={t.tabs.media} />

      <div className="deck">
        <Key
          primary
          icon={<PlayPauseIcon />}
          label={t.media.playPause}
          onClick={() => void sendQuickCommand(QUICK_CMD.MEDIA_PLAY_PAUSE)}
          className="h-44 sm:h-56"
        />
        <div className="grid grid-cols-2 gap-[3px]">
          <Key
            icon={<SkipBack className={ICON} aria-hidden="true" />}
            label={t.media.previous}
            onClick={() => void sendQuickCommand(QUICK_CMD.MEDIA_PREV_TRACK)}
            className="h-28"
          />
          <Key
            icon={<SkipForward className={ICON} aria-hidden="true" />}
            label={t.media.next}
            onClick={() => void sendQuickCommand(QUICK_CMD.MEDIA_NEXT_TRACK)}
            className="h-28"
          />
        </div>
        <div className="grid grid-cols-[1.4fr_1fr_1.4fr] gap-[3px]">
          <Key
            icon={<Volume1 className={ICON} aria-hidden="true" />}
            label={t.media.quieter}
            onClick={() => void sendQuickCommand(QUICK_CMD.MEDIA_VOL_DOWN)}
            className="h-24"
          />
          <Key
            icon={<VolumeX className={ICON} aria-hidden="true" />}
            label={t.media.mute}
            onClick={() => void sendQuickCommand(QUICK_CMD.MEDIA_MUTE)}
            className="h-24"
          />
          <Key
            icon={<Volume2 className={ICON} aria-hidden="true" />}
            label={t.media.louder}
            onClick={() => void sendQuickCommand(QUICK_CMD.MEDIA_VOL_UP)}
            className="h-24"
          />
        </div>
      </div>
    </section>
  );
}
