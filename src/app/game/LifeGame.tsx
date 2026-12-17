'use client';

import Link from 'next/link';
import { Fragment, useCallback, useEffect, useState } from 'react';
import Icon from '../../components/ui/Icon';
import { actions, chapters, morningRetry, shuffleChoices, type Action, type Phrase } from './story';
import { listIntro, pickFruit, prepareShopping, requestFruit, type Fruit, type Shopping } from './shopping';
import ShoppingPanel, { FruitIcon, FruitStand } from './ShoppingPanel';
import { useGameSound } from './useGameSound';
import { MusicControl } from './MusicControl';
import World, { Item, rideDuration } from './World';
import styles from './LifeGame.module.css';

const shortcuts = ['A', 'B', 'C', 'D'];
const scenes = chapters.flatMap((chapter, chapterIndex) =>
  chapter.moments.map(({ action }, step) => ({ action, chapterIndex, step })));
const levelGroups = ['Làm quen', 'Sơ cấp', 'Trung cấp', 'Nâng cao'];
const levelsPerGroup = 5;
const firstLevelTitle = 'Một ngày của Nhất Tuyết';

type Phase = 'intro' | 'alarm' | 'playing' | 'list' | 'travelling' | 'market' | 'reward' | 'review';

function Dialogue({ phrase, highlight, onReplay, speaking, translated, pinyin = translated }: {
  phrase: Phrase;
  highlight?: string;
  onReplay: () => void;
  speaking: boolean;
  translated: boolean;
  pinyin?: boolean;
}) {
  const [before, after] = highlight ? phrase.text.split(highlight) : [phrase.text];
  return (
    <section className={styles.dialogue} aria-label="Lời của Vương Nhất Tuyết">
      <span className={styles.name}>Vương Nhất Tuyết</span>
      <div className={styles.line} aria-live="polite">
        <strong lang="zh-CN">{before}{after !== undefined && <><mark>{highlight}</mark>{after}</>}</strong>
        {pinyin && <span className={styles.pinyin}>{phrase.pinyin}</span>}
        {translated && <span>{phrase.vi}</span>}
      </div>
      <button className={styles.listen} type="button" onClick={onReplay} aria-pressed={speaking}
        title="Nghe lại câu thoại" aria-label="Nghe lại câu thoại">
        <Icon name="volume" size={23} />
      </button>
    </section>
  );
}

