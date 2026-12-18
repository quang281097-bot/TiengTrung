import { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { useChineseSpeech } from '../../lib/useChineseSpeech';
import { MusicContext } from './MusicControl';
import type { Phrase } from './gameWords';
import { spokenLine } from './life/pronunciation';

const tones = {
  alarm: [880, 1175, 880, 1175],
  reward: [523, 659, 784, 1047],
};

export function useGameSound(playing: boolean) {
  const [muted, setMuted] = useState(false);
  const context = useRef<AudioContext | null>(null);
  const { speak, stop, activeKey } = useChineseSpeech();
  const { enabled, quiet } = useContext(MusicContext);
  const [track, setTrack] = useState<AudioBuffer>();
  const music = useRef<GainNode>();
  const audible = playing && !muted;
  const playMusic = audible && enabled && !quiet;

  // Called directly from a play/unmute gesture, before any async work.
  function prepareAudio() {
    if (!window.AudioContext) return;
    const audio = context.current ??= new AudioContext();
    if (audio.state === 'suspended' && !document.hidden) void audio.resume().catch(() => {});
    return audio;
  }

  useEffect(() => {
    const audio = context.current;
    if (!audio) return;
    function syncVisibility() {
      if (!audible || document.hidden) void audio?.suspend().catch(() => {});
      else void audio?.resume().catch(() => {});
    }
    syncVisibility();
    document.addEventListener('visibilitychange', syncVisibility);
    return () => document.removeEventListener('visibilitychange', syncVisibility);
  }, [audible]);

  useEffect(() => {
    const audio = context.current;
    if (!playMusic || !audio || track || !window.Worker) return;
    const worker = new Worker(new URL('./gameMusic.worker.ts', import.meta.url));
    worker.onmessage = ({ data: { samples, rate } }) => {
      const buffer = audio.createBuffer(1, samples.length, rate);
      buffer.copyToChannel(samples, 0);
      setTrack(buffer);
    };
    return () => worker.terminate();
  }, [playMusic, track]);

  useEffect(() => {
    const audio = context.current;
    if (!track || !audio || !audible) return;
    const source = audio.createBufferSource();
    const gain = audio.createGain();
    gain.gain.value = 0;
    music.current = gain;
    source.buffer = track;
    source.loop = true;
    source.connect(gain).connect(audio.destination);
    source.start();
    return () => {
      source.stop();
      gain.disconnect();
      music.current = undefined;
    };
  }, [audible, track]);

  const volume = !playMusic ? 0 : activeKey ? .035 : .19;
  useEffect(() => {
    const gain = music.current;
    if (gain) gain.gain.setTargetAtTime(volume, gain.context.currentTime, volume < .1 ? .025 : .28);
  }, [track, volume]);

  useEffect(() => () => {
    stop();
    void context.current?.close();
    context.current = null;
  }, [stop]);

  function chime(effect: keyof typeof tones) {
    if (muted || document.hidden) return;
    const audio = prepareAudio();
    if (!audio) return;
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
      if (playing) prepareAudio();
      if (line) speak([spokenLine(line)], { rate: .85, key: line.text });
    } else {
      stop();
      void context.current?.close();
      context.current = null;
    }
    setMuted(!muted);
  }

  return { muted, activeKey, chime, say, toggleSound, stop, prepareAudio };
}
