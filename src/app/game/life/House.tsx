import { memo, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import Icon from '../../../components/ui/Icon';
import { MusicControl } from '../MusicControl';
import { canHaveBreakfast, cityCommands } from '../thanh-pho-dodo/cityGame';
import { quest } from '../thanh-pho-dodo/quests';
import { storyView } from '../thanh-pho-dodo/windowStory';
import type { Phrase } from '../story';
import { clock, level, word, type Game } from './model';
import { bagFood } from './kitchen';
import { Product } from './Product';
import {
  closestStation,
  doorstep,
  furniture,
  homeRooms,
  houseArea,
  roomAt,
  roomIds,
  type Furniture,
  type HomeItem,
} from './homeMotion';
import { useMapWalk } from './useMapWalk';
import { distance, type Point } from './walkMap';
import { WalkView, perc } from './WalkView';
import c from './City.module.css';
import h from './House.module.css';

type Choice = { station: Furniture; item: HomeItem };
type Props = {
  g: Game;
  muted: boolean;
  paused: boolean;
  start: Point;
  savePosition: (point: Point) => void;
  toggle: () => void;
  menu: () => void;
  say: (p: Phrase) => void;
  send: (key: string) => void;
  navigate: (where: 'street' | 'activities' | 'recipes' | 'fridge' | 'words') => void;
  warnings: ReactNode;
};

const Objects = memo(function Objects({
  select,
  selected,
  door,
}: {
  select: (choice: Choice) => void;
  selected?: HomeItem;
  door: () => void;
}) {
  return (
    <>
      {furniture.map((station) =>
        station.items.map((item, i) => {
          const [x, y, x2, y2] = item.box;
          return (
            <button
              type="button"
              key={x + '-' + y}
              className={h.object}
              aria-label={item.phrase.text + ' · ' + item.phrase.vi}
              style={{ left: x, top: y, width: x2 - x, height: y2 - y }}
              data-primary={i === 0}
              data-selected={item === selected}
              onClick={() => select({ station, item })}
            >
              <span lang="zh-CN">{item.phrase.text}</span>
            </button>
          );
        }),
      )}
      <button type="button" className={h.door} onClick={door}>
        <Icon name="arrow-left" size={16} /> <b lang="zh-CN">出门</b> Ra phố
      </button>
    </>
  );
});

function ItemCard({
  choice,
  g,
  select,
  say,
  navigate,
  send,
  close,
}: {
  choice: Choice;
  g: Game;
  select: (next: Choice) => void;
  close: () => void;
} & Pick<Props, 'say' | 'navigate' | 'send'>) {
  const { station, item } = choice;
  const phrase = item.phrase;
  const options = station.items.filter(
    (v, i, all) => all.findIndex((k) => k.phrase.text === v.phrase.text) === i,
  );
  const related: Record<string, string> = {
    床: 'sleep',
    被子: 'sleep',
    枕头: 'sleep',
    沙发: 'rest',
    手机: 'invite',
    炉灶: 'cook',
    锅: 'cook',
    碗: 'simple',
    椅子: 'simple',
    盘子: 'simple',
  };
  const action =
    related[phrase.text] && cityCommands(g).find((cmd) => cmd.key === related[phrase.text]);
  return (
    <section
      className={h.card}
      data-dining={station.room === 'kitchen' && item.box[1] >= 775}
      aria-label="Đồ vật trong nhà"
    >
      <div className={h.caption}>
        <button
          type="button"
          className={h.play}
          aria-label={'Nghe ' + phrase.text}
          onClick={() => say(phrase)}
        >
          <Icon name="volume" size={19} />
          <strong lang="zh-CN">{phrase.text}</strong>
          <span>
            {phrase.pinyin}
            <b>{phrase.vi}</b>
          </span>
        </button>
        <button type="button" aria-label="Đóng thẻ từ" onClick={close}>
          <Icon name="x" size={19} />
        </button>
      </div>
      <div className={h.chips}>
        {options.length > 1 &&
          options.map((other) => (
            <button
              type="button"
              key={other.phrase.text}
              lang="zh-CN"
              aria-pressed={other.phrase.text === phrase.text}
              onClick={() => select({ station, item: other })}
            >
              {other.phrase.text}
            </button>
          ))}
        {station.room === 'kitchen' && ['椅子', '碗', '盘子', '筷子'].includes(phrase.text) &&
          canHaveBreakfast(g) && (
            <button type="button" className={h.do} onClick={() => send('city-breakfast')}>
              Ăn sáng
            </button>
        )}
        {action && (
          <button
            type="button"
            className={h.do}
            disabled={!!action.disabled}
            onClick={() => send(action.key)}
          >
            {action.disabled || action.label}
          </button>
        )}
        {phrase.text === '冰箱' && (
          <button type="button" className={h.do} onClick={() => navigate('fridge')}>
            Mở tủ lạnh
          </button>
        )}
        {phrase.text === '冰箱' && !g.today.shopping && level(g) >= 3 && (
          <button type="button" className={h.do} onClick={() => navigate('recipes')}>
            Lập danh sách
          </button>
        )}
        {phrase.text === '书' && (
          <button type="button" className={h.do} onClick={() => navigate('words')}>
            Sổ từ
          </button>
        )}
      </div>
    </section>
  );
}

export function House({
  g,
  start,
  savePosition,
  muted,
  toggle,
  say,
  paused,
  menu,
  navigate,
  send,
  warnings,
}: Props) {
  const walk = useMapWalk(start, paused, houseArea);
  const { p, walking, route, stop, go } = walk;
  const room = roomAt(p);
  const label = homeRooms[room].phrase;
  const near = closestStation(p);
  const atExit = distance(p, doorstep) <= 58;
  const goal = route.at(-1);
  const idle = !walking && !goal;
  const [choice, setChoice] = useState<Choice>();
  const [moved, setMoved] = useState(false);
  const atlas = useRef<HTMLDialogElement>(null);
  const arrived = idle && choice && distance(p, choice.station) < 1 ? choice : undefined;
  const [showWords, setShowWords] = useState(false);
  const food = bagFood(g);
  const task = g.dodoQuests?.items && quest(g, 'items');
  const itemName = arrived?.item.phrase.text;
  const story = g.dodoStory?.active && storyView(g);
  const findFridge = story && story.id === 1 && story.next?.target === 'home';
  const needsItem = (findFridge && itemName === '冰箱') ||
    (task?.status === 'active' && task.targets.some(t => !t.done && t.key === itemName));
  useEffect(() => {
    if (!paused && needsItem && itemName) send('dodo:find:items:' + itemName);
  }, [paused, needsItem, itemName, send]);

  // Record only a local walking position. Progress is stored at activity boundaries.
  useEffect(() => {
    savePosition(p);
  }, [p, savePosition]);
  useEffect(() => {
    if (walking) {
      setMoved(true);
    }
  }, [walking]);
  const latest = useRef({ muted, say });
  latest.current = { muted, say };
  useEffect(() => {
    if (arrived && !latest.current.muted) latest.current.say(arrived.item.phrase);
  }, [arrived]);

  const travel = useCallback(
    (point: Point) => {
      atlas.current?.close();
      setChoice(undefined);
      go(point);
    },
    [go],
  );
  const door = useCallback(() => travel(doorstep), [travel]);
  const exit = useCallback(() => {
    if (atExit && idle) navigate('street');
    else door();
  }, [atExit, idle, navigate, door]);
  const inspect = useCallback(
    (next: Choice) => {
      atlas.current?.close();
      setChoice(next);
      go(next.station);
    },
    [go],
  );
  function overview() {
    stop();
    setChoice(undefined);
    setShowWords(false);
    atlas.current?.showModal();
  }
  function interact() {
    if (!idle || paused) return;
    if (atExit) return navigate('street');
    if (arrived) {
      say(arrived.item.phrase);
      return;
    }
    if (near) inspect({ station: near, item: near.items[0] });
  }
  function cancel() {
    stop();
    setChoice(undefined);
  }
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (paused || atlas.current?.open || e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;
      if (e.key.toLowerCase() === 'm') overview();
      if (e.key.toLowerCase() === 'e') interact();
      if (e.key === 'Escape') cancel();
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });
  const action =
    idle &&
    !arrived &&
    (atExit ? { text: '出门', vi: 'Ra phố' } : near?.items[0].phrase);
  const target =
    goal &&
    (goal === doorstep
      ? 'cửa ra phố'
      : goal === choice?.station
        ? choice.item.phrase.vi
        : homeRooms[roomAt(goal)].phrase.vi);
  return (
    <WalkView
      house
      inspecting={arrived?.item.box}
      night={g.time >= 1140}
      walk={walk}
      overview={overview}
      scenery={<Objects select={inspect} selected={arrived?.item} door={exit} />}
    >
      <header className={c.hud}>
        <button type="button" className={c.profile} onClick={overview} aria-label="Xem các phòng">
          <i />
          <div>
            <b>
              <span lang="zh-CN">{label.text}</span> {label.vi}
            </b>
            <span>
              Tiểu Tuyết · Lv.{level(g)} · ✦ {g.energy}
            </span>
          </div>
        </button>
        <div className={c.time}>
          <b>{clock(g.time)}</b>
          <small>Ngày {g.day}</small>
        </div>
        <MusicControl />
        <button aria-label={muted ? 'Bật tiếng' : 'Tắt tiếng'} type="button" onClick={toggle}>
          <Icon name={muted ? 'muted' : 'volume'} />
        </button>
        <button aria-label="Về menu" type="button" onClick={menu}>
          <Icon name="menu" />
        </button>
        {(food.length > 0 || g.today.shopping) && (
          <button type="button" className={h.delivery} onClick={() => navigate('fridge')}>
            {food.length ? (
              <>
                <Product name={food[0]} />
                <span>Túi đi chợ · {food.length} loại<small>Cất vào tủ lạnh</small></span>
              </>
            ) : (
              <><Icon name="layers" size={17} /> Tủ lạnh</>
            )}
          </button>
        )}
      </header>
      {warnings && <div className={c.warnings}>{warnings}</div>}
      {findFridge ? (
        <button type="button" className={h.quest} onClick={() => {
          travel(homeRooms.kitchen);
          if (!muted) say(word('菜放在哪儿？|Rau để ở đâu?'));
        }}>
          <b>Dodo · 1/3</b> Vào bếp · 菜放在哪儿？
        </button>
      ) : story && story.id === 1 && story.next?.target === 'cafe' ? (
        <button type="button" className={h.quest} onClick={exit}>
          <b>Dodo · 2/3</b> {atExit && idle ? 'Ra phố' : 'Đến cửa ra phố'}
          <Icon name="arrow-right" size={15} />
        </button>
      ) : task && (task.status === 'active' || task.status === 'ready') && (
        <button type="button" className={h.quest}
          onClick={() => {
            if (task.status === 'ready') return exit();
            overview();
            setShowWords(true);
          }}>
          <b>Dodo · {task.found}/{task.targets.length}</b>
          {task.status === 'ready' ? 'Ra phố nhận thưởng' :
            task.targets.filter(t => !t.done).map(t => <span lang="zh-CN" key={t.key}>{t.key}</span>)}
        </button>
      )}
      {arrived ? (
        <ItemCard
          g={g}
          choice={arrived}
          navigate={navigate}
          send={send}
          say={say}
          select={inspect}
          close={cancel}
        />
      ) : (
        <div className={c.info} role="status">
          {target ? (
            <button type="button" onClick={cancel}>
              Đang đến {target} <Icon name="x" size={15} />
            </button>
          ) : !moved ? (
            <span>
              Dùng cần để đi · Chạm đồ vật để học <em>· WASD / ↑ ↓ ← →</em>
            </span>
          ) : null}
        </div>
      )}
      <nav className={c.actions} aria-label="Di chuyển trong nhà">
        {action && (
          <button type="button" className={c.enter} onClick={interact}>
            <span lang="zh-CN">{action.text}</span>
            <b>{action.vi}</b>
            <kbd>E</kbd>
          </button>
        )}
        <button type="button" onClick={overview}>
          <Icon name="target" />
          Các phòng
        </button>
        <button type="button" onClick={() => navigate('activities')}>
          <Icon name="home" />
          Việc ở nhà
        </button>
      </nav>
      <dialog ref={atlas} className={c.atlas} aria-label="Sơ đồ nhà" onClose={() => setShowWords(false)}>
        <header>
          <h2>Sơ đồ nhà</h2>
          <button type="button" aria-label="Đóng sơ đồ" onClick={() => atlas.current?.close()}>
            <Icon name="x" />
          </button>
        </header>
        <div className={c.overview}>
          {roomIds.map((key, i) => (
            <button
              type="button"
              key={key}
              style={{ left: i % 2 ? '75%' : '25%', top: i < 2 ? '25%' : '75%' }}
              data-selected={room === key}
              onClick={() => travel(homeRooms[key])}
            >
              <strong lang="zh-CN">{homeRooms[key].phrase.text}</strong>
              {homeRooms[key].phrase.vi}
            </button>
          ))}
          <i style={perc(p)} />
        </div>
        <p>Chọn phòng để Tiểu Tuyết tự đi tới.</p>
        <div className={c.choices}>
          <button type="button" onClick={exit}>
            {atExit ? 'Ra phố' : 'Đi đến cửa ra phố'}
          </button>
          <button type="button" aria-expanded={showWords} onClick={() => setShowWords(!showWords)}>
            Đồ vật trong nhà
          </button>
        </div>
        {showWords && (
          <div className={h.list}>
            {roomIds.map((key) => (
              <div key={key}>
                <b>{homeRooms[key].phrase.vi}</b>
                <div className={h.chips}>
                  {furniture
                    .filter((f) => f.room === key)
                    .flatMap((station) => station.items.map((item) => ({ station, item })))
                    .filter(
                      ({ item }, i, all) =>
                        all.findIndex((c) => c.item.phrase.text === item.phrase.text) === i,
                    )
                    .map((entry) => (
                      <button type="button" key={entry.item.phrase.text} onClick={() => inspect(entry)}>
                        <b lang="zh-CN">{entry.item.phrase.text}</b> {entry.item.phrase.vi}
                      </button>
                    ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </dialog>
    </WalkView>
  );
}
