'use client';

import { useMemo, useState } from 'react';

import type { SpeakingSentence, ToneItem } from '../../data/practiceData';
import { toRuby } from '../../lib/chineseText';
import { describeComparison, getToneTargets } from '../../lib/pronunciation';
import { usePronunciationRecording } from '../../lib/usePronunciationRecording';
import { useChineseSpeech } from '../../lib/useChineseSpeech';
import Icon from '../ui/Icon';
import { ToneExercise, toneExerciseHint } from './ToneExercise';
import VoiceNotice from './VoiceNotice';

export default function SpeakingPractice({
  topic,
  sentences,
  tones,
  passageMode = false,
}: {
  topic: string;
  sentences: SpeakingSentence[];
  tones: ToneItem[];
  passageMode?: boolean;
}) {
  const speech = useChineseSpeech();
  const { stop } = speech;

  const [index, setIndex] = useState(passageMode ? -1 : 0);
  const [slow, setSlow] = useState(false);
  const [toneIndex, setToneIndex] = useState<number | null>(null);
  const whole = index === -1;
  const paragraph = useMemo(() => ({
    id: 'whole',
    hanzi: sentences.map(s => s.hanzi).join(''),
    syllables: sentences.map(s => s.syllables).join(' '),
    meaning: sentences.map(s => s.meaning).join(' ').trim(),
    tip: '',
  }), [sentences]);
  const sentence = whole ? paragraph : sentences[index];
  const tokens = useMemo(() => toRuby(sentence.hanzi, sentence.syllables), [sentence]);
  const toneTargets = useMemo(() => whole ? [] : getToneTargets(sentence.hanzi, sentence.syllables), [sentence, whole]);
  const toneTarget = toneIndex === null ? undefined : toneTargets[toneIndex];
  const mic = usePronunciationRecording(`${sentence.id}:${toneIndex}`, whole);
  const { phase, comparison, audioUrl, message, support } = mic;
  const modelText = toneTarget?.hanzi ?? sentence.hanzi;
  const modelPinyin = toneTarget?.pinyin ?? sentence.syllables;
  const modelKey = `model:${sentence.id}:${toneIndex}`;
  const recording = phase === 'recording';
  const busy = recording || phase === 'opening' || phase === 'processing';
  const micLabel = recording ? 'Đang thu âm. Bấm để dừng'
    : phase === 'opening' ? 'Đang mở micro…'
    : phase === 'processing' ? 'Đang xử lý bản thu…'
    : phase === 'idle' ? 'Bấm để nói' : 'Bấm để thu lại';

  function selectSentence(next: number) {
    stop();
    setToneIndex(null);
    setIndex(next);
  }

  function handleMic() {
    if (recording) return mic.finish();
    stop();
    void mic.start(modelText, toneTarget?.tone, !toneTarget && !whole, modelPinyin);
  }

  return (
    <div className="lx-row lx-row-practice">
      <div className="lx-stack">
        <article className="lx-card lx-speak-card">
          <div className="lx-card-head">
            <p className="lx-recent-crumb">{topic}</p>
            {passageMode && (
              <button type="button" className="lx-button lx-button-ghost lx-button-sm"
                disabled={busy} onClick={() => selectSentence(whole ? 0 : -1)}>
                {whole ? 'Luyện từng câu' : 'Đọc cả đoạn'}
              </button>
            )}
            {!whole && <div className="lx-pager">
              <button
                type="button"
                className="lx-icon-button"
                onClick={() => selectSentence(index - 1)}
                disabled={busy || index === 0}
                aria-label="Câu trước"
              >
                <Icon name="chevron-left" size={18} />
              </button>
              <span className="lx-card-meta">
                Câu {index + 1} / {sentences.length}
              </span>
              <button
                type="button"
                className="lx-icon-button"
                onClick={() => selectSentence(index + 1)}
                disabled={busy || index === sentences.length - 1}
                aria-label="Câu tiếp theo"
              >
                <Icon name="chevron-right" size={18} />
              </button>
            </div>}
          </div>

          <p className="lx-ruby" lang="zh-CN">
            <span className="lx-sr-only">{sentence.hanzi}</span>
            {tokens.map((token, i) =>
              token.index < 0 ? (
                <span key={i} className="lx-ruby-punct" aria-hidden="true">
                  {token.char}
                </span>
              ) : (
                <ruby
                  key={i}
                  aria-hidden="true"
                  className={comparison && !comparison.uncertain && !comparison.hits[token.index] ? 'is-miss' : undefined}
                >
                  {token.char}
                  <rt>{token.pinyin}</rt>
                </ruby>
              ),
            )}
          </p>
          {sentence.meaning && <p className="lx-speak-meaning">{sentence.meaning}</p>}

          <ToneExercise targets={toneTargets} selected={toneIndex} disabled={busy} onSelect={(next) => {
            stop();
            setToneIndex(next);
          }} />

          <div className="lx-speak-actions">
            <button
              type="button"
              className="lx-button lx-button-soft"
              onClick={() =>
                speech.activeKey === modelKey
                  ? stop()
                  : speech.speak(whole ? sentences.map(s => ({ text: s.hanzi, pinyin: s.syllables })) : modelText,
                    { key: modelKey, rate: slow ? 0.6 : 0.9, pinyin: modelPinyin })
              }
              disabled={!speech.supported || busy}
            >
              <Icon name={speech.activeKey === modelKey ? 'stop' : 'volume'} size={15} />
              {speech.activeKey === modelKey ? 'Dừng nghe' : whole ? 'Nghe cả đoạn' : toneTarget ? 'Nghe âm tiết' : 'Nghe mẫu'}
            </button>
            <label className="lx-check">
              <input type="checkbox" checked={slow} onChange={(e) => setSlow(e.target.checked)} />
              Đọc chậm
            </label>
          </div>

          <VoiceNotice speech={speech} />

          <div className="lx-mic-wrap">
            <button
              type="button"
              className={`lx-mic${recording ? ' is-recording' : ''}`}
              onClick={handleMic}
              disabled={!support?.record || (busy && !recording)}
              aria-label={micLabel}
            >
              <Icon name={recording ? 'stop' : 'mic'} size={28} />
            </button>
            <p className="lx-mic-label" aria-live="polite">
              {micLabel}
            </p>
          </div>

          <p className="lx-notice" role="note">
            {support?.record === false
              ? 'Micro cần quyền truy cập và trang HTTPS hoặc localhost.'
              : whole
                ? 'Thu tối đa 5 phút và nghe lại trên thiết bị này. Chọn từng câu để nhận phản hồi phát âm.'
              : toneTarget
                ? toneExerciseHint(toneTarget)
                : 'Mô hình chấm phát âm trên thiết bị. Lần đầu cần tải dữ liệu khoảng 76 MB.'}
          </p>

          {message && <p className="lx-notice" role="status">{message}</p>}

          {comparison && (
            <div className="lx-notice" role="status">
              <p>Máy nghe được <strong lang="zh-CN">{comparison.transcript}</strong></p>
              <p>{describeComparison(comparison)}</p>
            </div>
          )}

          {audioUrl && (
            <div className="lx-playback">
              <span className="lx-card-meta">Giọng của bạn</span>
              <audio controls src={audioUrl} />
            </div>
          )}

          {phase === 'done' && !whole && index < sentences.length - 1 && (
            <button type="button" className="lx-button lx-speak-next" onClick={() => selectSentence(index + 1)}>
              Câu tiếp theo
              <Icon name="arrow-right" size={15} />
            </button>
          )}
        </article>

        {sentence.tip && <section className="lx-card lx-tip">
          <span className="lx-tip-icon" aria-hidden="true">
            <Icon name="bulb" size={18} />
          </span>
          <div>
            <h2 className="lx-card-title">Mẹo phát âm</h2>
            <p>{sentence.tip}</p>
          </div>
        </section>}
      </div>

      <aside className="lx-stack">
        <section className="lx-card lx-side-card">
          <h2 className="lx-card-title">Các câu trong bài</h2>
          <ol className="lx-sentence-list">
            {sentences.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  className={`lx-sentence-item${i === index || (whole && speech.activeKey === modelKey && i === speech.activeIndex) ? ' is-current' : ''}`}
                  disabled={busy}
                  onClick={() => selectSentence(i)}
                  aria-current={i === index ? 'true' : undefined}
                >
                  <span className="lx-sentence-hanzi" lang="zh-CN">
                    {s.hanzi}
                  </span>
                  {s.meaning && <span className="lx-sentence-vi">{s.meaning}</span>}
                </button>
              </li>
            ))}
          </ol>
        </section>

        {tones.length > 0 && <section className="lx-card lx-side-card">
          <h2 className="lx-card-title">Bốn thanh điệu</h2>
          <p className="lx-card-meta">Bấm vào từng thanh để nghe.</p>
          <ul className="lx-tones">
            {tones.map((t) => (
              <li key={t.tone}>
                <button
                  type="button"
                  className={`lx-tone${speech.activeKey === `tone:${t.tone}` ? ' is-active' : ''}`}
                  onClick={() => speech.speak(t.hanzi, { key: `tone:${t.tone}`, rate: 0.7 })}
                  disabled={!speech.supported || busy}
                >
                  <svg viewBox="0 0 40 30" width="40" height="30" aria-hidden="true">
                    <path d={t.contour} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
                  </svg>
                  <span className="lx-tone-mark">
                    {t.mark} <span lang="zh-CN">{t.hanzi}</span>
                  </span>
                  <span className="lx-tone-meaning">
                    Thanh {t.tone} · {t.hint}
                    <br />
                    {t.meaning}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>}
      </aside>
    </div>
  );
}
