// A 32-bar loop in C, at 90 bpm. Each bar pairs a bass note and three
// chord tones with an eight-note grid for the melody (zero is a rest).
const C = [48, 55, 64, 69], G = [43, 55, 62, 69], Am = [45, 57, 60, 67];
const F = [41, 57, 64, 67], Em = [40, 55, 62, 67], Dm = [38, 53, 60, 64];
type Bar = [chord: number[], melody: number[]];

const theme: Bar[] = [
  [C,  [0, 67, 72, 0, 76, 0, 0, 74]],
  [G,  [0, 0, 67, 0, 0, 0, 64, 67]],
  [Am, [69, 0, 0, 72, 0, 76, 0, 0]],
  [Em, [74, 0, 0, 0, 0, 0, 0, 0]],
  [F,  [0, 64, 67, 0, 69, 0, 0, 72]],
  [C,  [0, 0, 67, 0, 64, 0, 0, 0]],
  [Dm, [62, 0, 64, 0, 0, 67, 69, 0]],
  [G,  [67, 0, 0, 0, 0, 0, 0, 0]],
];

const score: Bar[] = [
  ...theme,
  [C,  [76, 0, 0, 74, 72, 0, 0, 0]],
  [Em, [0, 67, 0, 0, 0, 64, 67, 0]],
  [F,  [69, 0, 72, 0, 0, 0, 76, 0]],
  [G,  [0, 74, 0, 0, 0, 0, 0, 0]],
  [Am, [0, 72, 76, 0, 79, 0, 0, 76]],
  [Em, [0, 0, 74, 0, 0, 0, 67, 0]],
  [F,  [69, 0, 0, 72, 0, 0, 64, 0]],
  [G,  [62, 0, 0, 0, 0, 0, 64, 0]],
  ...theme.slice(0, 6),
  [Dm, [0, 69, 72, 0, 0, 69, 0, 0]],
  [G,  [74, 0, 0, 0, 0, 0, 0, 0]],
  [F,  [0, 0, 0, 0, 0, 0, 0, 0]],
  [Em, [0, 0, 0, 0, 0, 0, 0, 0]],
  [Dm, [0, 0, 64, 0, 0, 62, 0, 0]],
  [G,  [0, 0, 0, 0, 0, 0, 67, 69]],
  [Am, [72, 0, 0, 0, 0, 0, 0, 0]],
  [Em, [0, 0, 67, 0, 0, 0, 64, 0]],
  [F,  [0, 0, 0, 0, 0, 0, 0, 0]],
  [G,  [0, 0, 0, 0, 0, 0, 0, 0]],
];

export const rate = 24000;
const beat = rate * 2 / 3;

// Soft plucked strings. The upper harmonics decay faster than the body.
function pluck(midi: number) {
  const phase = 2 * Math.PI * 440 * 2 ** ((midi - 69) / 12) / rate;
  const samples = new Float32Array(beat * 4);
  for (let i = 0; i < samples.length; i++) {
    const t = i / rate;
    const x = i * phase;
    const decay = Math.exp(-t * (midi < 50 ? 2.4 : 3.1));
    const attack = 1 - Math.exp(-t * 160);
    samples[i] = attack * decay * (Math.sin(x) + .16 * Math.sin(x * 1.003)
      + decay * (.32 * Math.sin(2.001 * x) + .15 * Math.sin(3.002 * x)));
  }
  return samples;
}

// Render once per session. The audio thread loops the buffer independently
// of animation frames, timers and React renders.
export function gameMusic() {
  const mix = new Float32Array(score.length * 4 * beat);
  const notes = new Map<number, Float32Array>();
  function add(midi: number, time: number, volume: number) {
    const note = notes.get(midi) ?? pluck(midi);
    notes.set(midi, note);
    let at = Math.round(time * beat) % mix.length;
    for (let i = 0; i < note.length; i++) {
      mix[at++] += note[i] * volume;
      if (at === mix.length) at = 0;
    }
  }
  score.forEach(([[bass, low, mid, high], melody], bar) => {
    const start = bar * 4;
    add(bass, start, .26);
    add(low, start + .54, .12);
    add(mid, start + 1, .13);
    add(high, start + 1.54, .1);
    add(bass + 12, start + 2, .15);
    add(bar % 2 ? mid : low, start + 2.54, .1);
    add(bar % 2 ? low : mid, start + 3, .12);
    melody.forEach((midi, i) => {
      if (!midi) return;
      const time = start + i / 2 + (i % 2 ? .055 : .015);
      add(midi, time, i % 2 ? .21 : .25);
      add(midi, time + .75, .035);
    });
  });
  return mix;
}
