import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';

import { actions, type Action, type BusTrip, type Moment } from './story';
import ride from './BusRide.module.css';
import styles from './World.module.css';

export const rideDuration = 7200;

function BusRide({ trip, moving }: { trip: BusTrip; moving: boolean }) {
  return (
    <div className={ride.route} data-moving={moving} aria-hidden="true"
      style={{ '--duration': `${rideDuration}ms` } as CSSProperties}>
      <div className={ride.street} style={{ backgroundImage: `url('/game/${trip.street}.webp')` }} />
      <div className={ride.bus}>
        <div className={ride.backWheel} />
        <div className={ride.frontWheel} />
        <div className={ride.passenger} />
        <div className={ride.door} />
        <span className={ride.sign} lang="zh-CN">{trip.sign}</span>
      </div>
      <div className={ride.walker}><div className={ride.walkCycle} /></div>
    </div>
  );
}

export function Item({ action, className = '' }: { action: Action; className?: string }) {
  const tile = actions[action].tile;
  return <span aria-hidden="true" className={`${styles.item} ${className}`}
    style={{ backgroundPosition: `${tile % 4 * 100 / 3}% ${Math.floor(tile / 4) * 100 / 3}%` }} />;
}

// Keep the sheet order. Skip the unused seated pose before the friend.
const poses = [
  'asleep', 'awake', 'sitting', 'stretch', 'pajamas', 'bend', 'reach', 'wash',
  'dressed', 'eat', 'wave', 'basket', 'stride', 'step', 'slippers', 'brush',
  'sip', 'stir', null, 'friend',
] as const;

type Pose = NonNullable<typeof poses[number]> | 'walk';
type Frame = [at: number, pose: Pose, x: number, feet: number, faceLeft?: boolean];

// The initial frame is held until the player chooses the right action.
const sequences: Record<Action, Frame[]> = {
  wake: [
    [0, 'awake', 21, 57], [160, 'sitting', 26, 70], [640, 'stretch', 26, 70],
    [1370, 'sitting', 26, 70], [1680, 'step', 29, 80], [1970, 'pajamas', 32, 84],
  ],
  alarm: [
    [0, 'pajamas', 32, 84], [100, 'stride', 26, 82, true], [350, 'step', 19, 79, true],
    [650, 'reach', 13, 77, true], [1250, 'pajamas', 13, 77, true],
    [1530, 'stride', 20, 80], [1800, 'step', 27, 82], [2050, 'pajamas', 32, 84],
  ],
  fold: [
    [0, 'pajamas', 32, 84], [220, 'step', 30, 82, true], [530, 'reach', 29, 84],
    [970, 'reach', 32, 83], [1450, 'reach', 35, 83], [1900, 'reach', 36, 82], [2140, 'pajamas', 37, 84],
  ],
  slippers: [
    [0, 'pajamas', 41, 83], [200, 'bend', 41, 83], [710, 'step', 44, 83],
    [1120, 'slippers', 46, 84], [1580, 'slippers', 46, 81], [1820, 'slippers', 46, 84],
  ],
  curtains: [
    [0, 'slippers', 46, 84], [130, 'slippers', 53, 81], [390, 'slippers', 60, 79],
    [700, 'reach', 63, 76], [1430, 'reach', 70, 76], [2010, 'slippers', 70, 76],
  ],
  brush: [
    [0, 'slippers', 52, 88], [260, 'brush', 56, 88], [2150, 'slippers', 56, 88],
  ],
  wash: [
    [0, 'slippers', 56, 88], [180, 'bend', 59, 88], [800, 'wash', 59, 88],
    [1750, 'bend', 59, 88], [2140, 'slippers', 56, 88],
  ],
  change: [
    [0, 'slippers', 74, 79], [260, 'reach', 79, 77], [810, 'bend', 79, 79],
    [1150, 'dressed', 78, 79], [1610, 'wave', 75, 79], [2130, 'dressed', 75, 79],
  ],
  breakfast: [
    [0, 'dressed', 37, 88, true], [320, 'eat', 34, 88, true],
    [1270, 'dressed', 34, 88, true], [1700, 'eat', 34, 88, true],
  ],
  work: [
    [0, 'dressed', 27, 88], [80, 'walk', 34, 86], [400, 'walk', 41, 84],
    [720, 'wave', 41, 84], [1650, 'dressed', 41, 84],
  ],
  coffee: [
    [0, 'dressed', 38, 88, true], [380, 'sip', 35, 88, true], [2180, 'dressed', 35, 88, true],
  ],
  chat: [
    [0, 'dressed', 35, 88], [280, 'wave', 35, 88], [1300, 'dressed', 35, 88],
    [1840, 'wave', 35, 88],
  ],
  shop: [
    [0, 'walk', 8, 87], [80, 'walk', 16, 85], [400, 'basket', 16, 85],
  ],
  cook: [
    [0, 'basket', 48, 85], [410, 'dressed', 56, 84], [780, 'stir', 64, 82],
  ],
  eat: [
    [0, 'dressed', 45, 87, true], [320, 'eat', 36, 87, true],
    [1320, 'dressed', 36, 87, true], [1690, 'eat', 36, 87, true],
  ],
  sleep: [
    [0, 'pajamas', 51, 82, true], [200, 'step', 43, 81, true], [490, 'stride', 35, 78, true],
    [820, 'sitting', 26, 70], [1380, 'awake', 21, 57], [1920, 'asleep', 21, 57],
  ],
};

