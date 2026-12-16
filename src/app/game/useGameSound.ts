import { useCallback, useEffect, useRef, useState } from 'react';
import { useChineseSpeech } from '../../lib/useChineseSpeech';
import type { Phrase } from './story';
import { spokenLine } from './life/pronunciation';

const tones = {
  alarm: [880, 1175, 880, 1175],
  reward: [523, 659, 784, 1047],
};

export function useGameSound() {
  const [muted, setMuted] = useState(false);
  const context = useRef<AudioContext | null>(null);
  const { speak, stop, activeKey } = useChineseSpeech();

  useEffect(() => () => {
    stop();
    void context.current?.close();
    context.current = null;
  }, [stop]);

  function chime(effect: keyof typeof tones) {
    if (muted || !window.AudioContext) return;
    const audio = context.current ??= new AudioContext();
    if (audio.state === 'suspended') void audio.resume();
    tones[effect].forEach((frequency, index) => {
      const start = audio.currentTime + index * .115;
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      oscillator.frequency.value = frequency;
      oscillator.type = effect === 'alarm' ? 'triangle' : 'sine';
      gain.gain.setValueAtTime(.0001, start);
      gain.gain.exponentialRampToValueAtTime(.085, start + .015);
      gain.gain.exponentialRampToValueAtTime(.0001, start + .18);
      oscillator.connect(gain).connect(audio.destination);
      oscillator.start(start);
      oscillator.stop(start + .2);
    });
  }

  const say = useCallback((...lines: Phrase[]) => {
    if (!muted) speak(lines.map(spokenLine), { rate: .85, key: lines[0].text });
  }, [muted, speak]);

  function toggleSound(line?: Phrase) {
    if (muted) {
      if (line) speak([spokenLine(line)], { rate: .85, key: line.text });
    } else {
      stop();
      void context.current?.close();
      context.current = null;
    }
    setMuted(!muted);
  }

  return { muted, activeKey, chime, say, toggleSound, stop };
}
