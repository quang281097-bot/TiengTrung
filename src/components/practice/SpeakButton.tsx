'use client';

import type { ChineseSpeech } from '../../lib/useChineseSpeech';
import Icon from '../ui/Icon';

export default function SpeakButton({
  speech,
  text,
  pinyin,
  mode,
  label,
  speakKey,
  rate,
  voice,
  small = false,
  showLabel = false,
  className,
}: {
  speech: ChineseSpeech;
  text: string;
  pinyin?: string;
  mode?: 'auto' | 'pinyin';
  label: string;
  speakKey?: string;
  rate?: number;
  voice?: number;
  small?: boolean;
  showLabel?: boolean;
  className?: string;
}) {
  const key = speakKey ?? `say:${text}`;
  const active = speech.activeKey === key;
  const buttonLabel = active ? 'Dừng đọc' : label;

  return (
    <button
      type="button"
      className={`lx-speak${active ? ' is-active' : ''}${small ? ' is-small' : ''}${className ? ` ${className}` : ''}`}
      onClick={() =>
        active ? speech.stop() : speech.speak([{ text, pinyin, mode, voice }], { key, rate, pinyin, mode })
      }
      disabled={!speech.supported}
      aria-label={buttonLabel}
      title={buttonLabel}
    >
      <Icon name={active ? 'stop' : 'volume'} size={small ? 14 : 16} />
      {showLabel && <span>{buttonLabel}</span>}
    </button>
  );
}
