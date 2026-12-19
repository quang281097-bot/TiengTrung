import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import Icon from '../../../components/ui/Icon';
import { handleGameKey } from './gameKeys';
import s from './GameControls.module.css';

const ClockPaused = createContext(false);

export function GameControls({ paused, children }: { paused: boolean; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const keydown = (event: KeyboardEvent) => {
      if (root.current) handleGameKey(event, root.current);
    };
    window.addEventListener('keydown', keydown, true);
    return () => window.removeEventListener('keydown', keydown, true);
  }, []);
  return <ClockPaused.Provider value={paused}>
    <div className={s.controls} ref={root}>{children}</div>
  </ClockPaused.Provider>;
}

// A clock belongs to the visible question, never to the trip to its location.
// Switching tasks unmounts it. Retries start a clean round without replaying rewards.
type RoundProps = { seconds: number; children: ReactNode };
export function TimedRound({ seconds, children }: RoundProps) {
  if (!seconds) return <>{children}</>;
  return <Countdown key={seconds} seconds={seconds}>{children}</Countdown>;
}

function Countdown({ seconds, children }: RoundProps) {
  const paused = useContext(ClockPaused);
  const remaining = useRef(seconds * 1000);
  const [left, setLeft] = useState(seconds);
  const expired = left === 0;
  useEffect(() => {
    if (paused || expired) return;
    let last = performance.now();
    function tick() {
      const now = performance.now();
      if (!document.hidden) remaining.current = Math.max(0, remaining.current - (now - last));
      last = now;
      setLeft(Math.ceil(remaining.current / 1000));
    }
    const id = window.setInterval(tick, 150);
    return () => window.clearInterval(id);
  }, [paused, expired]);

  if (expired) return <div data-game-round className={s.expired}>
    <b role="status">Hết giờ! Bạn vẫn giữ các bước đã hoàn thành.</b>
    <button type="button" autoFocus data-game-submit onClick={() => {
      remaining.current = seconds * 1000;
      setLeft(seconds);
    }}>Thử lại · Enter</button>
  </div>;
  return <>
    <div data-game-round className={s.clock} role="timer" data-urgent={left <= 5} data-paused={paused}>
      <Icon name="clock" size={16} />
      <b>{left}s</b>
      <span><i style={{ width: (100 * left / seconds) + '%' }} /></span>
      <small>{paused ? 'Tạm dừng' : left <= 5 ? 'Sắp hết giờ' : 'Còn lại'}</small>
    </div>
    {children}
  </>;
}

export function KeyHint() {
  return <small className={s.hint}>Số chọn nhanh · ↑ ↓ ← → và Enter · E xác nhận · R nghe lại</small>;
}
