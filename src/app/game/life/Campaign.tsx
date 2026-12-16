'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Icon from '../../../components/ui/Icon';
import LifeGame from '../LifeGame';
import type { Phrase } from '../story';
import { useGameSound } from '../useGameSound';
import { Market } from './Market';
import { Challenge } from './Challenge';
import { changeDue } from './counter';
import { shiftTime } from './career';
import { play } from './engine';
import { start } from './home';
import { createProgress, initialSync, newId } from './progress';
import { clock, days, elapsedTime, level, limit, money, type Game } from './model';
import { Drawer, Hub, Summary, Xp, type Panel } from './Panels';
import { rehearsal, sceneNumber } from './scenes';
import { MapView, roomNames, Scene } from './Scene';
import { place } from './travel';
import { change, notes, total } from './wallet';
import css from './Campaign.module.css';

type Animation = { before: Game; elapsed: number; correct: boolean; until: number; moving: boolean; reply?: Phrase };
const practiceScene = (n: number, task?: Game['marketTask']) =>
  rehearsal(n, Math.floor(Math.random() * 0x100000000), task);
const visitTime = new Intl.DateTimeFormat('vi-VN', {
  timeZone: 'Asia/Ho_Chi_Minh', dateStyle: 'short', timeStyle: 'medium',
});

