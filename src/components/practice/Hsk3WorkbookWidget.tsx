'use client';

import { useEffect, useRef, useState } from 'react';

import type { CropRect } from '../../data/hsk3Types';
import {
  HSK3_WB_PAGE_HEIGHT,
  HSK3_WB_PAGE_WIDTH,
  type Hsk3WorkbookLessonData,
} from '../../data/hsk3WorkbookTypes';
import type { useChineseSpeech } from '../../lib/useChineseSpeech';
import Icon from '../ui/Icon';
import SpeakButton from './SpeakButton';

function Hsk3WbCrop({
  folder,
  crop,
  className = '',
}: {
  folder: string;
  crop: CropRect;
  className?: string;
}) {
  const isPixelCoords = crop.x + crop.w > 102 || crop.y + crop.h > 102;
  const x = isPixelCoords ? (crop.x / HSK3_WB_PAGE_WIDTH) * 100 : crop.x;
  const y = isPixelCoords ? (crop.y / HSK3_WB_PAGE_HEIGHT) * 100 : crop.y;
  const w = isPixelCoords ? (crop.w / HSK3_WB_PAGE_WIDTH) * 100 : crop.w;
  const h = isPixelCoords ? (crop.h / HSK3_WB_PAGE_HEIGHT) * 100 : crop.h;

  const aspect = (w * HSK3_WB_PAGE_WIDTH) / (h * HSK3_WB_PAGE_HEIGHT);
  const src = `/lessons/${folder}/page-${String(crop.page).padStart(3, '0')}.jpg`;
  return (
    <div
      className={`tb-crop tb-ex-crop${className ? ` ${className}` : ''}`}
      style={{ aspectRatio: `${aspect}` }}
    >
      <img
        src={src}
        alt={crop.alt}
        loading="lazy"
        style={{
          width: `${(100 / w) * 100}%`,
          height: `${(100 / h) * 100}%`,
          left: `${(-x / w) * 100}%`,
          top: `${(-y / h) * 100}%`,
        }}
      />
    </div>
  );
}

