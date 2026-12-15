'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import { compareTranscript, normalizeChinese } from './chineseText';
import { estimateIsolatedTone, PITCH_SAMPLE_RATE } from './mandarinPitch';
import { toneDirections, type Tone } from './pronunciation';

const RECORDING_LIMIT_SECONDS = 25;

type Transcription = { transcript: string; confidence?: number; error?: string };
type SpeechResult = ArrayLike<{ transcript: string; confidence: number }> & { isFinal: boolean };
type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: { results: ArrayLike<SpeechResult> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
};

function getRecognition() {
  const speech = window as unknown as {
    SpeechRecognition?: new () => Recognition;
    webkitSpeechRecognition?: new () => Recognition;
  };
  return speech.SpeechRecognition ?? speech.webkitSpeechRecognition;
}

function recognitionMessage(error?: string) {
  if (error === 'network') return 'Dịch vụ nhận dạng của trình duyệt bị gián đoạn. Bạn có thể nghe lại bản thu.';
  if (error === 'not-allowed' || error === 'service-not-allowed') {
    return 'Trình duyệt đang chặn nhận dạng giọng nói. Bạn có thể nghe lại bản thu.';
  }
  return 'Chưa nhận dạng được lời nói. Hãy đọc rõ và giữ micro gần hơn.';
}

async function describeRecordedTone(audio: Blob, expectedTone: Tone): Promise<string> {
  const context = new OfflineAudioContext(1, 1, PITCH_SAMPLE_RATE);
  const decoded = await context.decodeAudioData(await audio.arrayBuffer());
  const result = estimateIsolatedTone(decoded.getChannelData(0));
  const expected = 'thanh ' + expectedTone + ' (' + toneDirections[expectedTone] + ')';
  switch (result.kind) {
    case 'tone':
      if (result.tone === expectedTone) return 'Đường cao độ phù hợp với ' + expected + '.';
      return 'Cao độ nghe gần thanh ' + result.tone + '. Mẫu cần ' + expected + '. Hãy nghe mẫu rồi đọc lại.';
    case 'multiple':
      return 'Bản thu có nhiều đoạn có giọng. Hãy đọc riêng âm tiết đang chọn.';
    case 'no-voice':
      return 'Chưa bắt được cao độ. Hãy đọc gần micro hơn và giữ nguyên âm đủ rõ.';
    default:
      return 'Cao độ chưa đủ rõ để xác định thanh. Hãy nghe mẫu và thu lại một âm tiết.';
  }
}

type PronunciationResult = {
  prob: number;
  words: Array<{
    text: string;
    omitted: boolean;
    prob: number;
    syllables: Array<{ text: string; tone_expected: number; tone_heard: number; tone_prob: number }>;
    phones: Array<{ ipa: string; prob: number }>;
  }>;
};

