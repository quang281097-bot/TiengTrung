import Link from 'next/link';
import { useRef, useState, type ReactNode } from 'react';
import Icon from '../../../components/ui/Icon';
import { MusicControl } from '../MusicControl';
import { atCounter, schedule, weekday } from '../life/career';
import { clock, level, levelXP, money, type Game } from '../life/model';
import type { SyncState } from '../life/progress';
import { HeroSprite } from '../life/Sprites';
import { place } from '../life/travel';
import { total } from '../life/wallet';
import { Snowfall } from './Snowfall';
import { TetFestive } from './TetFestive';
import { missionNow } from './MissionTalk';
import { nextMission50 } from './missions50';
import { Dodo } from './Dodo';
import s from '../Games.module.css';

type Props = {
  winter: boolean;
  toggleWinter: () => void;
  tet?: boolean;
  toggleTet?: () => void;
  game: Game;
  sync: SyncState;
  muted: boolean;
  toggle: () => void;
  warnings: ReactNode;
  play: (view: '' | 'map' | 'seasons') => void;
  restart: () => void;
  enableAdmin?: () => void;
};

export function CityMenu({ winter, toggleWinter, tet = false, toggleTet, game: g, sync, muted, toggle, play, warnings, restart, enableAdmin }: Props) {
  const settings = useRef<HTMLDialogElement>(null);
  // A save arriving from another tab or device needs a fresh confirmation.
  const [pending, setPending] = useState<Game>();
  const confirming = pending === g;
  const free = !g.report && !g.queue.length && !atCounter(g);
  const ready = sync.status !== 'loading';
  const home = g.at === 'home';
  const arrival = free && home && g.day === 1 && g.dodoMissions50?.completed.length === 0;
  // The first missions wait on the street, except for housework already begun.
  const learning = !!g.dodoMissions50 && g.dodoMissions50.completed.length < 5;
  const chore = learning && g.dodoMissions50?.active ? missionNow(g, nextMission50(g)!) : undefined;
  const indoors = free && home && (learning ? !!chore?.inside && chore.step?.at === 'home' : g.time < 660 && !g.today.breakfast);
  const lv = level(g);
  const next = levelXP(g, lv + 1);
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
    <main className={s.city} data-winter={winter} data-tet={tet || undefined}>
      {winter && <Snowfall />}
      {tet && <TetFestive />}
      <Link className={s.back} href="/">
        <Icon name="arrow-left" size={18} /> Trang chủ
      </Link>
      <div className={s.controls}>
        <button type="button" onClick={toggle} aria-label={muted ? 'Bật tiếng' : 'Tắt tiếng'}>
          <Icon name={muted ? 'muted' : 'volume'} />
        </button>
        <button type="button" aria-haspopup="dialog" onClick={() => settings.current?.showModal()}>
          <Icon name="settings" size={19} /> Cài đặt
        </button>
      </div>
      <dialog ref={settings} className={s.settings} aria-labelledby="settings-title"
        onClose={() => setPending(undefined)}>
        <header>
          <div className={s.owl}><Dodo winter={winter} pose={confirming ? 'curious' : 'guide'} /></div>
          <div>
            <small>Thành phố DoDo</small>
            <h2 id="settings-title">{confirming ? 'Chơi lại từ đầu?' : 'Cài đặt'}</h2>
          </div>
          <button type="button" aria-label="Đóng cài đặt" onClick={() => settings.current?.close()}>
            <Icon name="x" size={19} />
          </button>
        </header>
        {confirming ? (
          <>
            <strong>Ngày {g.day} · Cấp {lv} · {g.xp.toLocaleString('vi-VN')} XP</strong>
            <p id="restart-description">
              Tiểu Tuyết sẽ trở về <b>ngày 1, cấp 1 với 0 XP</b>. Toàn bộ tiến độ, tiền,
              vật phẩm và nhiệm vụ của DoDo sẽ được đặt lại{sync.status === 'guest'
                ? ' trên thiết bị này' : ' trên các thiết bị dùng tài khoản này'}.
            </p>
            <p id="restart-warning">Thao tác này không thể hoàn tác.</p>
            <div className={s.confirm}>
              <button type="button" autoFocus aria-describedby="restart-description restart-warning"
                className={s.second} onClick={() => setPending(undefined)}>Hủy</button>
              <button type="button" className={s.reset} onClick={restart}>Xác nhận chơi lại</button>
            </div>
          </>
        ) : (
          <>
            <button type="button" className={s.second} role="switch" aria-label="Âm thanh"
              aria-checked={!muted} onClick={toggle}>
              <Icon name={muted ? 'muted' : 'volume'} size={19} />
              Âm thanh <b>{muted ? 'Tắt' : 'Bật'}</b>
            </button>
            <MusicControl className={s.second} label />
            {enableAdmin && <>
              <button type="button" role="switch" aria-checked={false} className={s.second}
                onClick={enableAdmin} disabled={!ready}>
                <Icon name="star" size={18} /> Admin · Hoàn thành mọi nhiệm vụ <b>Bật</b>
              </button>
              <Link href="/game/map-editor/pixel" className={s.second}>
                <Icon name="target" size={18} /> Admin · Sửa bản đồ game
              </Link>
              <p>Mở tất cả địa điểm trong phiên thử riêng. Tiến độ thử sẽ không được lưu.</p>
            </>}
            {toggleTet && (
              <button type="button" className={s.second} role="switch" aria-label="Tết Nguyên Đán"
                aria-checked={tet} onClick={toggleTet}>
                <span aria-hidden>🏮</span> Tết Nguyên Đán <b>{tet ? 'Bật' : 'Tắt'}</b>
              </button>
            )}
            <button type="button" className={s.second} role="switch" aria-label="Giáng sinh"
              aria-checked={winter} onClick={toggleWinter}>
              <span aria-hidden>❄</span> Giáng sinh <b>{winter ? 'Bật' : 'Tắt'}</b>
            </button>
            <button type="button" className={s.reset} disabled={!ready} onClick={() => setPending(g)}>
              <Icon name="rotate" size={19} /> Chơi lại từ đầu
            </button>
          </>
        )}
      </dialog>
      <section className={s.sign}>
        <span lang="zh-CN">{tet ? '新年快乐' : winter ? '圣诞快乐' : '多多城'}</span>
        <h1>Thành phố DoDo</h1>
        <div className={s.player}>
          <i aria-hidden />
          <div>
            <strong>Tiểu Tuyết · Cấp {lv}</strong>
            <p>{g.xp.toLocaleString('vi-VN')}{next && g.xp < next ? ' / ' + next.toLocaleString('vi-VN') : ''} XP</p>
            <p>
              Ngày {g.day} · {clock(g.time)} · {money(total(g.wallet))}
            </p>
            <p>{weekday(g.day)} · {g.today.paid ? 'Đã tan ca' : schedule(g).label}</p>
          </div>
        </div>
        <button
          className={s.enter}
          type="button"
          disabled={!ready}
          onClick={() => play(free && home && !indoors ? 'map' : '')}
        >
          <Icon name="play" size={26} />
          <span>
            <b>Chơi</b>
            <small>{arrival ? 'Bà Lâm đang đợi bạn ngoài phố' : indoors && !learning ? 'Bắt đầu ngày mới' : free && home && !indoors ? 'Ra phố' : g.report ? 'Tổng kết ngày' : 'Tiếp tục · ' + place(g.at).vi}</small>
          </span>
        </button>
        {free && <button className={s.second + ' ' + s.free} type="button" disabled={!ready} onClick={() => play('seasons')}>
          Chơi tự do
        </button>}
        {status && !sync.localError && <small role="status">{status}</small>}
        <div className={s.notice}>{warnings}</div>
      </section>
      <div className={s.girl} aria-hidden><HeroSprite row={2} /></div>
    </main>
  );
}
