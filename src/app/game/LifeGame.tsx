'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import Icon from '../../components/ui/Icon';
import { actions, chapters, morningRetry, shuffleChoices, type Action, type Phrase } from './story';
import { useGameSound } from './useGameSound';
import World, { Item, rideDuration } from './World';
import styles from './LifeGame.module.css';

const shortcuts = ['A', 'B', 'C', 'D'];
const wordCount = chapters.reduce((total, chapter) => total + chapter.moments.length, 0);

type Phase = 'intro' | 'alarm' | 'playing' | 'travelling' | 'reward' | 'review';

function Dialogue({ phrase, highlight, onReplay, speaking, translated }: {
  phrase: Phrase;
  highlight?: string;
  onReplay: () => void;
  speaking: boolean;
  translated: boolean;
}) {
  const [before, after] = highlight ? phrase.text.split(highlight) : [phrase.text];
  return (
    <section className={styles.dialogue} aria-label="Lời của Vương Nhất Tuyết">
      <span className={styles.name}>Vương Nhất Tuyết</span>
      <div className={styles.line} aria-live="polite">
        <strong lang="zh-CN">{before}{after !== undefined && <><mark>{highlight}</mark>{after}</>}</strong>
        {translated && <>
          <span className={styles.pinyin}>{phrase.pinyin}</span>
          <span>{phrase.vi}</span>
        </>}
      </div>
      <button className={styles.listen} type="button" onClick={onReplay} aria-pressed={speaking}
        title="Nghe lại câu thoại" aria-label="Nghe lại câu thoại">
        <Icon name="volume" size={23} />
      </button>
    </section>
  );
}

function Welcome({ guided, setGuided, start }: {
  guided: boolean;
  setGuided: (guided: boolean) => void;
  start: () => void;
}) {
  return (
    <section className={styles.welcome}>
      <h1><span lang="zh-CN">我的中文生活</span>Cuộc sống<br />tiếng Trung của tôi</h1>
      <p>Cùng Nhất Tuyết học tiếng Trung qua {wordCount} hoạt động từ sáng đến tối.</p>
      <div className={styles.modes} role="group" aria-label="Độ khó">
        <button type="button" aria-pressed={guided} onClick={() => setGuided(true)}>Cơ bản</button>
        <button type="button" aria-pressed={!guided} onClick={() => setGuided(false)}>Thử thách</button>
      </div>
      <span className={styles.modeTip}>
        {guided ? 'Có Pinyin, nghĩa tiếng Việt và từ khóa nổi bật.' : 'Tự chọn hành động chỉ với chữ Hán và hình ảnh.'}
      </span>
      <button type="button" className={styles.primary} onClick={start}>
        <Icon name="play" strokeWidth={2.6} /> Bắt đầu chơi
      </button>
    </section>
  );
}

