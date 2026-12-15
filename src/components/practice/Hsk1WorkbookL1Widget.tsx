'use client';

import AnswerHint from './AnswerHint';
import { useId, useRef, useState } from 'react';

import { HSK1_WB_L1_DATA } from '../../data/hsk1WorkbookL1Data';
import type { useChineseSpeech } from '../../lib/useChineseSpeech';
import Icon from '../ui/Icon';
import Hsk1ImageCrop from './Hsk1ImageCrop';
import SpeakButton from './SpeakButton';

function ToneChart() {
  const { alt, contours } = HSK1_WB_L1_DATA.pronunciation.part3Tones.toneChart;
  const arrowId = useId();
  const pitchY = (level: number) => 40 + (5 - level) * 23;

  return (
    <svg className="tb-wb-tone-chart" viewBox="0 0 440 152" role="img" aria-label={alt}>
      <defs>
        <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="4" markerHeight="4" orient="auto">
          <path d="M0 0 L8 4 L0 8 Z" fill="#16675d" />
        </marker>
      </defs>
      {[5, 4, 3, 2, 1].map((level) => (
        <g key={level} transform={`translate(0 ${pitchY(level)})`}>
          <text x="10" y="5" fill="#526674" fontSize="15">{level}</text>
          <line x1="28" x2="425" stroke="#c8d6d3" strokeDasharray="3 3" />
        </g>
      ))}
      {contours.map(({ label, pitch }, index) => (
        <g key={label} transform={`translate(${45 + index * 100} 0)`}>
          <text x="30" y="23" textAnchor="middle" lang="zh-CN" fontSize="18" fill="#253936">{label}</text>
          <polyline
            points={pitch.map((level, i) => `${(60 * i) / (pitch.length - 1)},${pitchY(level)}`).join(' ')}
            fill="none"
            stroke="#16675d"
            strokeWidth="3.5"
            strokeLinejoin="round"
            markerEnd={`url(#${arrowId})`}
          />
        </g>
      ))}
    </svg>
  );
}

