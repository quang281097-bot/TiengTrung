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
}) {
  const key = speakKey ?? `say:${text}`;
  const active = speech.activeKey === key;

  return (
    <button
      type="button"
      className={`lx-speak${active ? ' is-active' : ''}${small ? ' is-small' : ''}`}
      onClick={() =>
        active ? speech.stop() : speech.speak([{ text, pinyin, mode, voice }], { key, rate, pinyin, mode })
      }
      disabled={!speech.supported}
      aria-label={active ? 'Dừng đọc' : label}
      title={active ? 'Dừng đọc' : label}
    >
      <Icon name={active ? 'stop' : 'volume'} size={small ? 14 : 16} />
    </button>
  );
}
