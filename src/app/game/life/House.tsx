import { memo, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import Icon from '../../../components/ui/Icon';
import { MusicControl } from '../MusicControl';
import { canHaveBreakfast, cityCommands } from '../thanh-pho-dodo/cityGame';
import { useReading } from '../thanh-pho-dodo/Reading';
import FashionShop from '../thanh-pho-dodo/FashionShop';
import { houseReminder, shortShift } from '../thanh-pho-dodo/DayPlan';
import { catFollows, foodLeft, hasCat, missingCat } from '../thanh-pho-dodo/petCare';
import { cleanup } from '../thanh-pho-dodo/missionField';
import { quest } from '../thanh-pho-dodo/quests';
import { storyView } from '../thanh-pho-dodo/windowStory';
import type { Phrase } from '../gameWords';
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
import { distance, mapPreview, type Point } from './walkMap';
import { MapMarkers, WalkView } from './WalkView';
import { pressedKey } from '../pressedKey';
import { Furnishings } from '../thanh-pho-dodo/Furnishings';
import c from './City.module.css';
import h from './House.module.css';

type Choice = { station: Furniture; item: HomeItem };
type HousePin = { point: Point; label: string; choice?: Choice };
const frontDoor = { point: doorstep, label: 'Cửa ra phố' };
const itemPin = (choice: Choice): HousePin => ({
  point: choice.station,
  label: homeRooms[choice.station.room].phrase.vi + ' · ' + choice.item.phrase.vi,
  choice,
});
const withinReach = (p: Point, station: Furniture) =>
  roomAt(p) === station.room && distance(p, station) <= 65;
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
  const {short}=useReading();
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
        <Icon name="arrow-left" size={16} /> <b>{short('出门','Ra phố')}</b>
      </button>
    </>
  );
});

