'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import type { Hsk4Lesson, Hsk4Section, Hsk4Word } from '../../data/hsk4Catalog';
import { openQuickDictionaryLookup } from '../../lib/quickLookup';
import { useChineseSpeech } from '../../lib/useChineseSpeech';
import Icon from '../ui/Icon';
import { Comprehensive, Warmup } from './Hsk4Exercises';
import Hsk4WordGuide from './Hsk4WordGuide';
import Hsk4Scene from './Hsk4Scene';
import Hsk4Speaker from './Hsk4Speaker';
import Hsk4GrammarPractice, { type GrammarAttempt } from './Hsk4GrammarPractice';
import { initialFilters, VocabularyGroups } from './LessonVocabulary';
import SpeakButton from './SpeakButton';
import Toggle from './Toggle';
import styles from './Hsk4Lesson.module.css';

const tabs = ['Khởi động', 'Hội thoại 1', 'Hội thoại 2', 'Bài đọc 1', 'Bài đọc 2', 'Từ vựng', 'Luyện tập tổng hợp', 'Tự luyện'];

function showWord(word: Hsk4Word) {
  openQuickDictionaryLookup(word.hanzi, { ...word, hskLevel: 4 });
}

// Chỉ đánh dấu những từ có trong bài. Ưu tiên cụm dài khi có chung tiền tố.
function Passage({ text, words, markers = [] }: { text: string; words: Hsk4Word[]; markers?: string[] }) {
  const entries = new Map(words.map((w) => [w.hanzi, w]));
  const tokens = Array.from(entries.keys()).sort((a, b) => b.length - a.length);
  const pattern = tokens.map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  const ranges = markers.map((m) => {
    const start = text.indexOf(m);
    return { start, end: start + m.length };
  });
  let offset = 0;
  return <span lang="zh-CN">{text.split(new RegExp(`(${pattern})`, 'g')).map((part, i) => {
    const word = entries.get(part);
    const start = offset;
    offset += part.length;
    const content = ranges.length ? part.split('').map((c, k) =>
      ranges.some((r) => start + k >= r.start && start + k < r.end) ? <mark key={k}>{c}</mark> : c) : part;
    return word
      ? <button type="button" key={i} className={styles.term} onClick={() => showWord(word)}>{content}</button>
      : content;
  })}</span>;
}

function Track({ number, track, onPlay }: { number: number; track: number; onPlay: (audio: HTMLAudioElement) => void }) {
  const id = `${number}-${track}`;
  const label = track % 2 ? 'Nghe bài khóa' : 'Nghe từ mới';
  return (
    <div className={styles.track}>
      <strong><Icon name="headphones" size={16} /> {label} · {id}</strong>
      <audio key={id} src={`/audio/hsk4/${id}.mp3`} controls preload="metadata"
        aria-label={`${label} ${id}`} onPlay={(e) => onPlay(e.currentTarget)} />
    </div>
  );
}

function Comprehension({ question }: { question: Hsk4Section['comprehension'] }) {
  const [pick, setPick] = useState<number>();
  return (
    <details className={styles.listening}>
      <summary>Nghe và chọn đáp án</summary>
      <fieldset className={styles.question}>
        <legend lang="zh-CN">{question.prompt}</legend>
        {question.options.map((option, index) => (
          <button type="button" key={option} disabled={pick !== undefined} lang="zh-CN"
            data-status={pick === undefined ? undefined : index === question.answer ? 'yes' : index === pick ? 'no' : undefined}
            onClick={() => setPick(index)}>
            {String.fromCharCode(65 + index)}. {option}
          </button>
        ))}
        {pick !== undefined && <div role="status">
          {pick === question.answer ? 'Chính xác!' : `Đáp án đúng là ${question.options[question.answer]}.`}
          <button type="button" onClick={() => setPick(undefined)}>Thử lại</button>
        </div>}
      </fieldset>
    </details>
  );
}

