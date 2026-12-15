'use client';

import Icon from '../ui/Icon';

type Question = {
  prompt: string;
  pinyin?: string;
  vi: string;
  options: [hanzi: string, pinyin?: string][];
  keys?: string[];
  answer: number;
};

export type ChoiceProgress = {
  selected: Record<number, number>;
  submitted: boolean;
};

export default function TextbookChoiceExercise({
  title, instructionZh, instructionVi, questions, showPinyin, showMeaning,
  progress = { selected: {}, submitted: false }, onChange, audioTrackLabel, playing, onPlay,
}: {
  title: string;
  instructionZh: string;
  instructionVi: string;
  questions: Question[];
  showPinyin: boolean;
  showMeaning: boolean;
  progress?: ChoiceProgress;
  onChange: (progress: ChoiceProgress) => void;
  audioTrackLabel?: string;
  playing?: boolean;
  onPlay?: () => void;
}) {
  const { selected, submitted } = progress;
  const answered = Object.keys(selected).length;
  const total = questions.length;
  const correct = questions.filter((q, i) => selected[i] === q.answer).length;

  return (
    <section className="tb-listening-check-box" aria-label={title}>
      <div className="tb-listening-check-head">
        <div>
          <span className="tb-red-square" aria-hidden="true" />
          <strong lang="zh-CN">{instructionZh}</strong>{' '}
          {showMeaning && <span className="tb-listening-check-vi">{instructionVi}</span>}
        </div>
        {audioTrackLabel && onPlay ? (
          <button
            type="button"
            className="tb-ex-status-pill"
            onClick={onPlay}
            aria-label={`${playing ? 'Tạm dừng' : 'Nghe lại'} ${audioTrackLabel}.mp3`}
          >
            {playing ? '⏸' : '🎧'} {audioTrackLabel}.mp3
          </button>
        ) : audioTrackLabel && !submitted && (
          <span className="tb-ex-status-pill">🎧 {audioTrackLabel}.mp3</span>
        )}
        {submitted && <span role="status" className="tb-ex-status-pill">Đúng {correct}/{total} câu</span>}
      </div>

      <div className="tb-listening-q-list">
        {questions.map((q, idx) => {
          const picked = selected[idx];
          const isOk = picked === q.answer;
          const keyFor = (i: number) => q.keys?.[i] ?? 'ABC'[i];
          return (
            <div key={idx} className="tb-listening-q-card" role="group" aria-label={`Câu ${idx + 1}`}>
              <div className="tb-listening-q-prompt">
                <strong lang="zh-CN">（{idx + 1}）{q.prompt}</strong>
                {showPinyin && q.pinyin && <span className="tb-ex-py">{q.pinyin}</span>}
                {showMeaning && <span className="tb-ex-vi">{q.vi}</span>}
              </div>
              <div className="tb-ex-choice-row">
                {q.options.map(([zh, py], i) => {
                  const isPicked = picked === i;
                  const result = submitted && isPicked ? (isOk ? ' is-correct' : ' is-wrong') : '';
                  return (
                    <button
                      key={i}
                      type="button"
                      className={`tb-ex-choice-btn${isPicked ? ' is-picked' : ''}${result}`}
                      aria-pressed={isPicked}
                      disabled={submitted}
                      onClick={() => onChange({ selected: { ...selected, [idx]: i }, submitted: false })}
                    >
                      <span className="tb-ex-opt-key">{keyFor(i)}</span>
                      <span lang="zh-CN">{zh}</span>
                      {showPinyin && py && <small className="tb-ex-opt-py">{py}</small>}
                    </button>
                  );
                })}
              </div>
              {submitted && (
                <p className={`tb-ex-feedback ${isOk ? 'is-ok' : 'is-err'}`}>
                  {isOk ? '✓ Chính xác!' : '✗ Chưa đúng.'}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="tb-ex-actions">
        {!submitted ? (
          <button
            type="button"
            className="lx-button lx-button-sm"
            disabled={answered < total}
            onClick={() => onChange({ selected, submitted: true })}
          >
            <Icon name="check" size={14} />
            Kiểm tra đáp án {audioTrackLabel ? 'nghe' : 'đọc'} ({answered}/{total})
          </button>
        ) : (
          <button
            type="button"
            className="lx-button lx-button-ghost lx-button-sm"
            onClick={() => onChange({ selected: {}, submitted: false })}
          >
            Làm lại
          </button>
        )}
      </div>
    </section>
  );
}
