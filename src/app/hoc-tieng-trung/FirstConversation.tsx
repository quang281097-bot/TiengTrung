'use client';

import { useState } from 'react';
import Icon from '../../components/ui/Icon';
import styles from './guide.module.css';

type Turn = { hanzi: string; pinyin: string; meaningVi: string };

export default function FirstConversation({ src, turns }: { src: string; turns: Turn[] }) {
  const answers = [
    { hanzi: '谢谢！', pinyin: 'Xièxie!', feedback: 'Đây là lời cảm ơn. Hãy thử lại với một lời chào.' },
    { ...turns[1], feedback: 'Đúng rồi! Tiểu Ngữ gọi cô Vương rồi chào cô bằng “nǐ hǎo”.' },
    { hanzi: '再见！', pinyin: 'Zàijiàn!', feedback: 'Đây là lời tạm biệt. Hãy chọn lời chào khi mới gặp cô.' },
  ];
  const [hidden, setHidden] = useState(false);
  const [selected, setSelected] = useState<number>();
  const [audioFailed, setAudioFailed] = useState(false);

  return (
    <>
      <div className={styles.controls}>
        <audio controls preload="metadata" src={src} aria-label="Nghe cô Vương và Tiểu Ngữ chào nhau" onError={() => setAudioFailed(true)} />
        <button type="button" onClick={() => setHidden(!hidden)} aria-expanded={!hidden} aria-controls="translation">
          {hidden ? 'Hiện lời thoại' : 'Ẩn lời thoại'}
        </button>
      </div>
      {audioFailed && <p role="alert">Chưa phát được âm thanh. <a href={src} className={styles.link}>Mở tệp nghe</a></p>}
      <div id="translation" hidden={hidden}>
        {turns.map(({ hanzi, pinyin, meaningVi }) => (
          <div key={hanzi} className={styles.turn}>
            <span lang="zh">{hanzi}</span>
            <span><b className={styles.pinyin}>{pinyin}</b>{meaningVi}</span>
          </div>
        ))}
      </div>
      <div className={styles.question} role="group" aria-labelledby="question-title">
        <h3 id="question-title">Đến lượt bạn. Gặp cô Vương, bạn chào thế nào?</h3>
        <div>
          {answers.map(({ hanzi, pinyin }, index) => (
            <button
              type="button" key={hanzi} aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              <span lang="zh">{hanzi}</span>
              <span className={styles.pinyin}>{pinyin}</span>
            </button>
          ))}
        </div>
        <p role="status">
          {selected !== undefined && (
            <><Icon name={answers[selected].hanzi === turns[1].hanzi ? 'check' : 'rotate'} size={17} /> {answers[selected].feedback}</>
          )}
        </p>
      </div>
    </>
  );
}
