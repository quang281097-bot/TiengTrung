'use client';

import AnswerHint from './AnswerHint';
import { useEffect, useRef, useState } from 'react';

import type { Hsk1WorkbookFullLessonData } from '../../data/hsk1WorkbookFullTypes';
import type { useChineseSpeech } from '../../lib/useChineseSpeech';
import Icon from '../ui/Icon';
import Hsk1ImageCrop from './Hsk1ImageCrop';
import SpeakButton from './SpeakButton';

function Hsk1WbAudioBar({
  src,
  trackLabel,
  titleVi,
}: {
  src: string;
  trackLabel: string;
  titleVi: string;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [rate, setRate] = useState(1);

  const changeRate = (next: number) => {
    setRate(next);
    if (audioRef.current) audioRef.current.playbackRate = next;
  };

  return (
    <div className="tb-wb-audio-bar">
      <div className="tb-wb-audio-meta">
        <span className="tb-wb-audio-badge">
          <Icon name="volume" size={14} />
          Audio gốc {trackLabel}
        </span>
        <strong>{titleVi}</strong>
        <div className="tb-wb-audio-rates" role="group" aria-label="Tốc độ phát">
          {[0.75, 1, 1.25].map((r) => (
            <button
              key={r}
              type="button"
              className={`tb-wb-rate-btn${rate === r ? ' is-active' : ''}`}
              onClick={() => changeRate(r)}
            >
              {r}x
            </button>
          ))}
        </div>
      </div>
      <audio
        ref={audioRef}
        controls
        preload="metadata"
        src={src}
        className="tb-wb-audio-el"
        onLoadedMetadata={() => {
          if (audioRef.current) audioRef.current.playbackRate = rate;
        }}
      />
    </div>
  );
}

export default function Hsk1WorkbookFullWidget({
  data,
  showPinyin,
  showMeaning,
  speech,
}: {
  data: Hsk1WorkbookFullLessonData;
  showPinyin: boolean;
  showMeaning: boolean;
  speech: ReturnType<typeof useChineseSpeech>;
}) {
  const { classroomAudio, classroomBlocks, listeningAudio, listening, reading } = data;

  const [pairPicks, setPairPicks] = useState<Record<string, 'A' | 'B'>>({});
  const [pairSubmitted, setPairSubmitted] = useState(false);

  const [listenPicks, setListenPicks] = useState<Record<number, string>>({});
  const [listenSubmitted, setListenSubmitted] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);

  const [readPicks, setReadPicks] = useState<Record<number, string>>({});
  const [readSubmitted, setReadSubmitted] = useState(false);

  useEffect(() => {
    setPairPicks({});
    setPairSubmitted(false);
    setListenPicks({});
    setListenSubmitted(false);
    setShowTranscript(false);
    setReadPicks({});
    setReadSubmitted(false);
  }, [data.lessonNumber]);

  const listenTotal =
    listening.part1.length +
    listening.part2.length +
    listening.part3.length +
    listening.part4.length;
  const listenCorrect = listenSubmitted
    ? listening.part1.filter((q) => listenPicks[q.num] === q.correctKey).length +
      listening.part2.filter((q) => listenPicks[q.num] === q.correctKey).length +
      listening.part3.filter((q) => listenPicks[q.num] === q.correctKey).length +
      listening.part4.filter((q) => listenPicks[q.num] === q.correctKey).length
    : 0;

  const readTotal =
    reading.part1.length + reading.part2.length + reading.part3.length + reading.part4.length;
  const readCorrect = readSubmitted
    ? reading.part1.filter((q) => readPicks[q.num] === q.correctKey).length +
      reading.part2.filter((q) => readPicks[q.num] === q.correctKey).length +
      reading.part3.filter((q) => readPicks[q.num] === q.correctKey).length +
      reading.part4.filter((q) => readPicks[q.num] === q.correctKey).length
    : 0;

  return (
    <section
      className="tb-wb-wrapper"
      aria-label={`Sách bài tập HSK 1 Bài ${data.lessonNumber}`}
    >
      <div className="tb-wb-hero">
        <span className="tb-section-kicker">
          Sách bài tập chuẩn · 新HSK教程 1 学练手册 (Trang {data.pageRange})
        </span>
        <h3 className="tb-vocab-slide-title">
          Sách bài tập Bài {data.lessonNumber}: <span lang="zh-CN">{data.titleZh}</span> ({data.titleEn})
        </h3>
        <p className="tb-vocab-slide-desc">
          Trọn bộ bài tập từ sách bài tập chuẩn gồm phần <strong>小语讲堂</strong> (Ngữ âm / Chữ Hán / Nghe đọc luyện) và{' '}
          <strong>模拟测练</strong> ({listenTotal + readTotal} câu luyện thi mô phỏng HSK 1: Nghe + Đọc) kèm audio phòng thu gốc và chấm điểm tự động.
        </p>
      </div>

      {/* ===================================================================== */}
      {/* PHẦN A: 小语讲堂                                                       */}
      {/* ===================================================================== */}
      <div className="tb-wb-part">
        <div className="tb-section-ribbon-row">
          <div className="tb-section-ribbon">
            <span className="tb-ribbon-zh" lang="zh-CN">小语讲堂</span>
            <span className="tb-ribbon-en">Xiaoyu&apos;s Classroom · Ngữ âm, Chữ Hán &amp; Luyện đọc</span>
          </div>
        </div>

        {classroomAudio.map((aud) => (
          <Hsk1WbAudioBar
            key={aud.trackLabel}
            src={aud.src}
            trackLabel={aud.trackLabel}
            titleVi={aud.titleVi}
          />
        ))}

        {classroomBlocks.map((block) => (
          <article key={block.id} className="tb-wb-card">
            <header className="tb-wb-card-head">
              <span className="tb-grammar-num">{block.badge}</span>
              <div>
                <h4>
                  <strong lang="zh-CN">{block.titleZh}</strong> <span>{block.titleEn}</span>
                </h4>
                {showMeaning && <p className="tb-ex-vi">{block.titleVi}</p>}
              </div>
            </header>

            <p className="tb-wb-desc-zh" lang="zh-CN">{block.descZh}</p>
            {showMeaning && <p className="tb-ex-vi">{block.descVi}</p>}

            {block.tableRows && block.tableRows.length > 0 && (
              <div className="tb-wb-table-wrap">
                <table className="tb-wb-table">
                  <thead>
                    <tr>
                      <th>{block.tableHeaders?.[0] ?? '词语 / 例字'}</th>
                      <th>{block.tableHeaders?.[1] ?? '拼音 / 说明'}</th>
                      <th>Nghe</th>
                    </tr>
                  </thead>
                  <tbody>
                    {block.tableRows.map((row, idx) => (
                      <tr key={idx}>
                        <td>
                          <strong lang="zh-CN" style={{ fontSize: 16 }}>{row.col1Zh}</strong>
                          {!block.answerColumn && showMeaning && row.meaningVi && (
                            <small className="tb-wb-meaning-inline"> ({row.meaningVi})</small>
                          )}
                        </td>
                        <td>
                          {block.answerColumn ? (
                            <AnswerHint>
                              {row.col2Text}
                              {showMeaning && row.meaningVi && <div className="tb-wb-meaning-inline">{row.meaningVi}</div>}
                            </AnswerHint>
                          ) : row.col2Text}
                        </td>
                        <td>
                          <SpeakButton
                            speech={speech}
                            text={row.speakText}
                            speakKey={`hsk1wb-${data.lessonNumber}-${block.id}-row-${idx}`}
                            label={`Nghe ${row.col1Zh}`}
                            small
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {block.drills && block.drills.length > 0 && (
              <>
                {block.drillTitleZh && (
                  <p className="tb-ex-instruction" style={{ marginTop: 12 }}>
                    <span className="tb-red-square" aria-hidden="true" />
                    <strong lang="zh-CN">{block.drillTitleZh}</strong>{' '}
                    {showMeaning && block.drillTitleVi && <span>{block.drillTitleVi}</span>}
                  </p>
                )}
                <div className="tb-wb-chip-row" style={{ marginTop: 8 }}>
                  {block.drills.map((d, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className="tb-wb-sound-chip"
                      onClick={() =>
                        speech.speak(d.speakText, {
                          key: `hsk1wb-${data.lessonNumber}-${block.id}-d-${idx}`,
                          pinyin: d.pinyin,
                        })
                      }
                    >
                      <span lang="zh-CN">{d.display}</span>
                      {showPinyin && d.pinyin && <small style={{ fontWeight: 500 }}>{d.pinyin}</small>}
                      {showMeaning && d.meaningVi && (
                        <small style={{ color: '#64748b', fontWeight: 400 }}>({d.meaningVi})</small>
                      )}
                      <Icon name="volume" size={12} />
                    </button>
                  ))}
                </div>
              </>
            )}

            {block.pictures && block.pictures.length > 0 && (
              <div className="tb-wb-pic-grid-4" style={{ marginTop: 12 }}>
                {block.pictures.map((card) => (
                  <button
                    key={card.id}
                    type="button"
                    className="tb-wb-pic-card"
                    onClick={() =>
                      speech.speak(card.hanzi, { key: card.id, pinyin: card.pinyin })
                    }
                  >
                    <div className="tb-wb-pic-thumb">
                      <Hsk1ImageCrop className="tb-ex-crop" crop={card.crop} />
                    </div>
                    <div className="tb-wb-pic-caption">
                      {showPinyin && <span className="tb-ex-py">{card.pinyin}</span>}
                      <strong lang="zh-CN">{card.hanzi}</strong>
                      {showMeaning && <small>{card.meaningVi}</small>}
                    </div>
                  </button>
                ))}
              </div>
            )}

            {block.listenPairs && block.listenPairs.length > 0 && (
              <div style={{ marginTop: 14 }}>
                <p className="tb-ex-instruction">
                  <span className="tb-red-square" aria-hidden="true" />
                  <strong lang="zh-CN">{block.listenPairsTitleZh ?? '听录音，选择听到的音节并大声朗读。'}</strong>{' '}
                  {showMeaning && (
                    <span>{block.listenPairsTitleVi ?? 'Nghe và chọn âm tiết nghe được:'}</span>
                  )}
                </p>
                <div className="tb-wb-dictation-grid-4">
                  {block.listenPairs.map((pair) => {
                    const picked = pairPicks[pair.id];
                    const isCorrect = pairSubmitted && picked === pair.correctOption;
                    const isWrong = pairSubmitted && picked !== pair.correctOption;
                    return (
                      <div
                        key={pair.id}
                        className={`tb-wb-dict-cell${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`}
                      >
                        <div className="tb-wb-dict-top">
                          <span className="tb-wb-dict-idx">{pair.numLabel}</span>
                          <SpeakButton
                            speech={speech}
                            text={pair.speakText}
                            pinyin={pair.speakPinyin}
                            speakKey={`hsk1wb-pair-${pair.id}`}
                            label={`Nghe câu ${pair.numLabel}`}
                            small
                          />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                          {(['A', 'B'] as const).map((side) => {
                            const label = side === 'A' ? pair.optionA : pair.optionB;
                            return (
                              <button
                                key={side}
                                type="button"
                                disabled={pairSubmitted}
                                className={`tb-wb-tone-btn${picked === side ? ' is-picked' : ''}${
                                  isCorrect && pair.correctOption === side ? ' is-right' : ''
                                }`}
                                onClick={() => setPairPicks((prev) => ({ ...prev, [pair.id]: side }))}
                              >
                                {label}
                              </button>
                            );
                          })}
                        </div>
                        <AnswerHint key={pairSubmitted ? 'review' : 'practice'}>{pair.correctOption} · {pair.correctOption === 'A' ? pair.optionA : pair.optionB}</AnswerHint>
                      </div>
                    );
                  })}
                </div>
                <div className="tb-ex-actions">
                  {!pairSubmitted ? (
                    <button type="button" className="lx-button" onClick={() => setPairSubmitted(true)}>
                      <Icon name="check" size={15} />
                      Kiểm tra chọn âm tiết
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="lx-button lx-button-ghost"
                      onClick={() => {
                        setPairPicks({});
                        setPairSubmitted(false);
                      }}
                    >
                      Làm lại
                    </button>
                  )}
                </div>
              </div>
            )}
          </article>
        ))}
      </div>

      {/* ===================================================================== */}
      {/* PHẦN B: 模拟测练 · 一、听力 (Câu 1–10)                                 */}
      {/* ===================================================================== */}
      <div className="tb-wb-part">
        <div className="tb-section-ribbon-row">
          <div className="tb-section-ribbon">
            <span className="tb-ribbon-zh" lang="zh-CN">模拟测练 · 一、听力</span>
            <span className="tb-ribbon-en">Simulated Practice · Listening (Câu 1–10 · Track {listeningAudio.trackLabel})</span>
          </div>
          {listenSubmitted && (
            <span className="tb-ex-status-pill">
              Nghe: {listenCorrect}/{listenTotal} đúng
            </span>
          )}
        </div>

        <Hsk1WbAudioBar
          src={listeningAudio.src}
          trackLabel={listeningAudio.trackLabel}
          titleVi={listeningAudio.titleVi}
        />

        {/* Listening Part I: Q1–3 */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">I</span>
            <div>
              <h4>
                <strong lang="zh-CN">第一部分 · 第1—3题：听短语/句子，选择正确图片。</strong>{' '}
                <span>Listen and choose A / B / C</span>
              </h4>
            </div>
          </header>

          <div className="tb-wb-hsk-q-list">
            {listening.part1.map((q) => {
              const picked = listenPicks[q.num];
              const isCorrect = listenSubmitted && picked === q.correctKey;
              const isWrong = listenSubmitted && picked !== q.correctKey;
              return (
                <div
                  key={q.num}
                  className={`tb-wb-hsk-q-card${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`}
                >
                  <div className="tb-wb-dict-top" style={{ marginBottom: 8 }}>
                    <span className="tb-wb-dict-idx">{q.num}</span>
                    <strong style={{ fontSize: 13.5 }}>Câu {q.num} · Chọn hình A, B hoặc C</strong>
                    <SpeakButton
                      speech={speech}
                      text={q.transcriptZh}
                      pinyin={q.transcriptPinyin}
                      speakKey={`hsk1wb-l${data.lessonNumber}-q${q.num}`}
                      label={`Nghe câu ${q.num}`}
                      small
                    />
                  </div>
                  <div className="tb-wb-pic-choice-3">
                    {q.options.map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        disabled={listenSubmitted}
                        className={`tb-wb-pic-choice-btn${picked === opt.key ? ' is-picked' : ''}${
                          isCorrect && q.correctKey === opt.key ? ' is-right' : ''
                        }`}
                        onClick={() => setListenPicks((prev) => ({ ...prev, [q.num]: opt.key }))}
                      >
                        <div className="tb-wb-pic-thumb">
                          <Hsk1ImageCrop className="tb-ex-crop" crop={opt.crop} />
                        </div>
                        <span className="tb-wb-pic-choice-letter">{opt.key}</span>
                      </button>
                    ))}
                  </div>
                  <AnswerHint key={listenSubmitted ? 'review' : 'practice'}><strong>{q.correctKey}</strong></AnswerHint>
                  {showTranscript && (
                    <div className="tb-wb-transcript-box">
                      <p lang="zh-CN" style={{ margin: 0 }}>
                        {q.transcriptZh}
                      </p>
                      {showPinyin && <p className="tb-ex-py" style={{ margin: '2px 0 0' }}>{q.transcriptPinyin}</p>}
                      {showMeaning && <p className="tb-ex-vi" style={{ margin: '2px 0 0' }}>{q.transcriptVi}</p>}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </article>

        {/* Listening Part II: Q4–5 */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">II</span>
            <div>
              <h4>
                <strong lang="zh-CN">第二部分 · 第4—5题：听问题，选择正确回答。</strong>{' '}
                <span>Listen to each question and choose A / B / C</span>
              </h4>
            </div>
          </header>

          <div className="tb-wb-hsk-q-list">
            {listening.part2.map((q) => {
              const picked = listenPicks[q.num];
              const isCorrect = listenSubmitted && picked === q.correctKey;
              const isWrong = listenSubmitted && picked !== q.correctKey;
              return (
                <div
                  key={q.num}
                  className={`tb-wb-hsk-q-card${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`}
                >
                  <div className="tb-wb-dict-top" style={{ marginBottom: 8 }}>
                    <span className="tb-wb-dict-idx">{q.num}</span>
                    <strong style={{ fontSize: 13.5 }}>Câu {q.num} · Nghe câu hỏi và chọn câu trả lời đúng</strong>
                    <SpeakButton
                      speech={speech}
                      text={q.promptZh}
                      pinyin={q.promptPinyin}
                      speakKey={`hsk1wb-l${data.lessonNumber}-q${q.num}`}
                      label={`Nghe câu ${q.num}`}
                      small
                    />
                  </div>
                  <div className="tb-wb-mcq-3">
                    {q.options.map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        disabled={listenSubmitted}
                        className={`tb-wb-mcq-btn${picked === opt.key ? ' is-picked' : ''}${
                          isCorrect && q.correctKey === opt.key ? ' is-right' : ''
                        }`}
                        onClick={() => setListenPicks((prev) => ({ ...prev, [q.num]: opt.key }))}
                      >
                        <span className="tb-wb-mcq-key">{opt.key}</span>
                        <span>
                          <strong lang="zh-CN">{opt.zh}</strong>
                          {showPinyin && <small className="tb-ex-py" style={{ display: 'block' }}>{opt.pinyin}</small>}
                          {showMeaning && <small className="tb-ex-vi" style={{ display: 'block' }}>{opt.vi}</small>}
                        </span>
                      </button>
                    ))}
                  </div>
                  <AnswerHint key={listenSubmitted ? 'review' : 'practice'}><strong>{q.correctKey}</strong></AnswerHint>
                  {showTranscript && (
                    <div className="tb-wb-transcript-box">
                      <p lang="zh-CN" style={{ margin: 0 }}>
                        <strong>Câu hỏi:</strong> {q.promptZh} {showPinyin && <span className="tb-ex-py">{q.promptPinyin}</span>}
                      </p>
                      {showMeaning && <p className="tb-ex-vi" style={{ margin: '2px 0 0' }}>{q.promptVi}</p>}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </article>

        {/* Listening Part III: Q6–8 */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">III</span>
            <div>
              <h4>
                <strong lang="zh-CN">第三部分 · 第6—8题：听对话，选择最匹配的图片。</strong>{' '}
                <span>Listen to each dialogue and choose A / B / C / D</span>
              </h4>
            </div>
          </header>

          <div className="tb-wb-pic-grid-4" style={{ marginBottom: 14 }}>
            {listening.part3Pictures.map((pic) => (
              <div key={pic.key} className="tb-wb-shared-pic-card">
                <span className="tb-wb-shared-pic-badge">{pic.key}</span>
                <div className="tb-wb-pic-thumb">
                  <Hsk1ImageCrop className="tb-ex-crop" crop={pic.crop} />
                </div>
              </div>
            ))}
          </div>

          <div className="tb-wb-match-rows">
            {listening.part3.map((q) => {
              const picked = listenPicks[q.num];
              const isCorrect = listenSubmitted && picked === q.correctKey;
              const isWrong = listenSubmitted && picked !== q.correctKey;
              return (
                <div
                  key={q.num}
                  className={`tb-wb-match-row${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`}
                >
                  <div className="tb-wb-match-row-head">
                    <span className="tb-wb-dict-idx">{q.num}</span>
                    <strong>Câu {q.num}</strong>
                    <SpeakButton
                      speech={speech}
                      text={q.lines.map((l) => l.zh).join(' ')}
                      speakKey={`hsk1wb-l${data.lessonNumber}-q${q.num}`}
                      label={`Nghe câu ${q.num}`}
                      small
                    />
                    <div className="tb-wb-letter-btns">
                      {(['A', 'B', 'C', 'D'] as const).map((k) => (
                        <button
                          key={k}
                          type="button"
                          disabled={listenSubmitted}
                          className={`tb-wb-ex5-num-btn${picked === k ? ' is-picked' : ''}${
                            isCorrect && q.correctKey === k ? ' is-right' : ''
                          }`}
                          onClick={() => setListenPicks((prev) => ({ ...prev, [q.num]: k }))}
                        >
                          {k}
                        </button>
                      ))}
                    </div>
                  </div>
                  <AnswerHint key={listenSubmitted ? 'review' : 'practice'}><strong>{q.correctKey}</strong></AnswerHint>
                  {showTranscript && (
                    <div className="tb-wb-transcript-box">
                      {q.lines.map((l, idx) => (
                        <p key={idx} style={{ margin: '2px 0' }} lang="zh-CN">
                          <strong>{l.speaker}:</strong> {l.zh}{' '}
                          {showPinyin && <span className="tb-ex-py">{l.pinyin}</span>}
                          {showMeaning && <span className="tb-ex-vi"> — {l.vi}</span>}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </article>

        {/* Listening Part IV: Q9–10 */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">IV</span>
            <div>
              <h4>
                <strong lang="zh-CN">第四部分 · 第9—10题：听句子和问题，选择正确答案。</strong>{' '}
                <span>Listen to sentence &amp; question, choose A / B / C</span>
              </h4>
            </div>
          </header>

          <div className="tb-wb-hsk-q-list">
            {listening.part4.map((q) => {
              const picked = listenPicks[q.num];
              const isCorrect = listenSubmitted && picked === q.correctKey;
              const isWrong = listenSubmitted && picked !== q.correctKey;
              return (
                <div
                  key={q.num}
                  className={`tb-wb-hsk-q-card${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`}
                >
                  <div className="tb-wb-dict-top" style={{ marginBottom: 8 }}>
                    <span className="tb-wb-dict-idx">{q.num}</span>
                    <strong style={{ fontSize: 13.5 }}>Câu {q.num} · Nghe câu nói &amp; câu hỏi</strong>
                    <SpeakButton
                      speech={speech}
                      text={`${q.promptZh} ${q.questionZh ?? ''}`}
                      speakKey={`hsk1wb-l${data.lessonNumber}-q${q.num}`}
                      label={`Nghe câu ${q.num}`}
                      small
                    />
                  </div>
                  <div className="tb-wb-mcq-3">
                    {q.options.map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        disabled={listenSubmitted}
                        className={`tb-wb-mcq-btn${picked === opt.key ? ' is-picked' : ''}${
                          isCorrect && q.correctKey === opt.key ? ' is-right' : ''
                        }`}
                        onClick={() => setListenPicks((prev) => ({ ...prev, [q.num]: opt.key }))}
                      >
                        <span className="tb-wb-mcq-key">{opt.key}</span>
                        <span>
                          <strong lang="zh-CN">{opt.zh}</strong>
                          {showPinyin && <small className="tb-ex-py" style={{ display: 'block' }}>{opt.pinyin}</small>}
                          {showMeaning && <small className="tb-ex-vi" style={{ display: 'block' }}>{opt.vi}</small>}
                        </span>
                      </button>
                    ))}
                  </div>
                  <AnswerHint key={listenSubmitted ? 'review' : 'practice'}><strong>{q.correctKey}</strong></AnswerHint>
                  {showTranscript && (
                    <div className="tb-wb-transcript-box">
                      <p lang="zh-CN" style={{ margin: 0 }}>
                        {q.promptZh} {showPinyin && <span className="tb-ex-py">{q.promptPinyin}</span>}
                      </p>
                      {showMeaning && <p className="tb-ex-vi" style={{ margin: '2px 0' }}>{q.promptVi}</p>}
                      {q.questionZh && (
                        <p lang="zh-CN" style={{ margin: '4px 0 0', fontWeight: 700 }}>
                          问: {q.questionZh} {showMeaning && <span className="tb-ex-vi">({q.questionVi})</span>}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="tb-ex-actions">
            {!listenSubmitted ? (
              <button type="button" className="lx-button" onClick={() => setListenSubmitted(true)}>
                <Icon name="check" size={15} />
                Kiểm tra phần Nghe (Câu 1–10)
              </button>
            ) : (
              <button
                type="button"
                className="lx-button lx-button-ghost"
                onClick={() => {
                  setListenPicks({});
                  setListenSubmitted(false);
                  setShowTranscript(false);
                }}
              >
                Làm lại phần Nghe
              </button>
            )}
            <button
              type="button"
              className="lx-button lx-button-ghost"
              onClick={() => setShowTranscript((v) => !v)}
            >
              {showTranscript ? 'Ẩn kịch bản nghe' : 'Xem kịch bản nghe (Transcript)'}
            </button>
          </div>
        </article>
      </div>

      {/* ===================================================================== */}
      {/* PHẦN B: 模拟测练 · 二、阅读 (Câu 11–20)                                */}
      {/* ===================================================================== */}
      <div className="tb-wb-part">
        <div className="tb-section-ribbon-row">
          <div className="tb-section-ribbon">
            <span className="tb-ribbon-zh" lang="zh-CN">模拟测练 · 二、阅读</span>
            <span className="tb-ribbon-en">Simulated Practice · Reading (Câu 11–20)</span>
          </div>
          {readSubmitted && (
            <span className="tb-ex-status-pill">
              Đọc: {readCorrect}/{readTotal} đúng
            </span>
          )}
        </div>

        {/* Reading Part I: Q11–13 */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">I</span>
            <div>
              <h4>
                <strong lang="zh-CN">第一部分 · 第11—13题：选择与句子最匹配的图片。</strong>{' '}
                <span>Match each sentence to picture A / B / C / D</span>
              </h4>
            </div>
          </header>

          <div className="tb-wb-pic-grid-4" style={{ marginBottom: 14 }}>
            {reading.part1Pictures.map((pic) => (
              <div key={pic.key} className="tb-wb-shared-pic-card">
                <span className="tb-wb-shared-pic-badge">{pic.key}</span>
                <div className="tb-wb-pic-thumb">
                  <Hsk1ImageCrop className="tb-ex-crop" crop={pic.crop} />
                </div>
              </div>
            ))}
          </div>

          <div className="tb-wb-match-rows">
            {reading.part1.map((q) => {
              const picked = readPicks[q.num];
              const isCorrect = readSubmitted && picked === q.correctKey;
              const isWrong = readSubmitted && picked !== q.correctKey;
              return (
                <div
                  key={q.num}
                  className={`tb-wb-match-row${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`}
                >
                  <div className="tb-wb-match-row-head">
                    <span className="tb-wb-dict-idx">{q.num}</span>
                    <div style={{ flex: 1 }}>
                      <strong lang="zh-CN" style={{ fontSize: 15 }}>{q.sentenceZh}</strong>
                      {showPinyin && <div className="tb-ex-py">{q.sentencePinyin}</div>}
                      {showMeaning && <div className="tb-ex-vi">{q.sentenceVi}</div>}
                    </div>
                    <div className="tb-wb-letter-btns">
                      {(['A', 'B', 'C', 'D'] as const).map((k) => (
                        <button
                          key={k}
                          type="button"
                          disabled={readSubmitted}
                          className={`tb-wb-ex5-num-btn${picked === k ? ' is-picked' : ''}${
                            isCorrect && q.correctKey === k ? ' is-right' : ''
                          }`}
                          onClick={() => setReadPicks((prev) => ({ ...prev, [q.num]: k }))}
                        >
                          {k}
                        </button>
                      ))}
                    </div>
                  </div>
                  <AnswerHint key={readSubmitted ? 'review' : 'practice'}><strong>{q.correctKey}</strong></AnswerHint>
                </div>
              );
            })}
          </div>
        </article>

        {/* Reading Part II: Q14–16 */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">II</span>
            <div>
              <h4>
                <strong lang="zh-CN">第二部分 · 第14—16题：匹配句子。</strong>{' '}
                <span>Match each sentence with the right response A–D</span>
              </h4>
            </div>
          </header>

          <div className="tb-wb-rules" style={{ marginBottom: 12 }}>
            {reading.part2Options.map((opt) => (
              <div key={opt.key} className="tb-wb-rule-item">
                <p lang="zh-CN">
                  <strong style={{ color: '#c2410c' }}>{opt.key}.</strong> {opt.zh}{' '}
                  {showPinyin && <span className="tb-ex-py">{opt.pinyin}</span>}
                </p>
                {showMeaning && <p className="tb-ex-vi">{opt.vi}</p>}
              </div>
            ))}
          </div>

          <div className="tb-wb-match-rows">
            {reading.part2.map((q) => {
              const picked = readPicks[q.num];
              const isCorrect = readSubmitted && picked === q.correctKey;
              const isWrong = readSubmitted && picked !== q.correctKey;
              return (
                <div
                  key={q.num}
                  className={`tb-wb-match-row${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`}
                >
                  <div className="tb-wb-match-row-head">
                    <span className="tb-wb-dict-idx">{q.num}</span>
                    <div style={{ flex: 1 }}>
                      <strong lang="zh-CN" style={{ fontSize: 15 }}>{q.zh}</strong>
                      {showPinyin && <div className="tb-ex-py">{q.pinyin}</div>}
                      {showMeaning && <div className="tb-ex-vi">{q.vi}</div>}
                    </div>
                    <div className="tb-wb-letter-btns">
                      {(['A', 'B', 'C', 'D'] as const).map((k) => (
                        <button
                          key={k}
                          type="button"
                          disabled={readSubmitted}
                          className={`tb-wb-ex5-num-btn${picked === k ? ' is-picked' : ''}${
                            isCorrect && q.correctKey === k ? ' is-right' : ''
                          }`}
                          onClick={() => setReadPicks((prev) => ({ ...prev, [q.num]: k }))}
                        >
                          {k}
                        </button>
                      ))}
                    </div>
                  </div>
                  <AnswerHint key={readSubmitted ? 'review' : 'practice'}><strong>{q.correctKey}</strong></AnswerHint>
                </div>
              );
            })}
          </div>
        </article>

        {/* Reading Part III: Q17–18 */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">III</span>
            <div>
              <h4>
                <strong lang="zh-CN">第三部分 · 第17—18题：选词填空。</strong>{' '}
                <span>Choose the correct word A–C to fill each blank</span>
              </h4>
            </div>
          </header>

          <div className="tb-word-bank-bar">
            {reading.part3Options.map((opt) => (
              <span key={opt.key} className="tb-bank-chip" style={{ cursor: 'default' }}>
                <span className="tb-bank-key">{opt.key}</span>
                <strong lang="zh-CN">{opt.zh}</strong>
                {showPinyin && <small className="tb-ex-py">{opt.pinyin}</small>}
                {showMeaning && <small style={{ color: '#64748b' }}>({opt.vi})</small>}
              </span>
            ))}
          </div>

          <div className="tb-wb-match-rows">
            {reading.part3.map((q) => {
              const picked = readPicks[q.num];
              const isCorrect = readSubmitted && picked === q.correctKey;
              const isWrong = readSubmitted && picked !== q.correctKey;
              return (
                <div
                  key={q.num}
                  className={`tb-wb-match-row${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`}
                >
                  <div className="tb-wb-match-row-head">
                    <span className="tb-wb-dict-idx">{q.num}</span>
                    <div style={{ flex: 1 }}>
                      {q.lines.map((line, lIdx) => (
                        <div key={lIdx} style={{ marginBottom: lIdx < q.lines.length - 1 ? 4 : 0 }}>
                          <span lang="zh-CN" style={{ fontSize: 15 }}>
                            {line.speaker && <strong>{line.speaker}：</strong>}
                            {line.zh}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="tb-wb-letter-btns">
                      {(['A', 'B', 'C'] as const).map((k) => (
                        <button
                          key={k}
                          type="button"
                          disabled={readSubmitted}
                          className={`tb-wb-ex5-num-btn${picked === k ? ' is-picked' : ''}${
                            isCorrect && q.correctKey === k ? ' is-right' : ''
                          }`}
                          onClick={() => setReadPicks((prev) => ({ ...prev, [q.num]: k }))}
                        >
                          {k}
                        </button>
                      ))}
                    </div>
                  </div>
                  <AnswerHint key={readSubmitted ? 'review' : 'practice'}>
                    <strong>{q.correctKey}</strong>
                    {q.lines.map((line, index) => (
                      <div key={index}>
                        {showPinyin && <div className="tb-ex-py">{line.pinyin}</div>}
                        {showMeaning && <div className="tb-ex-vi">{line.vi}</div>}
                      </div>
                    ))}
                  </AnswerHint>
                </div>
              );
            })}
          </div>
        </article>

        {/* Reading Part IV: Q19–20 */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">IV</span>
            <div>
              <h4>
                <strong lang="zh-CN">第四部分 · 第19—20题：选择正确答案。</strong>{' '}
                <span>Read and choose A / B / C</span>
              </h4>
            </div>
          </header>

          <div className="tb-wb-hsk-q-list">
            {reading.part4.map((q) => {
              const picked = readPicks[q.num];
              const isCorrect = readSubmitted && picked === q.correctKey;
              const isWrong = readSubmitted && picked !== q.correctKey;
              return (
                <div
                  key={q.num}
                  className={`tb-wb-hsk-q-card${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`}
                >
                  <div className="tb-wb-dict-top" style={{ marginBottom: 6 }}>
                    <span className="tb-wb-dict-idx">{q.num}</span>
                    <SpeakButton
                      speech={speech}
                      text={q.passageZh}
                      speakKey={`hsk1wb-l${data.lessonNumber}-q${q.num}`}
                      label={`Nghe câu ${q.num}`}
                      small
                    />
                  </div>
                  <p lang="zh-CN" style={{ margin: '0 0 4px', fontSize: 15.5, lineHeight: 1.7 }}>
                    {q.passageZh}
                  </p>
                  {showPinyin && <p className="tb-ex-py" style={{ margin: '0 0 4px' }}>{q.passagePinyin}</p>}
                  {showMeaning && <p className="tb-ex-vi" style={{ margin: '0 0 8px' }}>{q.passageVi}</p>}
                  <p lang="zh-CN" style={{ margin: '0 0 8px', fontWeight: 700, color: '#9a3412' }}>
                    ★ {q.questionZh} {showPinyin && <span className="tb-ex-py">{q.questionPinyin}</span>}
                    {showMeaning && <span className="tb-ex-vi" style={{ fontWeight: 500 }}> ({q.questionVi})</span>}
                  </p>
                  <div className="tb-wb-mcq-3">
                    {q.options.map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        disabled={readSubmitted}
                        className={`tb-wb-mcq-btn${picked === opt.key ? ' is-picked' : ''}${
                          isCorrect && q.correctKey === opt.key ? ' is-right' : ''
                        }`}
                        onClick={() => setReadPicks((prev) => ({ ...prev, [q.num]: opt.key }))}
                      >
                        <span className="tb-wb-mcq-key">{opt.key}</span>
                        <span>
                          <strong lang="zh-CN">{opt.zh}</strong>
                          {showPinyin && <small className="tb-ex-py" style={{ display: 'block' }}>{opt.pinyin}</small>}
                          {showMeaning && <small className="tb-ex-vi" style={{ display: 'block' }}>{opt.vi}</small>}
                        </span>
                      </button>
                    ))}
                  </div>
                  <AnswerHint key={readSubmitted ? 'review' : 'practice'}><strong>{q.correctKey}</strong></AnswerHint>
                </div>
              );
            })}
          </div>

          <div className="tb-ex-actions">
            {!readSubmitted ? (
              <button type="button" className="lx-button" onClick={() => setReadSubmitted(true)}>
                <Icon name="check" size={15} />
                Kiểm tra phần Đọc (Câu 11–20)
              </button>
            ) : (
              <button
                type="button"
                className="lx-button lx-button-ghost"
                onClick={() => {
                  setReadPicks({});
                  setReadSubmitted(false);
                }}
              >
                Làm lại phần Đọc
              </button>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