function practice(section: Hsk4Section, index: number) {
  const { words, lines } = section;
  const line = lines.find((l) => words.some((w) => w.hanzi.length > 1 && l.hanzi.includes(w.hanzi)));
  const answer = words.find((w) => w.hanzi.length > 1 && line?.hanzi.includes(w.hanzi)) ?? words[0];
  const sentence = line?.hanzi.split(/(?<=[。！？])/).find((s) => s.includes(answer.hanzi));
  const meaning = words[words.length - 1];
  return [
    { prompt: sentence?.replaceAll(answer.hanzi, '＿＿') ?? answer.meaningVi, answer, label: sentence ? 'Điền từ vào câu' : 'Chọn từ phù hợp' },
    { prompt: meaning.hanzi, answer: meaning, label: 'Chọn nghĩa tiếng Việt' },
  ].map(({ prompt, answer: word, label }, i) => {
    const others = words.filter((w) => w.meaningVi !== word.meaningVi && w.hanzi !== word.hanzi);
    const choices = others.slice(i, i + 3);
    choices.splice((index * 3 + i + 1) % 4, 0, word);
    return { prompt, label, choices, word, byMeaning: Boolean(i) };
  });
}

export default function Hsk4LessonSlides({ lesson }: { lesson: Hsk4Lesson }) {
  const { lessonNumber: number, sections } = lesson;
  const router = useRouter();
  const params = useSearchParams();
  const speech = useChineseSpeech();
  const stage = useRef<HTMLDivElement>(null);
  const player = useRef<HTMLAudioElement | null>(null);
  const wordOrigin = useRef<HTMLAnchorElement | null>(null);
  // Giữ chỉ số 0–3 trùng với bài khóa và thứ tự tệp âm thanh.
  const [tab, setTab] = useState(() => {
    const from = Number(params.get('part') ?? 4);
    return params.has('word') && Number.isInteger(from) && from >= 0 && from <= 4 ? from : -1;
  });
  const [pinyin, setPinyin] = useState(true);
  const [meaning, setMeaning] = useState(true);
  const [vocabFilters, setVocabFilters] = useState(initialFilters);
  const [attempts, setAttempts] = useState<Record<number, GrammarAttempt>>({});
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [completed, setCompleted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [note, setNote] = useState('');
  const section = sections[tab];
  const example = section?.lines[section.grammar.lineIndex];
  const allWords = sections.flatMap((s) => s.words);
  const selectedWord = allWords.find((item) => item.hanzi === params.get('word'));
  const questions = sections.flatMap(practice);
  const score = questions.filter((q, i) => q.word.hanzi === answers[i]).length;
  const finished = questions.length === Object.keys(answers).length;
  const progressUrl = `/api/courses/hsk-4/lessons/${number}/progress`;
  const localKey = `dodo_hsk4_complete_${number}`;
  const writing = Array.from(new Set(allWords.flatMap((w) => Array.from(w.hanzi).filter((c) => /[\u3400-\u9fff]/.test(c))))).join('');

  useEffect(() => {
    const controller = new AbortController();
    fetch(progressUrl, { signal: controller.signal, cache: 'no-store' })
      .then(async (response) => {
        const done = response.ok ? (await response.json()).completed === true : localStorage.getItem(localKey) === '1';
        if (!controller.signal.aborted) setCompleted(done);
      })
      .catch(() => {});
    return () => {
      controller.abort();
      player.current?.pause();
    };
  }, [progressUrl, localKey]);

  useEffect(() => {
    if (selectedWord) {
      stage.current?.scrollIntoView({ block: 'start' });
    } else if (wordOrigin.current) {
      wordOrigin.current.focus({ preventScroll: true });
      wordOrigin.current.scrollIntoView({ block: 'nearest' });
      wordOrigin.current = null;
    }
  }, [selectedWord]);

  function closeWord() {
    speech.stop();
    if (wordOrigin.current) window.history.back();
    else window.history.replaceState(null, '', `/learn?level=4&lesson=${number}`);
  }

  function changeTab(i: number) {
    player.current?.pause();
    speech.stop();
    setNote('');
    setTab(i);
    requestAnimationFrame(() => {
      stage.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function jumpTo(id: string) {
    const target = document.getElementById(id);
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }

  function play(audio: HTMLAudioElement) {
    speech.stop();
    if (player.current !== audio) player.current?.pause();
    player.current = audio;
  }

  async function saveDone() {
    setSaving(true);
    try {
      const response = await fetch(progressUrl, { method: 'POST' });
      if (!response.ok) throw new Error();
      window.dispatchEvent(new CustomEvent('course-progress-updated', { detail: { courseSlug: 'hsk-4', lessonNumber: number } }));
      setCompleted(true);
      setNote('Đã lưu tiến độ học tập.');
    } catch {
      try {
        localStorage.setItem(localKey, '1');
        setCompleted(true);
        setNote('Tiến độ chỉ được lưu trên thiết bị này. Chưa đồng bộ được với tài khoản.');
      } catch {
        setNote('Chưa lưu được tiến độ. Vui lòng thử lại.');
      }
    } finally {
      setSaving(false);
    }
  }

  async function flashcards() {
    setSaving(true);
    try {
      const res = await fetch('/api/review/progress', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'save_lesson_flashcards', hskLevel: 4,
          title: `HSK 4 · Bài ${number} · ${lesson.titleZh}`, words: allWords }),
      });
      const result = await res.json();
      if (!res.ok || !result.deckSlug) throw new Error(result.error || 'Không thể tạo bộ thẻ.');
      router.push(`/review?deck=${encodeURIComponent(result.deckSlug)}&mode=flashcard`);
    } catch (e) {
      setNote(e instanceof Error ? e.message : 'Chưa tạo được bộ thẻ.');
    } finally {
      setSaving(false);
    }
  }

  function wordList(words: Hsk4Word[]) {
    return <ul className={styles.words}>{words.map((word) => (
      <li key={word.hanzi}>
        <a href={`/learn?level=4&lesson=${number}&part=${tab}&word=${encodeURIComponent(word.hanzi)}`}
          onClick={(event) => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            wordOrigin.current = event.currentTarget;
            player.current?.pause();
            speech.stop();
            window.history.pushState(null, '', event.currentTarget.href);
          }}>
          <strong lang="zh-CN">{word.hanzi}</strong>
          {pinyin && <span className={styles.pinyin}>{word.pinyin}</span>}
          {meaning && <span>{word.meaningVi}</span>}
        </a>
        <SpeakButton speech={speech} text={word.hanzi} pinyin={word.pinyin} small label={`Nghe từ ${word.hanzi}`} />
      </li>
    ))}</ul>;
  }

  return (
    <div className={styles.root} ref={stage}
      onClickCapture={(e) => { if ((e.target as HTMLElement).closest('.lx-speak')) player.current?.pause(); }}>
      {selectedWord && <Hsk4WordGuide key={selectedWord.hanzi} word={selectedWord} lesson={lesson}
        back={closeWord} speech={speech} meaning={meaning} pinyin={pinyin} />}
      <div hidden={Boolean(selectedWord)}>
      <header className={styles.header}>
        <div>
          <span className={styles.kicker}>HSK {lesson.volume} · Bài {String(number).padStart(2, '0')} / 20 · Trang {lesson.pageRange}</span>
          <h1 lang="zh-CN">{lesson.titleZh} <SpeakButton speech={speech} text={lesson.titleZh} pinyin={lesson.titlePinyin} label="Nghe tên bài" /></h1>
          {pinyin && <div className={styles.pinyin}>{lesson.titlePinyin}</div>}
          {meaning && <p>{lesson.titleVi}</p>}
        </div>
        <div className={styles.actions}>
          <Link className={styles.indexLink} href="/lessons?level=4"><Icon name="book" size={16} /> Mục lục</Link>
          <Toggle pressed={pinyin} onChange={setPinyin}>Pinyin</Toggle>
          <Toggle pressed={meaning} onChange={setMeaning}>Tiếng Việt</Toggle>
        </div>
      </header>
      <nav className={styles.tabs} aria-label="Nội dung bài học">
        {tabs.map((label, i) => <button type="button" key={i} aria-current={tab === i - 1 ? 'step' : undefined}
          onClick={() => changeTab(i - 1)}>{label}</button>)}
      </nav>

      <div hidden={tab !== -1}><Warmup lesson={lesson} meaning={meaning} /></div>
      {section && <>
      <div className={styles.columns}>
        <article className={styles.card}>
          <span className={styles.kicker}>课文 {tab + 1} · Trang {section.page}</span>
          <div className={styles.wordHeading}>
            <h2>{section.title}</h2>
            <button type="button" className={styles.returnLink} onClick={() => jumpTo('hsk4-grammar')}>Ngữ pháp và bài tập ↓</button>
          </div>
          <Track number={number} track={tab * 2 + 1} onPlay={play} />
          <Comprehension key={tab} question={section.comprehension} />
          <Hsk4Scene lesson={number} section={tab} title={section.title} className={styles.picture} />
          {section.lines.map(({ speaker, hanzi, pinyin: reading, meaningVi, sourceNote }, i) => {
            const marked = section.grammar.lineIndex === i;
            const key = `hsk4-${number}-${tab}-${i}`;
            const chinese = <Passage text={hanzi} words={section.words}
              markers={marked ? section.grammar.markers : undefined} />;
            const listen = <SpeakButton speech={speech} text={hanzi} pinyin={reading}
              speakKey={key} label={`Nghe câu ${i + 1}`} small />;
            return <div key={key} className={styles.turn} id={marked ? 'hsk4-example' : undefined}
              tabIndex={marked ? -1 : undefined}>
              {speaker ? (
                <div className={`tb-speech-item${speech.activeKey === key ? ' is-playing' : ''}`}
                  data-first={speaker === section.lines[0].speaker}>
                  <Hsk4Speaker speaker={speaker} lesson={number} section={tab} pinyin={pinyin} meaning={meaning} />
                  <div className="tb-speech-bubble-wrap">
                    <div className="tb-speech-bubble">
                      {pinyin && <span className="tb-bubble-pinyin">{reading}</span>}
                      <div className="tb-bubble-hanzi">{chinese}</div>
                      {meaning && <span className="tb-bubble-meaning-vi">{meaningVi}</span>}
                    </div>
                    {listen}
                  </div>
                </div>
              ) : (
                <div className={styles.line}>
                  <div>
                    <div className={styles.chinese}>{chinese}</div>
                    {pinyin && <p className={styles.pinyin}>{reading}</p>}
                    {meaning && <p className={styles.translation}>{meaningVi}</p>}
                  </div>
                  {listen}
                </div>
              )}
              {sourceNote && <aside className={styles.inlineNote}>{sourceNote}</aside>}
              {marked && <aside className={styles.inlineNote}>
                <strong>Ngữ pháp · <span lang="zh-CN">{section.grammar.form}</span></strong>
                <p>{section.grammar.usage}</p>
                <button type="button" className={styles.returnLink} onClick={() => jumpTo('hsk4-grammar')}>Xem cấu trúc và luyện tập ↓</button>
              </aside>}
            </div>;
          })}
          {meaning && <div className={styles.summary}><strong>Ý chính</strong><p>{section.summaryVi}</p></div>}
        </article>
        <aside className={styles.card}>
          <h2>Từ mới <small>· {section.words.length}</small></h2>
          <p className={styles.hint}>Chọn từ để xem cấu tạo và cách viết từng nét.</p>
          <Track number={number} track={tab * 2 + 2} onPlay={play} />
          {wordList(section.words)}
        </aside>
      </div>
      <section id="hsk4-grammar" tabIndex={-1} className={`${styles.card} ${styles.grammarPanel}`}>
        <div className={styles.wordHeading}>
          <h2>Ngữ pháp · {section.grammar.form}</h2>
          <button type="button" className={styles.returnLink} onClick={() => jumpTo('hsk4-example')}>Trở lại câu trong bài ↑</button>
        </div>
        <div className={styles.grammarColumns}>
          <div className={styles.grammar}>
            <p>{section.grammar.explanation}</p>
            <div className={styles.structure}>{section.grammar.structure}</div>
            <div className={styles.chinese}>
              <Passage text={example.hanzi} words={section.words} markers={section.grammar.markers} />{' '}
              <SpeakButton speech={speech} text={example.hanzi} pinyin={example.pinyin} small label="Nghe ví dụ" />
            </div>
            {pinyin && <p className={styles.pinyin}>{example.pinyin}</p>}
            {meaning && <p className={styles.translation}>{example.meaningVi}</p>}
            <p className={styles.usage}>{section.grammar.usage}</p>
            <div className={styles.drill}>
              <strong>Thử điền mẫu câu</strong>
              <p lang="zh-CN">{section.grammar.drill.prompt}</p>
              <details key={tab}>
                <summary>Gợi ý đáp án</summary>
                <p lang="zh-CN">{section.grammar.drill.prompt.replace('＿＿', section.grammar.drill.answer)}</p>
                {meaning && <p>{section.grammar.drill.meaningVi}</p>}
              </details>
            </div>
          </div>
          <Hsk4GrammarPractice grammar={section.grammar} meaning={meaning} attempt={attempts[tab] ?? { order: [] }}
            update={value => setAttempts(current => ({ ...current, [tab]: value }))} />
        </div>
      </section>
      </>}

      {tab === 4 && <article className={styles.card}>
        <h2>Từ vựng bài {number} <small>· {allWords.length} mục</small></h2>
        <p className={styles.hint}>Chọn từ để xem cấu tạo và cách viết từng nét.</p>
        <VocabularyGroups groups={sections} filters={vocabFilters} onChange={setVocabFilters} renderWords={wordList} />
        <div className={styles.actions}>
          <button type="button" className="lx-button" disabled={saving} onClick={flashcards}>Tạo bộ thẻ ôn tập</button>
          <Link className="lx-button lx-button-ghost" href={`/writing?chars=${encodeURIComponent(writing)}`}><Icon name="pen" size={16} /> Luyện chữ · In A4</Link>
          <Link className="lx-button lx-button-ghost" href="/review?deck=hsk-4">Sổ tay HSK 4</Link>
        </div>
      </article>}

      <div hidden={tab !== 5}><Comprehensive lesson={lesson} /></div>
      {tab === 6 && <article className={styles.card}>
        <h2>Tự luyện <small>· {Object.keys(answers).length} / {questions.length}</small></h2>
        <div className={styles.groups}>{questions.map((q, i) => (
          <fieldset key={i} className={styles.question}>
            <legend>{i+1}. {q.label}</legend>
            <p lang="zh-CN">{q.prompt}</p>
            {q.choices.map((w) => <button type="button" key={w.hanzi} disabled={Boolean(answers[i])}
              onClick={() => setAnswers((a) => ({ ...a, [i]: w.hanzi }))}
              data-status={answers[i] ? w === q.word ? 'yes' : answers[i] === w.hanzi ? 'no' : undefined : undefined}>
              {q.byMeaning ? w.meaningVi : w.hanzi}
            </button>)}
            {answers[i] && <p role="status">{answers[i] === q.word.hanzi ? 'Đúng' : 'Cần ôn lại'} · {q.word.hanzi} ({q.word.pinyin}) – {q.word.meaningVi}</p>}
          </fieldset>
        ))}</div>
        {finished && <p role="status">Bạn trả lời đúng {score}/{questions.length} câu.</p>}
        <div className={styles.actions}>
          <button type="button" className="lx-button lx-button-ghost" onClick={() => { setAnswers({}); changeTab(6); }}>Làm lại</button>
          {!completed && <button type="button" className="lx-button" disabled={saving} onClick={saveDone}>Hoàn thành bài {number}</button>}
          {completed && <strong>Đã hoàn thành bài {number}</strong>}
        </div>
      </article>}
      {note && <p role="status">{note}</p>}
      <footer className={styles.footer}>
        {tab > -1 ? <button className="lx-button lx-button-ghost" onClick={() => changeTab(tab-1)}>Quay lại</button>
          : number > 1 ? <Link className="lx-button lx-button-ghost" href={`/learn?level=4&lesson=${number-1}`}>Bài {number-1}</Link> : <span />}
        {tab < 6 ? <button className="lx-button" onClick={() => changeTab(tab+1)}>{tabs[tab+2]} <Icon name="arrow-right" size={16}/></button>
          : number < 20 ? <Link className="lx-button" href={`/learn?level=4&lesson=${number+1}`}>Bài {number+1} <Icon name="arrow-right" size={16}/></Link>
          : <Link className="lx-button" href="/review?deck=hsk-4">Ôn tập HSK 4</Link>}
      </footer>
      </div>
    </div>
  );
}

