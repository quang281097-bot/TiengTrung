import type { ReactNode } from 'react';
import { openQuickDictionaryLookup } from '../../lib/quickLookup';
import styles from './LessonPassage.module.css';

type PassageWord = {
  hanzi: string;
  pinyin: string;
  meaningVi: string;
  partOfSpeechVi?: string;
};

// Ưu tiên cụm từ dài nếu nhiều mục từ cùng bắt đầu bằng một chữ.
export function PassageText({ text, words, level, markers = [] }: {
  text: string;
  words: PassageWord[];
  level: number;
  markers?: string[];
}) {
  const entries = new Map(words.filter(word => word.hanzi).map(word => [word.hanzi, word]));
  const tokens = [...entries.keys()].sort((a, b) => b.length - a.length);
  const pattern = tokens.map(token => token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  const parts = pattern ? text.split(new RegExp(`(${pattern})`, 'g')) : [text];
  const ranges = markers.flatMap(marker => {
    const start = text.indexOf(marker);
    return marker && start >= 0 ? [{ start, end: start + marker.length }] : [];
  });
  let offset = 0;

  return <span lang="zh-CN">{parts.map((part, index) => {
    const start = offset;
    offset += part.length;
    const word = entries.get(part);
    const content = ranges.length ? part.split('').map((character, i) => {
      const marked = ranges.some(range => start + i >= range.start && start + i < range.end);
      return marked ? <mark key={i}>{character}</mark> : character;
    }) : part;

    return word ? <button key={index} type="button" className={styles.term}
      title={`Tra từ ${word.hanzi}`}
      onClick={() => openQuickDictionaryLookup(word.hanzi, {
        hanzi: word.hanzi, pinyin: word.pinyin, meaningVi: word.meaningVi,
        partOfSpeech: word.partOfSpeechVi, hskLevel: level,
      })}>{content}</button> : content;
  })}</span>;
}

export function PassageParagraph({ hanzi, pinyin, meaning, listen, note, playing, id }: {
  hanzi: ReactNode;
  pinyin?: string;
  meaning?: string;
  listen: ReactNode;
  note?: ReactNode;
  playing?: boolean;
  id?: string;
}) {
  return <div className={styles.paragraph} data-playing={playing || undefined}
    id={id} tabIndex={id ? -1 : undefined}>
    <div className={styles.reading}>
      <p className={styles.hanzi}>{hanzi}</p>
      {pinyin && <p className={styles.pinyin}>{pinyin}</p>}
      {meaning && <p className={styles.meaning}>{meaning}</p>}
      {note}
    </div>
    <div className={styles.listen}>{listen}</div>
  </div>;
}
