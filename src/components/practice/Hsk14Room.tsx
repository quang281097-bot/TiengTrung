'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import {
  gradePaper, hanziLength, isPaperAnswerCorrect, paperSections, sectionNames,
  type ExamMode, type Paper, type PaperSummary, type SavedExamAttempt,
} from '../../data/hsk14';
import { openQuickDictionaryLookup } from '../../lib/quickLookup';
import { useSidebar } from '../dashboard/SidebarContext';
import ExamNotebookDialog from './ExamNotebookDialog';
import Hsk14Question from './Hsk14Question';
import PracticeHeader from './PracticeHeader';

type Props = {
  summary: PaperSummary;
  mode: ExamMode;
  timed: boolean;
  saved?: SavedExamAttempt;
  wrongOnly?: boolean;
  onSubmit: (attempt: SavedExamAttempt) => void;
  onExit: () => void;
};

function clock(seconds: number) {
  return [Math.floor(seconds / 60), seconds % 60].map(v => String(v).padStart(2, '0')).join(':');
}

function toggle(list: number[], value: number) {
  return list.includes(value) ? list.filter(n => n !== value) : [...list, value];
}

export default function Hsk14Room(props: Props) {
  const { summary, onExit } = props;
  const [paper, setPaper] = useState<Paper>();
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      const res = await fetch('/hsk/papers/' + summary.code + '.json', { signal: controller.signal });
      if (!res.ok) throw Error();
      const data: Paper = await res.json();
      if (data.code !== summary.code || data.questions.length !== summary.count) throw Error();
      if (!controller.signal.aborted) setPaper(data);
    }
    load().catch(() => { if (!controller.signal.aborted) setError(true); });
    return () => controller.abort();
  }, [summary, retry]);

  if (!paper) return <div className="hsk-loading-box" role="status">
    {error ? <>
      Không tải được đề {summary.code}.{' '}
      <button className="hsk-btn hsk-btn-primary" onClick={() => { setError(false); setRetry(i => i + 1); }}>Thử lại</button>
    </> : 'Đang tải đề ' + summary.code + '…'}
    <button className="hsk-btn hsk-btn-secondary" onClick={onExit}>Kho đề thi</button>
  </div>;

  return <Session key={run} {...props} saved={run ? undefined : props.saved} paper={paper}
    restart={() => { setRun(i => i + 1); window.scrollTo({ top: 0 }); }} />;
}