function LevelMenu({ guided, setGuided, start }: {
  guided: boolean;
  setGuided: (guided: boolean) => void;
  start: () => void;
}) {
  return (
    <section className={styles.levelMenu} aria-labelledby="level-heading">
      <header className={styles.levelHeading}>
        <h2 id="level-heading">Chọn màn</h2>
        <span><Icon name="lock" size={15} strokeWidth={2.3} /> Sắp ra mắt</span>
      </header>
      {levelGroups.map((group, index) => (
        <div key={group} role="group" aria-label={group}>
          <div className={styles.tier}>
            <span aria-hidden="true">
              {levelGroups.map((name, i) => <i key={name} data-filled={i <= index} />)}
            </span>
            {group}
          </div>
          <div className={styles.levels}>
            {Array.from({ length: levelsPerGroup }, (_, i) => {
              const level = index * levelsPerGroup + i + 1;
              const playable = level === 1;
              const label = `Màn ${level} · ${playable ? firstLevelTitle : 'Sắp ra mắt'}`;
              return (
                <button key={level} type="button" disabled={!playable} aria-label={label} title={label}
                  onClick={playable ? start : undefined}>
                  <Icon name={playable ? 'play' : 'lock'} size={16} strokeWidth={2.3} />
                  {level}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      <div className={styles.modes} role="group" aria-label="Chế độ chơi">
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

export default function LifeGame({ isAdmin, onExit }: { isAdmin: boolean; onExit?: () => void }) {
  const [phase, setPhase] = useState<Phase>('intro');
  const [previewId, setPreviewId] = useState(0);
  const [guided, setGuided] = useState(true);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [choices, setChoices] = useState<Action[]>([]);
  const [wrong, setWrong] = useState<Action | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [hint, setHint] = useState(false);
  const [animationDone, setAnimationDone] = useState(false);
  const [shop, setShop] = useState<Shopping | null>(null);
  const { muted, toggleSound, say, stop, activeKey, chime, prepareAudio } = useGameSound(phase !== 'intro');

  const chapter = chapters[chapterIndex];
  const moment = chapter.moments[step];
  const answer = actions[moment.action];
  const intro = phase === 'intro';
  const travelling = phase === 'travelling';
  const success = (travelling && !shop) || phase === 'reward' || phase === 'review';
  const reviewing = phase === 'review';
  const finalChapter = chapterIndex === chapters.length - 1;
  const preview = isAdmin && previewId > 0;
  const nextScene = scenes[scenes.findIndex(scene => scene.action === moment.action) + 1];
  const canSkipRide = !!shop && (phase === 'list' || travelling);
  const completed = step + (success ? 1 : 0);
  const earned = chapters.slice(0, chapterIndex).reduce((total, entry) => total + entry.moments.length, completed);
  const specialRetry = moment.action === 'wake' && wrong === 'sleep';
  const showHint = hint || mistakes >= 2;
  const target = phase === 'market' && shop ? shop.list[shop.collected] : null;
  const line = phase === 'list' ? listIntro
    : travelling && moment.trip ? moment.trip.line
    : target ? requestFruit(target)
    : success ? moment.result : specialRetry ? morningRetry : moment.prompt;
  const translated = target ? !!shop?.showList : phase !== 'playing' || guided || showHint || specialRetry;
  const keyword = target?.text ?? (phase === 'playing' && (guided || showHint) ? answer.text : undefined);

  const startTurn = useCallback((chapterNumber: number, index: number, entry?: 'list' | 'market') => {
    const next = chapters[chapterNumber].moments[index];
    const opening = chapterNumber === 0 && index === 0;
    const shopping = entry ? prepareShopping() : null;
    setChapterIndex(chapterNumber);
    setStep(index);
    setChoices(shuffleChoices(next));
    setShop(shopping);
    setWrong(null);
    setMistakes(0);
    setHint(false);
    setAnimationDone(false);
    setPhase(entry ?? (opening ? 'alarm' : 'playing'));
    if (entry === 'market' && shopping) say(requestFruit(shopping.list[0]));
    else if (entry === 'list') say(listIntro);
    else if (!opening) say(next.prompt);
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
      if (shop) {
        setPhase('market');
        say(requestFruit(shop.list[0]));
      } else {
        setPhase('reward');
        say(moment.result);
      }
    } else if (phase === 'reward' && !activeKey) {
      advance();
    }
  }, [phase, animationDone, activeKey, advance, moment, say, shop]);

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
    if (id === 'shop') {
      setShop(prepareShopping());
      setPhase('list');
      say(answer, listIntro);
      return;
    }
    setPhase(moment.trip ? 'travelling' : 'reward');
    chime('reward');
    say(answer, moment.trip?.line ?? moment.result);
  }, [phase, moment, answer, chime, say]);

  function depart() {
    if (phase !== 'list' || !moment.trip) return;
    setPhase('travelling');
    say(moment.trip.line);
  }

  const pick = useCallback((fruit: Fruit) => {
    if (phase !== 'market' || !shop) return;
    const next = pickFruit(shop, fruit);
    if (next === shop) return;
    setShop(next);
    if (next.wrong) {
      say(fruit);
      return;
    }
    chime('reward');
    if (next.collected === next.list.length) {
      setPhase('reward');
      say(fruit, moment.result);
    } else {
      say(fruit, requestFruit(next.list[next.collected]));
    }
  }, [phase, shop, chime, say, moment]);

  useEffect(() => {
    if (phase !== 'playing' && phase !== 'market') return;
    function handleKey(event: KeyboardEvent) {
      if (event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return;
      if (phase === 'market' && shop) {
        const fruit = shop.shelf[Number(event.key) - 1];
        if (fruit) pick(fruit);
        return;
      }
      const index = shortcuts.indexOf(event.key.toUpperCase());
      if (index >= 0) choose(choices[index]);
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [phase, choices, choose, shop, pick]);

  function replay(phrase: Phrase) {
    if (muted) toggleSound(phrase);
    else say(phrase);
  }

  function returnToMenu() {
    stop();
    setPreviewId(0);
    setShop(null);
    setPhase('intro');
    setStep(0);
    setChapterIndex(0);
    setMistakes(0);
    setAnimationDone(false);
  }

  function nextChapter() {
    if (finalChapter) returnToMenu();
    else {
      stop();
      startTurn(chapterIndex + 1, 0);
    }
  }

  function jumpTo(value: string) {
    if (!isAdmin) return;
    if (value === 'menu') return returnToMenu();
    if (!muted) prepareAudio();
    const entry = value === 'list' || value === 'market' ? value : undefined;
    const scene = scenes.find(item => item.action === (entry ? 'shop' : value));
    if (!scene) return;
    stop();
    // Remount even when restarting the same scene so its animation starts at frame zero.
    setPreviewId(id => id + 1);
    if (entry === 'market' && canSkipRide && shop) {
      setAnimationDone(false);
      setPhase('market');
      say(requestFruit(shop.list[0]));
    } else {
      startTurn(scene.chapterIndex, scene.step, entry);
    }
  }

  return (
    <main className={styles.game}>
      <header className={styles.toolbar}>
        {intro && onExit ? (
          <button type="button" className={styles.tool} onClick={onExit}><Icon name="arrow-left" size={19} /> Hành trình</button>
        ) : intro ? (
          <Link href="/" className={styles.tool} aria-label="Về trang chủ">
            <Icon name="arrow-left" size={19} strokeWidth={2.4} /> Trang chủ
          </Link>
        ) : (
          <button type="button" className={styles.tool} onClick={returnToMenu} title="Về menu chọn màn">
            <Icon name="arrow-left" size={19} strokeWidth={2.4} /> Chọn màn
          </button>
        )}
        {isAdmin && (
          <div className={styles.adminTools} role="group" aria-label="Kiểm tra cảnh trong màn 1">
            <strong>Admin</strong>
            <select aria-label="Chọn cảnh" value="" onChange={event => {
              jumpTo(event.currentTarget.value);
              event.currentTarget.blur();
            }}>
              <option value="" disabled>Chọn cảnh</option>
              {!intro && <option value="menu">Về menu chính</option>}
              {chapters.map((group, index) => (
                <optgroup key={group.title.text} label={`Chương ${index + 1} · ${group.title.vi}`}>
                  {group.moments.map(({ action, time }) => (
                    <Fragment key={action}>
                      <option value={action}>{time} · {actions[action].vi}</option>
                      {action === 'shop' && <>
                        <option value="list">Đi siêu thị · Danh sách cần mua</option>
                        <option value="market">Đi siêu thị · Quầy trái cây</option>
                      </>}
                    </Fragment>
                  ))}
                </optgroup>
              ))}
            </select>
            {!intro && (
              <button type="button" onClick={() => {
                if (canSkipRide) jumpTo('market');
                else if (nextScene) jumpTo(nextScene.action);
                else returnToMenu();
              }}>
                {canSkipRide ? 'Đến quầy' : nextScene ? 'Qua cảnh' : 'Về menu'}
                <Icon name="arrow-right" size={17} />
              </button>
            )}
          </div>
        )}
        {!intro && <span className={styles.score} aria-live="polite">
          {preview ? 'Xem thử' : <><Icon name="star" size={21} />{earned * 10} XP</>}
        </span>}
        <MusicControl className={styles.tool} />
        <button className={styles.tool} type="button" aria-pressed={!muted}
          title={muted ? 'Bật âm thanh' : 'Tắt âm thanh'} aria-label={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
          onClick={() => toggleSound(phase === 'playing' || travelling || phase === 'list' || phase === 'market' ? line : undefined)}>
          <Icon name={muted ? 'muted' : 'volume'} size={20} strokeWidth={2.2} />
        </button>
      </header>

      <div className={styles.board} data-intro={intro} data-review={reviewing}>
        {!intro && (
          <header className={styles.chapter}>
            <h1>{chapter.title.vi} <span lang="zh-CN">{chapter.title.text}</span></h1>
            <div className={styles.progress} aria-label={preview ? 'Màn đang xem thử' : `Đã hoàn thành ${completed} trên ${chapter.moments.length} hoạt động`}>
              {chapter.moments.map(({ action }, i) => <i key={action} data-done={preview ? i === step : i < completed} />)}
              <span>{preview ? step + 1 : completed}/{chapter.moments.length}</span>
            </div>
          </header>
        )}

        <div className={styles.scene}>
          {intro && (
            <h1 className={styles.gameTitle}><span lang="zh-CN">我的中文生活</span>Cuộc sống tiếng Trung của tôi</h1>
          )}
          <div className={styles.frame}>
            <World key={intro ? 'intro' : `${moment.action}-${previewId}`} moment={moment} intro={intro} asleep={intro || phase === 'alarm'}
              preview={preview}
              success={success} travelling={travelling} mistakes={shop?.mistakes ?? mistakes}
              stand={shop && (phase === 'market' || success) && <FruitStand shop={shop} onPick={pick} />} />
          </div>
          {intro && (
            <div className={styles.levelInfo}>
              <strong>Màn 1</strong>
              <div>
                <h2>{firstLevelTitle}</h2>
                <p>{chapters.length} chương · {scenes.length} hoạt động</p>
              </div>
            </div>
          )}
          {phase === 'alarm' && <div className={styles.waiting} />}
          {!intro && phase !== 'alarm' && (
            <Dialogue phrase={line} highlight={keyword} translated={translated} pinyin={translated || guided}
              speaking={activeKey === line.text} onReplay={() => replay(line)} />
          )}
        </div>

        {intro ? (
          <LevelMenu guided={guided} setGuided={setGuided} start={startGame} />
        ) : reviewing ? (
          <section className={styles.summary}>
            <h2>{preview ? `Xem thử chương ${chapterIndex + 1}`
              : finalChapter ? 'Một ngày trọn vẹn!' : 'Hoàn thành chương ' + (chapterIndex + 1) + '!'}</h2>
            <p>{finalChapter && !preview ? `Bạn đã hoàn thành ${earned} hoạt động và nhận ${earned * 10} XP.`
              : shop ? `Bạn chọn đúng ngay lần đầu ${shop.firstTry}/${shop.list.length} loại quả.`
              : 'Chạm vào từng từ để nghe lại.'}</p>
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
              {shop?.list.map(fruit => (
                <button type="button" key={fruit.text} onClick={() => replay(fruit)} aria-pressed={activeKey === fruit.text}>
                  <span className={styles.reviewFruit}><FruitIcon fruit={fruit} /></span>
                  <span><strong lang="zh-CN">{fruit.text}</strong><small className={styles.pinyin}>{fruit.pinyin}</small></span>
                  <span>{fruit.vi}</span>
                  <Icon name="volume" size={18} />
                </button>
              ))}
            </div>
            <button type="button" className={styles.primary} onClick={nextChapter}>
              {finalChapter ? 'Chơi lại' : 'Chương tiếp theo'} <Icon name={finalChapter ? 'rotate' : 'arrow-right'} />
            </button>
          </section>
        ) : shop ? (
          <ShoppingPanel shop={shop} studying={phase === 'list'} route={travelling ? moment.trip?.route : undefined} guided={guided}
            activeKey={activeKey} onReplay={replay} onDepart={depart}
            onToggleList={() => setShop({ ...shop, showList: !shop.showList })} />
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
