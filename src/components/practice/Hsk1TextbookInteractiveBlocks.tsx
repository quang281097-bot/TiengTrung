'use client';

import TextbookChoiceExercise, { type ChoiceProgress } from './TextbookChoiceExercise';
import { Fragment, useEffect, useState } from 'react';

import type {
  Hsk1ClassroomActivity,
  Hsk1ComprehensiveExercises,
  Hsk1GrammarPracticeSection,
  Hsk1LearningSummary,
  Hsk1TextListeningCheck,
  Hsk1WarmUpSection,
} from '../../data/hsk1ExtrasTypes';
import type { useChineseSpeech } from '../../lib/useChineseSpeech';
import Icon from '../ui/Icon';
import Hsk1ImageCrop from './Hsk1ImageCrop';
import SpeakButton from './SpeakButton';

const PAIR_COLORS = [
  { bg: '#dbeafe', border: '#2563eb', text: '#1e40af' },
  { bg: '#fef3c7', border: '#d97706', text: '#92400e' },
  { bg: '#dcfce7', border: '#16a34a', text: '#166534' },
  { bg: '#fce7f3', border: '#db2777', text: '#9d174d' },
  { bg: '#ede9fe', border: '#7c3aed', text: '#5b21b6' },
  { bg: '#ffedd5', border: '#ea580c', text: '#9a3412' },
];

