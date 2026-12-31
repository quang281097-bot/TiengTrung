'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from '../../../components/ui/Icon';
import type { Phrase } from '../gameWords';
import { journeyLevels, money, word, type Game } from '../life/model';
import { total } from '../life/wallet';
import { missionStep } from './careerCalls';
import { farmGate } from './farm';
import { fieldBlock } from './missionField';
import { journeyText, useReading } from './Reading';
import { location } from './cityLife';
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

function nextAction(g: Game, mission: Mission50) {
  const {step} = missionNow(g, mission);
  if (!step) return journeyText(mission.title);
  const host = missionHost(mission, step)?.name.text ?? '';
  if (step.condition === 'meet') return '去见' + host;
  if (step.condition === 'arrive' && mission.id === 1) return '跟林奶奶去十八号';
  if (step.mode === 'check') return journeyText(step.task);
  return step.call ? '接电话' : '和' + host + '说话' + (residentByKey.has(step.at ?? mission.at) ? '' : ' · ' + location(step.at ?? mission.at).name.text);
}

// The current task. On the reduced screen it also carries the way to the full journey.
export function MissionTracker({ g, go, board }: { g: Game; go: () => void; board?: () => void }) {
  const {t, short} = useReading();
  const count = g.dodoMissions50?.completed.length ?? 0;
  const mission = needsCareer(g) ? undefined : nextMission50(g);
  const missing = mission && mission50Status(g, mission.id) === 'locked' ? journeyLevels[mission.id - 1] - g.xp : 0;
  const title = mission ? 'Nhiệm vụ ' + mission.id + ' · ' + mission.title : 'Đã xong ' + count + ' nhiệm vụ';
  const task = !mission ? count === 50 ? 'Xem bưu thiếp của bà Lâm' : 'Chọn nghề của bạn'
    : missing > 0 ? 'Cần thêm ' + missing.toLocaleString('vi-VN') + ' XP · Xem việc hôm nay' : missionHint(g, mission);
  const zhTask = !mission ? count === 50 ? '看林奶奶的明信片' : '选择职业'
    : missing > 0 ? '还差 ' + missing + ' XP · 看今日任务' : nextAction(g, mission);
  const zhTitle = mission ? '任务 ' + mission.id + ' · ' + journeyText(mission.title) : '已完成 ' + count + ' 个任务';
  return (
    <div className={s.tracker}>
      <button type="button" onClick={go} aria-label={'Việc cần làm: ' + task}>
        <Icon name="star" size={18} />
        <span aria-live="polite"><small>{short(zhTitle,title)}</small><b>{t(zhTask,task,true)}</b></span>
      </button>
      {board && <button type="button" onClick={board} aria-label={'Mở Hành trình 50 nhiệm vụ, đã xong ' + count}>
        <small>{short('旅程','Hành trình')}</small><b>{count}/50</b>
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
  const {t, short, meaning} = useReading();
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
        <h2>{caller ? t('来电','Cuộc gọi đến')
          : host ? t(host.name.text,host.name.vi,true) : journeyText(mission.title)}</h2>
        <button type="button" onClick={close} aria-label="Đóng trò chuyện"><Icon name="x" size={20} /></button>
      </header>

      {done ? (
        <div className={s.done} role="status">
          <strong>✓ {t(journeyText(mission.title),mission.title)}</strong>
          <p>{prepaid ? short('奖励已领取','Phần thưởng này bạn đã nhận trước đó.') : <><b>+{mission.xp} XP</b> · <b>+¥{mission.yuan}</b></>} · {short('余额','Trong ví có')} {money(total(g.wallet))}.</p>
          {news && <p>{t(journeyText(news),news)}</p>}
          <div className={s.row}>
            <button type="button" onClick={close}>{t('逛街','Dạo phố')}</button>
            <button type="button" className={s.main} data-game-submit autoFocus onClick={onward}>
              {needsCareer(g) ? t('选择职业','Chọn nghề của bạn') : ready ? t('继续 · '+journeyText(up.title),'Tiếp · '+up.title) : up ? t('今日任务','Xem việc hôm nay') : t('看明信片','Xem bưu thiếp')}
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
              <strong>{t(hello.text,hello.vi)}</strong>
            </button>
          ) : <p className={s.task}>{t(journeyText(step.task),step.task)}</p>}
          {reason && <p className={s.reason}>{meaning ? reason : step.condition === 'farmWork' ? journeyText(mission.summary) : '完成这一步后再继续。'}</p>}
          <div className={s.row}>
            {reason && step.condition === 'chapter' ? (
              <button type="button" className={s.main} data-game-submit onClick={story}>{t('读故事','Mở Câu chuyện')} <Icon name="arrow-right" size={17} /></button>
            ) : inside ? (
              <button type="button" className={s.main} data-game-submit onClick={enter}>{t(step.condition === 'farmWork' && step.at === 'market' ? '去卖农产品' : '进入'+location(step.at ?? mission.at).name.text,enterLabel(step, step.at ?? mission.at))} <Icon name="arrow-right" size={17} /></button>
            ) : reason ? (
              <button type="button" className={s.main} data-game-submit onClick={close}>{t('知道了','Đã hiểu')}</button>
            ) : confirm && (
              <button type="button" className={s.main} data-game-submit onClick={() => send(confirm)}>
                {greeting ? t('去'+location(after?.at ?? mission.at).name.text,'Đi tới '+placeLabel(after?.at ?? mission.at))
                  : step.condition === 'letter' ? t('送蛋糕，取信','Trao hộp bánh và nhận thư') : t('记入日记','Ghi vào sổ hành trình')}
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