function Hsk3WbAudioBar({
  src,
  lessonNumber,
  titleVi,
}: {
  src: string;
  lessonNumber: number;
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
          Audio gốc SBT HSK 3 · Bài {String(lessonNumber).padStart(2, '0')}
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

export default function Hsk3WorkbookWidget({
  data,
  showPinyin,
  showMeaning,
  speech,
}: {
  data: Hsk3WorkbookLessonData;
  showPinyin: boolean;
  showMeaning: boolean;
  speech: ReturnType<typeof useChineseSpeech>;
}) {
  const { similarPair, polyphonic, wordBankThemes, wordBankDetails, listening, reading, writing } = data;

  const [listenPicks, setListenPicks] = useState<Record<number, string>>({});
  const [listenSubmitted, setListenSubmitted] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);

  const [readPicks, setReadPicks] = useState<Record<number, string>>({});
  const [readSubmitted, setReadSubmitted] = useState(false);

  const [writeCharInputs, setWriteCharInputs] = useState<Record<number, string>>({});
  const [writeSentenceInputs, setWriteSentenceInputs] = useState<Record<number, string>>({});
  const [writeSubmitted, setWriteSubmitted] = useState(false);

  useEffect(() => {
    setListenPicks({});
    setListenSubmitted(false);
    setShowTranscript(false);
    setReadPicks({});
    setReadSubmitted(false);
    setWriteCharInputs({});
    setWriteSentenceInputs({});
    setWriteSubmitted(false);
  }, [data.lessonNumber]);

  const listenTotal = listening.part1.length + listening.part2.length + listening.part3.length;
  const listenCorrect = listenSubmitted
    ? listening.part1.filter((q) => listenPicks[q.num] === q.correctKey).length +
      listening.part2.filter((q) => listenPicks[q.num] === q.correctKey).length +
      listening.part3.filter((q) => listenPicks[q.num] === q.correctKey).length
    : 0;

  const readTotal = reading.part1.length + reading.part2.length + reading.part3.length;
  const readCorrect = readSubmitted
    ? reading.part1.filter((q) => readPicks[q.num] === q.correctKey).length +
      reading.part2.filter((q) => readPicks[q.num] === q.correctKey).length +
      reading.part3.filter((q) => readPicks[q.num] === q.correctKey).length
    : 0;

  const writeCharCorrect = writeSubmitted
    ? writing.part1.filter((q) => (writeCharInputs[q.num] ?? '').trim() === q.answerChar).length
    : 0;

  return (
    <section
      className="tb-wb-wrapper"
      aria-label={`Sách bài tập HSK 3 Bài ${data.lessonNumber}`}
    >
      <div className="tb-wb-hero">
        <span className="tb-section-kicker">
          Sách bài tập chuẩn · 新HSK教程 3 学练手册 (Trang {data.pageRange})
        </span>
        <h3 className="tb-vocab-slide-title">
          Sách bài tập Bài {data.lessonNumber}: <span lang="zh-CN">{data.titleZh}</span> ({data.titleEn})
        </h3>
        <p className="tb-vocab-slide-desc">
          Trọn bộ bài tập HSK 3 (3.0) gồm <strong>小语讲堂</strong> (Chữ gần giống, Chữ đa âm &amp; Hệ thống từ vựng) và{' '}
          <strong>模拟测练</strong> ({listenTotal + readTotal + writing.part1.length + writing.part2.length} câu luyện thi HSK 3: Nghe – Đọc – Viết) kèm audio phòng thu gốc và chấm điểm tự động.
        </p>
      </div>

      {/* ===================================================================== */}
      {/* PHẦN A: 小语讲堂 (一、汉字 + 二、词语汇聚)                             */}
      {/* ===================================================================== */}
      <div className="tb-wb-part">
        <div className="tb-section-ribbon-row">
          <div className="tb-section-ribbon">
            <span className="tb-ribbon-zh" lang="zh-CN">小语讲堂</span>
            <span className="tb-ribbon-en">Xiaoyu&apos;s Classroom · Chữ Hán &amp; Hệ thống từ vựng</span>
          </div>
        </div>

        {/* 1. 形近字 & 多音字 */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">一</span>
            <div>
              <h4>
                <strong lang="zh-CN">汉字 · 形近字与多音字</strong>{' '}
                <span>Similar-Looking &amp; Polyphonic Characters</span>
              </h4>
              {showMeaning && <p className="tb-ex-vi">{similarPair.diffHintVi}</p>}
            </div>
          </header>

          <div className="tb-wb-trace-grid">
            <div className="tb-wb-trace-card">
              <div className="tb-wb-trace-top">
                <span className="tb-wb-trace-char" lang="zh-CN">{similarPair.charA}</span>
                <div>
                  <div className="tb-wb-trace-phrase">
                    <strong>{similarPair.wordsA.join(' · ')}</strong>
                  </div>
                  {showPinyin && <span className="tb-ex-py">{similarPair.charAPinyin}</span>}
                </div>
                <SpeakButton
                  speech={speech}
                  text={similarPair.sentenceA}
                  speakKey={`hsk3wb-simA-${data.lessonNumber}`}
                  label={`Nghe câu mẫu ${similarPair.charA}`}
                  small
                />
              </div>
              <p className="tb-wb-trace-sent" lang="zh-CN">{similarPair.sentenceA}</p>
              {showMeaning && <p className="tb-ex-vi" style={{ margin: 0 }}>{similarPair.sentenceAVi}</p>}
            </div>

            <div className="tb-wb-trace-card">
              <div className="tb-wb-trace-top">
                <span className="tb-wb-trace-char" lang="zh-CN">{similarPair.charB}</span>
                <div>
                  <div className="tb-wb-trace-phrase">
                    <strong>{similarPair.wordsB.join(' · ')}</strong>
                  </div>
                  {showPinyin && <span className="tb-ex-py">{similarPair.charBPinyin}</span>}
                </div>
                <SpeakButton
                  speech={speech}
                  text={similarPair.sentenceB}
                  speakKey={`hsk3wb-simB-${data.lessonNumber}`}
                  label={`Nghe câu mẫu ${similarPair.charB}`}
                  small
                />
              </div>
              <p className="tb-wb-trace-sent" lang="zh-CN">{similarPair.sentenceB}</p>
              {showMeaning && <p className="tb-ex-vi" style={{ margin: 0 }}>{similarPair.sentenceBVi}</p>}
            </div>
          </div>

          <p className="tb-ex-instruction" style={{ marginTop: 14 }}>
            <span className="tb-red-square" aria-hidden="true" />
            <strong lang="zh-CN">多音字 “{polyphonic.char}”</strong>{' '}
            <span>Phân biệt các cách đọc của chữ đa âm “{polyphonic.char}”:</span>
          </p>
          <div className="tb-wb-table-wrap">
            <table className="tb-wb-table">
              <thead>
                <tr>
                  <th>词语</th>
                  <th>读音</th>
                  <th>例句 (Ví dụ)</th>
                  <th>Nghe</th>
                </tr>
              </thead>
              <tbody>
                {polyphonic.readings.map((r, idx) => (
                  <tr key={idx}>
                    <td>
                      <strong lang="zh-CN">{r.wordZh}</strong>
                      {showMeaning && <div className="tb-ex-vi">{r.meaningVi}</div>}
                    </td>
                    <td><strong>{r.pinyin}</strong></td>
                    <td style={{ textAlign: 'left' }}>
                      <div lang="zh-CN">{r.sentenceZh}</div>
                      {showMeaning && <div className="tb-ex-vi">{r.sentenceVi}</div>}
                    </td>
                    <td>
                      <SpeakButton
                        speech={speech}
                        text={r.sentenceZh}
                        speakKey={`hsk3wb-poly-${data.lessonNumber}-${idx}`}
                        label={`Nghe ${r.wordZh}`}
                        small
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        {/* 2. 词语汇聚 Word Bank */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">二</span>
            <div>
              <h4>
                <strong lang="zh-CN">词语汇聚</strong> <span>Word Bank · Hệ thống từ vựng theo chủ đề</span>
              </h4>
            </div>
          </header>

          <div className="tb-wb-rules" style={{ marginBottom: 12 }}>
            {wordBankThemes.map((th, idx) => (
              <div key={idx} className="tb-wb-rule-item">
                <p>
                  <strong lang="zh-CN" style={{ color: '#c2410c' }}>{th.themeZh}</strong>{' '}
                  <small>({th.themeVi})</small>:{' '}
                  <span lang="zh-CN">{th.words.join('、')}</span>
                </p>
              </div>
            ))}
          </div>

          {wordBankDetails.length > 0 && (
            <div className="tb-wb-trace-grid">
              {wordBankDetails.map((w, idx) => (
                <div key={idx} className="tb-wb-trace-card">
                  <div className="tb-wb-trace-top">
                    <div>
                      <strong lang="zh-CN" style={{ fontSize: 17, color: '#9a3412' }}>{w.zh}</strong>{' '}
                      {showPinyin && <span className="tb-ex-py">{w.pinyin}</span>}{' '}
                      <small style={{ color: '#64748b' }}>{w.pos}</small>
                      {showMeaning && <div className="tb-ex-vi">{w.meaningVi}</div>}
                    </div>
                    <SpeakButton
                      speech={speech}
                      text={`${w.zh}。${w.exampleZh}`}
                      speakKey={`hsk3wb-wd-${data.lessonNumber}-${idx}`}
                      label={`Nghe ${w.zh}`}
                      small
                    />
                  </div>
                  <p className="tb-wb-trace-sent" lang="zh-CN">
                    <strong>{w.collocationZh}</strong> · {w.exampleZh}
                  </p>
                  <div className="tb-ex-vi" style={{ fontSize: 12.5 }}>
                    <div lang="zh-CN">A: {w.dialogueA}</div>
                    <div lang="zh-CN">B: {w.dialogueB}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </article>
      </div>

      {/* ===================================================================== */}
      {/* PHẦN B: 模拟测练 · 一、听力 (Câu 1–10)                                 */}
      {/* ===================================================================== */}
      <div className="tb-wb-part">
        <div className="tb-section-ribbon-row">
          <div className="tb-section-ribbon">
            <span className="tb-ribbon-zh" lang="zh-CN">模拟测练 · 一、听力</span>
            <span className="tb-ribbon-en">Simulated Practice · Listening (Câu 1–10)</span>
          </div>
          {listenSubmitted && (
            <span className="tb-ex-status-pill">Nghe: {listenCorrect}/{listenTotal} đúng</span>
          )}
        </div>

        <Hsk3WbAudioBar src={data.audioSrc} lessonNumber={data.lessonNumber} titleVi={data.audioTitleVi} />

        {/* Listening Part I: Q1–3 (Picture Match A–D) */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">I</span>
            <div>
              <h4>
                <strong lang="zh-CN">第一部分 · 第1—3题：听对话，选择最匹配的图片。</strong>{' '}
                <span>Listen and match picture A–D</span>
              </h4>
            </div>
          </header>

          <div className="tb-wb-pic-grid-4" style={{ marginBottom: 14 }}>
            {listening.part1Pictures.map((pic) => (
              <div key={pic.key} className="tb-wb-shared-pic-card">
                <span className="tb-wb-shared-pic-badge">{pic.key}</span>
                <div className="tb-wb-pic-thumb">
                  <Hsk3WbCrop folder={data.imageFolder} crop={pic.crop} />
                </div>
              </div>
            ))}
          </div>

          <div className="tb-wb-match-rows">
            {listening.part1.map((q) => {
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
                      speakKey={`hsk3wb-l${data.lessonNumber}-q${q.num}`}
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
                            listenSubmitted && q.correctKey === k ? ' is-right' : ''
                          }`}
                          onClick={() => setListenPicks((prev) => ({ ...prev, [q.num]: k }))}
                        >
                          {k}
                        </button>
                      ))}
                    </div>
                  </div>
                  {(listenSubmitted || showTranscript) && (
                    <div className="tb-wb-transcript-box">
                      {q.lines.map((l, idx) => (
                        <p key={idx} style={{ margin: '2px 0' }} lang="zh-CN">
                          <strong>{l.speaker}:</strong> {l.zh}{' '}
                          {showPinyin && <span className="tb-ex-py">{l.pinyin}</span>}
                          {showMeaning && <span className="tb-ex-vi"> — {l.vi}</span>}
                        </p>
                      ))}
                      <p className="tb-ex-vi" style={{ margin: '4px 0 0', fontWeight: 700, color: '#15803d' }}>
                        Đáp án đúng: {q.correctKey}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </article>

        {/* Listening Part II (Q4–6) & Part III (Q7–10) */}
        {[
          { badge: 'II', titleZh: '第二部分 · 第4—6题：听对话，选择正确答案。', titleEn: 'Short Dialogues', items: listening.part2 },
          { badge: 'III', titleZh: '第三部分 · 第7—10题：听一段话，选择正确答案。', titleEn: 'Short Passages', items: listening.part3 },
        ].map((sec, sIdx) => (
          <article key={sec.badge} className="tb-wb-card">
            <header className="tb-wb-card-head">
              <span className="tb-grammar-num">{sec.badge}</span>
              <div>
                <h4>
                  <strong lang="zh-CN">{sec.titleZh}</strong> <span>{sec.titleEn}</span>
                </h4>
              </div>
            </header>

            <div className="tb-wb-hsk-q-list">
              {sec.items.map((q) => {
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
                      <strong style={{ fontSize: 13.5 }}>Câu {q.num} · Nghe và chọn A / B / C</strong>
                      <SpeakButton
                        speech={speech}
                        text={`${q.lines.map((l) => l.zh).join(' ')} ${q.questionZh}`}
                        speakKey={`hsk3wb-l${data.lessonNumber}-q${q.num}`}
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
                            listenSubmitted && q.correctKey === opt.key ? ' is-right' : ''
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
                    {(listenSubmitted || showTranscript) && (
                      <div className="tb-wb-transcript-box">
                        {q.lines.map((l, idx) => (
                          <p key={idx} style={{ margin: '2px 0' }} lang="zh-CN">
                            {l.speaker && <strong>{l.speaker}: </strong>}
                            {l.zh}
                            {showMeaning && <span className="tb-ex-vi"> — {l.vi}</span>}
                          </p>
                        ))}
                        <p style={{ margin: '4px 0 0', fontWeight: 700 }} lang="zh-CN">
                          问: {q.questionZh} {showMeaning && <span className="tb-ex-vi">({q.questionVi})</span>} → Đáp án: {q.correctKey}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {sIdx === 1 && (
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
            )}
          </article>
        ))}
      </div>

      {/* ===================================================================== */}
      {/* PHẦN B: 模拟测练 · 二、阅读 (Câu 11–24)                                */}
      {/* ===================================================================== */}
      <div className="tb-wb-part">
        <div className="tb-section-ribbon-row">
          <div className="tb-section-ribbon">
            <span className="tb-ribbon-zh" lang="zh-CN">模拟测练 · 二、阅读</span>
            <span className="tb-ribbon-en">Simulated Practice · Reading (Câu 11–24)</span>
          </div>
          {readSubmitted && (
            <span className="tb-ex-status-pill">Đọc: {readCorrect}/{readTotal} đúng</span>
          )}
        </div>

        {/* Reading Part I: Q11–15 (Sentence Matching A–F) */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">I</span>
            <div>
              <h4>
                <strong lang="zh-CN">第一部分 · 第11—15题：匹配句子。</strong>{' '}
                <span>Match each sentence with A–F</span>
              </h4>
            </div>
          </header>

          <div className="tb-wb-rules" style={{ marginBottom: 12 }}>
            {reading.part1Options.map((opt) => (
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
                      <strong lang="zh-CN" style={{ fontSize: 15 }}>{q.zh}</strong>
                      {showPinyin && <div className="tb-ex-py">{q.pinyin}</div>}
                      {showMeaning && <div className="tb-ex-vi">{q.vi}</div>}
                    </div>
                    <div className="tb-wb-letter-btns">
                      {(['A', 'B', 'C', 'D', 'E', 'F'] as const).map((k) => (
                        <button
                          key={k}
                          type="button"
                          disabled={readSubmitted}
                          className={`tb-wb-ex5-num-btn${picked === k ? ' is-picked' : ''}${
                            readSubmitted && q.correctKey === k ? ' is-right' : ''
                          }`}
                          onClick={() => setReadPicks((prev) => ({ ...prev, [q.num]: k }))}
                        >
                          {k}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </article>

        {/* Reading Part II: Q16–20 (Word Bank A–F) */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">II</span>
            <div>
              <h4>
                <strong lang="zh-CN">第二部分 · 第16—20题：选词填空。</strong>{' '}
                <span>Choose word A–F to fill each blank</span>
              </h4>
            </div>
          </header>

          <div className="tb-word-bank-bar">
            {reading.part2WordBank.map((opt) => (
              <span key={opt.key} className="tb-bank-chip" style={{ cursor: 'default' }}>
                <span className="tb-bank-key">{opt.key}</span>
                <strong lang="zh-CN">{opt.zh}</strong>
                {showPinyin && <small className="tb-ex-py">{opt.pinyin}</small>}
                {showMeaning && <small style={{ color: '#64748b' }}>({opt.vi})</small>}
              </span>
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
                      {q.lines.map((line, lIdx) => (
                        <div key={lIdx} style={{ marginBottom: lIdx < q.lines.length - 1 ? 4 : 0 }}>
                          <span lang="zh-CN" style={{ fontSize: 15 }}>
                            {line.speaker && <strong>{line.speaker}：</strong>}
                            {line.zh}
                          </span>
                          {showPinyin && <div className="tb-ex-py">{line.pinyin}</div>}
                          {showMeaning && <div className="tb-ex-vi">{line.vi}</div>}
                        </div>
                      ))}
                    </div>
                    <div className="tb-wb-letter-btns">
                      {(['A', 'B', 'C', 'D', 'E', 'F'] as const).map((k) => (
                        <button
                          key={k}
                          type="button"
                          disabled={readSubmitted}
                          className={`tb-wb-ex5-num-btn${picked === k ? ' is-picked' : ''}${
                            readSubmitted && q.correctKey === k ? ' is-right' : ''
                          }`}
                          onClick={() => setReadPicks((prev) => ({ ...prev, [q.num]: k }))}
                        >
                          {k}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </article>

        {/* Reading Part III: Q21–24 (Reading Comprehension A–C) */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">III</span>
            <div>
              <h4>
                <strong lang="zh-CN">第三部分 · 第21—24题：选择正确答案。</strong>{' '}
                <span>Read each passage and choose A / B / C</span>
              </h4>
            </div>
          </header>

          <div className="tb-wb-hsk-q-list">
            {reading.part3.map((q) => {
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
                      speakKey={`hsk3wb-l${data.lessonNumber}-q${q.num}`}
                      label={`Nghe đoạn văn câu ${q.num}`}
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
                          readSubmitted && q.correctKey === opt.key ? ' is-right' : ''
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
                </div>
              );
            })}
          </div>

          <div className="tb-ex-actions">
            {!readSubmitted ? (
              <button type="button" className="lx-button" onClick={() => setReadSubmitted(true)}>
                <Icon name="check" size={15} />
                Kiểm tra phần Đọc (Câu 11–24)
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

      {/* ===================================================================== */}
      {/* PHẦN B: 模拟测练 · 三、书写 (Câu 25–30)                                */}
      {/* ===================================================================== */}
      <div className="tb-wb-part">
        <div className="tb-section-ribbon-row">
          <div className="tb-section-ribbon">
            <span className="tb-ribbon-zh" lang="zh-CN">模拟测练 · 三、书写</span>
            <span className="tb-ribbon-en">Simulated Practice · Writing (Câu 25–30)</span>
          </div>
          {writeSubmitted && (
            <span className="tb-ex-status-pill">
              Điền chữ: {writeCharCorrect}/{writing.part1.length} đúng
            </span>
          )}
        </div>

        {/* Writing Part I: Q25–27 */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">I</span>
            <div>
              <h4>
                <strong lang="zh-CN">第一部分 · 第25—27题：根据拼音写汉字。</strong>{' '}
                <span>Write the Chinese character for each Pinyin</span>
              </h4>
            </div>
          </header>

          <div className="tb-wb-fill-list">
            {writing.part1.map((q) => {
              const val = writeCharInputs[q.num] ?? '';
              const isCorrect = writeSubmitted && val.trim() === q.answerChar;
              const isWrong = writeSubmitted && !isCorrect;
              return (
                <div
                  key={q.num}
                  className={`tb-wb-fill-row${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`}
                >
                  <div className="tb-wb-fill-line">
                    <span className="tb-wb-dict-idx">{q.num}</span>{' '}
                    <span lang="zh-CN">{q.beforeBlankZh}</span>
                    <input
                      type="text"
                      maxLength={2}
                      className="tb-pic-blank-input"
                      style={{ width: 64, textAlign: 'center', fontWeight: 700 }}
                      value={val}
                      disabled={writeSubmitted}
                      placeholder={q.targetPinyin}
                      aria-label={`Nhập chữ Hán câu ${q.num} (${q.targetPinyin})`}
                      onChange={(e) => setWriteCharInputs((prev) => ({ ...prev, [q.num]: e.target.value }))}
                    />
                    <span lang="zh-CN">{q.afterBlankZh}</span>
                  </div>
                  {showPinyin && <p className="tb-ex-py" style={{ margin: '2px 0 0' }}>{q.fullPinyin}</p>}
                  {showMeaning && <p className="tb-ex-vi" style={{ margin: '2px 0 0' }}>{q.meaningVi}</p>}
                  {writeSubmitted && (
                    <span className={`tb-wb-dict-key${isCorrect ? ' is-ok' : ' is-err'}`} style={{ textAlign: 'left' }}>
                      {isCorrect ? `✓ Chính xác: ${q.answerChar}` : `✗ Đáp án đúng: ${q.answerChar} (${q.targetPinyin})`}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </article>

        {/* Writing Part II: Q28–30 (Look at picture & make sentence with given word) */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">II</span>
            <div>
              <h4>
                <strong lang="zh-CN">第二部分 · 第28—30题：看图，用词造句。</strong>{' '}
                <span>Look at each picture and make a sentence with the given word</span>
              </h4>
            </div>
          </header>

          <div className="tb-pic-ex-grid">
            {writing.part2.map((q) => (
              <div key={q.num} className="tb-pic-ex-card">
                <div className="tb-pic-ex-photo">
                  <Hsk3WbCrop folder={data.imageFolder} crop={q.crop} />
                </div>
                <div className="tb-pic-ex-body">
                  <div className="tb-wb-dict-top">
                    <span className="tb-wb-dict-idx">{q.num}</span>
                    <strong lang="zh-CN" style={{ fontSize: 17, color: '#c2410c' }}>{q.givenWord}</strong>
                    {showPinyin && <span className="tb-ex-py">{q.givenWordPinyin}</span>}
                    {showMeaning && <small style={{ color: '#64748b' }}>({q.givenWordVi})</small>}
                  </div>
                  <input
                    type="text"
                    className="tb-gp-input"
                    value={writeSentenceInputs[q.num] ?? ''}
                    disabled={writeSubmitted}
                    placeholder={`Đặt câu tiếng Trung có từ “${q.givenWord}”...`}
                    aria-label={`Đặt câu câu ${q.num} với từ ${q.givenWord}`}
                    onChange={(e) => setWriteSentenceInputs((prev) => ({ ...prev, [q.num]: e.target.value }))}
                  />
                  {writeSubmitted && (
                    <div className="tb-wb-transcript-box">
                      <p lang="zh-CN" style={{ margin: 0 }}>
                        <strong>Câu gợi ý chuẩn:</strong> {q.sampleSentenceZh}
                      </p>
                      {showPinyin && <p className="tb-ex-py" style={{ margin: '2px 0 0' }}>{q.sampleSentencePinyin}</p>}
                      {showMeaning && <p className="tb-ex-vi" style={{ margin: '2px 0 0' }}>{q.sampleSentenceVi}</p>}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="tb-ex-actions">
            {!writeSubmitted ? (
              <button type="button" className="lx-button" onClick={() => setWriteSubmitted(true)}>
                <Icon name="check" size={15} />
                Kiểm tra &amp; Xem câu mẫu phần Viết (Câu 25–30)
              </button>
            ) : (
              <button
                type="button"
                className="lx-button lx-button-ghost"
                onClick={() => {
                  setWriteCharInputs({});
                  setWriteSentenceInputs({});
                  setWriteSubmitted(false);
                }}
              >
                Làm lại phần Viết
              </button>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
