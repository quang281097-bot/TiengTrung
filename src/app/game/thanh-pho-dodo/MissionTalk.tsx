'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from '../../../components/ui/Icon';
import type { Phrase } from '../gameWords';
import { journeyLevels, money, word, type Game } from '../life/model';
import { total } from '../life/wallet';
import { missionStep } from './careerCalls';
import { farmGate } from './farm';
import { fieldBlock } from './missionField';
import { MissionQuestion } from './MissionQuestion';
import { missionNews, placeLabel } from './Missions50Panel';
import { mission50Status, nextMission50, type Mission50, type Mission50Step } from './missions50';
import { needsCareer } from './professions';
import { residentByKey, spritePosition } from './residents';
import s from './MissionTalk.module.css';

// Mission 5 walks past two more shopkeepers, who introduce themselves.
const shopkeepers: Record<string, string> = { cafe: '1388', market: '633' };

export function missionHost(mission: Mission50, step?: Mission50Step) {
  const at = step?.at ?? '';
  return residentByKey.get(at) ?? residentByKey.get((mission.id === 5 && shopkeepers[at]) || mission.speaker);
}

const invitation = word('你好，小雪！我们走吧。|Chào Tiểu Tuyết! Chúng ta đi nào.');

// These steps are done inside the building or farm the player is standing at.
const indoors = new Set(['tidy', 'plan', 'paid', 'stored', 'cook', 'meal', 'menu', 'shifts',
  'rent', 'design', 'profit', 'lake', 'farmWork']);

export function missionNow(g: Game, mission: Mission50) {
  const run = g.dodoMissions50?.active;
  const index = run?.id === mission.id ? run.step : 0;
  const step = missionStep(mission, index, g.day, g.dodoMissions50?.meal);
  const reason = step?.mode === 'check' ? fieldBlock(g, step) : '';
  return { index, step, reason, inside: !!reason && indoors.has(step?.condition ?? '') };
}

// One short line for the street: what to do next, and where.
export function missionHint(g: Game, mission: Mission50) {
  const { step, reason } = missionNow(g, mission);
  if (!step) return mission.title;
  const at = step.at ?? mission.at;
  if (step.condition === 'meet') return 'Gặp ' + placeLabel(at);
  if (mission.id === 1 && step.condition === 'arrive') return 'Theo bà Lâm về nhà số 18';
  if (step.condition === 'farmWork' && reason) return reason; // How much of the order is done.
  if (step.mode === 'check') return (step.condition === 'chapter' && reason ? 'Đọc ' : '') + step.task;
  return (step.call ? 'Nghe điện thoại' : 'Nói chuyện với ' + missionHost(mission, step)?.name.vi)
    + (residentByKey.has(at) ? '' : ' · ' + placeLabel(at));
}

// The current task. On the reduced screen it also carries the way to the full journey.
export function MissionTracker({ g, go, board }: { g: Game; go: () => void; board?: () => void }) {
  const count = g.dodoMissions50?.completed.length ?? 0;
  const mission = needsCareer(g) ? undefined : nextMission50(g);
  const missing = mission && mission50Status(g, mission.id) === 'locked' ? journeyLevels[mission.id - 1] - g.xp : 0;
  const title = mission ? 'Nhiệm vụ ' + mission.id + ' · ' + mission.title : 'Đã xong ' + count + ' nhiệm vụ';
  const task = !mission ? count === 50 ? 'Xem bưu thiếp của bà Lâm' : 'Chọn nghề của bạn'
    : missing > 0 ? 'Cần thêm ' + missing.toLocaleString('vi-VN') + ' XP · Xem việc hôm nay' : missionHint(g, mission);
  return (
    <div className={s.tracker}>
      <button type="button" onClick={go} aria-label={'Việc cần làm: ' + task}>
        <Icon name="star" size={18} />
        <span aria-live="polite"><small>{title}</small><b>{task}</b></span>
      </button>
      {board && <button type="button" onClick={board} aria-label={'Mở Hành trình 50 nhiệm vụ, đã xong ' + count}>
        <small>Hành trình</small><b>{count}/50</b>
      </button>}
    </div>
  );
}

function enterLabel(step: Mission50Step, at: string) {
  if (at === farmGate) return 'Vào nông trại';
  return step.condition === 'farmWork' ? 'Mở quầy bán nông sản' : 'Vào ' + placeLabel(at);
}

type Props = {
  g: Game;
  mission: Mission50;
  // The spot sent with an answer, or nothing while the player stands elsewhere.
  spot: (step: Mission50Step) => { x: number; y: number } | undefined;
  muted: boolean;
  say: (line: Phrase) => void;
  send: (key: string) => void;
  close: () => void;
  travel: () => void;
  enter: () => void;
  story: () => void;
  // Start the following mission, or open the board when there is a choice to make.
  onward: () => void;
};

