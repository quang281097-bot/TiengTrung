import Link from 'next/link';
import type { ReactNode } from 'react';
import Icon from '../../../components/ui/Icon';
import { clock, level, money, type Game } from '../life/model';
import type { SyncState } from '../life/progress';
import { place } from '../life/travel';
import { total } from '../life/wallet';
import s from '../Games.module.css';

type Props = {
  game: Game;
  sync: SyncState;
  muted: boolean;
  toggle: () => void;
  warnings: ReactNode;
  play: (view: '' | 'map') => void;
};

export function CityMenu({ game: g, sync, muted, toggle, play, warnings }: Props) {
  const free = !g.queue.length && !g.report;
  const ready = sync.status !== 'loading';
  const home = g.at === 'home';
  const status = {
    guest: 'Chơi khách · Lưu trên thiết bị này',
    saving: 'Đang lưu tiến độ…',
    synced: 'Đã đồng bộ với tài khoản',
    loading: 'Đang tải tiến độ…',
    session: '',
    offline: '',
    conflict: '',
  }[sync.status];
  return (
    <main className={s.city}>
      <Link className={s.back} href="/game">
        <Icon name="arrow-left" size={18} /> Chọn game
      </Link>
      <button
        className={s.sound}
        type="button"
        onClick={toggle}
        aria-label={muted ? 'Bật tiếng' : 'Tắt tiếng'}
      >
        <Icon name={muted ? 'muted' : 'volume'} />
      </button>
      <section className={s.sign}>
        <span lang="zh-CN">多多城</span>
        <h1>Thành phố DoDo</h1>
        <div className={s.player}>
          <i aria-hidden />
          <div>
            <strong>Tiểu Tuyết · Cấp {level(g)}</strong>
            <p>
              Ngày {g.day} · {clock(g.time)} · {money(total(g.wallet))}
            </p>
          </div>
        </div>
        <button
          className={s.enter}
          type="button"
          disabled={!ready}
          onClick={() => play(free && home ? 'map' : '')}
        >
          <Icon name="play" size={19} />
          {free && home ? 'Vào thành phố' : g.report ? 'Tổng kết ngày' : 'Tiếp tục · ' + place(g.at).vi}
        </button>
        {free && (
          <button
            className={s.second}
            type="button"
            disabled={!ready}
            onClick={() => play(home ? '' : 'map')}
          >
            <Icon name={home ? 'home' : 'target'} size={18} />
            {home ? 'Vào nhà' : 'Dạo phố'}
          </button>
        )}
        {status && !sync.localError && <small role="status">{status}</small>}
        <div className={s.notice}>{warnings}</div>
      </section>
      <div className={s.girl} aria-hidden />
    </main>
  );
}