function Sprite({ pose }: { pose: Pose }) {
  if (pose === 'walk') return <div className={ride.walkCycle} data-pose={pose} />;
  const tile = poses.indexOf(pose);
  const secondSheet = tile >= 12;
  const column = tile % 4;
  const row = Math.floor((tile % 12) / 4);
  return <div className={secondSheet ? styles.extra : styles.hero} data-pose={pose} style={{
    backgroundPosition: `${column * 100 / 3}% ${row * (secondSheet ? 100 : 50)}%`,
  }} />;
}

function Character({ frame, mistakes = 0 }: { frame: Frame; mistakes?: number }) {
  const [, pose, x, feet, faceLeft] = frame;
  const lying = pose === 'asleep' || pose === 'awake';
  const standing = !lying && pose !== 'sitting' && pose !== 'stretch';
  return (
    <div className={styles.actor} data-standing={standing} style={{
      left: `${x}%`, bottom: `${100 - feet - (lying ? 14 : 4)}%`,
    }}>
      <div key={mistakes} className={mistakes ? styles.surprise : undefined}>
        {mistakes > 0 && <span className={styles.question}>?</span>}
        <div style={{ transform: faceLeft ? 'scaleX(-1)' : undefined }}>
          <Sprite pose={pose} />
        </div>
      </div>
    </div>
  );
}

function Bedroom({ action, at, sleeping, ringing, exploring }: {
  action: Action; at: number; sleeping: boolean; ringing: boolean; exploring: boolean;
}) {
  const closed = !exploring && (action === 'sleep' || (action !== 'change' && !(action === 'curtains' && at >= 700)));
  const folded = ['slippers', 'curtains', 'change'].includes(action)
    || (action === 'fold' && at >= 1900);
  const covered = (action === 'wake' && at === 0) || (action === 'sleep' && at >= 1380);
  const showSlippers = exploring || ['wake', 'alarm', 'fold', 'sleep'].includes(action)
    || (action === 'slippers' && at < 1120);

  return (
    <>
      <div className={styles.window} data-closed={closed}>
        <i /><i />
      </div>
      <div className={styles.curtainLight} data-closed={closed} />
      <div className={styles.alarm} data-ringing={ringing}>
        <Item action="alarm" />
        {ringing && <span className={styles.note}>♪</span>}
      </div>
      {folded
        ? <Item action="fold" className={styles.folded} />
        : <div className={styles.quilt} data-covered={covered}
            data-folding={action === 'fold' && at >= 530} />}
      {showSlippers && <Item action="slippers" className={styles.shoes} />}
      {sleeping && <span className={styles.sleep}>z Z</span>}
    </>
  );
}

