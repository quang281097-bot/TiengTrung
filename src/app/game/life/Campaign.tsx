'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Icon from '../../../components/ui/Icon';
import LifeGame from '../LifeGame';
import { useGameSound } from '../useGameSound';
import { Challenge } from './Challenge';
import { play } from './engine';
import { start } from './home';
import { createProgress, initialSync, newId } from './progress';
import { clock, days, level, limit, money, type Game } from './model';
import { Drawer, Hub, Summary, Xp, type Panel } from './Panels';
import { rehearsal, sceneNumber } from './scenes';
import { MapView, roomNames, Scene } from './Scene';
import { place } from './travel';
import { notes, total } from './wallet';
import css from './Campaign.module.css';

type Animation = { before: Game; correct: boolean; duration: number; moving: boolean };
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
  const paused = !!(screen !== 'play' || sync.conflict || practice || panel || animation || activeKey || hidden || !current);
  const audio = useRef({ say, chime });
  audio.current = { say, chime };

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
    const onHide = () => {
      setHidden(document.hidden);
      if (!document.hidden) refresh();
    };
    window.addEventListener('online', refresh);
    document.addEventListener('visibilitychange', onHide);
    return () => {
      store.close();
      window.removeEventListener('online', refresh);
      document.removeEventListener('visibilitychange', onHide);
    };
  }, [player]);
  useEffect(() => {
    if (!animation) return;
    const handle = window.setTimeout(() => setAnimation(undefined), animation.duration);
    return () => window.clearTimeout(handle);
  }, [animation]);

  const speaking = screen === 'play' && !animation && !!current;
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
    const timer = window.setInterval(() => setElapsed((t) => t + 0.1), 100);
    return () => window.clearInterval(timer);
  }, [paused, turn]);
  useEffect(() => {
    if (!paused && elapsed >= duration) send('@timeout');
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
    const next = play(g, g.rev, key, elapsed);
    if (next === g) return;
    keep(next);
    if (key === '@hint' || key.startsWith('@bill') || key === '@clear') return;
    setView('');
    setElapsed(0);
    if (!current) return;
    const wrong = next.today.wrong > g.today.wrong || key === '@timeout';
    const moved = next.at !== g.at || (next.route?.mode !== g.route?.mode && current.effect === 'stop');
    stop();
    if (!wrong) {
      chime('reward');
      const chosen = current.choices.find((c) => c.text === key);
      if (chosen) say(chosen);
    }
    const long = [
      'wake',
      'alarm',
      'fold',
      'slippers',
      'curtains',
      'brush',
      'wash',
      'change',
      'breakfast',
      'sleep',
    ].includes(current.id);
    setAnimation({
      before: g,
      correct: !wrong,
      moving: moved,
      duration: moved ? 2100 : wrong ? 1050 : long ? 2280 : current.effect === 'shift' ? 2400 : 1450,
    });
  }
  function open(p?: Game) {
    stop();
    setView('');
    setAnimation(undefined);
    setPanel(undefined);
    setElapsed(0);
    setTrial(p);
    rev.current = (p || saved).rev;
    setScreen('play');
  }
  function back() {
    stop();
    setAnimation(undefined);
    setPanel(undefined);
    setTrial(undefined);
    rev.current = saved.rev;
    setSelected(sceneNumber(saved));
    setScreen('menu');
  }
  function skip() {
    if (!isAdmin || animation) return;
    if (!current) {
      open(rehearsal((sceneNumber(g) % 20) + 1));
      return;
    }
    let copy = g;
    if (current.effect === 'till') {
      copy = play(copy, copy.rev, '@clear');
      for (const n of [200, 100, 50, 10, 10, 10]) copy = play(copy, copy.rev, '@bill' + n);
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
  const map = view === 'map' || view.startsWith('go:');
  const lv = level(g);
  const unlocked = saved.unlocked.includes(selected);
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
        {isAdmin && (
          <div className={css.admin}>
            <select
              aria-label="Kiểm tra màn"
              value=""
              onChange={(e) => open(rehearsal(Number(e.currentTarget.value)))}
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
        )}
        <button
          type="button"
          title={muted ? 'Bật tiếng' : 'Tắt tiếng'}
          aria-label={muted ? 'Bật tiếng' : 'Tắt tiếng'}
          onClick={() => toggleSound(!menu ? line : undefined)}
        >
          <Icon name={muted ? 'muted' : 'volume'} />
        </button>
      </header>
      {failed && (
        <div className={css.warning} role="status">
          {sync.status === 'session' ? 'Phiên đăng nhập đã thay đổi. Hãy đăng nhập lại đúng tài khoản.' : 'Chưa đồng bộ được. Game sẽ tự thử lại.'}
          {!sync.localError && ' Tiến độ được giữ trên máy này.'}{' '}
          <button type="button" onClick={() => void progress.current?.refresh()}>Thử lại</button>
        </div>
      )}
      {sync.localError && <p className={css.warning} role="alert">Không thể lưu trên máy này.{(failed || player === 'guest') && ' Tiến độ mới chỉ có trong phiên chơi.'}</p>}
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
              <MapView g={g} dest={view.slice(3)} go={(key) => setView('go:' + key)} />
            ) : (
              <Scene
                key={menu ? 'intro' : turn}
                g={visible}
                intro={menu}
                success={animation?.correct}
                moving={animation?.moving}
                onTap={(p) => send(p.text)}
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
              onClick={() => open(rehearsal(selected))}
            >
              <Icon name={unlocked ? 'rotate' : 'lock'} /> {selected}. {days[selected - 1]}
              {unlocked && <Icon name="play" size={16} />}
            </button>
            <small>
              {unlocked
                ? 'Chơi thử riêng, giữ nguyên tiến độ hành trình.'
                : 'Mở khi bạn đến hoạt động này trong hành trình.'}
            </small>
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
            elapsed={elapsed}
            listen={() => (muted ? toggleSound(step.prompt) : say(step.prompt))}
          />
        ) : g.report ? (
          <Summary g={g} send={send} show={show} />
        ) : (
          <Hub g={g} send={send} say={(p) => say(p)} view={view} setView={setView} show={show} />
        )}
      </div>
      {panel && (
        <Drawer
          g={g}
          panel={panel}
          close={() => {
            stop();
            setPanel(undefined);
          }}
          say={(p) => (muted ? toggleSound(p) : say(p))}
        />
      )}
    </main>
  );
}