export default function LifeGame() {
  const [phase, setPhase] = useState<Phase>('intro');
  const [guided, setGuided] = useState(true);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [choices, setChoices] = useState<Action[]>([]);
  const [wrong, setWrong] = useState<Action | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [hint, setHint] = useState(false);
  const [animationDone, setAnimationDone] = useState(false);
  const { muted, toggleSound, say, stop, activeKey, chime } = useGameSound();

  const chapter = chapters[chapterIndex];
  const moment = chapter.moments[step];
  const answer = actions[moment.action];
  const intro = phase === 'intro';
  const travelling = phase === 'travelling';
  const success = travelling || phase === 'reward' || phase === 'review';
  const reviewing = phase === 'review';
  const finalChapter = chapterIndex === chapters.length - 1;
  const completed = step + (success ? 1 : 0);
  const earned = chapters.slice(0, chapterIndex).reduce((total, entry) => total + entry.moments.length, completed);
  const specialRetry = moment.action === 'wake' && wrong === 'sleep';
  const feedback = travelling && moment.trip ? moment.trip.line : moment.result;
  const line = success ? feedback : specialRetry ? morningRetry : moment.prompt;
  const showHint = hint || mistakes >= 2;

  const startTurn = useCallback((chapterNumber: number, index: number) => {
    const next = chapters[chapterNumber].moments[index];
    const opening = chapterNumber === 0 && index === 0;
    setChapterIndex(chapterNumber);
    setStep(index);
    setChoices(shuffleChoices(next));
    setWrong(null);
    setMistakes(0);
    setHint(false);
    setAnimationDone(false);
    setPhase(opening ? 'alarm' : 'playing');
    if (!opening) say(next.prompt);
  }, [say]);

  useEffect(() => {
    if (phase !== 'alarm') return;
    const timer = window.setTimeout(() => {
      setPhase('playing');
      say(moment.prompt);
    }, 630);
    return () => window.clearTimeout(timer);
  }, [phase, moment, say]);

  const advance = useCallback(() => {
    if (step + 1 < chapter.moments.length) startTurn(chapterIndex, step + 1);
    else setPhase('review');
  }, [chapter, chapterIndex, step, startTurn]);

  useEffect(() => {
    if (!travelling) return;
    const timer = window.setTimeout(() => setAnimationDone(true), rideDuration);
    return () => window.clearTimeout(timer);
  }, [travelling]);

  // Let the animation and the spoken example finish. A stalled audio request
  // must not keep the player on a completed turn indefinitely.
  useEffect(() => {
    if (phase !== 'reward') return;
    const timer = window.setTimeout(() => setAnimationDone(true), 3500);
    const limit = window.setTimeout(() => {
      stop();
      advance();
    }, 9000);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(limit);
    };
  }, [phase, advance, stop]);

  useEffect(() => {
    if (!animationDone) return;
    if (phase === 'travelling') {
      setAnimationDone(false);
      setPhase('reward');
      say(moment.result);
    } else if (phase === 'reward' && !activeKey) {
      advance();
    }
  }, [phase, animationDone, activeKey, advance, moment, say]);

  function startGame() {
    chime('alarm');
    startTurn(0, 0);
  }

  const choose = useCallback((id: Action) => {
    if (phase !== 'playing') return;
    if (id !== moment.action) {
      setWrong(id);
      setMistakes(count => count + 1);
      if (moment.action === 'wake' && id === 'sleep') say(actions[id], morningRetry);
      else say(actions[id]);
      return;
    }
    setWrong(null);
    setPhase(moment.trip ? 'travelling' : 'reward');
    chime('reward');
    say(answer, moment.trip?.line ?? moment.result);
  }, [phase, moment, answer, chime, say]);

  useEffect(() => {
    if (phase !== 'playing') return;
    function handleKey(event: KeyboardEvent) {
      if (event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return;
      const index = shortcuts.indexOf(event.key.toUpperCase());
      if (index >= 0) choose(choices[index]);
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [phase, choices, choose]);

  function replay(phrase: Phrase) {
    if (muted) toggleSound(phrase);
    else say(phrase);
  }

  function nextChapter() {
    stop();
    if (finalChapter) {
      setPhase('intro');
      setStep(0);
      setChapterIndex(0);
      setMistakes(0);
    } else startTurn(chapterIndex + 1, 0);
  }

  return (
    <main className={styles.game}>
      <header className={styles.toolbar}>
        <Link href="/" className={styles.tool} aria-label="Về trang chủ">
          <Icon name="arrow-left" size={19} strokeWidth={2.4} /> Trang chủ
        </Link>
        {!intro && <span className={styles.score} aria-live="polite"><Icon name="star" size={21} />{earned * 10} XP</span>}
        <button className={styles.tool} type="button" aria-pressed={!muted}
          title={muted ? 'Bật âm thanh' : 'Tắt âm thanh'} aria-label={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
          onClick={() => toggleSound(phase === 'playing' || travelling ? line : undefined)}>
          <Icon name={muted ? 'muted' : 'volume'} size={20} strokeWidth={2.2} />
        </button>
      </header>

      <div className={styles.board} data-intro={intro} data-review={reviewing}>
        {!intro && (
          <header className={styles.chapter}>
            <h1>{chapter.title.vi} <span lang="zh-CN">{chapter.title.text}</span></h1>
            <div className={styles.progress} aria-label={`Đã hoàn thành ${completed} trên ${chapter.moments.length} hoạt động`}>
              {chapter.moments.map(({ action }, i) => <i key={action} data-done={i < completed} />)}
              <span>{completed}/{chapter.moments.length}</span>
            </div>
          </header>
        )}

        <div className={styles.scene}>
          <div className={styles.frame}>
            <World key={moment.action} moment={moment} intro={intro} asleep={intro || phase === 'alarm'}
              success={success} travelling={travelling} mistakes={mistakes} />
          </div>
          {phase === 'alarm' && <div className={styles.waiting} />}
          {!intro && phase !== 'alarm' && (
            <Dialogue phrase={line} highlight={!success && (guided || showHint) ? answer.text : undefined}
              translated={guided || success || showHint || specialRetry}
              speaking={activeKey === line.text} onReplay={() => replay(line)} />
          )}
        </div>

        {intro ? (
          <Welcome guided={guided} setGuided={setGuided} start={startGame} />
        ) : reviewing ? (
          <section className={styles.summary}>
            <h2>{finalChapter ? 'Một ngày trọn vẹn!' : 'Hoàn thành chương ' + (chapterIndex + 1) + '!'}</h2>
            <p>{finalChapter ? `Bạn đã học ${earned} từ và nhận ${earned * 10} XP.` : 'Chạm vào từng từ để nghe lại.'}</p>
            <div className={styles.vocabulary}>
              {chapter.moments.map(({ action }) => {
                const word = actions[action];
                return (
                  <button type="button" key={action} onClick={() => replay(word)} aria-pressed={activeKey === word.text}>
                    <Item action={action} />
                    <span><strong lang="zh-CN">{word.text}</strong><small className={styles.pinyin}>{word.pinyin}</small></span>
                    <span>{word.vi}</span>
                    <Icon name="volume" size={18} />
                  </button>
                );
              })}
            </div>
            <button type="button" className={styles.primary} onClick={nextChapter}>
              {finalChapter ? 'Chơi lại' : 'Chương tiếp theo'} <Icon name={finalChapter ? 'rotate' : 'arrow-right'} />
            </button>
          </section>
        ) : (
          <section className={styles.panel} aria-label="Điều khiển nhân vật">
            <div className={styles.instructions}>
              <h2>{travelling ? moment.trip?.route : 'Chọn hành động phù hợp để điều khiển nhân vật.'}</h2>
              <button type="button" className={styles.hint} disabled={phase !== 'playing' || showHint}
                onClick={() => setHint(true)}>
                <Icon name="bulb" size={18} />Gợi ý
              </button>
            </div>
            <div className={styles.options}>
              {choices.map((id, i) => {
                const word = actions[id];
                const correct = id === moment.action;
                const reveal = guided || showHint || wrong === id || success;
                return (
                  <button type="button" key={id} className={styles.option}
                    data-wrong={wrong === id} data-right={success && correct}
                    data-hint={showHint && correct && !success}
                    disabled={phase !== 'playing'} aria-keyshortcuts={shortcuts[i]}
                    onClick={() => choose(id)}>
                    <kbd>{success && correct ? <Icon name="check" strokeWidth={3} /> : shortcuts[i]}</kbd>
                    <Item action={id} className={styles.picture} />
                    <strong lang="zh-CN">{word.text}</strong>
                    {reveal && <><span className={styles.pinyin}>{word.pinyin}</span><span>{word.vi}</span></>}
                  </button>
                );
              })}
            </div>
            <div aria-live="polite" className={styles.feedback}>
              {success ? (
                <div className={styles.reward}>
                  <Icon name="check" strokeWidth={3} />
                  <strong lang="zh-CN">{answer.text}</strong>
                  <span className={styles.pinyin}>{answer.pinyin}</span>
                  <span>{answer.vi}</span>
                </div>
              ) : (wrong || showHint) && (
                <div className={styles.retry}>
                  {wrong && <><strong lang="zh-CN">{actions[wrong].text}</strong> · {actions[wrong].vi}. </>}
                  {moment.clue}
                  {showHint && <b> Chọn <span lang="zh-CN">{answer.text}</span> nhé!</b>}
                </div>
              )}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