type WorldProps = {
  moment: Moment;
  preview: boolean;
  intro: boolean;
  asleep: boolean;
  success: boolean;
  travelling: boolean;
  mistakes: number;
  stand?: ReactNode;
  backdrop?: ReactNode;
  station?: ReactNode;
  activity?: string;
  campaign?: boolean;
  counter?: boolean;
  taskPose?: number;
};

const extraMoves: Record<string, Frame[]> = {
  stretch: [[0,'pajamas',32,84],[180,'stretch',32,82],[1250,'pajamas',32,84]],
  comb: [[0,'slippers',56,88],[200,'reach',57,86],[480,'wash',57,86],[1000,'reach',57,86],[1450,'slippers',57,88]],
  leave: [[0,'dressed',36,88],[120,'walk',52,88],[410,'walk',70,88],[710,'walk',87,88],[1000,'dressed',93,88]],
  lock: [[0,'dressed',90,88],[270,'reach',92,86],[1050,'dressed',90,88]],
};

export default function World({ moment, preview, intro, asleep, success, travelling, mistakes, stand, backdrop, station, activity, campaign, taskPose, counter }: WorldProps) {
  const { action, time, trip } = moment;
  const arrived = (success || (!!stand && !campaign)) && !travelling;
  const place = trip && !arrived ? trip.from : moment.place;
  const sequence = (activity && extraMoves[activity]) || sequences[action];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!arrived || station) return;
    const timers = sequence.slice(1).map(([at], i) => window.setTimeout(() => setIndex(i + 1), at));
    return () => timers.forEach(window.clearTimeout);
  }, [sequence, arrived, station]);

  const frame: Frame = asleep ? [0, 'asleep', 21, 57]
    : action === 'shop' && !arrived ? sequences.chat[0] : sequence[index] || sequence[0];
  const [at, pose] = frame;
  const night = action === 'sleep';
  const evening = action === 'eat' || action === 'cook';
  const chatting = action === 'chat' || (!campaign && action === 'shop' && !arrived);
  const cooking = action === 'cook' && at >= 780;
  const ringing = !intro && (action === 'wake' || (action === 'alarm' && at < 650));

  return (
    <div className={styles.stage}>
      {backdrop}
      <div key={place} className={styles.world} data-place={backdrop ? undefined : place} data-counter={counter} data-night={night} data-evening={evening && !counter} aria-hidden="true">
        {place === 'bedroom' && <Bedroom action={action} at={at} exploring={activity === 'explore'} sleeping={pose === 'asleep'} ringing={ringing} />}
        {chatting && <Character frame={[0, 'friend', 64, 87]} />}
        {chatting && at > 0 && <Item action="chat" className={styles.conversation} />}
        {cooking && <div className={styles.steam}><i /><i /><i /></div>}
        {station || (taskPose === undefined ? <Character frame={frame} mistakes={success ? 0 : mistakes} /> :
          <div className={styles.atWork} data-moving={success}
            style={{ left: counter ? '40%' : taskPose < 4 && taskPose !== 0 ? '44%' : '22%' }}>
            <div key={taskPose} className={styles.dailyPose} style={{
              backgroundPosition: `${taskPose%4*100/3}% ${Math.floor(taskPose/4)*50}%`,
            }} />
          </div>)}
        {action === 'change' && at === 1150 && <span className={styles.sparkle}>✦</span>}
        {place === 'bedroom' && !night && <div className={styles.motes}><i /><i /><i /><i /></div>}
      </div>
      {trip && !arrived && <BusRide trip={trip} moving={travelling} />}
      {stand}
      {!intro && !campaign && <div className={styles.time} aria-hidden="true">
        {night ? <span>☾</span> : <Item action="wake" />}
        {time}
      </div>}
      {success && !preview && <div className={styles.earned} aria-hidden="true">+10 XP</div>}
    </div>
  );
}
