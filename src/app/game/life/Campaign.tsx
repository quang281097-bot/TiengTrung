'use client';

import Link from 'next/link';
import { useState } from 'react';
import Icon from '../../../components/ui/Icon';
import LifeGame from '../LifeGame';
import { MusicControl } from '../MusicControl';
import { Market } from './Market';
import { TeaRoom } from './TeaShop';
import { Challenge } from './Challenge';
import { changeDue } from './counter';
import { shiftTime } from './career';
import { commands, play } from './engine';
import { start } from './home';
import { clock, days, level, money, type Game } from './model';
import { Drawer, Xp } from './Panels';
import { Hub, Summary, Explore } from './JourneyPanels';
import { rehearsal, sceneNumber } from './scenes';
import { MapView, roomNames, Scene } from './Scene';
import { place } from './travel';
import { change, notes, total } from './wallet';
import css from './Campaign.module.css';
import { useGameSession } from './useGameSession';

const practiceScene = (n: number, task?: Game['marketTask']) =>
  rehearsal(n, Math.floor(Math.random() * 0x100000000), task);
const visitTime = new Intl.DateTimeFormat('vi-VN', {
  timeZone: 'Asia/Ho_Chi_Minh', dateStyle: 'short', timeStyle: 'medium',
});

export default function Campaign({ isAdmin, player }: { isAdmin: boolean; player: string }) {
  const [classic, setClassic] = useState(false);
  const [selected, setSelected] = useState(1);
  const [practice, setPractice] = useState(false);
  const {
    saved, g, visible, current, step, menu, turn, sync, ready, failed, trial,
    view, setView, animation, panel, setPanel, elapsed,
    activeKey, line, muted, say, stop, toggleSound, open, back, send, show,
    checkpoint, warnings, conflict,
  } = useGameSession({
    player, gameId: 'life', create: () => start(1), advance: play,
    practice, onLoad: (game) => setSelected(sceneNumber(game)),
  });

  function practiceAt(scene: number, task?: Game['marketTask']) {
    checkpoint.current();
    open(practiceScene(scene, task), scene === 17 ? 'fund' : '');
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
  if (classic) return <LifeGame isAdmin={isAdmin} onExit={() => setClassic(false)} />;
  if (conflict) return conflict;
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
  const drawer = panel && (
        <Drawer
          g={g}
          panel={panel}
          close={() => {
            stop();
            setPanel(undefined);
          }}
          say={(p) => (muted ? toggleSound(p) : say(p))}
        >
          {panel === 'Khám phá' && <Explore g={g} say={(p) => muted ? toggleSound(p) : say(p)} />}
        </Drawer>
      );
  if (!menu && !view && !g.report && (step ? step.room === 'market' : visible.at === 'market')) {
    return (
      <>
        <Market
          commands={commands}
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
  const tea = !menu && !map && visible.at === 'tea' && (!step || step.room === 'tea');
  return (
    <main className={css.game} data-tea={tea}>
      <header className={css.top}>
        {menu ? (
          <Link href="/game">
            <Icon name="arrow-left" />
            <span>Chọn game</span>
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
        <MusicControl />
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
            {map && !step ? (
              <MapView g={g} dest={view.split(':')[1]} go={(key) => setView('go:' + key)} />
            ) : tea ? (
              <TeaRoom
                g={visible}
                busy={!!step || !!panel || !!animation}
                sit={(n) => n === g.teaTable ? setView('drinks') : send('sit:' + n)}
                menuOpen={view === 'drinks'}
                say={(p) => muted ? toggleSound(p) : say(p)}
              />
            ) : (
              <Scene
                key={menu ? 'intro' : step?.customer ? 'guest-' + step.customer : turn}
                g={visible}
                intro={menu}
                success={animation?.correct}
                moving={animation?.moving}
                onTap={(p) => send(p.text)}
                busy={!!animation}
                chosen={animation?.chosen}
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
                  Tìm 3 loại quả <small>水果 · 18 loại trên kệ</small>
                </button>
                <button type="button" disabled={!ready} onClick={() => practiceAt(4, 'mixed')}>
                  Mua 4 món ở 4 quầy <small>购物 · 8 quầy hàng</small>
                </button>
              </div>
            )}
            <button type="button" className={css.classic} onClick={() => setClassic(true)}>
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
          <Hub
            g={g}
            send={send}
            say={(p) => tea && muted ? toggleSound(p) : say(p)}
            view={view}
            setView={setView}
            show={show}
          />
        )}
      </div>
      {drawer}
    </main>
  );
}
