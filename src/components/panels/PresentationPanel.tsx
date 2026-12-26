import { ArrowLeft, ArrowRight, EyeOff, Maximize } from 'lucide-react';
import { QUICK_CMD } from '../../protocol';
import { useCommandQueue } from '../../hooks/useCommandQueue';
import { selectMessages, useDeckStore } from '../../store/useDeckStore';
import { Key } from '../ui/Key';
import { PanelHeader } from '../ui/PanelHeader';

export function PresentationPanel() {
  const t = useDeckStore(selectMessages);
  const { sendQuickCommand } = useCommandQueue();

  return (
    <section>
      <PanelHeader title={t.tabs.presentation} />

      {/* "Next" takes most of the body so it can be found without looking. */}
      <div className="deck">
        <div className="grid h-[clamp(14rem,calc(100dvh-26rem),28rem)] grid-cols-[1fr_1.9fr] gap-[3px]">
          <Key
            icon={<ArrowLeft className="h-7 w-7" aria-hidden="true" />}
            label={t.slides.previous}
            onClick={() => void sendQuickCommand(QUICK_CMD.PRES_PREV_SLIDE)}
          />
          <Key
            primary
            icon={<ArrowRight className="h-12 w-12" aria-hidden="true" />}
            label={t.slides.next}
            onClick={() => void sendQuickCommand(QUICK_CMD.PRES_NEXT_SLIDE)}
          />
        </div>
        <div className="grid grid-cols-2 gap-[3px]">
          <Key
            layout="row"
            icon={<Maximize className="h-5 w-5 shrink-0" aria-hidden="true" />}
            label={t.slides.fullscreen}
            hint="F5"
            onClick={() => void sendQuickCommand(QUICK_CMD.PRES_FULLSCREEN)}
            className="h-20"
          />
          <Key
            layout="row"
            icon={<EyeOff className="h-5 w-5 shrink-0" aria-hidden="true" />}
            label={t.slides.blank}
            hint="B"
            onClick={() => void sendQuickCommand(QUICK_CMD.PRES_BLANK_SCREEN)}
            className="h-20"
          />
        </div>
      </div>
    </section>
  );
}