export function MissionTalk({ g, mission, spot, muted, say, send, close, travel, enter, story, onward }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [prepaid] = useState(() => !!g.dodoMissions50?.paid?.includes(mission.id));
  const done = !!g.dodoMissions50?.completed.includes(mission.id);
  const active = g.dodoMissions50?.active?.id === mission.id;
  const { index, step, reason, inside } = missionNow(g, mission);
  const point = step && spot(step);
  const after = missionStep(mission, index + 1, g.day, g.dodoMissions50?.meal);
  const host = missionHost(mission, done ? undefined : step);
  const caller = !done && !!step?.call;

  // Meeting someone only needs its own page when the first question is asked elsewhere.
  const greeting = step?.condition === 'meet' && !!after && !spot(after);
  const byHand = greeting || step?.condition === 'letter' || step?.condition === 'lake';
  const passes = active && !!point && step?.mode === 'check' && !reason && !byHand;
  const away = active && !point;

  const leave = useRef(travel);
  leave.current = travel;
  const confirm = point && ['dodo', 'm50', 'solve', mission.id, index, point.x, point.y, 'confirm'].join(':');
  const sent = useRef('');
  useEffect(() => {
    if (!passes || !confirm || sent.current === confirm) return;
    sent.current = confirm;
    send(confirm);
  }, [passes, confirm, send]);
  useEffect(() => { if (away) leave.current(); }, [away]);
  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    // Otherwise the browser focuses the close button, and Enter would leave.
    node.focus();
    return () => node.close();
  }, []);

  const hello = greeting ? invitation : undefined;
  const spoken = useRef('');
  useEffect(() => {
    if (!hello || muted || spoken.current === hello.text) return;
    spoken.current = hello.text;
    say(hello);
  }, [hello, muted, say]);

  const up = nextMission50(g);
  const ready = !!up && mission50Status(g, up.id) !== 'locked';
  const news = done && missionNews(g, mission.id);

  return (
    <dialog ref={dialog} className={s.talk} tabIndex={-1} aria-label={'Trò chuyện · ' + (host?.name.vi ?? mission.title)}
      onCancel={e => { e.preventDefault(); close(); }}>
      <header>
        {caller ? <span className={s.phone} aria-hidden><Icon name="bell" size={22} /></span>
          : host && <i className={s.face} aria-hidden style={{ backgroundPosition: spritePosition(host.tile) }} />}
        <h2>{caller ? <>Cuộc gọi đến · <span lang="zh-CN">来电</span></>
          : host ? <>{host.name.vi} · <span lang="zh-CN">{host.name.text}</span></> : mission.title}</h2>
        <button type="button" onClick={close} aria-label="Đóng trò chuyện"><Icon name="x" size={20} /></button>
      </header>
      {done ? (
        <div className={s.done} role="status">
          <strong>✓ {mission.title}</strong>
          <p>{prepaid ? 'Phần thưởng này bạn đã nhận trước đó.' : <><b>+{mission.xp} XP</b> · <b>+¥{mission.yuan}</b></>} · Trong ví có {money(total(g.wallet))}.</p>
          {news && <p>{news}</p>}
          <div className={s.row}>
            <button type="button" onClick={close}>Dạo phố</button>
            <button type="button" className={s.main} data-game-submit autoFocus onClick={onward}>
              {needsCareer(g) ? 'Chọn nghề của bạn' : ready ? 'Tiếp · ' + up.title : up ? 'Xem việc hôm nay' : 'Xem bưu thiếp'}
              <Icon name="arrow-right" size={17} />
            </button>
          </div>
        </div>
      ) : !active || !step || !point || passes ? null
      : step.mode === 'check' ? (
        <>
          {hello ? (
            <button type="button" className={s.line} data-game-repeat title="Nghe lại" onClick={() => say(hello)}>
              <Icon name="volume" size={20} />
              <span><strong lang="zh-CN">{hello.text}</strong><small lang="zh-Latn">{hello.pinyin}</small><em>{hello.vi}</em></span>
            </button>
          ) : <p className={s.task}>{step.task}</p>}
          {reason && <p className={s.reason}>{reason}</p>}
          <div className={s.row}>
            {reason && step.condition === 'chapter' ? (
              <button type="button" className={s.main} data-game-submit onClick={story}>Mở Câu chuyện <Icon name="arrow-right" size={17} /></button>
            ) : inside ? (
              <button type="button" className={s.main} data-game-submit onClick={enter}>{enterLabel(step, step.at ?? mission.at)} <Icon name="arrow-right" size={17} /></button>
            ) : reason ? (
              <button type="button" className={s.main} data-game-submit onClick={close}>Đã hiểu</button>
            ) : confirm && (
              <button type="button" className={s.main} data-game-submit onClick={() => send(confirm)}>
                {greeting ? 'Đi tới ' + placeLabel(after?.at ?? mission.at)
                  : step.condition === 'letter' ? 'Trao hộp bánh và nhận thư' : 'Ghi vào sổ hành trình'}
                <Icon name="arrow-right" size={17} />
              </button>
            )}
          </div>
        </>
      ) : (
        <MissionQuestion key={mission.id + ':' + index} id={mission.id} index={index} step={step}
          wrong={g.dodoMissions50!.active!.wrong} muted={muted} say={say}
          submit={answer => send(['dodo', 'm50', 'solve', mission.id, index, point.x, point.y, answer].join(':'))} />
      )}
    </dialog>
  );
}