function ItemCard({
  openCloset,
  choice,
  g,
  select,
  say,
  navigate,
  send,
  close,
}: {
  choice: Choice;
  openCloset: () => void;
  g: Game;
  select: (next: Choice) => void;
  close: () => void;
} & Pick<Props, 'say' | 'navigate' | 'send'>) {
  const {pinyin,meaning,short}=useReading();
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
            {pinyin && phrase.pinyin}
            {meaning && <b>{phrase.vi}</b>}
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
              {short('吃早饭','Ăn sáng')}
            </button>
        )}
        {action && (
          <button
            type="button"
            className={h.do}
            disabled={!!action.disabled}
            onClick={() => send(action.key)}
          >
            {short(action.disabled?'暂不可用':({sleep:'睡觉',rest:'休息',invite:'邀请朋友',cook:'做饭',simple:'吃饭'} as Record<string,string>)[action.key]??'使用',action.disabled || action.label)}
          </button>
        )}
        {phrase.text === '衣柜' && (
          <button type="button" className={h.do} onClick={openCloset}>
            {short('打开衣柜','Mở tủ đồ cá nhân')}
          </button>
        )}
        {phrase.text === '冰箱' && (
          <button type="button" className={h.do} onClick={() => navigate('fridge')}>
            {short('打开冰箱','Mở tủ lạnh')}
          </button>
        )}
        {phrase.text === '冰箱' && !g.today.shopping && level(g) >= 3 && (
          <button type="button" className={h.do} onClick={() => navigate('recipes')}>
            {short('列清单','Lập danh sách')}
          </button>
        )}
        {phrase.text === '书' && (
          <button type="button" className={h.do} onClick={() => navigate('words')}>
            {short('生词本','Sổ từ')}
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
  const [mapOpen, setMapOpen] = useState(false);
  const [closet,setCloset]=useState(false);
  const closeCloset=()=>setCloset(false);
  const [pin, setPin] = useState<HousePin>();
  const walk = useMapWalk(start, paused || mapOpen || closet, houseArea);
  const { p, walking, stop } = walk;
  const room = roomAt(p);
  const {t,short,meaning}=useReading();
  const label = homeRooms[room].phrase;
  const near = closestStation(p);
  const nearby = pin?.choice && withinReach(p, pin.choice.station)
    ? pin.choice : near && { station: near, item: near.items[0] };
  const atExit = distance(p, doorstep) <= 58;
  const idle = !walking;
  const [choice, setChoice] = useState<Choice>();
  const [moved, setMoved] = useState(false);
  const atlas = useRef<HTMLDialogElement>(null);
  const arrived = idle && choice && withinReach(p, choice.station) ? choice : undefined;
  // Thẻ từ hiển thị ngay khi chạm đồ vật, kể cả khi Tiểu Tuyết còn ở xa.
  const shown = idle && choice ? choice : undefined;
  const [showWords, setShowWords] = useState(false);
  const run = g.dodoMissions50?.active;
  const tidyIndex = run?.tidied ?? 0;
  const misplaced = run?.id === 2 ? cleanup[tidyIndex] : undefined;
  const nearItem = misplaced && distance(p, misplaced) <= 65;
  const tidy = () => {
    if (!misplaced || paused) return;
    if (!nearItem) return showMap({point:misplaced, label:misplaced.name});
    setPin(undefined);
    stop();
    if (!muted) say(word(misplaced.name.replace(' · ', '|')));
    send(['dodo', 'm50', 'tidy', 2, tidyIndex, p.x, p.y].join(':'));
  };
  const food = bagFood(g);
  const task = g.dodoQuests?.items && quest(g, 'items');
  const itemName = shown?.item.phrase.text;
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
      setChoice(undefined);
    }
  }, [walking]);
  const latest = useRef({ muted, say });
  latest.current = { muted, say };
  useEffect(() => {
    if (arrived && !latest.current.muted) latest.current.say(arrived.item.phrase);
  }, [arrived]);

  const showMap = useCallback((target?: HousePin) => {
    stop();
    setChoice(undefined);
    if (target) setPin(target);
    setShowWords(false);
    setMapOpen(true);
    if (!atlas.current?.open) atlas.current?.showModal();
    atlas.current?.scrollTo(0, 0);
  }, [stop]);
  function overview() {
    showMap();
  }
  const exit = useCallback(() => {
    if (atExit && idle) navigate('street');
    else showMap(frontDoor);
  }, [atExit, idle, navigate, showMap]);
  const inspect = useCallback(
    (next: Choice) => {
      stop();
      setChoice(next);
      if (withinReach(p, next.station)) {
        // Khi đã đứng cạnh đồ vật, hiệu ứng `arrived` sẽ tự đọc từ.
        setPin(undefined);
        return;
      }
      // Ở xa: đọc từ ngay và ghim vị trí đồ vật để có thể đi tới, không mở sơ đồ nhà.
      setPin(itemPin(next));
      if (!latest.current.muted) latest.current.say(next.item.phrase);
    },
    [p, stop],
  );
  function interact() {
    if (!idle || paused) return;
    if (nearItem) return tidy();
    if (atExit) return navigate('street');
    if (shown) {
      say(shown.item.phrase);
      return;
    }
    if (nearby) inspect(nearby);
  }
  function cancel() {
    stop();
    setChoice(undefined);
  }
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (paused || closet || atlas.current?.open || e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;
      const k = pressedKey(e);
      if (k === 'm') overview();
      if (k === 'e') interact();
      if (e.key === 'Escape') cancel();
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  });
  const action =
    idle &&
    !shown &&
    (nearItem && misplaced ? word(misplaced.name.replace(' · ', '|')) : atExit ? { text: '出门', vi: 'Ra phố' } : nearby?.item.phrase);
  return (
    <WalkView
      house
      game={g}
      coat={g.dodoLife?.worn.includes('coat')}
      cat={catFollows(g)}
      inspecting={shown?.item.box}
      night={g.time >= 1140}
      walk={walk}
      waypoint={pin?.point}
      overview={overview}
      scenery={<>
        <Objects select={inspect} selected={shown?.item} door={exit} />
        {g.dodoLife && <Furnishings g={g} />}
        {misplaced && <button type="button" className={h.misplaced} aria-label={misplaced.name}
          style={{ left: misplaced.x, top: misplaced.y }} onPointerDown={e => e.stopPropagation()} onClick={tidy}>
          {misplaced.icon} <span>{misplaced.name.split(' · ')[0]}</span>
        </button>}
      </>}
    >
      <header className={c.hud + ' ' + h.houseHud}>
        <button type="button" className={c.profile + ' ' + h.roomProfile} onClick={overview} aria-label="Xem các phòng">
          <i />
          <div>
            <b>
              {t(label.text,label.vi,true)}
            </b>
            <span>
              {short('小雪','Tiểu Tuyết')} · Lv.{level(g)} · ✦ {g.energy}
            </span>
          </div>
        </button>
        <button type="button" className={c.time} aria-label="Lịch hôm nay" onClick={() => navigate('activities')}>
          <b>{clock(g.time)}</b>
          <small>{short('第'+g.day+'天','Ngày '+g.day)}{meaning && ' · '+shortShift(g)}</small>
        </button>
        <MusicControl />
        <button aria-label={muted ? 'Bật tiếng' : 'Tắt tiếng'} type="button" onClick={toggle}>
          <Icon name={muted ? 'muted' : 'volume'} />
        </button>
        <button aria-label="Về menu" type="button" onClick={menu}>
          <Icon name="menu" />
        </button>
        <div className={h.updates}>
          {(food.length > 0 || g.today.shopping) && (
            <button type="button" className={h.delivery} onClick={() => navigate('fridge')}>
              {food.length ? (
                <>
                  <Product name={food[0]} />
                  <span>{short('购物袋','Túi đi chợ')} · {food.length} {short('种','loại')}<small>{short('放进冰箱','Cất vào tủ lạnh')}</small></span>
                </>
              ) : (
                <><Icon name="layers" size={17} /> {short("冰箱","Tủ lạnh")}</>
              )}
            </button>
          )}
          {warnings}
          {misplaced ? (
            <button type="button" className={h.quest} onClick={tidy} aria-live="polite">
              <b>{short('打扫','Dọn nhà')} · {tidyIndex}/4</b> {t(nearItem?['收好碗','放好枕头','挂好毛巾','扫地'][tidyIndex]:['去卧室找碗','去浴室找枕头','去厨房找毛巾','去客厅扫地'][tidyIndex],(nearItem?'Dọn ngay':'Đi tìm')+' · '+misplaced.name,true)}
            </button>
          ) : run?.id === 2 ? (
            <button type="button" className={h.quest} onClick={exit}>{t('家里干净了！回街上完成任务二。','Nhà sạch rồi! Ra phố hoàn tất NV 02')}</button>
          ) : run?.id === 3 || run?.id === 4 ? (
            <button type="button" className={h.quest} onClick={() => {
              if (run.id === 4) return run.cooked ? exit() : navigate('activities');
              if (run.stored || (run.planned && !run.paid)) return exit();
              navigate(!run.inspected || run.paid ? 'fridge' : 'recipes');
            }}>
              <b>{t('鸡蛋面','Mì trứng',true)}</b>
              {short(run.id===4 ? run.cooked?'回街上完成任务四':'去厨房做饭' : run.stored?'回街上完成任务三':run.paid?'把食材放进冰箱':run.planned?'去超市':run.inspected?'列购物清单':'查看冰箱',run.id === 4 ? run.cooked ? 'Ra phố hoàn tất NV 04' : 'Nấu trong bếp'
                : run.stored ? 'Ra phố hoàn tất NV 03' : run.paid ? 'Cất nguyên liệu vào tủ lạnh'
                : run.planned ? 'Ra phố đến siêu thị' : run.inspected ? 'Lập danh sách' : 'Kiểm tra tủ lạnh')}
            </button>
          ) : missingCat(g) ? (
            <button type="button" className={h.quest} onClick={exit}>{t('小猫不见了！上街打开手机找猫。','Mướp mất tích! Ra phố · Mở điện thoại tìm Mướp')}</button>
          ) : g.dodoWorld?.farm?.theft?.day === g.day && g.time < 660 ? (
            <button type="button" className={h.quest} onClick={exit} aria-live="polite">
              {t('农场有小偷！去农场找线索。','Nông trại có trộm! Ra phố · Về trại tìm manh mối')}
            </button>
          ) : findFridge ? (
            <button type="button" className={h.quest} onClick={() => {
              showMap({ point: homeRooms.kitchen, label: homeRooms.kitchen.phrase.vi });
              if (!muted) say(word('菜放在哪儿？|Rau để ở đâu?'));
            }}>
              <b>多多 · 1/3</b> {t('菜放在哪儿？','Rau để ở đâu? · Xem vị trí bếp')}
            </button>
          ) : story && story.id === 1 && story.next?.target === 'cafe' ? (
            <button type="button" className={h.quest} onClick={exit}>
              <b>多多 · 2/3</b> {atExit && idle ? short('出门','Ra phố') : short('找出口','Xem vị trí cửa ra phố')}
              <Icon name="arrow-right" size={15} />
            </button>
          ) : hasCat(g) && (!g.today.catFed || !g.today.litterClean) ? (
            <button type="button" className={h.quest} onClick={() => navigate('activities')}>
              <b>{short('小猫','Mướp')} · {foodLeft(g)} {short('份','phần')}</b> {t(!g.today.catFed&&!foodLeft(g)?'猫粮吃完了，去买猫粮！':[!g.today.catFed&&'喂猫',!g.today.litterClean&&'换猫砂'].filter(Boolean).join(' · '),houseReminder(g),true)}
            </button>
          ) : task && (task.status === 'active' || task.status === 'ready') ? (
            <button type="button" className={h.quest}
              onClick={() => {
                if (task.status === 'ready') return exit();
                const key = task.targets.find(t => !t.done)?.key;
                const station = furniture.find(f => f.items.some(item => item.phrase.text === key));
                const item = station?.items.find(i => i.phrase.text === key);
                showMap(station && item ? itemPin({ station, item }) : undefined);
              }}>
              <b>Dodo · {task.found}/{task.targets.length}</b>
              {task.status === 'ready' ? atExit && idle ? short('出门领奖','Ra phố nhận thưởng') : short('找出口','Xem vị trí cửa ra phố') :
                task.targets.filter(t => !t.done).slice(0,3).map(t => <span lang="zh-CN" key={t.key}>{t.key}</span>)}
              {task.targets.length-task.found>3 && <span>+{task.targets.length-task.found-3}</span>}
            </button>
          ) : (
            <button type="button" className={h.quest} onClick={() => navigate('activities')}>
              <b>{short('今天','Hôm nay')}</b> {short(g.time>=1200?'该休息了':g.time<660&&!g.today.breakfast?'选择早餐':'查看今天的安排',houseReminder(g))}
            </button>
          )}
        </div>
      </header>
      {closet&&<FashionShop g={g} home muted={muted} send={send} say={say} close={closeCloset} back={closeCloset} quick={closeCloset}/>}
      {shown ? (
        <ItemCard
          openCloset={()=>{stop();setCloset(true)}}
          g={g}
          choice={shown}
          navigate={navigate}
          send={send}
          say={say}
          select={inspect}
          close={cancel}
        />
      ) : (
        <div className={c.info} role="status">
          {pin ? (
            <button type="button" onClick={overview}>
              <Icon name="target" size={15} /> {short('查看路线',pin.label+' · Sơ đồ')}
            </button>
          ) : !moved ? (
            <span>
              {short('摇杆移动，点击物品学中文','Dùng cần để đi · Chạm đồ vật để học')} <em>· WASD / ↑ ↓ ← →</em>
            </span>
          ) : null}
        </div>
      )}
      <nav className={c.actions} aria-label="Di chuyển trong nhà">
        {action && (
          <button type="button" className={c.enter} onClick={interact}>
            <b>{t(action.text,action.vi,true)}</b>
            <kbd>E</kbd>
          </button>
        )}
        <button type="button" onClick={overview}>
          <Icon name="target" />
          {short('房间','Các phòng')}
        </button>
        <button type="button" onClick={() => navigate('activities')}>
          <Icon name="home" />
          {short('家务','Việc ở nhà')}
        </button>
      </nav>
      <dialog ref={atlas} className={c.atlas} aria-label="Sơ đồ nhà" onClose={() => setMapOpen(false)}>
        <header>
          <h2>{short('户型图','Sơ đồ nhà')}</h2>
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
              data-selected={pin ? roomAt(pin.point) === key : room === key}
              onClick={() => setPin({ point: homeRooms[key], label: homeRooms[key].phrase.vi })}
            >
              <strong lang="zh-CN">{homeRooms[key].phrase.text}</strong>
              {short(homeRooms[key].phrase.text,homeRooms[key].phrase.vi)}
            </button>
          ))}
          {mapOpen && <MapMarkers area={houseArea} player={p} destination={pin?.point}
            points={pin && mapPreview(houseArea, p, pin.point).points} />}
        </div>
        <p>{!meaning ? pin?'关闭地图，沿着路线走到黄色标记。':'选择房间或物品，查看从蓝点出发的路线。' : pin ? <><b>{pin.label}</b> · Đóng sơ đồ và dùng cần hoặc phím mũi tên để đi đến ghim vàng.</>
          : 'Chọn phòng hoặc đồ vật để xem đường đi từ chấm xanh.'}</p>
        <div className={c.choices}>
          <button type="button" onClick={() => atlas.current?.close()}>{short("回家","Trở lại nhà")}</button>
          {pin && <button type="button" onClick={() => setPin(undefined)}>Bỏ ghim</button>}
          <button type="button" onClick={() => setPin(frontDoor)}>{short("出门","Cửa ra phố")}</button>
          <button type="button" aria-expanded={showWords} onClick={() => setShowWords(!showWords)}>
            {short('家里的物品','Đồ vật trong nhà')}
          </button>
        </div>
        {showWords && (
          <div className={h.list}>
            {roomIds.map((key) => (
              <div key={key}>
                <b>{short(homeRooms[key].phrase.text,homeRooms[key].phrase.vi)}</b>
                <div className={h.chips}>
                  {furniture
                    .filter((f) => f.room === key)
                    .flatMap((station) => station.items.map((item) => ({ station, item })))
                    .filter(
                      ({ item }, i, all) =>
                        all.findIndex((c) => c.item.phrase.text === item.phrase.text) === i,
                    )
                    .map((entry) => (
                      <button type="button" key={entry.item.phrase.text} onClick={() => showMap(itemPin(entry))}>
                        {t(entry.item.phrase.text,entry.item.phrase.vi)}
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
