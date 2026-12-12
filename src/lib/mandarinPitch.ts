import type { Tone } from './pronunciation';

export const PITCH_SAMPLE_RATE = 8000;

const FRAME = 192; // 24 ms, short enough to follow a falling pitch.
const STEP = 80;
const MIN_LAG = 14;
const MAX_LAG = 123;

function pitchAt(samples: Float32Array, offset: number, differences: Float32Array): number | null {
  let energy = 0;
  for (let i = 0; i < FRAME; i++) {
    const sample = samples[offset + i];
    energy += sample * sample;
  }
  if (energy / FRAME < 0.000064) return null;

  // YIN cumulative mean normalized difference and first clear period.
  let cumulative = 0;
  differences[0] = 1;
  for (let lag = 1; lag <= MAX_LAG; lag++) {
    let difference = 0;
    for (let i = 0; i < FRAME; i++) {
      const delta = samples[offset + i] - samples[offset + i + lag];
      difference += delta * delta;
    }
    cumulative += difference;
    differences[lag] = cumulative > 0 ? difference * lag / cumulative : 1;
  }
  for (let lag = MIN_LAG; lag < MAX_LAG; lag++) {
    if (differences[lag] >= 0.22) continue;
    while (lag < MAX_LAG && differences[lag + 1] < differences[lag]) lag++;
    if (lag === MIN_LAG || lag === MAX_LAG) return null;
    const [left, center, right] = differences.subarray(lag - 1, lag + 2);
    const shift = (left - right) / (2 * (left - 2 * center + right));
    return PITCH_SAMPLE_RATE / (lag + (Number.isFinite(shift) ? shift : 0));
  }
  return null;
}

function median(values: number[]) {
  const sorted = [...values].sort((a, b) => a - b);
  return (sorted[Math.floor((sorted.length - 1) / 2)] + sorted[Math.floor(sorted.length / 2)]) / 2;
}

export type ToneEstimate =
  | { kind: 'tone'; tone: Tone }
  | { kind: 'unclear' | 'no-voice' | 'multiple' };

export function estimateIsolatedTone(samples: Float32Array): ToneEstimate {
  const differences = new Float32Array(MAX_LAG + 1);
  const segments: { pitch: number[]; first: number; last: number }[] = [];
  for (let offset = 0; offset + FRAME + MAX_LAG <= samples.length; offset += STEP) {
    const hz = pitchAt(samples, offset, differences);
    if (hz === null) continue;
    const pitch = 12 * Math.log2(hz);
    const last = segments[segments.length - 1];
    if (last && offset - last.last <= 7 * STEP) {
      last.pitch.push(pitch);
      last.last = offset;
    } else {
      segments.push({ pitch: [pitch], first: offset, last: offset });
    }
  }

  const voiced = segments.filter((segment) => segment.pitch.length >= 9);
  if (voiced.length === 0) return { kind: 'no-voice' };
  if (voiced.length > 1) return { kind: 'multiple' };
  const { pitch, first, last } = voiced[0];
  if (pitch.length < 13 || pitch.length < 0.8 * (1 + (last - first) / STEP)
    || last - first > 1.5 * PITCH_SAMPLE_RATE) return { kind: 'unclear' };

  // Use median pitch in five time bands to damp jitter and isolated octave errors.
  const contour = Array.from({ length: 5 }, (_, i) =>
    median(pitch.slice(Math.floor(i * pitch.length / 5), Math.floor((i + 1) * pitch.length / 5))),
  );
  if (contour.slice(1).some((value, i) => Math.abs(value - contour[i]) > 8)) return { kind: 'unclear' };

  const start = contour[0];
  const end = contour[4];
  const middleLow = Math.min(...contour.slice(1, 4));
  const span = Math.max(...contour) - Math.min(...contour);
  if (span <= 1.6) return { kind: 'tone', tone: 1 };
  if (start - middleLow >= 2 && end - middleLow >= 2) return { kind: 'tone', tone: 3 };
  if (end - start >= 2.5 && contour.slice(1).every((value, i) => value >= contour[i] - 1.25)) {
    return { kind: 'tone', tone: 2 };
  }
  const earlyPeak = Math.max(start, contour[1]);
  if (earlyPeak - end >= 2.35 && contour.slice(2).every((value, i) => value <= contour[i + 1] + 1.25)) {
    return { kind: 'tone', tone: 4 };
  }
  return { kind: 'unclear' };
}