function WorkbookAudioBar({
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

export default function Hsk1WorkbookL1Widget({
  showPinyin,
  showMeaning,
  speech,
}: {
  showPinyin: boolean;
  showMeaning: boolean;
  speech: ReturnType<typeof useChineseSpeech>;
}) {
  const wb = HSK1_WB_L1_DATA;
  const { pronunciation, practice } = wb;

  // Ex 2: Write initials (15 items)
  const [initInputs, setInitInputs] = useState<Record<string, string>>({});
  const [initSubmitted, setInitSubmitted] = useState(false);

  // Ex 3: Write finals (15 items)
  const [finInputs, setFinInputs] = useState<Record<string, string>>({});
  const [finSubmitted, setFinSubmitted] = useState(false);

  // Ex 4: Mark tones (12 items)
  const [tonePicks, setTonePicks] = useState<Record<string, 1 | 2 | 3 | 4>>({});
  const [toneSubmitted, setToneSubmitted] = useState(false);

  // Ex 5: Picture -> dialogue (3 items)
  const [picPicks, setPicPicks] = useState<Record<string, 1 | 2 | 3>>({});
  const [picSubmitted, setPicSubmitted] = useState(false);

  const initCorrectCount = initSubmitted
    ? practice.ex2WriteInitials.items.filter(
        (it) => (initInputs[it.id] ?? '').trim().toLowerCase() === it.answerInitial,
      ).length
    : 0;

  const finCorrectCount = finSubmitted
    ? practice.ex3WriteFinals.items.filter((it) =>
        it.acceptedFinals.includes((finInputs[it.id] ?? '').trim().toLowerCase()),
      ).length
    : 0;

  const toneCorrectCount = toneSubmitted
    ? practice.ex4MarkTones.items.filter((it) => tonePicks[it.id] === it.correctTone).length
    : 0;

  const picCorrectCount = picSubmitted
    ? practice.ex5PictureDialogue.pictures.filter((p) => picPicks[p.id] === p.correctDialogueNum).length
    : 0;

  const speakSyllable = (speakChar: string, pinyin: string, key: string) => {
    speech.speak(speakChar, { key, pinyin });
  };

  return (
    <section className="tb-wb-wrapper tb-wb-l1" aria-label="Sách bài tập HSK 1 Bài 1">
      <div className="tb-wb-hero">
        <span className="tb-section-kicker">Sách bài tập chuẩn · 新HSK教程 1 学练手册 (Trang {wb.pageRange})</span>
        <h3 className="tb-vocab-slide-title">
          Bài tập Bài 1: <span lang="zh-CN">{wb.titleZh}</span> ({wb.titleEn})
        </h3>
        <p className="tb-vocab-slide-desc">
          Trọn bộ bài tập từ sách bài tập chuẩn gồm phần <strong>一、语音 (Ngữ âm — 3 mục)</strong> và <strong>二、听读练 (Nghe, đọc &amp; luyện tập — 5 bài tập)</strong> có phát âm, ảnh minh họa và chấm điểm tự động.
        </p>
      </div>

      {/* ===================================================================== */}
      {/* PHẦN I: 一、语音 (Pronunciation)                                       */}
      {/* ===================================================================== */}
      <div className="tb-wb-part">
        <div className="tb-section-ribbon-row">
          <div className="tb-section-ribbon">
            <span className="tb-ribbon-zh" lang="zh-CN">一、语音</span>
            <span className="tb-ribbon-en">Pronunciation · Ngữ âm (Track {pronunciation.trackLabel} · Trang 001–003)</span>
          </div>
        </div>

        <WorkbookAudioBar
          src={pronunciation.audioSrc}
          trackLabel={pronunciation.trackLabel}
          titleVi={pronunciation.audioTitleVi}
        />

        {/* 1. 汉语音节 Chinese Syllables */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">1</span>
            <div>
              <h4>
                <strong lang="zh-CN">{pronunciation.part1Syllables.titleZh}</strong>{' '}
                <span>{pronunciation.part1Syllables.titleEn}</span>
              </h4>
              {showMeaning && <p className="tb-ex-vi">{pronunciation.part1Syllables.titleVi}</p>}
            </div>
          </header>

          <p className="tb-wb-desc-zh" lang="zh-CN">{pronunciation.part1Syllables.descZh}</p>
          <p className="tb-ex-vi">
            {showMeaning ? pronunciation.part1Syllables.descVi : pronunciation.part1Syllables.descEn}
          </p>

          <div className="tb-wb-table-wrap">
            <table className="tb-wb-table">
              <thead>
                <tr>
                  <th>声母<br /><small>Thanh mẫu</small></th>
                  <th>韵母<br /><small>Vận mẫu</small></th>
                  <th>声调<br /><small>Thanh điệu</small></th>
                  <th>音节<br /><small>Âm tiết</small></th>
                  <th>例字<br /><small>Ví dụ</small></th>
                  <th>Nghe</th>
                </tr>
              </thead>
              <tbody>
                {pronunciation.part1Syllables.tableRows.map((row, idx) => (
                  <tr key={idx}>
                    <td>{row.initial || '—'}</td>
                    <td>{row.final}</td>
                    <td className="tb-wb-tone-cell">{row.toneMark}</td>
                    <td><strong>{row.syllable}</strong></td>
                    <td>
                      <span lang="zh-CN" className="tb-wb-hanzi-sm">{row.exampleChar}</span>
                      {showMeaning && <small className="tb-wb-meaning-inline"> ({row.meaningVi})</small>}
                    </td>
                    <td>
                      <SpeakButton
                        speech={speech}
                        text={row.exampleChar}
                        pinyin={row.syllable}
                        speakKey={`wb1-syl-row-${idx}`}
                        label={`Nghe ${row.syllable}`}
                        small
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="tb-ex-instruction" style={{ marginTop: 14 }}>
            <span className="tb-red-square" aria-hidden="true" />
            <strong lang="zh-CN">{pronunciation.part1Syllables.pictureInstructionZh}</strong>{' '}
            <span>
              {showMeaning
                ? pronunciation.part1Syllables.pictureInstructionVi
                : pronunciation.part1Syllables.pictureInstructionEn}
            </span>
          </p>

          <div className="tb-wb-pic-grid-4">
            {pronunciation.part1Syllables.pictures.map((card) => (
              <button
                key={card.id}
                type="button"
                className="tb-wb-pic-card"
                onClick={() => speakSyllable(card.hanzi, card.pinyin, card.id)}
                title={`Bấm để nghe: ${card.hanzi} (${card.pinyin})`}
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
        </article>

        {/* 2. 声母和韵母（1）Initials and Finals (1) */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">2</span>
            <div>
              <h4>
                <strong lang="zh-CN">{pronunciation.part2InitialsFinals.titleZh}</strong>{' '}
                <span>{pronunciation.part2InitialsFinals.titleEn}</span>
              </h4>
              {showMeaning && <p className="tb-ex-vi">{pronunciation.part2InitialsFinals.titleVi}</p>}
            </div>
          </header>

          <div className="tb-wb-rules">
            {pronunciation.part2InitialsFinals.rulesZh.map((zh, i) => (
              <div key={i} className="tb-wb-rule-item">
                <p lang="zh-CN">{zh}</p>
                {showMeaning && <p className="tb-ex-vi">{pronunciation.part2InitialsFinals.rulesVi[i]}</p>}
              </div>
            ))}
          </div>

          <p className="tb-ex-instruction" style={{ marginTop: 12 }}>
            <span className="tb-red-square" aria-hidden="true" />
            <strong lang="zh-CN">{pronunciation.part2InitialsFinals.instructionZh}</strong>{' '}
            <span>
              {showMeaning
                ? pronunciation.part2InitialsFinals.instructionVi
                : pronunciation.part2InitialsFinals.instructionEn}
            </span>
          </p>

          <div className="tb-wb-if-grid">
            <div className="tb-wb-if-box">
              <div className="tb-wb-if-head">声母 · Initials (Thanh mẫu)</div>
              <div className="tb-wb-if-rows">
                {pronunciation.part2InitialsFinals.initialRows.map((row, rIdx) => (
                  <div key={rIdx} className="tb-wb-chip-row">
                    {row.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        className="tb-wb-sound-chip"
                        onClick={() => speakSyllable(item.speakChar, item.label, `wb1-init-${item.label}`)}
                      >
                        <span>{item.label}</span>
                        <Icon name="volume" size={12} />
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="tb-wb-if-box">
              <div className="tb-wb-if-head">韵母 · Finals (Vận mẫu)</div>
              <div className="tb-wb-if-rows">
                {pronunciation.part2InitialsFinals.finalRows.map((row, rIdx) => (
                  <div key={rIdx} className="tb-wb-chip-row">
                    {row.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        className="tb-wb-sound-chip"
                        onClick={() => speakSyllable(item.speakChar, item.label, `wb1-fin-${item.label}`)}
                      >
                        <span>{item.label}</span>
                        <Icon name="volume" size={12} />
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </article>

        {/* 3. 声调 Tones */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">3</span>
            <div>
              <h4>
                <strong lang="zh-CN">{pronunciation.part3Tones.titleZh}</strong>{' '}
                <span>{pronunciation.part3Tones.titleEn}</span>
              </h4>
              {showMeaning && <p className="tb-ex-vi">{pronunciation.part3Tones.titleVi}</p>}
            </div>
          </header>

          <p className="tb-wb-desc-zh" lang="zh-CN">{pronunciation.part3Tones.descZh}</p>
          <p className="tb-ex-vi">
            {showMeaning ? pronunciation.part3Tones.descVi : pronunciation.part3Tones.descEn}
          </p>

          <ToneChart />

          <p className="tb-ex-instruction" style={{ marginTop: 12 }}>
            <span className="tb-red-square" aria-hidden="true" />
            <strong lang="zh-CN">{pronunciation.part3Tones.drillInstructionZh}</strong>{' '}
            <span>
              {showMeaning
                ? pronunciation.part3Tones.drillInstructionVi
                : pronunciation.part3Tones.drillInstructionEn}
            </span>
          </p>

          <div className="tb-wb-drill-table">
            {pronunciation.part3Tones.drillRows.map((row, rIdx) => (
              <div key={rIdx} className="tb-wb-drill-row-4">
                {row.map((cell, cIdx) =>
                  cell ? (
                    <button
                      key={cIdx}
                      type="button"
                      className="tb-wb-sound-chip is-wide"
                      onClick={() => speakSyllable(cell.speakChar, cell.pinyin, `wb1-p3-drill-${rIdx}-${cIdx}`)}
                    >
                      <span>{cell.pinyin}</span>
                      <Icon name="volume" size={12} />
                    </button>
                  ) : (
                    <span key={cIdx} className="tb-wb-drill-empty" aria-hidden="true" />
                  ),
                )}
              </div>
            ))}
          </div>

          <p className="tb-ex-instruction" style={{ marginTop: 16 }}>
            <span className="tb-red-square" aria-hidden="true" />
            <strong lang="zh-CN">{pronunciation.part3Tones.pictureInstructionZh}</strong>{' '}
            <span>
              {showMeaning
                ? pronunciation.part3Tones.pictureInstructionVi
                : pronunciation.part3Tones.pictureInstructionEn}
            </span>
          </p>

          <div className="tb-wb-pic-grid-4">
            {pronunciation.part3Tones.pictures.map((card) => (
              <button
                key={card.id}
                type="button"
                className="tb-wb-pic-card"
                onClick={() => speakSyllable(card.hanzi, card.pinyin, card.id)}
                title={`Bấm để nghe: ${card.hanzi} (${card.pinyin})`}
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
        </article>
      </div>

      {/* ===================================================================== */}
      {/* PHẦN II: 二、听读练 (Listen, Read, and Practice · Trang 004)            */}
      {/* ===================================================================== */}
      <div className="tb-wb-part">
        <div className="tb-section-ribbon-row">
          <div className="tb-section-ribbon">
            <span className="tb-ribbon-zh" lang="zh-CN">二、听读练</span>
            <span className="tb-ribbon-en">Listen, Read, and Practice · Nghe, đọc &amp; luyện tập (Track {practice.trackLabel} · Trang 004)</span>
          </div>
        </div>

        <WorkbookAudioBar
          src={practice.audioSrc}
          trackLabel={practice.trackLabel}
          titleVi={practice.audioTitleVi}
        />

        {/* Bài 1: 听录音，朗读音节 (32 âm tiết) */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">1</span>
            <div>
              <h4>
                <strong lang="zh-CN">{practice.ex1ReadAloud.titleZh}</strong>{' '}
                <span>{practice.ex1ReadAloud.titleEn}</span>
              </h4>
              {showMeaning && <p className="tb-ex-vi">{practice.ex1ReadAloud.titleVi}</p>}
            </div>
          </header>

          <div className="tb-wb-read-2col">
            {[practice.ex1ReadAloud.leftTable, practice.ex1ReadAloud.rightTable].map((tbl, tIdx) => (
              <div key={tIdx} className="tb-wb-drill-table">
                {tbl.map((row, rIdx) => (
                  <div key={rIdx} className="tb-wb-drill-row-4">
                    {row.map((cell, cIdx) => (
                      <button
                        key={cIdx}
                        type="button"
                        className="tb-wb-sound-chip is-wide"
                        onClick={() =>
                          speakSyllable(cell.speakChar, cell.pinyin, `wb1-ex1-${tIdx}-${rIdx}-${cIdx}`)
                        }
                      >
                        <span>{cell.pinyin}</span>
                        <Icon name="volume" size={12} />
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </article>

        {/* Bài 2: 听录音，写出听到的声母并大声朗读 (15 câu) */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">2</span>
            <div>
              <h4>
                <strong lang="zh-CN">{practice.ex2WriteInitials.titleZh}</strong>{' '}
                <span>{practice.ex2WriteInitials.titleEn}</span>
              </h4>
              {showMeaning && <p className="tb-ex-vi">{practice.ex2WriteInitials.titleVi}</p>}
            </div>
            {initSubmitted && (
              <span className="tb-ex-status-pill" style={{ marginLeft: 'auto' }}>
                {initCorrectCount}/{practice.ex2WriteInitials.items.length} đúng
              </span>
            )}
          </header>

          <div className="tb-wb-dictation-grid-5">
            {practice.ex2WriteInitials.items.map((item, idx) => {
              const val = initInputs[item.id] ?? '';
              const isCorrect = initSubmitted && val.trim().toLowerCase() === item.answerInitial;
              const isWrong = initSubmitted && !isCorrect;
              return (
                <div
                  key={item.id}
                  className={`tb-wb-dict-cell${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`}
                >
                  <div className="tb-wb-dict-top">
                    <span className="tb-wb-dict-idx">{idx + 1}</span>
                    <SpeakButton
                      speech={speech}
                      text={item.speakChar}
                      pinyin={item.fullPinyin}
                      speakKey={`wb1-ex2-${item.id}`}
                      label={`Nghe câu ${idx + 1}`}
                      small
                    />
                  </div>
                  <div className="tb-wb-dict-input-row">
                    <input
                      type="text"
                      maxLength={2}
                      value={val}
                      disabled={initSubmitted}
                      placeholder="?"
                      aria-label={`Thanh mẫu câu ${idx + 1}`}
                      onChange={(e) => setInitInputs((prev) => ({ ...prev, [item.id]: e.target.value }))}
                    />
                    <span className="tb-wb-dict-fixed">{item.finalDisplay}</span>
                  </div>
                  {initSubmitted && (
                    <span className={`tb-ex-feedback ${isCorrect ? 'is-ok' : 'is-err'}`}>
                      {isCorrect ? '✓ Chính xác!' : '✗ Chưa đúng.'}
                    </span>
                  )}
                  <AnswerHint key={initSubmitted ? 'review' : 'practice'}>{item.answerInitial} ({item.fullPinyin})</AnswerHint>
                </div>
              );
            })}
          </div>

          <div className="tb-ex-actions">
            {!initSubmitted ? (
              <button type="button" className="lx-button" onClick={() => setInitSubmitted(true)}>
                <Icon name="check" size={15} />
                Kiểm tra Bài 2
              </button>
            ) : (
              <button
                type="button"
                className="lx-button lx-button-ghost"
                onClick={() => {
                  setInitInputs({});
                  setInitSubmitted(false);
                }}
              >
                Làm lại Bài 2
              </button>
            )}
          </div>
        </article>

        {/* Bài 3: 听录音，写出听到的韵母并大声朗读 (15 câu) */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">3</span>
            <div>
              <h4>
                <strong lang="zh-CN">{practice.ex3WriteFinals.titleZh}</strong>{' '}
                <span>{practice.ex3WriteFinals.titleEn}</span>
              </h4>
              {showMeaning && <p className="tb-ex-vi">{practice.ex3WriteFinals.titleVi}</p>}
            </div>
            {finSubmitted && (
              <span className="tb-ex-status-pill" style={{ marginLeft: 'auto' }}>
                {finCorrectCount}/{practice.ex3WriteFinals.items.length} đúng
              </span>
            )}
          </header>

          <div className="tb-wb-dictation-grid-5">
            {practice.ex3WriteFinals.items.map((item, idx) => {
              const val = finInputs[item.id] ?? '';
              const isCorrect =
                finSubmitted && item.acceptedFinals.includes(val.trim().toLowerCase());
              const isWrong = finSubmitted && !isCorrect;
              return (
                <div
                  key={item.id}
                  className={`tb-wb-dict-cell${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`}
                >
                  <div className="tb-wb-dict-top">
                    <span className="tb-wb-dict-idx">{idx + 1}</span>
                    <SpeakButton
                      speech={speech}
                      text={item.speakChar}
                      pinyin={item.fullPinyin}
                      speakKey={`wb1-ex3-${item.id}`}
                      label={`Nghe câu ${idx + 1}`}
                      small
                    />
                  </div>
                  <div className="tb-wb-dict-input-row">
                    <span className="tb-wb-dict-fixed">{item.initialDisplay}</span>
                    <input
                      type="text"
                      maxLength={5}
                      value={val}
                      disabled={finSubmitted}
                      placeholder="vận mẫu"
                      aria-label={`Vận mẫu câu ${idx + 1}`}
                      onChange={(e) => setFinInputs((prev) => ({ ...prev, [item.id]: e.target.value }))}
                    />
                  </div>
                  {finSubmitted && (
                    <span className={`tb-ex-feedback ${isCorrect ? 'is-ok' : 'is-err'}`}>
                      {isCorrect ? '✓ Chính xác!' : '✗ Chưa đúng.'}
                    </span>
                  )}
                  <AnswerHint key={finSubmitted ? 'review' : 'practice'}>{item.answerFinal} ({item.fullPinyin})</AnswerHint>
                </div>
              );
            })}
          </div>

          <div className="tb-ex-actions">
            {!finSubmitted ? (
              <button type="button" className="lx-button" onClick={() => setFinSubmitted(true)}>
                <Icon name="check" size={15} />
                Kiểm tra Bài 3
              </button>
            ) : (
              <button
                type="button"
                className="lx-button lx-button-ghost"
                onClick={() => {
                  setFinInputs({});
                  setFinSubmitted(false);
                }}
              >
                Làm lại Bài 3
              </button>
            )}
          </div>
        </article>

        {/* Bài 4: 听录音，写出听到的声调并大声朗读 (12 câu) */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">4</span>
            <div>
              <h4>
                <strong lang="zh-CN">{practice.ex4MarkTones.titleZh}</strong>{' '}
                <span>{practice.ex4MarkTones.titleEn}</span>
              </h4>
              {showMeaning && <p className="tb-ex-vi">{practice.ex4MarkTones.titleVi}</p>}
            </div>
            {toneSubmitted && (
              <span className="tb-ex-status-pill" style={{ marginLeft: 'auto' }}>
                {toneCorrectCount}/{practice.ex4MarkTones.items.length} đúng
              </span>
            )}
          </header>

          <div className="tb-wb-tone-grid-4">
            {practice.ex4MarkTones.items.map((item, idx) => {
              const picked = tonePicks[item.id];
              const isCorrect = toneSubmitted && picked === item.correctTone;
              const isWrong = toneSubmitted && picked !== item.correctTone;
              const displayWord = picked ? item.toneOptions[picked - 1] : item.baseSyllable;
              return (
                <div
                  key={item.id}
                  className={`tb-wb-tone-card${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`}
                >
                  <div className="tb-wb-dict-top">
                    <span className="tb-wb-dict-idx">{idx + 1}</span>
                    <strong className="tb-wb-tone-word">{displayWord}</strong>
                    <SpeakButton
                      speech={speech}
                      text={item.speakChar}
                      pinyin={item.toneOptions[item.correctTone - 1]}
                      speakKey={`wb1-ex4-${item.id}`}
                      label={`Nghe âm tiết ${idx + 1}`}
                      small
                    />
                  </div>
                  <div className="tb-wb-tone-btns" role="group" aria-label={`Chọn thanh điệu cho ${item.baseSyllable}`}>
                    {([1, 2, 3, 4] as const).map((t) => {
                      const mark = t === 1 ? 'ˉ' : t === 2 ? 'ˊ' : t === 3 ? 'ˇ' : 'ˋ';
                      return (
                        <button
                          key={t}
                          type="button"
                          disabled={toneSubmitted}
                          className={`tb-wb-tone-btn${picked === t ? ' is-picked' : ''}${
                            isCorrect && item.correctTone === t ? ' is-right' : ''
                          }`}
                          onClick={() => setTonePicks((prev) => ({ ...prev, [item.id]: t }))}
                          title={`Thanh ${t} (${item.toneOptions[t - 1]})`}
                        >
                          {t} {mark}
                        </button>
                      );
                    })}
                  </div>
                  {toneSubmitted && (
                    <span className={`tb-ex-feedback ${isCorrect ? 'is-ok' : 'is-err'}`}>
                      {isCorrect ? '✓ Chính xác!' : '✗ Chưa đúng.'}
                    </span>
                  )}
                  <AnswerHint key={toneSubmitted ? 'review' : 'practice'}>Thanh {item.correctTone} ({item.toneOptions[item.correctTone - 1]})</AnswerHint>
                </div>
              );
            })}
          </div>

          <div className="tb-ex-actions">
            {!toneSubmitted ? (
              <button type="button" className="lx-button" onClick={() => setToneSubmitted(true)}>
                <Icon name="check" size={15} />
                Kiểm tra Bài 4
              </button>
            ) : (
              <button
                type="button"
                className="lx-button lx-button-ghost"
                onClick={() => {
                  setTonePicks({});
                  setToneSubmitted(false);
                }}
              >
                Làm lại Bài 4
              </button>
            )}
          </div>
        </article>

        {/* Bài 5: 看图片，选择正确的对话 (3 ảnh ↔ 3 hội thoại) */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">5</span>
            <div>
              <h4>
                <strong lang="zh-CN">{practice.ex5PictureDialogue.titleZh}</strong>{' '}
                <span>{practice.ex5PictureDialogue.titleEn}</span>
              </h4>
              {showMeaning && <p className="tb-ex-vi">{practice.ex5PictureDialogue.titleVi}</p>}
            </div>
            {picSubmitted && (
              <span className="tb-ex-status-pill" style={{ marginLeft: 'auto' }}>
                {picCorrectCount}/{practice.ex5PictureDialogue.pictures.length} đúng
              </span>
            )}
          </header>

          <div className="tb-wb-ex5-pics">
            {practice.ex5PictureDialogue.pictures.map((pic) => {
              const picked = picPicks[pic.id];
              const isCorrect = picSubmitted && picked === pic.correctDialogueNum;
              const isWrong = picSubmitted && picked !== pic.correctDialogueNum;
              return (
                <div
                  key={pic.id}
                  className={`tb-wb-ex5-pic-card${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`}
                >
                  <div className="tb-wb-ex5-photo">
                    <Hsk1ImageCrop className="tb-ex-crop" crop={pic.crop} />
                  </div>
                  <div className="tb-wb-ex5-pick-row">
                    <span>{pic.label}:</span>
                    {([1, 2, 3] as const).map((num) => (
                      <button
                        key={num}
                        type="button"
                        disabled={picSubmitted}
                        className={`tb-wb-ex5-num-btn${picked === num ? ' is-picked' : ''}${
                          isCorrect && pic.correctDialogueNum === num ? ' is-right' : ''
                        }`}
                        onClick={() => setPicPicks((prev) => ({ ...prev, [pic.id]: num }))}
                      >
                        {num === 1 ? '①' : num === 2 ? '②' : '③'}
                      </button>
                    ))}
                  </div>
                  {picSubmitted && (
                    <span className={`tb-ex-feedback ${isCorrect ? 'is-ok' : 'is-err'}`}>
                      {isCorrect ? '✓ Chính xác!' : '✗ Chưa đúng.'}
                    </span>
                  )}
                  <AnswerHint key={picSubmitted ? 'review' : 'practice'}><strong>{pic.correctDialogueNum}</strong> · {pic.explanationVi}</AnswerHint>
                </div>
              );
            })}
          </div>

          <div className="tb-wb-ex5-dialogues">
            {practice.ex5PictureDialogue.dialogues.map((d) => (
              <div key={d.num} className="tb-wb-ex5-dlg-card">
                <div className="tb-wb-ex5-dlg-head">
                  <span className="tb-wb-ex5-dlg-badge">{d.badge}</span>
                  <SpeakButton
                    speech={speech}
                    text={`${d.lineAZh} ${d.lineBZh}`}
                    speakKey={`wb1-ex5-dlg-${d.num}`}
                    label={`Nghe hội thoại ${d.num}`}
                    small
                  />
                </div>
                <div className="tb-wb-ex5-dlg-line">
                  <strong>A:</strong>{' '}
                  <span lang="zh-CN">{d.lineAZh}</span>
                  {showPinyin && <small className="tb-ex-py"> {d.lineAPinyin}</small>}
                  {showMeaning && <small className="tb-ex-vi"> — {d.lineAVi}</small>}
                </div>
                <div className="tb-wb-ex5-dlg-line">
                  <strong>B:</strong>{' '}
                  <span lang="zh-CN">{d.lineBZh}</span>
                  {showPinyin && <small className="tb-ex-py"> {d.lineBPinyin}</small>}
                  {showMeaning && <small className="tb-ex-vi"> — {d.lineBVi}</small>}
                </div>
              </div>
            ))}
          </div>

          <div className="tb-ex-actions">
            {!picSubmitted ? (
              <button
                type="button"
                className="lx-button"
                disabled={Object.keys(picPicks).length < practice.ex5PictureDialogue.pictures.length}
                onClick={() => setPicSubmitted(true)}
              >
                <Icon name="check" size={15} />
                Kiểm tra Bài 5
              </button>
            ) : (
              <button
                type="button"
                className="lx-button lx-button-ghost"
                onClick={() => {
                  setPicPicks({});
                  setPicSubmitted(false);
                }}
              >
                Làm lại Bài 5
              </button>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