function Session({ summary, paper, mode, timed, saved, wrongOnly, onSubmit, onExit, restart }:
  Props & { paper: Paper; restart: () => void }) {
  const { user, userReady } = useSidebar();
  const sections = useMemo(() => paperSections(summary, paper, mode), [summary, paper, mode]);
  const [index, setIndex] = useState(() => saved && wrongOnly
    ? Math.max(0, sections.findIndex(s => s.questions.some(q =>
      !isPaperAnswerCorrect(q, saved.answers[q.number], saved.selfMarked))))
    : 0);
  const section = sections[index];
  const next = sections[index + 1];
  const [phase, setPhase] = useState<'taking' | 'marking' | 'review'>(saved ? 'review' : 'taking');
  const review = phase === 'review';
  const [answers, setAnswers] = useState(saved?.answers ?? {});
  const [flagged, setFlagged] = useState<number[]>(saved?.flagged ?? []);
  const [highlights, setHighlights] = useState<SavedExamAttempt['highlights']>(saved?.highlights ?? []);
  const [selfMarked, setSelfMarked] = useState<number[]>(saved?.selfMarked ?? []);
  const [filter, setFilter] = useState(saved && wrongOnly ? 'wrong' : 'all');
  const [phonetic, setPhonetic] = useState(summary.level <= 2);
  const [selection, setSelection] = useState<{ word: string; n: number }>();
  const [notebook, setNotebook] = useState('');
  const [audioError, setAudioError] = useState(false);
  const [startedAt, setStartedAt] = useState(() => section.key === 'listening' ? 0 : Date.now());
  const [now, setNow] = useState(Date.now);
  const elapsed = useRef(saved?.elapsedSec ?? 0);
  const sent = useRef(false);
  const exam = useRef<HTMLDivElement>(null);
  const [confirm, setConfirm] = useState<'advance' | 'exit'>();
  const dialog = useRef<HTMLDialogElement>(null);
  const elapsedHere = startedAt ? Math.max(0, Math.floor((now - startedAt) / 1000)) : 0;
  const remaining = Math.max(0, section.minutes * 60 - elapsedHere);
  const grading = useMemo(() => gradePaper(sections, answers, selfMarked), [sections, answers, selfMarked]);
  const manual = useMemo(() => sections.flatMap(s => s.questions).filter(q =>
    (q.kind === 'essay' && hanziLength(answers[q.number] ?? '') >= 80) ||
    (q.kind === 'sentence' && answers[q.number]?.includes(q.prompt!) && !isPaperAnswerCorrect(q, answers[q.number]))
  ), [sections, answers]);

  const change = useCallback((n: number, value: string) => setAnswers(prev => ({ ...prev, [n]: value })), []);
  const flag = useCallback((n: number) => setFlagged(prev => toggle(prev, n)), []);
  const answered = section.questions.filter(q => answers[q.number]?.trim()).length;
  const incorrect = (n: number) => !isPaperAnswerCorrect(paper.questions[n - 1], answers[n], selfMarked);
  const visible = section.questions.filter(({ number: n }) => {
    if (filter === 'wrong') return incorrect(n);
    if (filter === 'blank') return !answers[n]?.trim();
    if (filter === 'flagged') return flagged.includes(n);
    return true;
  });

  useEffect(() => {
    if (phase !== 'taking' || !startedAt) return;
    const id = window.setInterval(() => setNow(Date.now()), 500);
    return () => window.clearInterval(id);
  }, [phase, startedAt]);

  useEffect(() => {
    if (confirm) dialog.current?.showModal();
    else dialog.current?.close();
  }, [confirm]);

  useEffect(() => {
    function readSelection() {
      const range = window.getSelection();
      const anchor = range?.anchorNode?.parentElement;
      const n = anchor?.closest<HTMLElement>('[data-question-number]')?.dataset.questionNumber;
      const word = range?.toString().trim().replace(/[^\u4e00-\u9fff]/g, '') ?? '';
      setSelection(n && word && word.length <= 20 && exam.current?.contains(anchor!)
        ? { word, n: Number(n) } : undefined);
    }
    document.addEventListener('selectionchange', readSelection);
    return () => document.removeEventListener('selectionchange', readSelection);
  }, []);

  const move = useCallback((target: number) => {
    setIndex(target);
    setFilter(prev => prev === 'wrong' ? prev : 'all');
    setSelection(undefined);
    window.scrollTo({ top: 0 });
  }, []);

  const finish = useCallback(() => {
    if (sent.current) return;
    sent.current = true;
    onSubmit({
      id: summary.id + '-' + Date.now(), examId: summary.id, examCode: summary.code, examTitle: summary.title,
      submittedAt: Date.now(), elapsedSec: elapsed.current, mode, activeSections: sections.map(s => s.key),
      answers, flagged, highlights, selfMarked,
      totalScore: grading.totalScore, maxScore: grading.maxScore, passed: grading.passed,
    });
    setPhase('review');
    move(0);
  }, [summary, sections, answers, flagged, highlights, selfMarked, mode, grading, move, onSubmit]);

  const advance = useCallback(() => {
    setConfirm(undefined);
    elapsed.current += timed ? Math.min(section.minutes * 60, elapsedHere) : elapsedHere;
    if (next) {
      const time = Date.now();
      setStartedAt(time);
      setNow(time);
      move(index + 1);
    } else if (manual.length) {
      setPhase('marking');
      window.scrollTo({ top: 0 });
    } else {
      finish();
    }
  }, [elapsedHere, timed, section.minutes, next, index, move, manual.length, finish]);

  useEffect(() => {
    if (phase === 'taking' && timed && !remaining) advance();
  }, [phase, timed, remaining, advance]);

  if (phase === 'marking') return <div className="hsk-wrap h14-room">
    <PracticeHeader eyebrow={summary.code + ' · Đã kết thúc phần Viết'} title="Tự chấm phần viết mở"
      description="Đánh dấu bài viết đúng ngữ pháp và đáp ứng yêu cầu của đề. Câu theo tranh cần diễn tả đúng bức tranh và dùng từ đã cho." />
    {manual.map(q => <label className="hsk-q-card" key={q.number}>
      <strong>Câu {q.number} · {q.prompt}</strong>
      {q.image && <Image className="h14-illustration" width={295} height={180} unoptimized
        src={`/hsk/papers/${summary.code}/${q.image}.webp`} alt={'Tranh câu ' + q.number} />}
      <span>Bạn viết “{answers[q.number]}”</span>
      {q.kind === 'essay' ? <span>Kiểm tra chủ đề chuyến đi đáng nhớ nhất, bố cục và tính liên kết giữa các câu.</span>
        : <span>Câu gợi ý “{q.answers[0]}”</span>}
      <span><input type="checkbox" checked={selfMarked.includes(q.number)}
        onChange={() => setSelfMarked(prev => toggle(prev, q.number))} /> Câu của mình đúng</span>
    </label>)}
    <button className="hsk-btn hsk-btn-primary" onClick={finish}>Lưu điểm và xem kết quả</button>
  </div>;

  const action = next ? 'Chuyển sang ' + sectionNames[next.key] : 'Nộp bài';
  const filters = [['all', 'Tất cả'], ['flagged', 'Đánh dấu'], review ? ['wrong', 'Câu sai'] : ['blank', 'Chưa làm']];
  function keepSelection() {
    if (!selection) return;
    const { word, n } = selection;
    if (!highlights.some(item => item.word === word)) {
      setHighlights(prev => [...prev, { word, questionNumber: n, section: section.key, createdAt: Date.now() }]);
    }
    window.getSelection()?.removeAllRanges();
    setSelection(undefined);
  }

  return (
    <div ref={exam} className="hsk-wrap h14-room" data-disable-floating-lookup="true">
      <PracticeHeader eyebrow={(review ? 'Xem lại bài thi' : 'Phòng thi') + ' · HSK ' + summary.level}
        title={summary.shortTitle} titleHanzi="汉语水平考试" />
      {notebook && userReady && <ExamNotebookDialog word={notebook} level={summary.level}
        session={user?.sessionId} onClose={() => setNotebook('')} />}
      <div className="hsk-topbar">
        <div className="hsk-topbar-left">
          <button className="hsk-btn hsk-btn-secondary hsk-btn-sm"
            onClick={() => review ? onExit() : setConfirm('exit')}>← Kho đề thi</button>
          <div className="hsk-stepper">
            {sections.map((s, i) => <button key={s.key} aria-pressed={i === index} disabled={!review}
              className={'hsk-step-pill' + (i === index ? ' is-active' : i < index ? ' is-done' : '')}
              onClick={() => move(i)}>{sectionNames[s.key]}</button>)}
          </div>
        </div>
        <div className="hsk-topbar-right">
          {!review && <span className={'hsk-timer-pill' + (timed && remaining <= 60 ? ' is-danger' : '')}>
            {timed ? clock(remaining) : 'Đã làm ' + clock(elapsedHere)}
          </span>}
          {review ? <button className="hsk-btn hsk-btn-primary hsk-btn-sm" onClick={restart}>Làm lại</button>
            : <button className="hsk-btn hsk-btn-primary hsk-btn-sm" onClick={() => setConfirm('advance')}>{action}</button>}
        </div>
        {section.key === 'listening' && <div className="h14-audio">
          <audio controls preload="metadata" src={summary.audioUrl} aria-label={'Bài nghe ' + summary.code}
            onPlaying={() => { if (!startedAt && !review) { const t = Date.now(); setNow(t); setStartedAt(t); } }}
            onError={() => setAudioError(true)} onCanPlay={() => setAudioError(false)} />
          {audioError ? <button className="hsk-btn hsk-btn-secondary hsk-btn-sm"
            onClick={() => exam.current?.querySelector('audio')?.load()}>Lỗi âm thanh · Tải lại</button>
            : <small>{!startedAt && !review ? 'Nhấn phát để bắt đầu tính giờ.' : summary.code + ' · 听力'}</small>}
        </div>}
      </div>

      {review && <section className="hsk-result-card" aria-label="Kết quả">
        <div className="hsk-result-top">
          <div className="hsk-score-big"><span className="hsk-score-num">{grading.totalScore}</span>
            <span className="hsk-score-max">/ {grading.maxScore} điểm</span></div>
          <span className={'hsk-pass-pill ' + (grading.passed ? 'is-pass' : 'is-fail')}>
            {grading.passed ? 'Đạt' : 'Chưa đạt'} · {clock(elapsed.current)}
          </span>
        </div>
        <div className="hsk-score-grid">
          {grading.scores.map((s, i) => <button key={s.key} className="hsk-score-box" aria-pressed={i === index}
            onClick={() => move(i)}>
            <span className="hsk-score-box-label">{sectionNames[s.key]}</span>
            <strong className="hsk-score-box-val">{s.score} / 100</strong>
            <span className="hsk-score-box-sub">{s.correct}/{s.count} câu đúng</span>
          </button>)}
        </div>
        <small>Điểm luyện tập dựa trên tỉ lệ câu đúng của từng phần. Mốc đạt là {grading.maxScore * 0.6} điểm.
          {selfMarked.length > 0 && ' Gồm ' + selfMarked.length + ' câu do bạn tự chấm.'}</small>
      </section>}

      <div className="hsk-workspace">
        <div className="hsk-paper">
          <div className="hsk-section-banner">
            <div><h2>{sectionNames[section.key]} · {section.count} câu</h2>
              <p>Câu {section.questions[0].number}–{section.questions[section.count - 1].number} · {section.minutes} phút</p>
            </div>
            {summary.level <= 2 && <label><input type="checkbox" checked={phonetic} onChange={e => setPhonetic(e.target.checked)} /> Pinyin</label>}
          </div>
          {visible.length === 0 && <div className="hsk-tip-strip">Không có câu phù hợp.
            <button className="hsk-btn hsk-btn-secondary hsk-btn-sm" onClick={() => setFilter('all')}>Hiện tất cả</button>
          </div>}
          {visible.map(q => <Hsk14Question key={q.number} q={q} answer={answers[q.number] ?? ''} code={summary.code}
            review={review} flagged={flagged.includes(q.number)} phonetic={phonetic} selfMarked={selfMarked}
            onChange={change} onFlag={flag} />)}
          {!review && <button className="hsk-btn hsk-btn-primary" onClick={() => setConfirm('advance')}>{action}</button>}
        </div>

        <aside className="hsk-sidebar">
          <div className="hsk-side-card">
            <h2 className="hsk-side-title">Phiếu trả lời <span>{answered}/{section.count}</span></h2>
            <div className="hsk-palette-filters">
              {filters.map(([key, label]) => <button key={key} aria-pressed={filter === key}
                className={'hsk-filter-pill' + (filter === key ? ' is-active' : '')} onClick={() => setFilter(key)}>{label}</button>)}
            </div>
            <div className="hsk-palette-grid">
              {visible.map(({ number: n }) => <button key={n} aria-label={'Tới câu ' + n}
                className={`hsk-p-btn ${review ? (incorrect(n) ? 'is-wrong' : 'is-correct') : answers[n]?.trim() ? 'is-answered' : ''} ${flagged.includes(n) ? 'is-flagged' : ''}`}
                onClick={() => document.getElementById('h14-q-' + n)?.scrollIntoView({ block: 'start' })}>{n}</button>)}
            </div>
          </div>
          <div className="hsk-side-card">
            <strong className="hsk-side-title">Từ cần ôn · {highlights.length}</strong>
            <small>{review ? 'Bôi đen chữ Hán để tra từ hoặc thêm vào sổ tay.' : 'Bôi đen chữ Hán để lưu lại và tra sau khi nộp.'}</small>
            {highlights.map(({ word }) => <div key={word} className="h14-word">
              <button className="hsk-word-chip" disabled={!review} onClick={() => openQuickDictionaryLookup(word)}>{word}</button>
              {review ? <button className="hsk-flag-btn" onClick={() => setNotebook(word)}>+ Sổ tay</button>
                : <button className="hsk-flag-btn" aria-label={'Bỏ ' + word}
                  onClick={() => setHighlights(prev => prev.filter(x => x.word !== word))}>×</button>}
            </div>)}
          </div>
        </aside>
      </div>

      {selection && <div className="h14-selection" onMouseDown={e => e.preventDefault()}>
        <span>{selection.word}</span>
        {review ? <>
          <button className="hsk-btn hsk-btn-secondary hsk-btn-sm" onClick={() => {
            openQuickDictionaryLookup(selection.word); keepSelection();
          }}>Tra từ</button>
          <button className="hsk-btn hsk-btn-primary hsk-btn-sm" onClick={() => {
            setNotebook(selection.word); keepSelection();
          }}>+ Sổ tay</button>
        </> : <button className="hsk-btn hsk-btn-primary hsk-btn-sm" onClick={keepSelection}>Lưu để ôn</button>}
      </div>}
      <dialog ref={dialog} className="h14-confirm" aria-labelledby="h14-confirm-title" onCancel={() => setConfirm(undefined)}>
        <h2 id="h14-confirm-title">{confirm === 'exit' ? 'Rời phòng thi?' : action + '?'}</h2>
        <p>{confirm === 'exit' ? 'Bài đang làm sẽ không được lưu.' :
          `Đã trả lời ${answered}/${section.count} câu phần ${sectionNames[section.key]}. Bạn không thể sửa phần này sau khi xác nhận.`}</p>
        <div className="hsk-topbar-right">
          <button className="hsk-btn hsk-btn-secondary" onClick={() => setConfirm(undefined)}>Tiếp tục làm</button>
          <button className="hsk-btn hsk-btn-primary" onClick={confirm === 'exit' ? onExit : advance}>
            {confirm === 'exit' ? 'Rời phòng' : 'Xác nhận'}
          </button>
        </div>
      </dialog>
    </div>
  );
}
