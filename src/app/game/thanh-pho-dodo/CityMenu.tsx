import Link from 'next/link';
import { ReadingSettings, useReading } from './Reading';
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
  editAvatar: () => void;
  picker: ReactNode;
  restart: () => void;
  enableAdmin?: () => void;
};

export function CityMenu({ winter, toggleWinter, tet = false, toggleTet, game: g, sync, muted, toggle, play, editAvatar, picker, warnings, restart, enableAdmin }: Props) {
  const {t, short, meaning} = useReading();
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
  const syncText = { guest:'游客 · 进度保存在本机', saving:'正在保存进度…', synced:'已同步', loading:'正在读取进度…', session:'', offline:'', conflict:'' }[sync.status];
  const start = arrival ? t('林奶奶在街上等你','Bà Lâm đang đợi bạn ngoài phố')
    : indoors && !learning ? t('开始新的一天','Bắt đầu ngày mới') : free && home && !indoors ? t('上街','Ra phố')
    : g.report ? t('今日总结','Tổng kết ngày') : t('继续 · '+place(g.at).text, 'Tiếp tục · '+place(g.at).vi);
  return (
    <main className={s.city} data-winter={winter} data-tet={tet || undefined}>
      {winter && <Snowfall />}
      {tet && <TetFestive />}
      <Link className={s.back} href="/">
        <Icon name="arrow-left" size={18} /> {short('首页','Trang chủ')}
      </Link>
      <div className={s.controls}>
        <button type="button" onClick={toggle} aria-label={muted ? 'Bật tiếng' : 'Tắt tiếng'}>
          <Icon name={muted ? 'muted' : 'volume'} />
        </button>
        <button type="button" aria-label="Cài đặt" aria-haspopup="dialog" onClick={() => settings.current?.showModal()}>
          <Icon name="settings" size={19} /> {short('设置','Cài đặt')}
        </button>
      </div>
      <dialog ref={settings} className={s.settings} aria-labelledby="settings-title"
        onClose={() => setPending(undefined)}>
        <header>
          <div className={s.owl}><Dodo winter={winter} pose={confirming ? 'curious' : 'guide'} /></div>
          <div>
            <small>多多城 · DoDo</small>
            <h2 id="settings-title">{confirming ? '重新开始？' : short('设置','Cài đặt')}</h2>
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
            <ReadingSettings className={s.second}/>
            <button type="button" className={s.second} role="switch" aria-label="Âm thanh"
              aria-checked={!muted} onClick={toggle}>
              <Icon name={muted ? 'muted' : 'volume'} size={19} />
              {short('声音','Âm thanh')} <b>{muted ? short('关','Tắt') : short('开','Bật')}</b>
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
                <span aria-hidden>🏮</span> {short('春节','Tết Nguyên Đán')} <b>{tet ? short('开','Bật') : short('关','Tắt')}</b>
              </button>
            )}
            <button type="button" className={s.second} role="switch" aria-label="Giáng sinh"
              aria-checked={winter} onClick={toggleWinter}>
              <span aria-hidden>❄</span> {short('圣诞节','Giáng sinh')} <b>{winter ? short('开','Bật') : short('关','Tắt')}</b>
            </button>
            <button type="button" className={s.reset} disabled={!ready} onClick={() => setPending(g)}>
              <Icon name="rotate" size={19} /> {t('重新开始','Chơi lại từ đầu')}
            </button>
          </>
        )}
      </dialog>
      {picker}
      <section className={s.sign}>
        <span lang="zh-CN">{tet ? '新年快乐' : winter ? '圣诞快乐' : 'DoDo'}</span>
        <h1>{t('多多城','Thành phố DoDo')}</h1>
        <div className={s.player}>
          <button type="button" className={s.changeAvatar} disabled={!ready} aria-haspopup="dialog"
            aria-label="Chọn diện mạo nhân vật" onClick={editAvatar}>
            <span><HeroSprite game={g} row={2} /></span>
            {short('换造型','Đổi kiểu')}
          </button>
          <div>
            <strong>{t('小雪','Tiểu Tuyết')} · Lv.{lv}</strong>
            <p>{g.xp.toLocaleString('vi-VN')}{next && g.xp < next ? ' / ' + next.toLocaleString('vi-VN') : ''} XP</p>
            <p>
              {short('第'+g.day+'天','Ngày '+g.day)} · {clock(g.time)} · {money(total(g.wallet))}
            </p>
            <p>{meaning ? weekday(g.day) : '星期'+'日一二三四五六'[g.day%7]} · {meaning ? (g.today.paid ? 'Đã tan ca' : schedule(g).label)
                : g.today.paid ? '已下班' : learning ? '完成第五个任务后选职业' : schedule(g).off ? '休息日' : '今天上班'}</p>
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
            <b>{t('开始游戏','Chơi')}</b>
            <small>{start}</small>
          </span>
        </button>
        {free && <button className={s.second + ' ' + s.free} type="button" disabled={!ready} onClick={() => play('seasons')}>
          {t('自由探索','Chơi tự do')}
        </button>}
        {status && !sync.localError && <small role="status">{short(syncText,status)}</small>}
        <div className={s.notice}>{warnings}</div>
      </section>
      <div className={s.girl} aria-hidden><HeroSprite game={g} row={2} greeting /></div>
    </main>
  );
}
