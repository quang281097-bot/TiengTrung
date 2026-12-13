'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import type { CropRect } from '../../data/hsk2Types';
import {
  HSK2_WB_PAGE_HEIGHT,
  HSK2_WB_PAGE_WIDTH,
  type Hsk2WorkbookLessonData,
} from '../../data/hsk2WorkbookTypes';
import type { useChineseSpeech } from '../../lib/useChineseSpeech';
import Icon from '../ui/Icon';
import SpeakButton from './SpeakButton';

function Hsk2WbCrop({
  folder,
  crop,
  className = '',
}: {
  folder: string;
  crop: CropRect;
  className?: string;
}) {
  const aspect = (crop.w * HSK2_WB_PAGE_WIDTH) / (crop.h * HSK2_WB_PAGE_HEIGHT);
  const src = `/lessons/${folder}/page-${String(crop.page).padStart(3, '0')}.webp`;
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
          width: `${(100 / crop.w) * 100}%`,
          height: `${(100 / crop.h) * 100}%`,
          left: `${(-crop.x / crop.w) * 100}%`,
          top: `${(-crop.y / crop.h) * 100}%`,
        }}
      />
    </div>
  );
}

function Hsk2WbAudioBar({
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
          Audio gốc SBT Bài {String(lessonNumber).padStart(2, '0')}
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

export default function Hsk2WorkbookWidget({
  data,
  showPinyin,
  showMeaning,
  speech,
}: {
  data: Hsk2WorkbookLessonData;
  showPinyin: boolean;
  showMeaning: boolean;
  speech: ReturnType<typeof useChineseSpeech>;
}) {
  const router = useRouter();
  const { characters, wordExpansion, listening, reading, writing } = data;

  // Word expansion fill blanks
  const [expInputs, setExpInputs] = useState<Record<string, string>>({});
  const [expSubmitted, setExpSubmitted] = useState(false);

  // Listening (Q1–10)
  const [listenPicks, setListenPicks] = useState<Record<number, string>>({});
  const [listenSubmitted, setListenSubmitted] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);

  // Reading (Q11–24)
  const [readPicks, setReadPicks] = useState<Record<number, string>>({});
  const [readSubmitted, setReadSubmitted] = useState(false);

  // Writing (Q25–30)
  const [writePicks, setWritePicks] = useState<Record<number, string>>({});
  const [writeInputs, setWriteInputs] = useState<Record<number, string>>({});
  const [writeSubmitted, setWriteSubmitted] = useState(false);

  useEffect(() => {
    setExpInputs({});
    setExpSubmitted(false);
    setListenPicks({});
    setListenSubmitted(false);
    setShowTranscript(false);
    setReadPicks({});
    setReadSubmitted(false);
    setWritePicks({});
    setWriteInputs({});
    setWriteSubmitted(false);
  }, [data.lessonNumber]);

  const expCorrectCount = expSubmitted
    ? wordExpansion.fillBlanks.filter((item) =>
        item.acceptedAnswers.includes((expInputs[item.id] ?? '').trim().toLowerCase()),
      ).length
    : 0;

  const listenTotal = listening.part1.length + listening.part2.length + listening.part3.length;
  const listenCorrectCount = listenSubmitted
    ? listening.part1.filter((q) => listenPicks[q.num] === q.correctKey).length +
      listening.part2.filter((q) => listenPicks[q.num] === q.correctKey).length +
      listening.part3.filter((q) => listenPicks[q.num] === q.correctKey).length
    : 0;

  const readTotal =
    reading.part1.length + reading.part2.length + reading.part3.length + reading.part4.length;
  const readCorrectCount = readSubmitted
    ? reading.part1.filter((q) => readPicks[q.num] === q.correctKey).length +
      reading.part2.filter((q) => readPicks[q.num] === q.correctKey).length +
      reading.part3.filter((q) => readPicks[q.num] === q.correctKey).length +
      reading.part4.filter((q) => readPicks[q.num] === q.correctKey).length
    : 0;

  const writeTotal = writing.part1.length + writing.part2.length;
  const writeCorrectCount = writeSubmitted
    ? writing.part1.filter((q) => writePicks[q.num] === q.correctKey).length +
      writing.part2.filter((q) => (writeInputs[q.num] ?? '').trim() === q.answerChar).length
    : 0;

  const traceCharsString = characters.traces.map((t) => t.char).join('');

  return (
    <section
      className="tb-wb-wrapper"
      aria-label={`Sách bài tập HSK 2 Bài ${data.lessonNumber}`}
    >
      {/* HERO */}
      <div className="tb-wb-hero">
        <span className="tb-section-kicker">
          Sách bài tập chuẩn · 新HSK教程 2 学练手册 (Trang {data.pageRange})
        </span>
        <h3 className="tb-vocab-slide-title">
          Bài tập Sách bài tập Bài {data.lessonNumber}: <span lang="zh-CN">{data.titleZh}</span> ({data.titleEn})
        </h3>
        <p className="tb-vocab-slide-desc">
          Trọn bộ 10 trang bài tập chuẩn HSK 2 (3.0) gồm <strong>小语讲堂</strong> (Chữ Hán &amp; Mở rộng từ vựng) và{' '}
          <strong>模拟测练</strong> ({listenTotal + readTotal + writeTotal} câu luyện thi mô phỏng HSK 2: Nghe – Đọc – Viết) kèm audio phòng thu gốc và chấm điểm tự động.
        </p>
      </div>

      {/* ===================================================================== */}
      {/* PHẦN A: 小语讲堂 (Trang 1–2: 一、汉字 + 二、字词拓展)                  */}
      {/* ===================================================================== */}
      <div className="tb-wb-part">
        <div className="tb-section-ribbon-row">
          <div className="tb-section-ribbon">
            <span className="tb-ribbon-zh" lang="zh-CN">小语讲堂</span>
            <span className="tb-ribbon-en">Xiaoyu&apos;s Classroom · Chữ Hán &amp; Mở rộng từ vựng</span>
          </div>
        </div>

        {/* 一、汉字 Chinese Characters */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">一</span>
            <div>
              <h4>
                <strong lang="zh-CN">汉字</strong> <span>Chinese Characters · Bộ thủ &amp; Tập viết</span>
              </h4>
              {showMeaning && (
                <p className="tb-ex-vi">1. Học bộ thủ và nhận đọc chữ ví dụ · 2. Tập viết chữ Hán, từ ngữ và câu</p>
              )}
            </div>
            <button
              type="button"
              className="lx-button lx-button-ghost"
              style={{ marginLeft: 'auto', fontSize: 12.5, padding: '6px 10px' }}
              onClick={() => router.push(`/writing?chars=${encodeURIComponent(traceCharsString)}`)}
            >
              <Icon name="pen" size={14} />
              Tập viết 4 chữ ({traceCharsString})
            </button>
          </header>

          <div className="tb-wb-table-wrap">
            <table className="tb-wb-table">
              <thead>
                <tr>
                  <th>名称<br /><small>Tên bộ thủ</small></th>
                  <th>偏旁<br /><small>Bộ thủ</small></th>
                  <th>例字<br /><small>Chữ ví dụ</small></th>
                  <th>Ý nghĩa bộ thủ</th>
                </tr>
              </thead>
              <tbody>
                {characters.radicals.map((rad) => (
                  <tr key={rad.radical}>
                    <td>
                      <strong lang="zh-CN">{rad.nameZh}</strong>
                      {showPinyin && <div className="tb-ex-py">{rad.namePinyin}</div>}
                    </td>
                    <td style={{ fontSize: 26, fontWeight: 700, color: '#9a3412' }} lang="zh-CN">
                      {rad.radical}
                    </td>
                    <td>
                      <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
                        {rad.examples.map((ex) => (
                          <button
                            key={ex.char}
                            type="button"
                            className="tb-wb-sound-chip"
                            onClick={() => speech.speak(ex.char, { key: `hsk2wb-rad-${ex.char}`, pinyin: ex.pinyin })}
                          >
                            <span lang="zh-CN">{ex.char}</span>
                            {showPinyin && <small style={{ fontWeight: 500 }}>{ex.pinyin}</small>}
                            <Icon name="volume" size={12} />
                          </button>
                        ))}
                      </div>
                    </td>
                    <td style={{ textAlign: 'left', fontSize: 13 }}>{rad.meaningVi}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="tb-wb-trace-grid">
            {characters.traces.map((tr) => (
              <div key={tr.char} className="tb-wb-trace-card">
                <div className="tb-wb-trace-top">
                  <span className="tb-wb-trace-char" lang="zh-CN">{tr.char}</span>
                  <div>
                    <div className="tb-wb-trace-phrase">
                      <strong lang="zh-CN">{tr.phraseZh}</strong>
                      {showPinyin && <span className="tb-ex-py"> {tr.phrasePinyin}</span>}
                    </div>
                    {showMeaning && <small className="tb-ex-vi">{tr.phraseVi}</small>}
                  </div>
                  <SpeakButton
                    speech={speech}
                    text={tr.sentenceZh}
                    pinyin={tr.sentencePinyin}
                    speakKey={`hsk2wb-trace-${data.lessonNumber}-${tr.char}`}
                    label={`Nghe câu mẫu chữ ${tr.char}`}
                    small
                  />
                </div>
                <p className="tb-wb-trace-sent" lang="zh-CN">{tr.sentenceZh}</p>
                {showPinyin && <p className="tb-ex-py" style={{ margin: 0 }}>{tr.sentencePinyin}</p>}
                {showMeaning && <p className="tb-ex-vi" style={{ margin: 0 }}>{tr.sentenceVi}</p>}
              </div>
            ))}
          </div>
        </article>

        {/* 二、字词拓展 Familiar Words & New Expressions */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">二</span>
            <div>
              <h4>
                <strong lang="zh-CN">字词拓展</strong> <span>Familiar Words &amp; New Expressions · Mở rộng từ vựng</span>
              </h4>
            </div>
            {expSubmitted && (
              <span className="tb-ex-status-pill" style={{ marginLeft: 'auto' }}>
                {expCorrectCount}/{wordExpansion.fillBlanks.length} đúng
              </span>
            )}
          </header>

          <p className="tb-ex-instruction">
            <span className="tb-red-square" aria-hidden="true" />
            <strong lang="zh-CN">1. 读一读。</strong> <span>Read the following · Đọc các từ đã biết:</span>
          </p>
          <div className="tb-wb-chip-row" style={{ marginBottom: 12 }}>
            {wordExpansion.readWords.map((w) => (
              <button
                key={w.zh}
                type="button"
                className="tb-wb-sound-chip"
                onClick={() => speech.speak(w.zh, { key: `hsk2wb-rw-${w.zh}`, pinyin: w.pinyin })}
              >
                <span lang="zh-CN">{w.zh}</span>
                {showPinyin && <small style={{ fontWeight: 500 }}>{w.pinyin}</small>}
                {showMeaning && <small style={{ color: '#64748b', fontWeight: 400 }}>({w.vi})</small>}
                <Icon name="volume" size={12} />
              </button>
            ))}
          </div>

          <div className="tb-wb-rules" style={{ marginBottom: 12 }}>
            <div className="tb-wb-rule-item">
              <p lang="zh-CN"><strong>2. 想一想：</strong>{wordExpansion.thinkQuestionZh}</p>
              <p className="tb-ex-vi">{showMeaning ? wordExpansion.thinkQuestionVi : wordExpansion.thinkQuestionEn}</p>
              {showMeaning && <p className="tb-ex-vi" style={{ color: '#9a3412' }}>💡 Gợi ý: {wordExpansion.thinkHintVi}</p>}
            </div>
          </div>

          <p className="tb-ex-instruction">
            <span className="tb-red-square" aria-hidden="true" />
            <strong lang="zh-CN">3. 学一学。</strong> <span>Learn the new expressions · Ghép thành từ mới:</span>
          </p>
          <div className="tb-wb-combo-grid">
            {wordExpansion.combos.map((c) => (
              <button
                key={c.resultZh}
                type="button"
                className="tb-wb-combo-card"
                onClick={() => speech.speak(c.resultZh, { key: `hsk2wb-cb-${c.resultZh}`, pinyin: c.resultPinyin })}
              >
                <div className="tb-wb-combo-parts">
                  <span lang="zh-CN">{c.leftZh}</span>
                  <span>+</span>
                  <span lang="zh-CN">{c.rightZh}</span>
                </div>
                <div className="tb-wb-combo-result">
                  <strong lang="zh-CN">{c.resultZh}</strong>
                  {showPinyin && <span className="tb-ex-py">{c.resultPinyin}</span>}
                  {showMeaning && <small>{c.resultVi}</small>}
                </div>
              </button>
            ))}
          </div>

          <p className="tb-ex-instruction" style={{ marginTop: 14 }}>
            <span className="tb-red-square" aria-hidden="true" />
            <strong lang="zh-CN">5. 做一做。</strong>{' '}
            <span>Complete the sentences using the new expressions above · Điền từ mới (好喝 / 茶杯 / 雨衣) vào chỗ trống:</span>
          </p>

          <div className="tb-wb-fill-list">
            {wordExpansion.fillBlanks.map((item) => {
              const val = expInputs[item.id] ?? '';
              const isCorrect =
                expSubmitted && item.acceptedAnswers.includes(val.trim().toLowerCase());
              const isWrong = expSubmitted && !isCorrect;
              return (
                <div
                  key={item.id}
                  className={`tb-wb-fill-row${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`}
                >
                  <div className="tb-wb-fill-line">
                    <strong>{item.numLabel}</strong>{' '}
                    <span lang="zh-CN">{item.beforeBlankZh}</span>
                    <input
                      type="text"
                      className="tb-pic-blank-input"
                      value={val}
                      disabled={expSubmitted}
                      placeholder="Nhập chữ Hán"
                      aria-label={`Điền từ câu ${item.numLabel}`}
                      onChange={(e) => setExpInputs((prev) => ({ ...prev, [item.id]: e.target.value }))}
                    />
                    <span lang="zh-CN">{item.afterBlankZh}</span>
                    {!expSubmitted && (
                      <span className="tb-wb-quick-chips">
                        {wordExpansion.combos.map((c) => (
                          <button
                            key={c.resultZh}
                            type="button"
                            className="tb-pic-hint-chip"
                            onClick={() => setExpInputs((prev) => ({ ...prev, [item.id]: c.resultZh }))}
                          >
                            {c.resultZh}
                          </button>
                        ))}
                      </span>
                    )}
                  </div>
                  {showPinyin && <p className="tb-ex-py" style={{ margin: '2px 0 0' }}>{item.fullPinyin}</p>}
                  {showMeaning && <p className="tb-ex-vi" style={{ margin: '2px 0 0' }}>{item.meaningVi}</p>}
                  {expSubmitted && (
                    <span className={`tb-wb-dict-key${isCorrect ? ' is-ok' : ' is-err'}`} style={{ textAlign: 'left' }}>
                      {isCorrect ? `✓ Chính xác: ${item.answer}` : `✗ Đáp án đúng: ${item.answer}`}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <div className="tb-ex-actions">
            {!expSubmitted ? (
              <button type="button" className="lx-button" onClick={() => setExpSubmitted(true)}>
                <Icon name="check" size={15} />
                Kiểm tra mục 字词拓展
              </button>
            ) : (
              <button
                type="button"
                className="lx-button lx-button-ghost"
                onClick={() => {
                  setExpInputs({});
                  setExpSubmitted(false);
                }}
              >
                Làm lại
              </button>
            )}
          </div>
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
            <span className="tb-ex-status-pill">
              Nghe: {listenCorrectCount}/{listenTotal} đúng
            </span>
          )}
        </div>

        <Hsk2WbAudioBar
          src={data.audioSrc}
          lessonNumber={data.lessonNumber}
          titleVi={data.audioTitleVi}
        />

        {/* Listening Part I: Q1–3 */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">I</span>
            <div>
              <h4>
                <strong lang="zh-CN">第一部分 · 第1—3题：听一句话，选择正确图片。</strong>{' '}
                <span>Listen to each sentence and choose A / B / C</span>
              </h4>
              <p className="tb-ex-vi">
                Ví dụ: <span lang="zh-CN">{listening.part1Example.sentenceZh}</span> ({listening.part1Example.sentenceVi}) → <strong>{listening.part1Example.answerKey}</strong>
              </p>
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
                      speakKey={`hsk2wb-l${data.lessonNumber}-q${q.num}`}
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
                          listenSubmitted && q.correctKey === opt.key ? ' is-right' : ''
                        }`}
                        onClick={() => setListenPicks((prev) => ({ ...prev, [q.num]: opt.key }))}
                      >
                        <div className="tb-wb-pic-thumb">
                          <Hsk2WbCrop folder={data.imageFolder} crop={opt.crop} />
                        </div>
                        <span className="tb-wb-pic-choice-letter">{opt.key}</span>
                      </button>
                    ))}
                  </div>
                  {(listenSubmitted || showTranscript) && (
                    <div className="tb-wb-transcript-box">
                      <p lang="zh-CN" style={{ margin: 0 }}>
                        <strong>Đáp án {q.correctKey}:</strong> {q.transcriptZh}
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

        {/* Listening Part II: Q4–6 */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">II</span>
            <div>
              <h4>
                <strong lang="zh-CN">第二部分 · 第4—6题：听对话，选择最匹配的图片。</strong>{' '}
                <span>Listen to each dialogue and choose A / B / C / D</span>
              </h4>
              <p className="tb-ex-vi">
                Ví dụ: {listening.part2Example.line1Zh} / {listening.part2Example.line2Zh} → <strong>{listening.part2Example.answerKey}</strong>
              </p>
            </div>
          </header>

          <div className="tb-wb-pic-grid-4" style={{ marginBottom: 14 }}>
            {listening.part2Pictures.map((pic) => (
              <div key={pic.key} className="tb-wb-shared-pic-card">
                <span className="tb-wb-shared-pic-badge">{pic.key}</span>
                <div className="tb-wb-pic-thumb">
                  <Hsk2WbCrop folder={data.imageFolder} crop={pic.crop} />
                </div>
              </div>
            ))}
          </div>

          <div className="tb-wb-match-rows">
            {listening.part2.map((q) => {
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
                      text={`${q.line1Zh} ${q.line2Zh}`}
                      speakKey={`hsk2wb-l${data.lessonNumber}-q${q.num}`}
                      label={`Nghe hội thoại câu ${q.num}`}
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
                      <p style={{ margin: 0 }} lang="zh-CN">
                        <strong>{q.line1Speaker}:</strong> {q.line1Zh} {showPinyin && <span className="tb-ex-py">{q.line1Pinyin}</span>}
                      </p>
                      {showMeaning && <p className="tb-ex-vi" style={{ margin: 0 }}>{q.line1Vi}</p>}
                      <p style={{ margin: '4px 0 0' }} lang="zh-CN">
                        <strong>{q.line2Speaker}:</strong> {q.line2Zh} {showPinyin && <span className="tb-ex-py">{q.line2Pinyin}</span>}
                      </p>
                      {showMeaning && <p className="tb-ex-vi" style={{ margin: 0 }}>{q.line2Vi}</p>}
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

        {/* Listening Part III: Q7–10 */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">III</span>
            <div>
              <h4>
                <strong lang="zh-CN">第三部分 · 第7—10题：听对话，选择正确答案。</strong>{' '}
                <span>Listen and choose A / B / C</span>
              </h4>
              <p className="tb-ex-vi">Ví dụ: {listening.part3Example.summaryVi} → <strong>{listening.part3Example.answerLabel}</strong></p>
            </div>
          </header>

          <div className="tb-wb-hsk-q-list">
            {listening.part3.map((q) => {
              const picked = listenPicks[q.num];
              const isCorrect = listenSubmitted && picked === q.correctKey;
              const isWrong = listenSubmitted && picked !== q.correctKey;
              const speakText = `${q.dialogue.map((d) => d.zh).join(' ')} ${q.questionZh}`;
              return (
                <div
                  key={q.num}
                  className={`tb-wb-hsk-q-card${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`}
                >
                  <div className="tb-wb-dict-top" style={{ marginBottom: 8 }}>
                    <span className="tb-wb-dict-idx">{q.num}</span>
                    <strong style={{ fontSize: 13.5 }}>Câu {q.num} · Nghe hội thoại và chọn đáp án đúng</strong>
                    <SpeakButton
                      speech={speech}
                      text={speakText}
                      speakKey={`hsk2wb-l${data.lessonNumber}-q${q.num}`}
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
                      {q.dialogue.map((d, dIdx) => (
                        <p key={dIdx} style={{ margin: '2px 0' }} lang="zh-CN">
                          <strong>{d.speaker}:</strong> {d.zh}
                          {showMeaning && <span className="tb-ex-vi"> — {d.vi}</span>}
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
        </article>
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
            <span className="tb-ex-status-pill">
              Đọc: {readCorrectCount}/{readTotal} đúng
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
              <p className="tb-ex-vi">
                Ví dụ: <span lang="zh-CN">{reading.part1Example.sentenceZh}</span> ({reading.part1Example.sentenceVi}) → <strong>{reading.part1Example.answerKey}</strong>
              </p>
            </div>
          </header>

          <div className="tb-wb-pic-grid-4" style={{ marginBottom: 14 }}>
            {reading.part1Pictures.map((pic) => (
              <div key={pic.key} className="tb-wb-shared-pic-card">
                <span className="tb-wb-shared-pic-badge">{pic.key}</span>
                <div className="tb-wb-pic-thumb">
                  <Hsk2WbCrop folder={data.imageFolder} crop={pic.crop} />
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

        {/* Reading Part II: Q14–17 */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">II</span>
            <div>
              <h4>
                <strong lang="zh-CN">第二部分 · 第14—17题：选词填空。</strong>{' '}
                <span>Choose the correct word A–E to fill each blank</span>
              </h4>
              <p className="tb-ex-vi">
                Ví dụ: <span lang="zh-CN">{reading.part2Example.zh}</span> ({reading.part2Example.vi})
              </p>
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
                      {(['A', 'B', 'C', 'D', 'E'] as const).map((k) => (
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

        {/* Reading Part III: Q18–21 */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">III</span>
            <div>
              <h4>
                <strong lang="zh-CN">第三部分 · 第18—21题：匹配句子。</strong>{' '}
                <span>Match each sentence with the right response A–E</span>
              </h4>
              <p className="tb-ex-vi">
                Ví dụ: <span lang="zh-CN">{reading.part3Example.zh}</span> ({reading.part3Example.vi}) → <strong>{reading.part3Example.answerKey}</strong>
              </p>
            </div>
          </header>

          <div className="tb-wb-rules" style={{ marginBottom: 12 }}>
            {reading.part3Options.map((opt) => (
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
                      <strong lang="zh-CN" style={{ fontSize: 15 }}>{q.zh}</strong>
                      {showPinyin && <div className="tb-ex-py">{q.pinyin}</div>}
                      {showMeaning && <div className="tb-ex-vi">{q.vi}</div>}
                    </div>
                    <div className="tb-wb-letter-btns">
                      {(['A', 'B', 'C', 'D', 'E'] as const).map((k) => (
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

        {/* Reading Part IV: Q22–24 */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">IV</span>
            <div>
              <h4>
                <strong lang="zh-CN">第四部分 · 第22—24题：选择正确答案。</strong>{' '}
                <span>Read each passage and choose A / B / C</span>
              </h4>
              <p className="tb-ex-vi">
                Ví dụ: <span lang="zh-CN">{reading.part4Example.passageZh}</span> {reading.part4Example.questionZh} → <strong>{reading.part4Example.answerLabel}</strong>
              </p>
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
                      speakKey={`hsk2wb-l${data.lessonNumber}-q${q.num}`}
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
              Viết: {writeCorrectCount}/{writeTotal} đúng
            </span>
          )}
        </div>

        {/* Writing Part I: Q25–27 */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">I</span>
            <div>
              <h4>
                <strong lang="zh-CN">第一部分 · 第25—27题：根据部件组字。</strong>{' '}
                <span>Choose the radical A–D to form the right character</span>
              </h4>
              <p className="tb-ex-vi">
                Ví dụ: {writing.part1Example.givenDisplay} ({writing.part1Example.pinyin}) → <strong>{writing.part1Example.answerKey}</strong> ({writing.part1Example.completedWord})
              </p>
            </div>
          </header>

          <div className="tb-word-bank-bar">
            {writing.part1Options.map((opt) => (
              <span key={opt.key} className="tb-bank-chip" style={{ cursor: 'default' }}>
                <span className="tb-bank-key">{opt.key}</span>
                <strong lang="zh-CN" style={{ fontSize: 18 }}>{opt.radical}</strong>
                {showMeaning && <small style={{ color: '#64748b' }}>({opt.nameVi})</small>}
              </span>
            ))}
          </div>

          <div className="tb-wb-match-rows">
            {writing.part1.map((q) => {
              const picked = writePicks[q.num];
              const isCorrect = writeSubmitted && picked === q.correctKey;
              const isWrong = writeSubmitted && picked !== q.correctKey;
              return (
                <div
                  key={q.num}
                  className={`tb-wb-match-row${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`}
                >
                  <div className="tb-wb-match-row-head">
                    <span className="tb-wb-dict-idx">{q.num}</span>
                    <div style={{ flex: 1 }}>
                      <strong lang="zh-CN" style={{ fontSize: 17 }}>{q.givenDisplay}</strong>{' '}
                      <span className="tb-ex-py">({q.wordPinyin})</span>
                      {writeSubmitted && (
                        <span className={`tb-wb-dict-key${isCorrect ? ' is-ok' : ' is-err'}`} style={{ marginLeft: 10 }}>
                          {isCorrect ? `✓ ${q.completedWord} (${q.meaningVi})` : `✗ Đáp án ${q.correctKey}: ${q.completedWord} (${q.meaningVi})`}
                        </span>
                      )}
                    </div>
                    <div className="tb-wb-letter-btns">
                      {(['A', 'B', 'C', 'D'] as const).map((k) => (
                        <button
                          key={k}
                          type="button"
                          disabled={writeSubmitted}
                          className={`tb-wb-ex5-num-btn${picked === k ? ' is-picked' : ''}${
                            writeSubmitted && q.correctKey === k ? ' is-right' : ''
                          }`}
                          onClick={() => setWritePicks((prev) => ({ ...prev, [q.num]: k }))}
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

        {/* Writing Part II: Q28–30 */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">II</span>
            <div>
              <h4>
                <strong lang="zh-CN">第二部分 · 第28—30题：根据拼音写汉字。</strong>{' '}
                <span>Type the Chinese character for each Pinyin</span>
              </h4>
              <p className="tb-ex-vi">
                Ví dụ: <span lang="zh-CN">{writing.part2Example.zh}</span> ({writing.part2Example.vi})
              </p>
            </div>
          </header>

          <div className="tb-wb-fill-list">
            {writing.part2.map((q) => {
              const val = writeInputs[q.num] ?? '';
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
                      onChange={(e) => setWriteInputs((prev) => ({ ...prev, [q.num]: e.target.value }))}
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

          <div className="tb-ex-actions">
            {!writeSubmitted ? (
              <button type="button" className="lx-button" onClick={() => setWriteSubmitted(true)}>
                <Icon name="check" size={15} />
                Kiểm tra phần Viết (Câu 25–30)
              </button>
            ) : (
              <button
                type="button"
                className="lx-button lx-button-ghost"
                onClick={() => {
                  setWritePicks({});
                  setWriteInputs({});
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