async function assessRecording(audio: Blob, text: string, pinyin: string | undefined, signal: AbortSignal): Promise<string> {
  const context = new AudioContext();
  const decoded = await context.decodeAudioData(await audio.arrayBuffer()).finally(() => context.close());
  const offline = new OfflineAudioContext(1, Math.ceil(decoded.duration * 16000), 16000);
  const source = offline.createBufferSource();
  source.buffer = decoded;
  source.connect(offline.destination);
  source.start();
  const samples = (await offline.startRendering()).getChannelData(0);
  if (signal.aborted) throw new Error('Đã dừng xử lý.');
  const peak = samples.reduce((max, value) => Math.max(max, Math.abs(value)), 0);
  if (peak < 0.01) return 'Chưa nghe rõ giọng nói. Hãy kiểm tra micro và thu lại.';
  const worker = new Worker('/pronunciada/worker.js');
  const result = await new Promise<PronunciationResult>((resolve, reject) => {
    const timer = setTimeout(() => {
      worker.terminate();
      reject(new Error('Tải hoặc chấm điểm mất quá nhiều thời gian.'));
    }, 120_000);
    const stop = () => { clearTimeout(timer); worker.terminate(); };
    signal.addEventListener('abort', () => { stop(); reject(new Error('Đã dừng xử lý.')); }, { once: true });
    worker.onmessage = ({ data }) => {
      stop();
      if (data.error) reject(new Error('Chưa chấm được bản thu. Hãy thử lại.'));
      else resolve(data.result);
    };
    worker.onerror = () => { stop(); reject(new Error('Không tải được bộ chấm phát âm.')); };
    worker.postMessage({ text, pinyin, samples }, [samples.buffer]);
  });
  if (!Number.isFinite(result.prob) || !Array.isArray(result.words)) throw new Error('Chưa đọc được kết quả chấm.');
  const weak = result.words.filter((word) => word.omitted || word.prob < 0.6);
  const tones = result.words.flatMap((word) => word.syllables ?? [])
    .filter((syllable) => syllable.tone_prob < 0.5 && syllable.tone_heard !== syllable.tone_expected)
    .map((syllable) => `${syllable.text} (thanh ${syllable.tone_expected})`);
  const sounds = weak.flatMap((word) => (word.phones ?? [])
    .filter((phone) => phone.prob < 0.5).map((phone) => `${word.text}: /${phone.ipa}/`));
  return [
    `Mức phù hợp với mẫu: ${Math.round(result.prob * 100)}%.`,
    weak.length ? `Từ cần luyện thêm: ${weak.map((word) => word.text).join(', ')}.` : '',
    tones.length ? `Kiểm tra thanh điệu: ${tones.join(', ')}.` : '',
    sounds.length ? `Âm cần luyện thêm: ${sounds.slice(0, 5).join(', ')}.` : '',
  ].filter(Boolean).join(' ');
}

type Phase = 'idle' | 'opening' | 'recording' | 'processing' | 'done';

