'use client';

import { useEffect, useRef, useState } from 'react';
import { playCity, resumeCity, startJourneyCity as startCity } from '../thanh-pho-dodo/cityGame';
import { newShoppingOrder } from '../thanh-pho-dodo/fruitOrder';
import { chooseAvatar, type Avatar } from '../thanh-pho-dodo/avatar';
import type { Phrase } from '../gameWords';
import { useGameSound } from '../useGameSound';
import { clock, elapsedTime, limit, type Game } from './model';
import type { Panel } from './Panels';
import { createProgress, initialSync, newId, progressKey, type SyncState } from './progress';
import { place } from './travel';
import { needsRecall, recallLine } from './recall';
import { RecallDialog } from './RecallExercise';
import css from './Campaign.module.css';

type Animation = {
  before: Game;
  elapsed: number;
  correct: boolean;
  until: number;
  moving: boolean;
  reply?: Phrase;
  chosen?: string;
};

export function useGameSession(source: string | { preview: Game }) {
  const player = typeof source === 'string' ? source : null;
  const [g, setSaved] = useState(() => typeof source === 'string' ? startCity() : structuredClone(source.preview));
  const [sync, setSync] = useState<SyncState>(player === null ? { ...initialSync, status: 'guest' } : initialSync);
  const progress = useRef<ReturnType<typeof createProgress>>();
  const visit = useRef('');
  const [screen, setScreen] = useState<'menu' | 'play'>(player === null ? 'play' : 'menu');
  const [panel, setPanel] = useState<Panel>();
  const [view, setView] = useState(player === null ? 'map' : '');
  const [animation, setAnimation] = useState<Animation>();
  const [elapsed, setElapsed] = useState(0);
  const [hidden, setHidden] = useState(false);
  const { say, stop, muted, toggleSound, chime, activeKey, prepareAudio } =
    useGameSound(screen === 'play' && !sync.conflict && panel !== 'Tạm dừng');
  const ready = sync.status !== 'loading';
  const failed = sync.status === 'offline' || sync.status === 'session';
  const rev = useRef(g.rev);
  const current = g.queue[0],
    menu = screen === 'menu';
  const visible = animation?.before || g;
  const step = visible.queue[0],
    id = step?.id;
  const turn = g.day + '-' + id + '-' + (step?.value || step?.answer || '');
  const duration = current ? limit(g, current) : 0;
  const recalling = current && needsRecall(g, current);
  const paused = !!(screen !== 'play' || sync.conflict || panel || animation || activeKey || hidden || !current || recalling || current.id === 'dodo-menu');
  const audio = useRef({ say, chime });
  const lastOrder = useRef('');
  audio.current = { say, chime };
  const checkpoint = useRef<() => void>(() => {});
  checkpoint.current = () => {
    if (screen !== 'play' || animation || !current || sync.conflict) return;
    const next = playCity(g, rev.current, '@checkpoint', elapsed);
    if (next !== g) keep(next);
  };

  const migration = useRef<Game>();
  const loadSave = useRef((game: Game) => setSaved(game));
  loadSave.current = (raw) => {
    lastOrder.current = '';
    const game = resumeCity(raw);
    migration.current = game === raw ? undefined : game;
    setSaved(game);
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
    // In-memory previews have no progress store, sync requests or save listeners.
    if (player === null) {
      const onHide = () => setHidden(document.hidden);
      document.addEventListener('visibilitychange', onHide);
      return () => document.removeEventListener('visibilitychange', onHide);
    }
    visit.current ||= newId();
    // Seed a fresh game on the client. A local or account save replaces it during init.
    setSaved(startCity(crypto.getRandomValues(new Uint32Array(1))[0]));
    const store = createProgress(player, visit.current, game => loadSave.current(game), setSync);
    progress.current = store;
    void store.init();
    const refresh = () => void store.refresh();
    const onStorage = (event: StorageEvent) => {
      if (player === 'guest' && event.key === progressKey(player)) refresh();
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

  // Wait for the server's revision before persisting a cleaned save. If there
  // is a conflict, let the player resolve it before writing anything.
  useEffect(() => {
    if (migration.current !== g || !['guest', 'synced'].includes(sync.status)) return;
    migration.current = undefined;
    void progress.current?.save(g);
  }, [g, sync.status]);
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

  const speaking = screen === 'play' && !animation && !!current && !recalling && !g.attempt.misses && !g.attempt.late;
  const picking = current?.id === 'dodo-basket' || current?.id === 'dodo-quantity';
  const line = current?.cue === 'memory' || picking ? undefined : current?.prompt;
  const phrase = line?.text;
  useEffect(() => {
    if (!speaking || !picking) return;
    const order = newShoppingOrder(g, lastOrder.current);
    if (!order) return;
    lastOrder.current = order;
    if (!muted) audio.current.say(g.queue[0].prompt);
  }, [g, muted, speaking, picking]);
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
    if (!paused && !current?.free && !g.attempt.late && elapsed >= duration) send('@timeout');
  });

  function keep(next: Game) {
    rev.current = next.rev;
    setSaved(next);
    void progress.current?.save(next);
  }
  function send(key: string) {
    if (!ready || sync.conflict || animation || panel || rev.current !== g.rev) return;
    const next = playCity(g, g.rev, key, elapsed);
    if (next === g) return;
    keep(next);
    if (key.startsWith('@recall=') || key.startsWith('dodo:')) {
      if (next.xp > g.xp) chime('reward');
      return;
    }
    if (key === '@hint' || key.startsWith('@bill') || key === '@clear' || key.startsWith('stow:')) return;
    const activity = key.startsWith('plan:') ? 'shopping' : key.startsWith('sit:') ? 'drinks'
      : ['feed-cat', 'clean-litter', 'wait-lunch', 'simple'].includes(key) ? 'activities' : '';
    setView(activity);
    setElapsed(elapsedTime(next));
    if (!current || key === '@leave' || key === '@shelf') {
      stop();
      return;
    }
    const wrong = next.today.wrong > g.today.wrong || key === '@timeout' || (current.id === 'dodo-menu' && key !== current.answer);
    const moved = next.at !== g.at;
    if (!wrong) chime('reward');
    setAnimation({
      before: g,
      elapsed,
      correct: !wrong,
      chosen: current.room === 'street' ? key : current.effect === 'breakfast' ? next.today.breakfast : undefined,
      moving: moved,
      reply: wrong || muted || picking ? undefined : current.choices.find(c => c.text === key),
      until: performance.now() + (moved ? 2100 : wrong ? 1050 : current.effect === 'shift' ? 2400 : 1450),
    });
  }
  function enter(game: Game, initialView: string) {
    if (!muted) prepareAudio();
    stop();
    setView(initialView);
    setAnimation(undefined);
    setPanel(undefined);
    setElapsed(elapsedTime(game));
    rev.current = game.rev;
    setScreen('play');
  }

  function open(initialView = '') {
    if (g.rev === 0 && !g.report) void progress.current?.save(g);
    enter(g, initialView);
  }

  function applyAvatar(avatar: Avatar, initialView?: string) {
    if (!menu || !ready || sync.conflict || rev.current !== g.rev) return;
    const next = chooseAvatar(g, avatar);
    if (initialView !== undefined) enter(next, initialView);
    if (next !== g) keep(next);
  }

  function restart(next: Game, initialView: string) {
    if (!menu || !ready || sync.conflict || rev.current !== g.rev || next.rev !== g.rev + 1) return;
    lastOrder.current = '';
    enter(next, initialView);
    keep(next);
  }

  function back() {
    checkpoint.current();
    stop();
    setView('');
    setAnimation(undefined);
    setPanel(undefined);
    setScreen('menu');
  }

  function show(p: Panel) {
    stop();
    setPanel(p);
  }

  const recall = !menu && !animation && !panel && recalling && (
    <RecallDialog line={current.customer ? { ...recallLine(current), vi: '' } : recallLine(current)} back={back} submit={send}
      say={p => muted ? toggleSound(p) : say(p)} />
  );

  const conflict = sync.conflict && (
      <main className={css.game}>
        <section className={css.drawer} aria-labelledby="save-title">
          <h2 id="save-title">Chọn bản lưu Thành phố DoDo</h2>
          <p>Máy này và tài khoản có hai bản lưu khác nhau. Bản bạn chọn sẽ thay thế bản còn lại trên các thiết bị.</p>
          {(['account', 'local'] as const).map(source => {
            const game = source === 'account' ? sync.conflict! : g;
            return (
              <button type="button" key={source} onClick={() => void progress.current?.choose(source)}>
                {source === 'account' ? 'Dùng bản tài khoản' : 'Giữ bản máy này'} · Ngày {game.day} · {clock(game.time)} · {place(game.at).vi} · {game.xp} XP
              </button>
            );
          })}
        </section>
      </main>
  );

  const warnings = <>{failed && (
        <div className={css.warning} role="status">
          {sync.status === 'session' ? 'Phiên đăng nhập đã thay đổi. Hãy đăng nhập lại đúng tài khoản.' : 'Chưa đồng bộ được. Game sẽ tự thử lại.'}
          {!sync.localError && ' Tiến độ được giữ trên máy này.'}{' '}
          <button type="button" onClick={() => void progress.current?.refresh()}>Thử lại</button>
        </div>
      )}
      {sync.localError && <p className={css.warning} role="alert">Không thể lưu trên máy này.{(failed || player === 'guest') && ' Tiến độ mới chỉ có trong phiên chơi.'}</p>}</>;

  return {
    g, visible, step, menu, sync,
    view, setView, animation, panel, setPanel, elapsed, hidden,
    activeKey, line, muted, say, stop, toggleSound, open, applyAvatar, restart, back, send, show,
    warnings, conflict, recall,
  };
}
