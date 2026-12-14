'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Hsk1VocabEntry } from '../../data/hsk1Lesson1Data';
import type { Hsk4Word } from '../../data/hsk4Catalog';
import type { ChineseSpeech } from '../../lib/useChineseSpeech';
import { openQuickDictionaryLookup } from '../../lib/quickLookup';
import Icon from '../ui/Icon';
import SpeakButton from './SpeakButton';
import styles from './Hsk4Lesson.module.css';

type Filters = { query: string; group: number };
export const initialFilters: Filters = { query: '', group: 0 };

function normalize(text: string) {
  return text.toLocaleLowerCase('vi').normalize('NFD').replace(/[\u0300-\u036f\s]/g, '').replaceAll('đ', 'd');
}

export function VocabularyGroups<T extends Hsk4Word>({ groups, filters, onChange, renderWords }: {
  groups: { title: string; words: T[]; track?: ReactNode }[];
  filters: Filters;
  onChange: (value: Filters) => void;
  renderWords: (words: T[]) => ReactNode;
}) {
  const query = normalize(filters.query);
  const results = groups.map(({ words }, i) => filters.group && filters.group !== i + 1 ? [] :
    words.filter(word => [word.hanzi, word.pinyin, word.meaningVi].some(field => normalize(field).includes(query))));

  return <>
    <div className={styles.actions}>
      <input type="search" value={filters.query} placeholder="Tìm chữ Hán, pinyin, nghĩa" aria-label="Tìm từ trong bài"
        onChange={event => onChange({ ...filters, query: event.target.value })} />
      <select value={filters.group} aria-label="Lọc theo bài khóa"
        onChange={event => onChange({ ...filters, group: Number(event.target.value) })}>
        <option value={0}>Tất cả bài khóa</option>
        {groups.map(({ title }, i) => <option key={i} value={i+1}>{title}</option>)}
      </select>
    </div>
    {!results.some(list => list.length > 0) && <p role="status" className={styles.empty}>Không tìm thấy từ phù hợp trong bài này.</p>}
    <div className={styles.groups}>
      {results.map((words, i) => words.length > 0 && (
        <section key={i} className={styles.wordGroup}>
          <h3>{groups[i].title} <small>· {words.length}</small></h3>
          {groups[i].track}
          {renderWords(words)}
        </section>
      ))}
    </div>
  </>;
}

type Access = {
  level: 1 | 2 | 3;
  speech: ChineseSpeech;
  rate: number;
  pinyin: boolean;
  meaning: boolean;
  open: (word: Hsk1VocabEntry) => void;
  stopTrack: () => void;
};

function WordList({ words, access }: { words: Hsk1VocabEntry[]; access: Access }) {
  const { level, speech, rate, pinyin, meaning, open, stopTrack } = access;
  return <ul className={styles.words}>
    {words.map(word => (
      <li key={word.id}>
        <button type="button" className={styles.wordEntry} onClick={() => open(word)}
          title={`Xem cấu tạo và cách viết ${word.hanzi}`}>
          <strong lang="zh-CN">{word.hanzi}</strong>
          {pinyin && <span className={styles.pinyin}>{word.pinyin}</span>}
          <small>{word.partOfSpeechVi}</small>
          {meaning && <span>{word.meaningVi}{word.meaningEn && <small> · {word.meaningEn}</small>}</span>}
        </button>
        <div className={styles.wordTools} onClickCapture={stopTrack}>
          <button type="button" aria-label={`Tra từ ${word.hanzi}`} title="Tra từ"
            onClick={() => openQuickDictionaryLookup(word.hanzi, {
              hanzi: word.hanzi, pinyin: word.pinyin, meaningVi: word.meaningVi,
              partOfSpeech: word.partOfSpeechVi, hskLevel: level,
            })}><Icon name="book" size={15} /></button>
          <SpeakButton speech={speech} text={word.hanzi} pinyin={word.pinyin} rate={rate}
            speakKey={`vocab-${level}-${word.id}`} small label={`Nghe từ ${word.hanzi}`} />
        </div>
      </li>
    ))}
  </ul>;
}

type AudioProps = {
  access: Access;
  words: Hsk1VocabEntry[];
  playing: boolean;
  play: () => void;
};

function ListenAll({ playing, play }: Pick<AudioProps, 'playing' | 'play'>) {
  return <button type="button" className="lx-button lx-button-ghost" onClick={play}>
    <Icon name={playing ? 'stop' : 'volume'} size={16} />{playing ? 'Dừng phát' : 'Nghe tất cả'}
  </button>;
}

export function PassageWords({ access, words, track, playing, play }: AudioProps & { track: ReactNode }) {
  return <section className={`${styles.vocabulary} ${styles.card}`} aria-label="Từ mới">
    <div className={styles.wordHeading}>
      <h2>Từ mới <small>· {words.length}</small></h2>
      <ListenAll playing={playing} play={play} />
    </div>
    <p className={styles.hint}>Chọn từ để xem cấu tạo và cách viết từng nét.</p>
    {track}
    <WordList words={words} access={access} />
  </section>;
}

export default function LessonVocabulary({ access, words, number, sections, track, filters, onChange, playing, play, save, saving }:
  AudioProps & {
    number: number;
    sections: { textNumber: number; newWordsAudioLabel: string }[];
    track: (label: string, compact: boolean) => ReactNode;
    filters: Filters;
    onChange: (value: Filters) => void;
    save: () => void;
    saving: boolean;
  }) {
  const groups = sections.map(s => ({
    title: `Bài khóa ${s.textNumber}`,
    words: words.filter(word => word.textIndex === s.textNumber),
    track: track(s.newWordsAudioLabel, true),
  }));
  const chars = Array.from(new Set(words.flatMap(w => Array.from(w.hanzi).filter(c => /[\u3400-\u9fff\uF900-\uFAFF]/.test(c))))).join('');
  return <article className={`${styles.vocabulary} ${styles.card}`}>
    <div className={styles.wordHeading}>
      <h2>Từ vựng bài {number} <small>· {words.length} mục</small></h2>
      <ListenAll playing={playing} play={play} />
    </div>
    <p className={styles.hint}>Chọn từ để xem cấu tạo và cách viết từng nét.</p>
    <VocabularyGroups groups={groups} filters={filters} onChange={onChange}
      renderWords={list => <WordList access={access} words={list} />} />
    <div className={styles.actions}>
      <button className="lx-button" type="button" onClick={save} disabled={saving}>{saving ? 'Đang tạo bộ thẻ…' : 'Tạo bộ thẻ ôn tập'}</button>
      <Link className="lx-button lx-button-ghost" href={`/writing?chars=${encodeURIComponent(chars)}`}><Icon name="pen" size={16} /> Luyện chữ · In A4</Link>
      <Link className="lx-button lx-button-ghost" href={`/review?deck=hsk-${access.level}`}>Sổ tay HSK {access.level}</Link>
    </div>
  </article>;
}