function normalizeAnswer(raw: string): string {
  return raw
    .trim()
    .replace(/[。！？，、；：“”‘’"'.,!?;:（）()【】\[\]\s]/g, '')
    .toLowerCase();
}

/** 1. WARM-UP (热身): 1 cột ảnh ↔ 1 cột text, chọn 2 đáp án từ 2 cột để nối rồi Submit kiểm tra */
export function WarmUpMatchWidget({
  section,
  lessonNumber,
  showPinyin,
  showMeaning,
  speech,
}: {
  section: Hsk1WarmUpSection;
  lessonNumber: number;
  showPinyin: boolean;
  showMeaning: boolean;
  speech: ReturnType<typeof useChineseSpeech>;
}) {
  // pairs[imageId] = wordId
  const [pairs, setPairs] = useState<Record<string, string>>({});
  const [selectedImageId, setSelectedImageId] = useState<string | null>(null);
  const [selectedWordId, setSelectedWordId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  // Part 2 state
  const [part2Selections, setPart2Selections] = useState<Record<string, number>>({});
  const [part2Revealed, setPart2Revealed] = useState(false);

  useEffect(() => {
    setPairs({});
    setSelectedImageId(null);
    setSelectedWordId(null);
    setSubmitted(false);
    setPart2Selections({});
    setPart2Revealed(false);
  }, [lessonNumber]);

  const pairOrder = Object.keys(pairs);
  const getImagePairIdx = (imgId: string) => pairOrder.indexOf(imgId);
  const getWordPairedImageId = (wordId: string) =>
    Object.entries(pairs).find(([, wId]) => wId === wordId)?.[0] ?? null;

  const commitPair = (imgId: string, wordId: string) => {
    if (submitted) return;
    setPairs((prev) => {
      const next: Record<string, string> = {};
      for (const [k, v] of Object.entries(prev)) {
        if (k !== imgId && v !== wordId) next[k] = v;
      }
      next[imgId] = wordId;
      return next;
    });
    setSelectedImageId(null);
    setSelectedWordId(null);
  };

  const handleImageClick = (imgId: string) => {
    if (submitted) return;
    if (selectedWordId) {
      commitPair(imgId, selectedWordId);
      return;
    }
    if (selectedImageId === imgId) {
      setSelectedImageId(null);
      return;
    }
    setSelectedImageId(imgId);
  };

  const handleWordClick = (wordId: string) => {
    if (submitted) return;
    if (selectedImageId) {
      commitPair(selectedImageId, wordId);
      return;
    }
    if (selectedWordId === wordId) {
      setSelectedWordId(null);
      return;
    }
    setSelectedWordId(wordId);
  };

  const unpairImage = (imgId: string) => {
    if (submitted) return;
    setPairs((prev) => {
      const next = { ...prev };
      delete next[imgId];
      return next;
    });
  };

  const pairedCount = Object.keys(pairs).length;
  const totalCount = section.images.length;
  const correctCount = submitted
    ? section.images.filter((img) => pairs[img.id] === img.correctWordId).length
    : 0;
  const wordById = new Map(section.words.map((w) => [w.id, w]));

  return (
    <section className="tb-warmup-section" aria-label="Khởi động (热身 Warm-Up)">
      <div className="tb-section-ribbon-row">
        <div className="tb-section-ribbon">
          <span className="tb-ribbon-zh" lang="zh-CN">
            热身
          </span>
          <span className="tb-ribbon-en">Warm-Up · Khởi động nối ảnh với từ vựng</span>
        </div>
        <span className="tb-ex-status-pill">
          {submitted
            ? `Kết quả: ${correctCount}/${totalCount} cặp đúng`
            : `Đã nối ${pairedCount}/${totalCount} cặp`}
        </span>
      </div>

      <p className="tb-ex-instruction">
        <span className="tb-red-square" aria-hidden="true" />
        <strong lang="zh-CN">{section.instructionZh}</strong>{' '}
        <span>{showMeaning ? section.instructionVi : section.instructionEn}</span>
        <span className="tb-ex-guide-chip">
          Chọn 1 ô bên <strong>Cột ảnh</strong> và 1 ô bên <strong>Cột từ vựng</strong> để nối cặp, sau đó bấm <strong>Kiểm tra đáp án</strong>.
        </span>
      </p>

      <div className="tb-warmup-match-grid">
        {/* Cột 1: Ảnh từ sách giáo khoa */}
        <div className="tb-warmup-col">
          <div className="tb-warmup-col-head">Cột 1 · Hình ảnh trong SGK</div>
          <div className="tb-warmup-list">
            {section.images.map((img, idx) => {
              const pairedWordId = pairs[img.id];
              const pairedWord = pairedWordId ? wordById.get(pairedWordId) : null;
              const pIdx = getImagePairIdx(img.id);
              const color = pIdx >= 0 ? PAIR_COLORS[pIdx % PAIR_COLORS.length] : null;
              const isSelected = selectedImageId === img.id;
              const isCorrect = submitted && pairedWordId === img.correctWordId;
              const isWrong = submitted && pairedWordId !== img.correctWordId;

              return (
                <div
                  key={img.id}
                  role={submitted ? undefined : 'button'}
                  tabIndex={submitted ? undefined : 0}
                  onClick={() => handleImageClick(img.id)}
                  onKeyDown={(e) => {
                    if (!submitted && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      handleImageClick(img.id);
                    }
                  }}
                  className={`tb-warmup-img-card${isSelected ? ' is-selected' : ''}${pairedWord ? ' is-paired' : ''}${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`}
                  style={
                    !submitted && color
                      ? { borderColor: color.border, background: `${color.bg}55` }
                      : undefined
                  }
                >
                  <div className="tb-warmup-img-thumb">
                    <Hsk1ImageCrop className="tb-ex-crop" crop={img.crop} />
                  </div>
                  <div className="tb-warmup-img-meta">
                    <span className="tb-warmup-img-label">Ảnh {idx + 1}</span>
                    {pairedWord && (
                      <span
                        className="tb-warmup-pair-tag"
                        style={
                          !submitted && color
                            ? { background: color.bg, borderColor: color.border, color: color.text }
                            : undefined
                        }
                      >
                        ↔ {pairedWord.keyLabel}. <strong lang="zh-CN">{pairedWord.hanzi}</strong>
                        {!submitted && (
                          <button
                            type="button"
                            className="tb-warmup-unpair"
                            title="Hủy nối cặp này"
                            onClick={(e) => {
                              e.stopPropagation();
                              unpairImage(img.id);
                            }}
                          >
                            ×
                          </button>
                        )}
                      </span>
                    )}
                    {!pairedWord && !submitted && (
                      <span className="tb-warmup-hint-text">
                        {isSelected ? 'Đang chọn · bấm 1 từ ở Cột 2 →' : 'Bấm để chọn ảnh'}
                      </span>
                    )}
                    {submitted && (
                      <span className={`tb-ex-feedback ${isCorrect ? 'is-ok' : 'is-err'}`}>
                        {isCorrect ? '✓ Chính xác!' : '✗ Chưa đúng.'}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Cột 2: Từ vựng tiếng Trung */}
        <div className="tb-warmup-col">
          <div className="tb-warmup-col-head">Cột 2 · Từ vựng / Cụm từ</div>
          <div className="tb-warmup-list">
            {section.words.map((word) => {
              const pairedImgId = getWordPairedImageId(word.id);
              const pairedImgIdx = pairedImgId
                ? section.images.findIndex((im) => im.id === pairedImgId)
                : -1;
              const pIdx = pairedImgId ? getImagePairIdx(pairedImgId) : -1;
              const color = pIdx >= 0 ? PAIR_COLORS[pIdx % PAIR_COLORS.length] : null;
              const isSelected = selectedWordId === word.id;
              const pairedImg = pairedImgId ? section.images.find((im) => im.id === pairedImgId) : null;
              const isCorrect = submitted && pairedImg?.correctWordId === word.id;
              const isWrong = submitted && pairedImg && pairedImg.correctWordId !== word.id;

              return (
                <div
                  key={word.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleWordClick(word.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleWordClick(word.id);
                    }
                  }}
                  className={`tb-warmup-word-card${isSelected ? ' is-selected' : ''}${pairedImgId ? ' is-paired' : ''}${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`}
                  style={
                    !submitted && color
                      ? { borderColor: color.border, background: `${color.bg}66` }
                      : undefined
                  }
                >
                  <span className="tb-warmup-word-key">{word.keyLabel}</span>
                  <div className="tb-warmup-word-copy">
                    {showPinyin && <span className="tb-warmup-word-py">{word.pinyin}</span>}
                    <strong className="tb-warmup-word-zh" lang="zh-CN">
                      {word.hanzi}
                    </strong>
                    {submitted && showMeaning && (
                      <small className="tb-warmup-word-vi">{word.meaningVi}</small>
                    )}
                  </div>
                  <div className="tb-warmup-word-right" onClick={(e) => e.stopPropagation()}>
                    {pairedImgIdx >= 0 && (
                      <span
                        className="tb-warmup-pair-tag"
                        style={
                          !submitted && color
                            ? { background: color.bg, borderColor: color.border, color: color.text }
                            : undefined
                        }
                      >
                        Ảnh {pairedImgIdx + 1}
                      </span>
                    )}
                    <SpeakButton
                      speech={speech}
                      text={word.hanzi}
                      pinyin={word.pinyin}
                      speakKey={`warmup-l${lessonNumber}-${word.id}`}
                      label={`Nghe từ ${word.hanzi}`}
                      small
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="tb-ex-actions">
        {!submitted ? (
          <>
            <button
              type="button"
              className="lx-button"
              disabled={pairedCount < totalCount}
              onClick={() => setSubmitted(true)}
            >
              <Icon name="check" size={15} />
              Kiểm tra đáp án ({pairedCount}/{totalCount})
            </button>
            {pairedCount > 0 && (
              <button
                type="button"
                className="lx-button lx-button-ghost"
                onClick={() => {
                  setPairs({});
                  setSelectedImageId(null);
                  setSelectedWordId(null);
                }}
              >
                Xóa các cặp đã nối
              </button>
            )}
          </>
        ) : (
          <button
            type="button"
            className="lx-button lx-button-ghost"
            onClick={() => {
              setPairs({});
              setSelectedImageId(null);
              setSelectedWordId(null);
              setSubmitted(false);
            }}
          >
            Làm lại phần Khởi động
          </button>
        )}
      </div>

      {section.part2 && section.part2.items.length > 0 && (
        <div className="tb-warmup-part2">
          <p className="tb-ex-instruction" style={{ marginTop: 14 }}>
            <span className="tb-red-square" aria-hidden="true" />
            <strong lang="zh-CN">{section.part2.instructionZh}</strong>{' '}
            {showMeaning && <span>{section.part2.instructionVi}</span>}
          </p>
          <div className="tb-warmup-part2-list">
            {section.part2.items.map((item, idx) => (
              <div key={item.id} className="tb-warmup-part2-item">
                <div className="tb-warmup-part2-q">
                  <strong lang="zh-CN">
                    （{idx + 1}）{item.promptZh}
                  </strong>
                  {showPinyin && item.promptPinyin && <span className="tb-ex-py">{item.promptPinyin}</span>}
                  {showMeaning && <span className="tb-ex-vi">{item.promptVi}</span>}
                </div>
                {item.options && item.options.length > 0 && (
                  <div className="tb-ex-choice-row">
                    {item.options.map((opt, oi) => {
                      const picked = part2Selections[item.id] === oi;
                      const isRight = part2Revealed && picked && oi === item.correctOptionIndex;
                      const isWrong = part2Revealed && picked && oi !== item.correctOptionIndex;
                      return (
                        <button
                          key={oi}
                          type="button"
                          className={`tb-ex-choice-btn${picked ? ' is-picked' : ''}${isRight ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`}
                          onClick={() => {
                            if (part2Revealed) return;
                            setPart2Selections((p) => ({ ...p, [item.id]: oi }));
                          }}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
          {section.part2.items.some(item => item.options?.length) && (
            <div className="tb-ex-actions">
              <button type="button" className="lx-button lx-button-ghost"
                onClick={() => {
                  if (part2Revealed) setPart2Selections({});
                  setPart2Revealed(value => !value);
                }}>
                {part2Revealed ? 'Làm lại phần 2' : 'Kiểm tra phần 2'}
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

/** 2. LISTENING CHECK (听两遍对话，选择正确答案 / 判断正误) gắn trong Bài khóa 1, 2, 3 */
export function ListeningCheckWidget({
  check,
  lessonNumber,
  showPinyin,
  showMeaning,
}: {
  check: Hsk1TextListeningCheck;
  lessonNumber: number;
  showPinyin: boolean;
  showMeaning: boolean;
}) {
  const [progress, setProgress] = useState<ChoiceProgress>();

  useEffect(() => {
    setProgress(undefined);
  }, [lessonNumber, check.textNumber]);

  return (
    <TextbookChoiceExercise
      key={`${lessonNumber}-${check.textNumber}`}
      title={`Bài tập nghe hiểu Bài khóa ${check.textNumber}`}
      instructionZh={check.instructionZh}
      instructionVi={check.instructionVi}
      audioTrackLabel={check.audioTrackLabel}
      questions={check.questions.map(q => ({
        prompt: q.promptZh,
        pinyin: q.promptPinyin,
        vi: q.promptVi,
        options: q.options.map(o => [o.textZh, o.textPinyin]),
        keys: q.options.map(o => o.key),
        answer: q.options.findIndex(o => o.key === q.correctKey),
      }))}
      showPinyin={showPinyin}
      showMeaning={showMeaning}
      progress={progress}
      onChange={setProgress}
    />
  );
}

/** 3. GRAMMAR PRACTICE (完成对话 / 完成句子 / 看图填空) gắn ngay dưới từng điểm ngữ pháp 小语讲堂 */
export function GrammarPracticeWidget({
  practice,
  lessonNumber,
  showPinyin,
  showMeaning,
}: {
  practice: Hsk1GrammarPracticeSection;
  lessonNumber: number;
  showPinyin: boolean;
  showMeaning: boolean;
}) {
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [pickedOpts, setPickedOpts] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setInputs({});
    setPickedOpts({});
    setSubmitted(false);
  }, [lessonNumber, practice.grammarNumberLabel]);

  return (
    <div className="tb-grammar-practice-box">
      <div className="tb-grammar-read-label">
        <span className="tb-red-square" aria-hidden="true" />
        <strong lang="zh-CN">{practice.instructionZh}</strong>
        {showMeaning && <span>{practice.instructionVi}</span>}
      </div>

      <div className="tb-gp-items">
        {practice.items.map((item, idx) => {
          const hasOptions = Boolean(item.options && item.options.length > 0);
          const userVal = inputs[item.id] ?? '';
          const normUser = normalizeAnswer(userVal);
          const isTextCorrect =
            submitted &&
            !hasOptions &&
            normUser.length > 0 &&
            (item.acceptedAnswers ?? [item.sampleAnswerZh]).some((ans) => {
              const na = normalizeAnswer(ans);
              return na === normUser || normUser.includes(na) || na.includes(normUser);
            });
          const isOptCorrect = submitted && hasOptions && pickedOpts[item.id] === item.correctOptionIndex;

          return (
            <div key={item.id} className="tb-gp-item-card">
              {item.crop && (
                <div className="tb-gp-item-img">
                  <Hsk1ImageCrop className="tb-ex-crop" crop={item.crop} />
                </div>
              )}
              <div className="tb-gp-item-body">
                <p className="tb-gp-prompt" lang="zh-CN">
                  （{idx + 1}）{item.promptZh}
                </p>
                {showPinyin && item.promptPinyin && <p className="tb-ex-py">{item.promptPinyin}</p>}
                {showMeaning && <p className="tb-ex-vi">{item.promptVi}</p>}

                {hasOptions ? (
                  <div className="tb-ex-choice-row">
                    {item.options!.map((opt, oi) => {
                      const picked = pickedOpts[item.id] === oi;
                      const isRight = submitted && picked && oi === item.correctOptionIndex;
                      const isWrong = submitted && picked && oi !== item.correctOptionIndex;
                      return (
                        <button
                          key={oi}
                          type="button"
                          className={`tb-ex-choice-btn${picked ? ' is-picked' : ''}${isRight ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`}
                          onClick={() => {
                            if (submitted) return;
                            setPickedOpts((p) => ({ ...p, [item.id]: oi }));
                          }}
                        >
                          <span lang="zh-CN">{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <input
                    type="text"
                    className={`tb-gp-input${submitted ? (isTextCorrect ? ' is-correct' : ' is-checked') : ''}`}
                    value={userVal}
                    disabled={submitted}
                    onChange={(e) => setInputs((p) => ({ ...p, [item.id]: e.target.value }))}
                    placeholder="Nhập chữ Hán để hoàn thành câu / hội thoại..."
                  />
                )}

                {submitted && (
                  <span className={`tb-ex-feedback ${isOptCorrect || isTextCorrect ? 'is-ok' : 'is-err'}`}>
                    {isOptCorrect || isTextCorrect ? '✓ Chính xác!' : '✗ Chưa đúng.'}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="tb-ex-actions">
        {!submitted ? (
          <button type="button" className="lx-button lx-button-sm" onClick={() => setSubmitted(true)}>
            <Icon name="check" size={14} />
            Kiểm tra
          </button>
        ) : (
          <button
            type="button"
            className="lx-button lx-button-ghost lx-button-sm"
            onClick={() => {
              setInputs({});
              setPickedOpts({});
              setSubmitted(false);
            }}
          >
            Làm lại
          </button>
        )}
      </div>
    </div>
  );
}

/** 4. COMPREHENSIVE EXERCISES (综合练习): 选词填空 + 看图描述/完成句子 kèm ảnh cắt từ SGK */
export function ComprehensiveExerciseWidget({
  exercises,
  lessonNumber,
  showPinyin,
  showMeaning,
}: {
  exercises: Hsk1ComprehensiveExercises;
  lessonNumber: number;
  showPinyin: boolean;
  showMeaning: boolean;
}) {
  // Word bank state: wbAnswers[`${itemId}:${blankIdx}`] = bankKey
  const [wbAnswers, setWbAnswers] = useState<Record<string, string>>({});
  const [activeWbSlot, setActiveWbSlot] = useState<string | null>(null);
  const [wbSubmitted, setWbSubmitted] = useState(false);

  // Picture complete state: picAnswers[`${itemId}:${blankIdx}`] = string
  const [picAnswers, setPicAnswers] = useState<Record<string, string>>({});
  const [picSubmitted, setPicSubmitted] = useState(false);

  // Extra choice state
  const [extraPicked, setExtraPicked] = useState<Record<string, number>>({});
  const [extraSubmitted, setExtraSubmitted] = useState(false);

  useEffect(() => {
    setWbAnswers({});
    setActiveWbSlot(null);
    setWbSubmitted(false);
    setPicAnswers({});
    setPicSubmitted(false);
    setExtraPicked({});
    setExtraSubmitted(false);
  }, [lessonNumber]);

  const wb = exercises.wordBank;
  const pic = exercises.pictureComplete;
  const extra = exercises.extraChoice;

  const wbSlots: { slotKey: string; correctKey: string }[] = [];
  if (wb) {
    for (const item of wb.items) {
      item.correctKeys.forEach((ck, bIdx) => {
        wbSlots.push({ slotKey: `${item.id}:${bIdx}`, correctKey: ck });
      });
    }
  }
  const wbBankByKey = new Map(wb?.bank.map((b) => [b.key, b]) ?? []);

  const handleBankWordClick = (bankKey: string) => {
    if (!wb || wbSubmitted) return;
    let targetSlot = activeWbSlot;
    if (!targetSlot) {
      const firstEmpty = wbSlots.find((s) => !wbAnswers[s.slotKey]);
      targetSlot = firstEmpty?.slotKey ?? wbSlots[0]?.slotKey ?? null;
    }
    if (!targetSlot) return;
    setWbAnswers((prev) => {
      const next = { ...prev, [targetSlot!]: bankKey };
      const nextEmpty = wbSlots.find((s) => !next[s.slotKey]);
      setActiveWbSlot(nextEmpty?.slotKey ?? null);
      return next;
    });
  };

  const wbFilledCount = wbSlots.filter((s) => Boolean(wbAnswers[s.slotKey])).length;
  const wbCorrectCount = wbSubmitted
    ? wbSlots.filter((s) => wbAnswers[s.slotKey] === s.correctKey).length
    : 0;

  return (
    <div className="tb-comp-ex-wrapper">
      {/* PHẦN 1: 选词填空 */}
      {wb && (
        <section className="tb-comp-card" aria-label="Bài tập chọn từ điền vào chỗ trống (选词填空)">
          <div className="tb-comp-head">
            <div>
              <span className="tb-red-square" aria-hidden="true" />
              <strong lang="zh-CN">{wb.instructionZh}</strong>{' '}
              {showMeaning && <span>{wb.instructionVi}</span>}
            </div>
            <span className="tb-ex-status-pill">
              {wbSubmitted
                ? `Đúng ${wbCorrectCount}/${wbSlots.length} chỗ trống`
                : `Trang ${exercises.pageNumber} · Đã điền ${wbFilledCount}/${wbSlots.length}`}
            </span>
          </div>

          <div className="tb-word-bank-bar" role="group" aria-label="Kho từ vựng để điền">
            {wb.bank.map((b) => (
              <button
                key={b.key}
                type="button"
                className="tb-bank-chip"
                disabled={wbSubmitted}
                onClick={() => handleBankWordClick(b.key)}
                title={`Bấm để điền "${b.hanzi}" vào chỗ trống đang chọn`}
              >
                <span className="tb-bank-key">{b.key}</span>
                <strong lang="zh-CN">{b.hanzi}</strong>
                {showPinyin && <small>{b.pinyin}</small>}
              </button>
            ))}
          </div>

          <ol className="tb-wb-list">
            {wb.items.map((item, idx) => {
              const parts = item.promptZh.split('____');
              const allItemRight =
                wbSubmitted &&
                item.correctKeys.every((ck, bi) => wbAnswers[`${item.id}:${bi}`] === ck);

              return (
                <li key={item.id} className="tb-wb-item">
                  <div className="tb-wb-sentence" lang="zh-CN">
                    <span className="tb-wb-num">（{idx + 1}）</span>
                    {parts.map((seg, pi) => {
                      const slotKey = `${item.id}:${pi}`;
                      const chosenKey = wbAnswers[slotKey];
                      const chosenWord = chosenKey ? wbBankByKey.get(chosenKey) : null;
                      const isSlotActive = activeWbSlot === slotKey;
                      const isRight = wbSubmitted && chosenKey === item.correctKeys[pi];
                      const isWrong = wbSubmitted && chosenKey !== item.correctKeys[pi];
                      return (
                        <Fragment key={pi}>
                          <span style={{ whiteSpace: 'pre-line' }}>{seg}</span>
                          {pi < parts.length - 1 && (
                            <button
                              type="button"
                              className={`tb-wb-slot${isSlotActive ? ' is-active' : ''}${chosenWord ? ' is-filled' : ''}${isRight ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`}
                              onClick={() => {
                                if (wbSubmitted) return;
                                if (chosenKey && isSlotActive) {
                                  setWbAnswers((prev) => {
                                    const next = { ...prev };
                                    delete next[slotKey];
                                    return next;
                                  });
                                } else {
                                  setActiveWbSlot(slotKey);
                                }
                              }}
                              title={chosenWord ? 'Bấm để chọn lại hoặc xóa' : 'Bấm rồi chọn từ ở kho phía trên'}
                            >
                              {chosenWord ? `${chosenWord.key}. ${chosenWord.hanzi}` : '______'}
                            </button>
                          )}
                        </Fragment>
                      );
                    })}
                  </div>
                  {showMeaning && <p className="tb-ex-vi">{item.promptVi}</p>}
                  {wbSubmitted && (
                    <p className={`tb-ex-feedback ${allItemRight ? 'is-ok' : 'is-err'}`}>
                      {allItemRight ? '✓ Chính xác!' : '✗ Chưa đúng.'}
                    </p>
                  )}
                </li>
              );
            })}
          </ol>

          <div className="tb-ex-actions">
            {!wbSubmitted ? (
              <>
                <button
                  type="button"
                  className="lx-button lx-button-sm"
                  disabled={wbFilledCount < wbSlots.length}
                  onClick={() => setWbSubmitted(true)}
                >
                  <Icon name="check" size={14} />
                  Kiểm tra đáp án ({wbFilledCount}/{wbSlots.length})
                </button>
                {wbFilledCount > 0 && (
                  <button
                    type="button"
                    className="lx-button lx-button-ghost lx-button-sm"
                    onClick={() => {
                      setWbAnswers({});
                      setActiveWbSlot(null);
                    }}
                  >
                    Xóa hết
                  </button>
                )}
              </>
            ) : (
              <button
                type="button"
                className="lx-button lx-button-ghost lx-button-sm"
                onClick={() => {
                  setWbAnswers({});
                  setActiveWbSlot(null);
                  setWbSubmitted(false);
                }}
              >
                Làm lại phần điền từ
              </button>
            )}
          </div>
        </section>
      )}

      {/* PHẦN 2: 看图完成句子 / 用本课新学的词语和语言点描述图片 */}
      {pic && pic.items.length > 0 && (
        <section className="tb-comp-card" aria-label="Bài tập nhìn hình ảnh hoàn thành câu theo SGK">
          <div className="tb-comp-head">
            <div>
              <span className="tb-red-square" aria-hidden="true" />
              <strong lang="zh-CN">{pic.instructionZh}</strong>{' '}
              {showMeaning && <span>{pic.instructionVi}</span>}
            </div>
            <span className="tb-ex-status-pill">Nhìn ảnh hoàn thành ({pic.items.length} tranh)</span>
          </div>

          <div className="tb-pic-ex-grid">
            {pic.items.map((item, idx) => {
              const segments = item.templateZh.split('____');
              const blankCount = Math.max(0, segments.length - 1);

              return (
                <article key={item.id} className="tb-pic-ex-card">
                  <div className="tb-pic-ex-photo">
                    <Hsk1ImageCrop className="tb-ex-crop" crop={item.crop} />
                  </div>

                  <div className="tb-pic-ex-body">
                    <div className="tb-pic-ex-template" lang="zh-CN">
                      <span className="tb-wb-num">（{idx + 1}）</span>
                      {blankCount > 0 ? (
                        segments.map((seg, bi) => {
                          const key = `${item.id}:${bi}`;
                          const val = picAnswers[key] ?? '';
                          const accepted = item.blankAcceptedAnswers?.[bi] ?? [];
                          const normVal = normalizeAnswer(val);
                          const isMatch =
                            picSubmitted &&
                            normVal.length > 0 &&
                            accepted.some((a) => normalizeAnswer(a) === normVal);
                          return (
                            <Fragment key={bi}>
                              <span style={{ whiteSpace: 'pre-line' }}>{seg}</span>
                              {bi < segments.length - 1 && (
                                <input
                                  type="text"
                                  className={`tb-pic-blank-input${picSubmitted ? (isMatch ? ' is-correct' : ' is-checked') : ''}`}
                                  value={val}
                                  disabled={picSubmitted}
                                  onChange={(e) =>
                                    setPicAnswers((prev) => ({ ...prev, [key]: e.target.value }))
                                  }
                                  placeholder="điền từ..."
                                  aria-label={`Chỗ trống ${bi + 1} của tranh ${idx + 1}`}
                                />
                              )}
                            </Fragment>
                          );
                        })
                      ) : (
                        <>
                          <span>{item.templateZh}</span>
                          <input
                            type="text"
                            className="tb-gp-input"
                            style={{ marginTop: 8 }}
                            value={picAnswers[`${item.id}:0`] ?? ''}
                            disabled={picSubmitted}
                            onChange={(e) =>
                              setPicAnswers((prev) => ({ ...prev, [`${item.id}:0`]: e.target.value }))
                            }
                            placeholder="Viết câu mô tả tranh bằng tiếng Trung..."
                          />
                        </>
                      )}
                    </div>

                    {showMeaning && <p className="tb-ex-vi">{item.templateVi}</p>}

                  </div>
                </article>
              );
            })}
          </div>

          <div className="tb-ex-actions">
            {!picSubmitted ? (
              <button
                type="button"
                className="lx-button lx-button-sm"
                onClick={() => setPicSubmitted(true)}
              >
                <Icon name="check" size={14} />
                Kiểm tra bài tập tranh
              </button>
            ) : (
              <button
                type="button"
                className="lx-button lx-button-ghost lx-button-sm"
                onClick={() => {
                  setPicAnswers({});
                  setPicSubmitted(false);
                }}
              >
                Làm lại phần nhìn tranh
              </button>
            )}
          </div>
        </section>
      )}

      {/* PHẦN 3 (Tùy chọn): Bài tập trắc nghiệm/chọn câu bổ sung từ SGK */}
      {extra && extra.items.length > 0 && (
        <section className="tb-comp-card">
          <div className="tb-comp-head">
            <div>
              <span className="tb-red-square" aria-hidden="true" />
              <strong lang="zh-CN">{extra.instructionZh}</strong>{' '}
              {showMeaning && <span>{extra.instructionVi}</span>}
            </div>
          </div>
          <div className="tb-listening-q-list">
            {extra.items.map((item, idx) => {
              const picked = extraPicked[item.id];
              const isOk = extraSubmitted && picked === item.correctIndex;
              return (
                <div key={item.id} className="tb-listening-q-card">
                  {item.crop && (
                    <div className="tb-gp-item-img" style={{ marginBottom: 8 }}>
                      <Hsk1ImageCrop className="tb-ex-crop" crop={item.crop} />
                    </div>
                  )}
                  <div className="tb-listening-q-prompt">
                    <strong lang="zh-CN">
                      （{idx + 1}）{item.promptZh}
                    </strong>
                    {showMeaning && <span className="tb-ex-vi">{item.promptVi}</span>}
                  </div>
                  <div className="tb-ex-choice-row">
                    {item.options.map((opt, oi) => {
                      const isPicked = picked === oi;
                      const isRight = extraSubmitted && isPicked && oi === item.correctIndex;
                      const isWrong = extraSubmitted && isPicked && oi !== item.correctIndex;
                      return (
                        <button
                          key={oi}
                          type="button"
                          className={`tb-ex-choice-btn${isPicked ? ' is-picked' : ''}${isRight ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`}
                          onClick={() => {
                            if (extraSubmitted) return;
                            setExtraPicked((prev) => ({ ...prev, [item.id]: oi }));
                          }}
                        >
                          <span lang="zh-CN">{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                  {extraSubmitted && (
                    <p className={`tb-ex-feedback ${isOk ? 'is-ok' : 'is-err'}`}>
                      {isOk ? '✓ Chính xác!' : '✗ Chưa đúng.'}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
          <div className="tb-ex-actions">
            {!extraSubmitted ? (
              <button
                type="button"
                className="lx-button lx-button-sm"
                onClick={() => setExtraSubmitted(true)}
              >
                <Icon name="check" size={14} />
                Kiểm tra đáp án
              </button>
            ) : (
              <button
                type="button"
                className="lx-button lx-button-ghost lx-button-sm"
                onClick={() => {
                  setExtraPicked({});
                  setExtraSubmitted(false);
                }}
              >
                Làm lại
              </button>
            )}
          </div>
        </section>
      )}
    </div>
  );
}

/** 5. CLASSROOM ACTIVITY (课堂活动) */
export function ClassroomActivityWidget({
  activity,
  showPinyin,
  showMeaning,
}: {
  activity: Hsk1ClassroomActivity;
  showPinyin: boolean;
  showMeaning: boolean;
}) {
  return (
    <section className="tb-classroom-activity-box" aria-label="Hoạt động lớp học (课堂活动)">
      <div className="tb-section-ribbon-row">
        <div className="tb-section-ribbon">
          <span className="tb-ribbon-zh" lang="zh-CN">
            课堂活动
          </span>
          <span className="tb-ribbon-en">Classroom Activity · Hoạt động lớp học (Trang {String(activity.pageNumber).padStart(3, '0')})</span>
        </div>
        <span className="tb-ex-status-pill" lang="zh-CN">
          {activity.modeZh} · {activity.modeVi}
        </span>
      </div>

      <div className="tb-ca-body">
        <p className="tb-ca-instruction">
          <span className="tb-red-square" aria-hidden="true" />
          <strong lang="zh-CN">{activity.instructionZh}</strong>
        </p>
        <p className="tb-ex-vi" style={{ marginTop: 4 }}>
          {showMeaning ? activity.instructionVi : activity.instructionEn}
        </p>

        {activity.imageCrop && (
          <div className="tb-ca-photo">
            <Hsk1ImageCrop className="tb-ex-crop" crop={activity.imageCrop} />
          </div>
        )}


        {activity.prompts && activity.prompts.length > 0 && (
          <div className="tb-ca-prompts">
            <strong>Gợi ý câu hỏi / chủ đề để bạn tự luyện nói:</strong>
            <ul>
              {activity.prompts.map((p, idx) => (
                <li key={idx}>
                  <span lang="zh-CN">{p.zh}</span>
                  {showPinyin && <span className="tb-ex-py"> ({p.pinyin})</span>}
                  {showMeaning && <span className="tb-ex-vi"> — {p.vi}</span>}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

/** 6. LEARNING SUMMARY (学习小结 — Bài 3, 6, 9, 12, 15) */
export function LearningSummaryWidget({
  summary,
  lessonNumber,
  showPinyin,
  showMeaning,
  speech,
}: {
  summary: Hsk1LearningSummary;
  lessonNumber: number;
  showPinyin: boolean;
  showMeaning: boolean;
  speech: ReturnType<typeof useChineseSpeech>;
}) {
  const storageKey = `dodo:hsk1-learning-summary-l${lessonNumber}`;
  const [checks, setChecks] = useState<Record<string, { understand: boolean; canUse: boolean }>>({});
  const [note, setNote] = useState('');

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (!raw) {
        setChecks({});
        setNote('');
        return;
      }
      const parsed = JSON.parse(raw) as {
        checks?: Record<string, { understand: boolean; canUse: boolean }>;
        note?: string;
      };
      setChecks(parsed.checks ?? {});
      setNote(parsed.note ?? '');
    } catch {
      setChecks({});
      setNote('');
    }
  }, [storageKey]);

  const persist = (
    nextChecks: Record<string, { understand: boolean; canUse: boolean }>,
    nextNote: string,
  ) => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify({ checks: nextChecks, note: nextNote }));
    } catch {
      // ignore
    }
  };

  const toggleCheck = (id: string, field: 'understand' | 'canUse') => {
    setChecks((prev) => {
      const curr = prev[id] ?? { understand: false, canUse: false };
      const next = { ...prev, [id]: { ...curr, [field]: !curr[field] } };
      persist(next, note);
      return next;
    });
  };

  const masteredCount = summary.checklist.filter(
    (item) => checks[item.id]?.understand && checks[item.id]?.canUse,
  ).length;

  return (
    <section className="tb-learning-summary-box" aria-label="Tổng kết học tập (学习小结)">
      <div className="tb-section-ribbon-row">
        <div className="tb-section-ribbon">
          <span className="tb-ribbon-zh" lang="zh-CN">
            学习小结
          </span>
          <span className="tb-ribbon-en">
            Learning Summary · Tổng kết {summary.lessonRangeVi} (Trang {summary.pageRange})
          </span>
        </div>
        <span className="tb-ex-status-pill">
          Thành thạo {masteredCount}/{summary.checklist.length} mục
        </span>
      </div>

      <p className="tb-ex-vi" style={{ margin: '6px 0 12px' }}>
        Tự đánh giá tiến độ của bạn cho <strong>{summary.lessonRangeVi}</strong> (tích chọn <em>Hiểu</em> và <em>Dùng được</em> — hệ thống tự lưu tiến độ):
      </p>

      <div className="tb-ls-table-wrap">
        <table className="tb-ls-table">
          <thead>
            <tr>
              <th>Điểm ngữ pháp &amp; Giao tiếp (我理解并会用)</th>
              <th style={{ textAlign: 'center', width: 96 }}>理解 · Hiểu</th>
              <th style={{ textAlign: 'center', width: 112 }}>会用 · Dùng được</th>
            </tr>
          </thead>
          <tbody>
            {summary.checklist.map((item) => {
              const state = checks[item.id] ?? { understand: false, canUse: false };
              return (
                <tr key={item.id}>
                  <td>
                    <div className="tb-ls-item-row">
                      <div>
                        <strong lang="zh-CN">{item.titleZh}</strong>{' '}
                        <span className="tb-ls-en">{item.titleEn}</span>
                        {showMeaning && <p className="tb-ls-vi">{item.titleVi}</p>}
                        <p className="tb-ls-example">
                          <span lang="zh-CN">例：{item.exampleZh}</span>
                          {showPinyin && <span className="tb-ex-py"> ({item.examplePinyin})</span>}
                          {showMeaning && <span className="tb-ex-vi"> — {item.exampleVi}</span>}
                        </p>
                      </div>
                      <SpeakButton
                        speech={speech}
                        text={item.exampleZh}
                        pinyin={item.examplePinyin}
                        speakKey={`ls-l${lessonNumber}-${item.id}`}
                        label={`Nghe ví dụ: ${item.exampleZh}`}
                        small
                      />
                    </div>
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <button
                      type="button"
                      className={`tb-ls-check-btn${state.understand ? ' is-checked' : ''}`}
                      onClick={() => toggleCheck(item.id, 'understand')}
                      aria-pressed={state.understand}
                    >
                      {state.understand ? '✓ Đã hiểu' : 'Chưa tích'}
                    </button>
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <button
                      type="button"
                      className={`tb-ls-check-btn${state.canUse ? ' is-checked' : ''}`}
                      onClick={() => toggleCheck(item.id, 'canUse')}
                      aria-pressed={state.canUse}
                    >
                      {state.canUse ? '✓ Dùng được' : 'Chưa tích'}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="tb-ls-note-box">
        <label>
          <span className="tb-red-square" aria-hidden="true" />
          <strong lang="zh-CN">我需要努力的</strong>{' '}
          <span>Points I Need to Improve · Ghi chú điểm cần ôn lại thêm:</span>
          <textarea
            rows={2}
            value={note}
            onChange={(e) => {
              const v = e.target.value;
              setNote(v);
              persist(checks, v);
            }}
            placeholder="Ví dụ: Cần ôn kỹ lại thanh điệu, từ mới hoặc mẫu câu còn hay nhầm..."
          />
        </label>
      </div>
    </section>
  );
}