export default function Campaign({ isAdmin, player }: { isAdmin: boolean; player: string }) {
  const [saved, setSaved] = useState(() => start(1));
  const [trial, setTrial] = useState<Game>();
  const [sync, setSync] = useState(initialSync);
  const progress = useRef<ReturnType<typeof createProgress>>();
  const visit = useRef('');
  const [screen, setScreen] = useState<'menu' | 'classic' | 'play'>('menu');
  const [panel, setPanel] = useState<Panel>();
  const [view, setView] = useState('');
  const [animation, setAnimation] = useState<Animation>();
  const [selected, setSelected] = useState(1);
  const [practice, setPractice] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [hidden, setHidden] = useState(false);
  const { say, stop, muted, toggleSound, chime, activeKey } = useGameSound();
  const ready = sync.status !== 'loading';
  const failed = sync.status === 'offline' || sync.status === 'session';
  const rev = useRef(0);
  const g = trial || saved,
    current = g.queue[0],
    menu = screen === 'menu';
  const visible = animation?.before || g;
  const step = visible.queue[0],
    id = step?.id;
  const turn = g.day + '-' + id;
  const duration = current ? limit(g, current) : 0;
  const paused = !!(screen !== 'play' || sync.conflict || panel || animation || activeKey || hidden || !current);
  const audio = useRef({ say, chime });
  audio.current = { say, chime };
  const checkpoint = useRef<() => void>(() => {});
  checkpoint.current = () => {
    if (screen !== 'play' || trial || practice || animation || !current || sync.conflict) return;
    const next = play(g, rev.current, '@checkpoint', elapsed);
    if (next !== g) keep(next);
  };

  const loadSave = useRef((game: Game) => setSaved(game));
  loadSave.current = (game) => {
    setSaved(game);
    setSelected(sceneNumber(game));
    if (trial) return;
    rev.current = game.rev;
    if (screen === 'play') {
      stop();
      setAnimation(undefined);
      setPanel(undefined);
      setView('');
      setElapsed(0);
      setScreen('menu');
    }
  };

  useEffect(() => {
    visit.current ||= newId();
    const store = createProgress(player, visit.current, game => loadSave.current(game), setSync);
    progress.current = store;
    void store.init();
    const refresh = () => void store.refresh();
    const onStorage = (event: StorageEvent) => {
      if (player === 'guest' && event.key === 'chinese-life:v1:guest') refresh();
    };
    // A single navigation fires both pagehide and visibilitychange. Avoid
    // submitting an old render twice while switching tabs or reloading.
    let recorded = false;
    const saveClock = () => {
      if (recorded) return;
      recorded = true;
      checkpoint.current();
    };
    const onHide = () => {
      setHidden(document.hidden);
      if (document.hidden) saveClock();
      else {
        recorded = false;
        refresh();
      }
    };
    window.addEventListener('pagehide', saveClock);
    window.addEventListener('storage', onStorage);
    window.addEventListener('online', refresh);
    document.addEventListener('visibilitychange', onHide);
    return () => {
      store.close();
      window.removeEventListener('pagehide', saveClock);
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('online', refresh);
      document.removeEventListener('visibilitychange', onHide);
    };
  }, [player]);
  useEffect(() => {
    // Also release the timer if a browser voice never signals completion.
    if (!activeKey) return;
    const watchdog = window.setTimeout(stop, 20000);
    return () => window.clearTimeout(watchdog);
  }, [activeKey, stop]);
  useEffect(() => {
    if (!animation || panel) return;
    // A fast click can arrive while the prompt is still being spoken.
    if (activeKey) return;
    if (animation.reply) {
      audio.current.say(animation.reply);
      setAnimation({ ...animation, reply: undefined });
      return;
    }
    const handle = window.setTimeout(() => setAnimation(undefined), Math.max(150, animation.until - performance.now()));
    return () => window.clearTimeout(handle);
  }, [animation, activeKey, panel]);

  const speaking = screen === 'play' && !animation && !!current && !g.attempt.misses && !g.attempt.late;
  const line = current?.cue === 'memory' ? undefined : current?.prompt;
  const phrase = line?.text;
  useEffect(() => {
    if (!speaking || !line) return;
    if (id === 'wake') audio.current.chime('alarm');
    audio.current.say(line);
    // Editing the cash tray or using a hint clones the step but keeps the same line.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [turn, speaking, phrase]);

  useEffect(() => {
    if (paused) return;
    let last = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const seconds = (now - last) / 1000;
      last = now;
      setElapsed(t => t + seconds);
    }, 100);
    return () => window.clearInterval(timer);
  }, [paused, turn]);
  useEffect(() => {
    if (!paused && !practice && !g.attempt.late && elapsed >= duration) send('@timeout');
  });

  function keep(next: Game) {
    rev.current = next.rev;
    if (trial) {
      setTrial(next);
      return;
    }
    setSaved(next);
    void progress.current?.save(next);
  }
  function send(key: string) {
    if (!ready || sync.conflict || animation || panel || rev.current !== g.rev) return;
    const next = play(g, g.rev, key, elapsed, !practice);
    if (next === g) return;
    keep(next);
    if (key === '@hint' || key.startsWith('@bill') || key === '@clear') return;
    setView(key.startsWith('plan:') ? 'shopping' : '');
    setElapsed(elapsedTime(next));
    if (!current) return;
    const wrong = next.today.wrong > g.today.wrong || key === '@timeout';
    const moved = next.at !== g.at || (next.route?.mode !== g.route?.mode && current.effect === 'stop');
    if (!wrong) chime('reward');
    const long = [
      'wake',
      'alarm',
      'fold',
      'slippers',
      'curtains',
      'find',
      'find-paste',
      'chore',
      'red',
      'crossing',
      'brush',
      'wash',
      'change',
      'breakfast',
      'sleep',
    ].includes(current.id) || current.art === 'cook' || ['擦桌子', '洗杯子'].includes(current.answer);
    setAnimation({
      before: g,
      elapsed,
      correct: !wrong,
      moving: moved,
      reply: wrong || muted ? undefined : current.choices.find(c => c.text === key),
      until: performance.now() + (moved ? 2100 : wrong ? 1050 : long ? 2850 : current.effect === 'shift' ? 2400 : 1450),
    });
  }
  function open(p?: Game, initialView = '') {
    stop();
    setView(initialView);
    setAnimation(undefined);
    setPanel(undefined);
    setElapsed(elapsedTime(p || saved));
    setTrial(p);
    rev.current = (p || saved).rev;
    setScreen('play');
  }
  function practiceAt(scene: number, task?: Game['marketTask']) {
    checkpoint.current();
    open(practiceScene(scene, task), scene === 17 ? 'fund' : '');
  }
  function back() {
    checkpoint.current();
    stop();
    setView('');
    setAnimation(undefined);
    setPanel(undefined);
    setTrial(undefined);
    if (trial) rev.current = saved.rev;
    setSelected(sceneNumber(saved));
    setScreen('menu');
  }
  function skip() {
    if (!isAdmin || animation) return;
    if (!current) {
      practiceAt((sceneNumber(g) % 20) + 1);
      return;
    }
    let copy = g;
    if (current.effect === 'till') {
      copy = play(copy, copy.rev, '@clear');
      const bills = change(changeDue(current));
      for (const n of notes)
        for (let i = 0; i < bills[n]; i++) copy = play(copy, copy.rev, '@bill' + n);
    }
    if (current.effect === 'pay' && g.bill) {
      for (const n of notes)
        while (total(copy.bill!.tray) < g.bill.price && (copy.bill!.tray[n] || 0) < copy.wallet[n])
          copy = play(copy, copy.rev, '@bill' + n);
    }
    open(play(copy, copy.rev, current.answer));
  }
  function show(p: Panel) {
    stop();
    setPanel(p);
  }
  if (screen === 'classic') return <LifeGame isAdmin={isAdmin} onExit={back} />;
  if (sync.conflict) {
    return (
      <main className={css.game}>
        <section className={css.drawer} aria-labelledby="save-title">
          <h2 id="save-title">Chọn hành trình cần giữ</h2>
          <p>Máy này và tài khoản có hai bản lưu khác nhau. Bản bạn chọn sẽ thay thế bản còn lại trên các thiết bị.</p>
          {(['account', 'local'] as const).map(source => {
            const game = source === 'account' ? sync.conflict! : saved;
            return (
              <button type="button" key={source} onClick={() => void progress.current?.choose(source)}>
                {source === 'account' ? 'Dùng bản tài khoản' : 'Giữ bản máy này'} · Ngày {game.day} · {clock(game.time)} · {place(game.at).vi} · {game.xp} XP
              </button>
            );
          })}
        </section>
      </main>
    );
  }
  const map = !menu && (view === 'map' || view.startsWith('go:') || view === 'shopping:market');
  const lv = level(g);
  const unlocked = saved.unlocked.includes(selected);
  const admin = isAdmin && (
          <div className={css.admin}>
            <select
              aria-label="Kiểm tra màn"
              value=""
              onChange={(e) => practiceAt(Number(e.currentTarget.value))}
            >
              <option value="" disabled>
                Admin · Qua màn
              </option>
              {days.map((t, i) => (
                <option key={t} value={i + 1}>
                  {i + 1}. {t}
                </option>
              ))}
            </select>
            {!menu && (
              <button type="button" onClick={skip} disabled={!!animation}>
                Qua cảnh
              </button>
            )}
          </div>
        );
  const warnings = <>{failed && (
        <div className={css.warning} role="status">
          {sync.status === 'session' ? 'Phiên đăng nhập đã thay đổi. Hãy đăng nhập lại đúng tài khoản.' : 'Chưa đồng bộ được. Game sẽ tự thử lại.'}
          {!sync.localError && ' Tiến độ được giữ trên máy này.'}{' '}
          <button type="button" onClick={() => void progress.current?.refresh()}>Thử lại</button>
        </div>
      )}
      {sync.localError && <p className={css.warning} role="alert">Không thể lưu trên máy này.{(failed || player === 'guest') && ' Tiến độ mới chỉ có trong phiên chơi.'}</p>}</>;
  const drawer = panel && (
        <Drawer
          g={g}
          panel={panel}
          close={() => {
            stop();
            setPanel(undefined);
          }}
          say={(p) => (muted ? toggleSound(p) : say(p))}
        />
      );
  if (!menu && !view && !g.report && (step ? step.room === 'market' : visible.at === 'market')) {
    return (
      <>
        <Market
          g={visible}
          after={animation && g}
          correct={!!animation?.correct}
          elapsed={animation?.elapsed ?? elapsed}
          practice={practice}
          trial={!!trial}
          tryTask={(task) => practiceAt(4, task)}
          paused={!!panel}
          muted={muted}
          playing={!!activeKey}
          send={send}
          say={(phrase) => muted ? toggleSound(phrase) : say(phrase)}
          toggleSound={() => toggleSound(!animation ? line : undefined)}
          back={back}
          show={show}
          city={() => setView('map')}
          admin={admin}
          warnings={warnings}
        />
        {drawer && <div className={css.game} style={{ display: 'contents' }}>{drawer}</div>}
      </>
    );
  }
  return (
    <main className={css.game}>
      <header className={css.top}>
        {menu ? (
          <Link href="/">
            <Icon name="arrow-left" />
            <span>Trang chủ</span>
          </Link>
        ) : (
          <button type="button" onClick={back} aria-label="Về menu">
            <Icon name="menu" />
            <span>Menu</span>
          </button>
        )}
        {!menu && (
          <>
            <button type="button" onClick={() => show('Hồ sơ')} title="Hồ sơ">
              <Icon name="star" /> Cấp {lv}
            </button>
            <button type="button" aria-label="Hành trang" onClick={() => show('Hành trang')}>
              <Icon name="layers" />
              {money(total(g.wallet))}
            </button>
            <button type="button" aria-label="Sổ từ" onClick={() => show('Sổ từ')}>
              <Icon name="book" />
              <span>Sổ từ</span>
            </button>
          </>
        )}
        {admin}
        <button
          type="button"
          title={muted ? 'Bật tiếng' : 'Tắt tiếng'}
          aria-label={muted ? 'Bật tiếng' : 'Tắt tiếng'}
          onClick={() => toggleSound(!menu && !animation ? line : undefined)}
        >
          <Icon name={muted ? 'muted' : 'volume'} />
        </button>
      </header>
      {warnings}
      {trial && (
        <button type="button" className={css.warning} onClick={back}>
          Chơi thử · Không ghi vào hành trình · Thoát
        </button>
      )}
      <div className={css.board}>
        <div className={css.main}>
          {menu ? (
            <h1>
              <span lang="zh-CN">我的中文人生</span>Cuộc đời tiếng Trung của tôi
            </h1>
          ) : (
            <div className={css.headline}>
              <h2>
                Ngày {g.day} · {step && step.effect !== 'invite' ? roomNames[step.room] : place(g.at).vi}
              </h2>
              <button type="button" aria-label="Tạm dừng" onClick={() => show('Tạm dừng')}>
                <Icon name="clock" />
                {clock(visible.time)}
              </button>
            </div>
          )}
          <div className={css.frame}>
            {map ? (
              <MapView g={g} dest={view.split(':')[1]} go={(key) => setView('go:' + key)} />
            ) : (
              <Scene
                key={menu ? 'intro' : step?.customer ? 'guest-' + step.customer : turn}
                g={visible}
                intro={menu}
                success={animation?.correct}
                moving={animation?.moving}
                onTap={(p) => send(p.text)}
                busy={!!animation}
                chosen={animation && step?.effect === 'breakfast' ? g.today.breakfast : undefined}
              />
            )}
            {animation && (
              <div className={css.reward} data-wrong={!animation.correct} role="status">
                {g.feedback}
                {g.xp > visible.xp && <b> +{g.xp - visible.xp} XP</b>}
              </div>
            )}
          </div>
          {menu ? (
            <Xp g={saved} />
          ) : (
            <div className={css.status}>
              <span>
                <Icon name="flame" size={16} />
                {g.today.combo} liên tiếp
              </span>
              <span>Thể lực {g.energy}</span>
              <span>No {g.fullness}</span>
              {!g.today.paid && !g.today.service.guests && g.career < 6 && <span className={g.time > shiftTime ? css.error : undefined}>Ca {clock(shiftTime)}</span>}
              <b>{g.xp} XP</b>
            </div>
          )}
        </div>
        {menu ? (
          <section className={css.panel}>
            <div className={css.heading}>
              <h2>Hành trình của Nhất Tuyết</h2>
              <b>{saved.unlocked.length}/20</b>
            </div>
            <p>
              Ngày {saved.day} · {clock(saved.time)} · {place(saved.at).vi} · {money(total(saved.wallet))}
            </p>
            {!failed && <small role="status">
              {sync.status === 'guest' ? 'Chơi khách · Đăng nhập để đồng bộ giữa các thiết bị.'
                : sync.status === 'loading' ? 'Đang tải hành trình…'
                : sync.status === 'saving' ? 'Đang lưu vào tài khoản…' : 'Đã đồng bộ với tài khoản'}
            </small>}
            <button type="button" className={css.primary} disabled={!ready} onClick={() => open()}>
              <Icon name="play" />
              {saved.rev ? 'Tiếp tục hành trình' : 'Bắt đầu chơi'}
            </button>
            <div className={css.heading}>
              <h3>Chọn màn luyện tập</h3>
              <label>
                <input type="checkbox" checked={practice} onChange={(e) => setPractice(e.target.checked)} />{' '}
                Không tính giờ
              </label>
            </div>
            <div className={css.grid}>
              {days.map((d, i) => {
                const locked = !saved.unlocked.includes(i + 1);
                return (
                  <button
                    type="button"
                    key={d}
                    aria-label={'Màn ' + (i + 1) + ' · ' + d}
                    title={d}
                    data-locked={locked}
                    aria-pressed={selected === i + 1}
                    onClick={() => setSelected(i + 1)}
                  >
                    {i + 1}
                    {locked && <Icon name="lock" size={13} />}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              disabled={!ready || !unlocked}
              className={css.secondary}
              onClick={() => practiceAt(selected)}
            >
              <Icon name={unlocked ? 'rotate' : 'lock'} /> {selected}. {days[selected - 1]}
              {unlocked && <Icon name="play" size={16} />}
            </button>
            <small>
              {unlocked
                ? 'Chơi thử riêng, giữ nguyên tiến độ hành trình.'
                : 'Mở khi bạn đến hoạt động này trong hành trình.'}
            </small>
            {selected === 4 && unlocked && (
              <div className={css.options}>
                <button type="button" disabled={!ready} onClick={() => practiceAt(4, 'fruit')}>
                  Tìm 3 loại quả <small>水果 · 12 loại trên kệ</small>
                </button>
                <button type="button" disabled={!ready} onClick={() => practiceAt(4, 'mixed')}>
                  Mua 4 món ở 4 quầy <small>购物 · 8 quầy hàng</small>
                </button>
              </div>
            )}
            <button type="button" className={css.classic} onClick={() => setScreen('classic')}>
              Chơi bản cũ · Một ngày của Nhất Tuyết <Icon name="arrow-right" size={16} />
            </button>
            {sync.visits.length > 0 && (
              <details>
                <summary>Lịch sử vào game gần đây</summary>
                <small>Giờ Việt Nam</small>
                <ol>
                  {sync.visits.map((time, i) => (
                    <li key={i}><time dateTime={time}>{visitTime.format(new Date(time))}</time></li>
                  ))}
                </ol>
              </details>
            )}
          </section>
        ) : step ? (
          <Challenge
            g={visible}
            send={send}
            practice={practice}
            busy={!!animation}
            muted={muted}
            playing={!!activeKey}
            elapsed={animation?.elapsed ?? elapsed}
            listen={() => (muted ? toggleSound(step.prompt) : say(step.prompt))}
          />
        ) : g.report ? (
          <Summary g={g} send={send} show={show} />
        ) : (
          <Hub g={g} send={send} say={(p) => say(p)} view={view} setView={setView} show={show} />
        )}
      </div>
      {drawer}
    </main>
  );
}
