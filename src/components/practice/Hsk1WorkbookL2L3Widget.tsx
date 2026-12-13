'use client';

import { useEffect, useRef, useState } from 'react';

import type { CropRect } from '../../data/hsk1Lesson1Data';
import {
  HSK1_WB_PAGE_HEIGHT,
  HSK1_WB_PAGE_WIDTH,
  HSK1_WB_PHONETIC_LESSONS,
} from '../../data/hsk1WorkbookL2L3Data';
import type { useChineseSpeech } from '../../lib/useChineseSpeech';
import Icon from '../ui/Icon';
import SpeakButton from './SpeakButton';

function WorkbookCrop({
  folder,
  crop,
  className = '',
}: {
  folder: string;
  crop: CropRect;
  className?: string;
}) {
  const aspect = (crop.w * HSK1_WB_PAGE_WIDTH) / (crop.h * HSK1_WB_PAGE_HEIGHT);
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

const CIRCLED_NUMS: Record<1 | 2 | 3 | 4, string> = {
  1: '①',
  2: '②',
  3: '③',
  4: '④',
};

export default function Hsk1WorkbookL2L3Widget({
  lessonNumber,
  showPinyin,
  showMeaning,
  speech,
}: {
  lessonNumber: 2 | 3;
  showPinyin: boolean;
  showMeaning: boolean;
  speech: ReturnType<typeof useChineseSpeech>;
}) {
  const wb = HSK1_WB_PHONETIC_LESSONS[lessonNumber];
  const { pronunciation, practice } = wb;

  const [initInputs, setInitInputs] = useState<Record<string, string>>({});
  const [initSubmitted, setInitSubmitted] = useState(false);

  const [finInputs, setFinInputs] = useState<Record<string, string>>({});
  const [finSubmitted, setFinSubmitted] = useState(false);

  const [tonePicks, setTonePicks] = useState<Record<string, 1 | 2 | 3 | 4>>({});
  const [toneSubmitted, setToneSubmitted] = useState(false);

  const [picPicks, setPicPicks] = useState<Record<string, 1 | 2 | 3 | 4>>({});
  const [picSubmitted, setPicSubmitted] = useState(false);

  useEffect(() => {
    setInitInputs({});
    setInitSubmitted(false);
    setFinInputs({});
    setFinSubmitted(false);
    setTonePicks({});
    setToneSubmitted(false);
    setPicPicks({});
    setPicSubmitted(false);
  }, [lessonNumber]);

  const initCorrectCount = initSubmitted
    ? practice.ex1WriteInitials.items.filter(
        (it) => (initInputs[it.id] ?? '').trim().toLowerCase() === it.answerInitial,
      ).length
    : 0;

  const finCorrectCount = finSubmitted
    ? practice.ex2WriteFinals.items.filter((it) =>
        it.acceptedFinals.includes((finInputs[it.id] ?? '').trim().toLowerCase()),
      ).length
    : 0;

  const toneCorrectCount = toneSubmitted
    ? practice.ex3MarkTones.items.filter((it) => tonePicks[it.id] === it.correctTone).length
    : 0;

  const picCorrectCount = picSubmitted
    ? practice.ex4PictureDialogue.pictures.filter((p) => picPicks[p.id] === p.correctDialogueNum).length
    : 0;

  const speakSyllable = (speakChar: string, pinyin: string, key: string) => {
    speech.speak(speakChar, { key, pinyin });
  };

  const initGridClass =
    practice.ex1WriteInitials.gridCols === 3 ? 'tb-wb-dictation-grid-3' : 'tb-wb-dictation-grid-4';
  const toneGridClass =
    practice.ex3MarkTones.gridCols === 5 ? 'tb-wb-tone-grid-5' : 'tb-wb-tone-grid-4';

  return (
    <section className="tb-wb-wrapper" aria-label={`Sách bài tập HSK 1 Bài ${lessonNumber}`}>
      <div className="tb-wb-hero">
        <span className="tb-section-kicker">
          Sách bài tập chuẩn · 新HSK教程 1 学练手册 (Trang {wb.pageRange})
        </span>
        <h3 className="tb-vocab-slide-title">
          Bài tập Bài {lessonNumber}: <span lang="zh-CN">{wb.titleZh}</span> ({wb.titleEn})
        </h3>
        <p className="tb-vocab-slide-desc">
          Trọn bộ bài tập từ sách bài tập chuẩn gồm phần{' '}
          <strong>一、语音 (Ngữ âm — Thanh mẫu/Vận mẫu &amp; Quy tắc chính tả)</strong> và{' '}
          <strong>二、听读练 (Nghe, đọc &amp; luyện tập — 4 bài tập)</strong> có audio phòng thu gốc, ảnh minh họa và chấm điểm tự động.
        </p>
      </div>

      {/* ===================================================================== */}
      {/* PHẦN I: 一、语音 (Pronunciation)                                       */}
      {/* ===================================================================== */}
      <div className="tb-wb-part">
        <div className="tb-section-ribbon-row">
          <div className="tb-section-ribbon">
            <span className="tb-ribbon-zh" lang="zh-CN">一、语音</span>
            <span className="tb-ribbon-en">
              Pronunciation · Ngữ âm (Track {pronunciation.trackLabel} · Trang {pronunciation.pageRange})
            </span>
          </div>
        </div>

        <WorkbookAudioBar
          src={pronunciation.audioSrc}
          trackLabel={pronunciation.trackLabel}
          titleVi={pronunciation.audioTitleVi}
        />

        {/* 1. 声母和韵母 */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">1</span>
            <div>
              <h4>
                <strong lang="zh-CN">{pronunciation.part1InitialsFinals.titleZh}</strong>{' '}
                <span>{pronunciation.part1InitialsFinals.titleEn}</span>
              </h4>
              {showMeaning && <p className="tb-ex-vi">{pronunciation.part1InitialsFinals.titleVi}</p>}
            </div>
          </header>

          <p className="tb-wb-desc-zh" lang="zh-CN">{pronunciation.part1InitialsFinals.descZh}</p>
          <p className="tb-ex-vi">
            {showMeaning
              ? pronunciation.part1InitialsFinals.descVi
              : pronunciation.part1InitialsFinals.descEn}
          </p>

          <p className="tb-ex-instruction" style={{ marginTop: 12 }}>
            <span className="tb-red-square" aria-hidden="true" />
            <strong lang="zh-CN">{pronunciation.part1InitialsFinals.instructionZh}</strong>{' '}
            <span>
              {showMeaning
                ? pronunciation.part1InitialsFinals.instructionVi
                : pronunciation.part1InitialsFinals.instructionEn}
            </span>
          </p>

          <div className="tb-wb-if-grid">
            <div className="tb-wb-if-box">
              <div className="tb-wb-if-head">声母 · Initials (Thanh mẫu)</div>
              <div className="tb-wb-if-rows">
                {pronunciation.part1InitialsFinals.initialRows.map((row, rIdx) => (
                  <div key={rIdx} className="tb-wb-chip-row">
                    {row.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        className="tb-wb-sound-chip"
                        onClick={() =>
                          speakSyllable(item.speakChar, item.label, `wb${lessonNumber}-init-${item.label}`)
                        }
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
                {pronunciation.part1InitialsFinals.finalRows.map((row, rIdx) => (
                  <div key={rIdx} className="tb-wb-chip-row">
                    {row.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        className="tb-wb-sound-chip"
                        onClick={() =>
                          speakSyllable(item.speakChar, item.label, `wb${lessonNumber}-fin-${item.label}`)
                        }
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

          {/* Drill syllables */}
          <p className="tb-ex-instruction" style={{ marginTop: 14 }}>
            <span className="tb-red-square" aria-hidden="true" />
            <strong lang="zh-CN">{pronunciation.part1InitialsFinals.drillInstructionZh}</strong>{' '}
            <span>
              {showMeaning
                ? pronunciation.part1InitialsFinals.drillInstructionVi
                : pronunciation.part1InitialsFinals.drillInstructionEn}
            </span>
          </p>

          <div className="tb-wb-drill-table">
            {pronunciation.part1InitialsFinals.drillRows.map((row, rIdx) => (
              <div
                key={rIdx}
                className={row.length <= 4 ? 'tb-wb-drill-row-4' : 'tb-wb-drill-row-flex'}
              >
                {row.map((cell, cIdx) => (
                  <button
                    key={cIdx}
                    type="button"
                    className={`tb-wb-sound-chip${row.length <= 4 ? ' is-wide' : ''}`}
                    onClick={() =>
                      speakSyllable(
                        cell.speakChar,
                        cell.pinyin,
                        `wb${lessonNumber}-p1-drill-${rIdx}-${cIdx}`,
                      )
                    }
                  >
                    <span>{cell.pinyin}</span>
                    <Icon name="volume" size={12} />
                  </button>
                ))}
              </div>
            ))}
          </div>

          {/* Picture cards (8 items) */}
          <p className="tb-ex-instruction" style={{ marginTop: 16 }}>
            <span className="tb-red-square" aria-hidden="true" />
            <strong lang="zh-CN">{pronunciation.part1InitialsFinals.pictureInstructionZh}</strong>{' '}
            <span>
              {showMeaning
                ? pronunciation.part1InitialsFinals.pictureInstructionVi
                : pronunciation.part1InitialsFinals.pictureInstructionEn}
            </span>
          </p>

          <div className="tb-wb-pic-grid-4">
            {pronunciation.part1InitialsFinals.pictures.map((card) => (
              <button
                key={card.id}
                type="button"
                className="tb-wb-pic-card"
                onClick={() => speakSyllable(card.hanzi, card.pinyin, card.id)}
                title={`Bấm để nghe: ${card.hanzi} (${card.pinyin})`}
              >
                <div className="tb-wb-pic-thumb">
                  <WorkbookCrop folder={wb.imageFolder} crop={card.crop} />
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

        {/* 2. 拼写规则 Spelling Rules */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">2</span>
            <div>
              <h4>
                <strong lang="zh-CN">{pronunciation.part2SpellingRules.titleZh}</strong>{' '}
                <span>{pronunciation.part2SpellingRules.titleEn}</span>
              </h4>
              {showMeaning && <p className="tb-ex-vi">{pronunciation.part2SpellingRules.titleVi}</p>}
            </div>
          </header>

          <div className="tb-wb-subrules-list">
            {pronunciation.part2SpellingRules.subRules.map((rule) => (
              <div key={rule.id} className="tb-wb-subrule-block">
                <h5 className="tb-wb-subrule-title">
                  <span className="tb-wb-subrule-num">{rule.numberLabel}</span>{' '}
                  <strong lang="zh-CN">{rule.titleZh}</strong>{' '}
                  <span>{rule.titleEn}</span>
                </h5>
                {showMeaning && <p className="tb-ex-vi" style={{ marginTop: 2 }}>{rule.titleVi}</p>}

                <div className="tb-wb-rules" style={{ marginTop: 8 }}>
                  <div className="tb-wb-rule-item">
                    <p lang="zh-CN">{rule.descZh}</p>
                    <p className="tb-ex-vi">{showMeaning ? rule.descVi : rule.descEn}</p>
                  </div>
                </div>

                {rule.drillRows && rule.drillRows.length > 0 && (
                  <>
                    <p className="tb-ex-instruction" style={{ marginTop: 10 }}>
                      <span className="tb-red-square" aria-hidden="true" />
                      <strong lang="zh-CN">{rule.drillInstructionZh}</strong>{' '}
                      <span>{showMeaning ? rule.drillInstructionVi : rule.drillInstructionEn}</span>
                    </p>
                    <div className="tb-wb-drill-table">
                      {rule.drillRows.map((row, rIdx) => (
                        <div
                          key={rIdx}
                          className={row.length === 4 ? 'tb-wb-drill-row-4' : 'tb-wb-drill-row-flex'}
                        >
                          {row.map((cell, cIdx) => (
                            <button
                              key={cIdx}
                              type="button"
                              className={`tb-wb-sound-chip${row.length === 4 ? ' is-wide' : ''}`}
                              onClick={() =>
                                speakSyllable(cell.speakChar, cell.pinyin, `${rule.id}-drill-${rIdx}-${cIdx}`)
                              }
                            >
                              <span>{cell.pinyin}</span>
                              <Icon name="volume" size={12} />
                            </button>
                          ))}
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {rule.pictures && rule.pictures.length > 0 && (
                  <>
                    <p className="tb-ex-instruction" style={{ marginTop: 12 }}>
                      <span className="tb-red-square" aria-hidden="true" />
                      <strong lang="zh-CN">{rule.pictureInstructionZh}</strong>{' '}
                      <span>{showMeaning ? rule.pictureInstructionVi : rule.pictureInstructionEn}</span>
                    </p>
                    <div className="tb-wb-pic-grid-4">
                      {rule.pictures.map((card) => (
                        <button
                          key={card.id}
                          type="button"
                          className="tb-wb-pic-card"
                          onClick={() => speakSyllable(card.hanzi, card.pinyin, card.id)}
                          title={`Bấm để nghe: ${card.hanzi} (${card.pinyin})`}
                        >
                          <div className="tb-wb-pic-thumb">
                            <WorkbookCrop folder={wb.imageFolder} crop={card.crop} />
                          </div>
                          <div className="tb-wb-pic-caption">
                            {showPinyin && <span className="tb-ex-py">{card.pinyin}</span>}
                            <strong lang="zh-CN">{card.hanzi}</strong>
                            {showMeaning && <small>{card.meaningVi}</small>}
                          </div>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </article>
      </div>

      {/* ===================================================================== */}
      {/* PHẦN II: 二、听读练 (Listen, Read, and Practice)                       */}
      {/* ===================================================================== */}
      <div className="tb-wb-part">
        <div className="tb-section-ribbon-row">
          <div className="tb-section-ribbon">
            <span className="tb-ribbon-zh" lang="zh-CN">二、听读练</span>
            <span className="tb-ribbon-en">
              Listen, Read, and Practice · Nghe, đọc &amp; luyện tập (Track {practice.trackLabel} · Trang {practice.pageRange})
            </span>
          </div>
        </div>

        <WorkbookAudioBar
          src={practice.audioSrc}
          trackLabel={practice.trackLabel}
          titleVi={practice.audioTitleVi}
        />

        {/* Bài 1: 听录音，写出听到的声母并大声朗读 */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">1</span>
            <div>
              <h4>
                <strong lang="zh-CN">{practice.ex1WriteInitials.titleZh}</strong>{' '}
                <span>{practice.ex1WriteInitials.titleEn}</span>
              </h4>
              {showMeaning && <p className="tb-ex-vi">{practice.ex1WriteInitials.titleVi}</p>}
            </div>
            {initSubmitted && (
              <span className="tb-ex-status-pill" style={{ marginLeft: 'auto' }}>
                {initCorrectCount}/{practice.ex1WriteInitials.items.length} đúng
              </span>
            )}
          </header>

          <div className={initGridClass}>
            {practice.ex1WriteInitials.items.map((item, idx) => {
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
                      speakKey={`wb${lessonNumber}-ex1-${item.id}`}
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
                    <span className={`tb-wb-dict-key${isCorrect ? ' is-ok' : ' is-err'}`}>
                      {isCorrect ? `✓ ${item.fullPinyin}` : `✗ ${item.answerInitial} (${item.fullPinyin})`}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <div className="tb-ex-actions">
            {!initSubmitted ? (
              <button type="button" className="lx-button" onClick={() => setInitSubmitted(true)}>
                <Icon name="check" size={15} />
                Kiểm tra Bài 1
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
                Làm lại Bài 1
              </button>
            )}
          </div>
        </article>

        {/* Bài 2: 听录音，写出听到的韵母并大声朗读 */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">2</span>
            <div>
              <h4>
                <strong lang="zh-CN">{practice.ex2WriteFinals.titleZh}</strong>{' '}
                <span>{practice.ex2WriteFinals.titleEn}</span>
              </h4>
              {showMeaning && <p className="tb-ex-vi">{practice.ex2WriteFinals.titleVi}</p>}
            </div>
            {finSubmitted && (
              <span className="tb-ex-status-pill" style={{ marginLeft: 'auto' }}>
                {finCorrectCount}/{practice.ex2WriteFinals.items.length} đúng
              </span>
            )}
          </header>

          <div className="tb-wb-dictation-grid-5">
            {practice.ex2WriteFinals.items.map((item, idx) => {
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
                      speakKey={`wb${lessonNumber}-ex2-${item.id}`}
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
                    <span className={`tb-wb-dict-key${isCorrect ? ' is-ok' : ' is-err'}`}>
                      {isCorrect ? `✓ ${item.fullPinyin}` : `✗ ${item.answerFinal} (${item.fullPinyin})`}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <div className="tb-ex-actions">
            {!finSubmitted ? (
              <button type="button" className="lx-button" onClick={() => setFinSubmitted(true)}>
                <Icon name="check" size={15} />
                Kiểm tra Bài 2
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
                Làm lại Bài 2
              </button>
            )}
          </div>
        </article>

        {/* Bài 3: 听录音，写出听到的声调并大声朗读 */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">3</span>
            <div>
              <h4>
                <strong lang="zh-CN">{practice.ex3MarkTones.titleZh}</strong>{' '}
                <span>{practice.ex3MarkTones.titleEn}</span>
              </h4>
              {showMeaning && <p className="tb-ex-vi">{practice.ex3MarkTones.titleVi}</p>}
            </div>
            {toneSubmitted && (
              <span className="tb-ex-status-pill" style={{ marginLeft: 'auto' }}>
                {toneCorrectCount}/{practice.ex3MarkTones.items.length} đúng
              </span>
            )}
          </header>

          <div className={toneGridClass}>
            {practice.ex3MarkTones.items.map((item, idx) => {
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
                      speakKey={`wb${lessonNumber}-ex3-${item.id}`}
                      label={`Nghe âm tiết ${idx + 1}`}
                      small
                    />
                  </div>
                  <div
                    className="tb-wb-tone-btns"
                    role="group"
                    aria-label={`Chọn thanh điệu cho ${item.baseSyllable}`}
                  >
                    {([1, 2, 3, 4] as const).map((t) => {
                      const mark = t === 1 ? 'ˉ' : t === 2 ? 'ˊ' : t === 3 ? 'ˇ' : 'ˋ';
                      return (
                        <button
                          key={t}
                          type="button"
                          disabled={toneSubmitted}
                          className={`tb-wb-tone-btn${picked === t ? ' is-picked' : ''}${
                            toneSubmitted && item.correctTone === t ? ' is-right' : ''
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
                    <span className={`tb-wb-dict-key${isCorrect ? ' is-ok' : ' is-err'}`}>
                      {isCorrect
                        ? `✓ Thanh ${item.correctTone} (${item.toneOptions[item.correctTone - 1]})`
                        : `✗ Đáp án: Thanh ${item.correctTone} (${item.toneOptions[item.correctTone - 1]})`}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <div className="tb-ex-actions">
            {!toneSubmitted ? (
              <button type="button" className="lx-button" onClick={() => setToneSubmitted(true)}>
                <Icon name="check" size={15} />
                Kiểm tra Bài 3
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
                Làm lại Bài 3
              </button>
            )}
          </div>
        </article>

        {/* Bài 4: 看图片，选择正确的对话 (4 ảnh ↔ 4 hội thoại) */}
        <article className="tb-wb-card">
          <header className="tb-wb-card-head">
            <span className="tb-grammar-num">4</span>
            <div>
              <h4>
                <strong lang="zh-CN">{practice.ex4PictureDialogue.titleZh}</strong>{' '}
                <span>{practice.ex4PictureDialogue.titleEn}</span>
              </h4>
              {showMeaning && <p className="tb-ex-vi">{practice.ex4PictureDialogue.titleVi}</p>}
            </div>
            {picSubmitted && (
              <span className="tb-ex-status-pill" style={{ marginLeft: 'auto' }}>
                {picCorrectCount}/{practice.ex4PictureDialogue.pictures.length} đúng
              </span>
            )}
          </header>

          <div className="tb-wb-ex5-pics is-4col">
            {practice.ex4PictureDialogue.pictures.map((pic) => {
              const picked = picPicks[pic.id];
              const isCorrect = picSubmitted && picked === pic.correctDialogueNum;
              const isWrong = picSubmitted && picked !== pic.correctDialogueNum;
              return (
                <div
                  key={pic.id}
                  className={`tb-wb-ex5-pic-card${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`}
                >
                  <div className="tb-wb-ex5-photo">
                    <WorkbookCrop folder={wb.imageFolder} crop={pic.crop} />
                  </div>
                  <div className="tb-wb-ex5-pick-row">
                    <span>{pic.label}:</span>
                    {([1, 2, 3, 4] as const).map((num) => (
                      <button
                        key={num}
                        type="button"
                        disabled={picSubmitted}
                        className={`tb-wb-ex5-num-btn${picked === num ? ' is-picked' : ''}${
                          picSubmitted && pic.correctDialogueNum === num ? ' is-right' : ''
                        }`}
                        onClick={() => setPicPicks((prev) => ({ ...prev, [pic.id]: num }))}
                      >
                        {CIRCLED_NUMS[num]}
                      </button>
                    ))}
                  </div>
                  {picSubmitted && (
                    <p className={`tb-ex-feedback ${isCorrect ? 'is-ok' : 'is-err'}`}>
                      {isCorrect ? '✓ Chính xác! ' : '✗ Chưa đúng. '}
                      {pic.explanationVi}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="tb-wb-ex5-dialogues is-2col">
            {practice.ex4PictureDialogue.dialogues.map((d) => (
              <div key={d.num} className="tb-wb-ex5-dlg-card">
                <div className="tb-wb-ex5-dlg-head">
                  <span className="tb-wb-ex5-dlg-badge">{d.badge}</span>
                  <SpeakButton
                    speech={speech}
                    text={`${d.lineAZh} ${d.lineBZh}`}
                    speakKey={`wb${lessonNumber}-ex4-dlg-${d.num}`}
                    label={`Nghe hội thoại ${d.badge}`}
                    small
                  />
                </div>
                <div className="tb-wb-ex5-dlg-line">
                  <strong>A:</strong> <span lang="zh-CN">{d.lineAZh}</span>
                  {showPinyin && <span className="tb-ex-py"> {d.lineAPinyin}</span>}
                  {showMeaning && <small className="tb-ex-vi" style={{ display: 'block' }}>{d.lineAVi}</small>}
                </div>
                <div className="tb-wb-ex5-dlg-line">
                  <strong>B:</strong> <span lang="zh-CN">{d.lineBZh}</span>
                  {showPinyin && <span className="tb-ex-py"> {d.lineBPinyin}</span>}
                  {showMeaning && <small className="tb-ex-vi" style={{ display: 'block' }}>{d.lineBVi}</small>}
                </div>
              </div>
            ))}
          </div>

          <div className="tb-ex-actions">
            {!picSubmitted ? (
              <button type="button" className="lx-button" onClick={() => setPicSubmitted(true)}>
                <Icon name="check" size={15} />
                Kiểm tra Bài 4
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
                Làm lại Bài 4
              </button>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