export function usePronunciationRecording(sessionKey: string, playbackOnly = false) {
  const [phase, setPhase] = useState<Phase>('idle');
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [comparison, setComparison] = useState<(ReturnType<typeof compareTranscript> & {
    transcript: string;
    uncertain: boolean;
  }) | null>(null);
  const [message, setMessage] = useState('');
  const [support, setSupport] = useState<{ record: boolean; recognize: boolean } | null>(null);
  const controllerRef = useRef<AbortController | null>(null);
  const finishRef = useRef<(() => void) | null>(null);
  const audioRef = useRef<string | null>(null);

  const clear = useCallback(() => {
    controllerRef.current?.abort();
    controllerRef.current = null;
    finishRef.current = null;
    if (audioRef.current) URL.revokeObjectURL(audioRef.current);
    audioRef.current = null;
  }, []);

  useEffect(() => {
    setSupport({
      record: typeof navigator.mediaDevices?.getUserMedia === 'function' && typeof MediaRecorder !== 'undefined',
      recognize: Boolean(getRecognition()),
    });
  }, []);

  useEffect(() => {
    setPhase('idle');
    setAudioUrl(null);
    setComparison(null);
    setMessage('');
    return clear;
  }, [sessionKey, clear]);

  const start = async (target: string, tone?: Tone, assess = false, pinyin?: string) => {
    if (!support?.record || controllerRef.current) return;
    clear();
    setAudioUrl(null);
    setComparison(null);
    setMessage('');
    setPhase('opening');
    const controller = new AbortController();
    const { signal } = controller;
    controllerRef.current = controller;

    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      });
    } catch (error) {
      if (signal.aborted) return;
      setMessage(error instanceof DOMException && error.name === 'NotAllowedError'
        ? 'Hãy cấp quyền dùng micro rồi thử lại.'
        : 'Không mở được micro. Hãy kiểm tra thiết bị thu âm.');
      setPhase('done');
      controllerRef.current = null;
      return;
    }
    const stopTracks = () => stream.getTracks().forEach((track) => track.stop());
    if (signal.aborted) {
      stopTracks();
      return;
    }

    let recorder: MediaRecorder;
    try {
      recorder = new MediaRecorder(stream);
      recorder.start();
    } catch {
      stopTracks();
      setMessage('Không khởi động được ghi âm trên trình duyệt này.');
      setPhase('done');
      controllerRef.current = null;
      return;
    }

    const chunks: Blob[] = [];
    const recorded = new Promise<Blob>((resolve) => {
      recorder.ondataavailable = ({ data }) => { if (data.size) chunks.push(data); };
      recorder.onstop = () => {
        stopTracks();
        resolve(new Blob(chunks, { type: recorder.mimeType || chunks[0]?.type }));
        void finish();
      };
      recorder.onerror = () => {
        stopTracks();
        resolve(new Blob());
        void finish();
      };
    });

    const Recognition = playbackOnly || tone || assess ? undefined : getRecognition();
    let recognition: Recognition | undefined;
    let receipt: Transcription = { transcript: '' };
    let settleRecognition!: () => void;
    const recognized = new Promise<Transcription>((resolve) => {
      settleRecognition = () => resolve(receipt);
    });
    let finished = false;
    let recognitionTimer: ReturnType<typeof setTimeout> | undefined;

    async function finish() {
      if (signal.aborted || finished) return;
      finished = true;
      clearTimeout(recordingTimer);
      finishRef.current = null;
      setPhase('processing');
      try {
        if (recorder.state !== 'inactive') recorder.stop();
        if (recognition) {
          recognitionTimer = setTimeout(() => {
            settleRecognition();
            recognition?.abort();
          }, 4_000);
          recognition.stop();
        } else {
          settleRecognition();
        }
        const original = await recorded;
        if (signal.aborted) return;
        if (!original.size) throw new Error('Bản thu trống. Hãy đọc lại.');
        audioRef.current = URL.createObjectURL(original);
        setAudioUrl(audioRef.current);

        if (tone) {
          const feedback = await describeRecordedTone(original, tone);
          if (!signal.aborted) setMessage(feedback);
        } else if (assess) {
          const feedback = await assessRecording(original, target, pinyin, signal);
          if (!signal.aborted) setMessage(feedback);
        } else if (Recognition) {
          const { transcript, confidence, error } = await recognized;
          if (signal.aborted) return;
          if (error || !normalizeChinese(transcript)) {
            setMessage(recognitionMessage(error));
          } else {
            setComparison({
              ...compareTranscript(target, transcript),
              transcript,
              uncertain: confidence === undefined || confidence < 0.8,
            });
          }
        } else {
          setMessage('Đã thu âm. Bạn có thể nghe lại và đối chiếu với giọng mẫu.');
        }
      } catch (error) {
        if (!signal.aborted) {
          setMessage(error instanceof Error && !(error instanceof DOMException)
            ? error.message
            : 'Chưa xử lý được bản thu. Hãy nghe lại hoặc thu lại.');
        }
      } finally {
        if (!signal.aborted) {
          clearTimeout(recognitionTimer);
          recognition?.abort();
          stopTracks();
          controllerRef.current = null;
          setPhase('done');
        }
      }
    }

    const recordingTimer = setTimeout(finish, (playbackOnly ? 300 : tone ? 8 : RECORDING_LIMIT_SECONDS) * 1000);
    signal.addEventListener('abort', () => {
      clearTimeout(recordingTimer);
      clearTimeout(recognitionTimer);
      if (recognition) {
        recognition.onend = null;
        recognition.onresult = null;
        recognition.onerror = null;
        recognition.abort();
      }
      settleRecognition();
      if (recorder.state !== 'inactive') recorder.stop();
      stopTracks();
    }, { once: true });
    finishRef.current = finish;
    setPhase('recording');

    if (Recognition) {
      try {
        recognition = new Recognition();
        recognition.lang = 'zh-CN';
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;
        recognition.onresult = ({ results }) => {
          const finals = Array.from(results).filter((result) => result.isFinal && result[0]);
          const scores = finals.map((result) => result[0].confidence);
          receipt = {
            transcript: finals.map((result) => result[0].transcript).join('').trim(),
            confidence: scores.length && scores.every((score) => score > 0) ? Math.min(...scores) : undefined,
          };
        };
        recognition.onerror = ({ error }) => { receipt = { transcript: '', error }; };
        recognition.onend = () => {
          clearTimeout(recognitionTimer);
          recognition = undefined;
          settleRecognition();
          void finish();
        };
        recognition.start();
      } catch {
        recognition = undefined;
        receipt = { transcript: '', error: 'not-allowed' };
        settleRecognition();
      }
    }
  };

  return {
    phase,
    support,
    message,
    comparison,
    audioUrl,
    start,
    finish: () => finishRef.current?.(),
  };
}
