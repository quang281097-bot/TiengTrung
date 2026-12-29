import type { CSSProperties } from 'react';
import { tradeOf } from './professions';
import Icon from '../../../components/ui/Icon';
import { MusicControl } from '../MusicControl';
import type { Phrase } from '../gameWords';
import { Interaction } from './Interaction';
import { useCityLayout } from './CityMapProvider';
import { Snowfall } from './Snowfall';
import { TetFestive } from './TetFestive';
import { DayPlan } from './DayPlan';
import { ShiftOrders } from './Phone';
import { atCounter, schedule } from '../life/career';
import { Cafe } from './Cafe';
import { cityCommands } from './cityGame';
import { storyView } from './windowStory';
import { Keepsake, StoryQuiz } from './StoryBook';
import { furniture, homeRooms, homeSpriteSize } from '../life/homeMotion';
import { bagFood, cost, recipe } from '../life/kitchen';
import { Fridge } from '../life/Fridge';
import { clock, level, money, word, type Game } from '../life/model';
import { Inventory, ShiftReport, ShoppingList, Transfer } from '../life/Panels';
import { Product } from '../life/Product';
import { HeroSprite } from '../life/Sprites';
import { TeaMenu, TeaRoom, TeaWelcome } from '../life/TeaShop';
import { place } from '../life/travel';
import type { useGameSession } from '../life/useGameSession';
import { total } from '../life/wallet';
import shared from '../life/Campaign.module.css';
import s from './Pixel.module.css';

type Session = ReturnType<typeof useGameSession>;
type Speak = (p: Phrase) => void;
const goodNight = word('晚安！|Chúc ngủ ngon!');
const bed = { x: 145, y: 215 };
const mapPoint = (x: number, y: number) => ({ '--x': x, '--y': y } as CSSProperties);

// The art uses the same coordinate system as the walkable maps. Focus the camera
// on the active room or storefront, even when resuming an unfinished interaction.
function PixelScene({ session, speak, winter, tet = false }: { winter: boolean; tet?: boolean; session: Session; speak: Speak }) {
  const { visible: g, step, view, setView, send, panel, animation } = session;
  const tea = g.at === 'tea' && !g.route;
  const store = g.at === 'store' && g.career === 6 && !g.route;
  const house = g.at === 'home' && !g.route && step?.room !== 'street';
  const kitchen = house && (step?.room === 'kitchen' || view === 'recipes' || view === 'shopping' || view === 'fridge');
  const sleeping = g.report;
  const bedroom = sleeping || step?.id === 'dodo-review';
  const layout = useCityLayout();
  const anchor = layout.siteAnchor(g.at);
  const focus = !house ? { x: 768, y: 512 } : sleeping ? bed : bedroom ? homeRooms.bedroom
    : kitchen ? homeRooms.kitchen : homeRooms.living;
  const { x, y } = focus;
  return (
    <div className={s.stage} data-night={g.time >= 1140} data-sleep={sleeping}>
      <div
        className={s.map}
        data-house={house}
        data-bedroom={!!sleeping}
        style={
          house
            ? mapPoint(x, y)
            : {
                ...mapPoint(x, y),
                background: `url('${layout.image}') ${anchor.cropX}% ${anchor.cropY}% / 200% auto no-repeat`,
              }
        }
        aria-hidden={tea || store}
      >
        {sleeping ? (
          <div className={s.asleep} role="img" aria-label="Tiểu Tuyết đang ngủ trên giường">
            <span aria-hidden>Z z z</span>
          </div>
        ) : (
          <div className={s.hero} role="img" aria-label="Tiểu Tuyết"
            style={house ? { width: `calc(${homeSpriteSize} * var(--u))` } : undefined}>
            <HeroSprite row={2} />
          </div>
        )}
      </div>
      {winter && !house && !store && !tea && <Snowfall />}
      {tet && !house && !store && !tea && <TetFestive />}
      {store && <div className={s.cafe} role="img" aria-label="Cửa hàng của tôi"><b>我的店</b></div>}
      {tea && (
        <div className={s.tea + ' ' + shared.game}>
          <TeaRoom g={g} busy={!!step || !!panel || !!animation} playerName="Tiểu Tuyết"
            menuOpen={view === 'drinks'} say={speak}
            sit={(n) => n === g.teaTable ? setView('drinks') : send('sit:' + n)} />
        </div>
      )}
      {animation && (
        <strong className={s.reward} data-wrong={!animation.correct} role="status">
          {session.g.feedback}
          {session.g.xp > g.xp && ' +' + (session.g.xp - g.xp) + ' XP'}
        </strong>
      )}
    </div>
  );
}

function Night({ g, wake, show, speak }: { g: Game; wake: () => void; show: Session['show']; speak: Speak }) {
  const d = g.today;
  const review = Object.keys(d.errors).length;
  return (
    <section className={s.night} aria-label="Tổng kết ngày">
      <div className={s.day}>✦　Thành phố DoDo · Ngày {g.day}　✦</div>
      <button type="button" className={s.greeting} onClick={() => speak(goodNight)} aria-label="Nghe lời chúc ngủ ngon">
        <span lang="zh-CN">晚安！</span><Icon name="volume" size={19} />
      </button>
      <h1>Ngủ ngon, Tiểu Tuyết!</h1>
      <dl>
        <div><dt>Kinh nghiệm</dt><dd>{d.xp >= 0 && '+'}{d.xp} XP</dd></div>
        <div><dt>Từ mới</dt><dd>{d.fresh}</dd></div>
        <div><dt>Đúng lần đầu</dt><dd>{d.first}/{d.correct}</dd></div>
        <div><dt>Trong ví</dt><dd>{money(total(g.wallet))}</dd></div>
      </dl>
      <p>Thu {money(d.plus)}　·　Chi {money(d.minus)}　·　Chuỗi đúng {d.best}</p>
      {d.paid && <p>Đã phục vụ {d.service.completed} khách · Tip {money(d.service.tips)}</p>}
      {d.incidents.map((line, i) => <p key={i}>{line}</p>)}
      {review > 0 && <button className={s.review} type="button" onClick={() => show('Sổ từ')}>
        Ôn lại {review} từ đã nhầm
      </button>}
      <button className={s.wake} type="button" onClick={wake}>
        <Icon name="clock" size={19} /> Thức dậy · Ngày {g.day + 1} <Icon name="arrow-right" size={18} />
      </button>
    </section>
  );
}

function Activities({ session, speak, close }: { session: Session; speak: Speak; close?: () => void }) {
  const { visible: g, view, setView, send } = session;
  const home = g.at === 'home', tea = g.at === 'tea';
  const menu = cityCommands(g);
  const story = g.dodoStory?.active ? storyView(g) : undefined;
  const dish = recipe(g);
  const hasList = Object.keys(g.list).length > 0;
  const pending = bagFood(g).length;
  if (home && view === 'fridge') {
    return (
      <>
        <div className={s.heading}>
          <h2>Tủ lạnh</h2>
          <button type="button" onClick={() => setView('')}>
            <Icon name="arrow-left" size={17} /> Về nhà
          </button>
        </div>
        <Fridge g={g} menu={menu} say={speak} send={send} />
      </>
    );
  }
  const working = atCounter(g);
  const sub = view === 'shopping' || view === 'recipes' || view === 'fund';
  const title = view === 'shopping' ? 'Danh sách cần mua' : view === 'recipes' ? 'Lập danh sách'
    : view === 'fund' ? 'Gửi tiết kiệm' : close ? 'Quầy phục vụ' : home ? 'Việc ở nhà' : place(g.at).vi;
  const actions = menu.filter(({ key }) => {
    if (view === 'recipes') return key.startsWith('plan:');
    if (sub) return false;
    return !key.includes(':') || key.startsWith('build:') || (!tea && key.startsWith('order:'));
  });
  if (view === 'drinks' && tea && g.teaTable) {
    return <TeaMenu g={g} menu={menu} send={send} say={speak} close={() => setView('')} />;
  }
  return (
    <>
      <div className={s.heading}>
        <h2>{title}</h2>
        {!working && <button type="button" aria-label={sub ? 'Trở lại' : close ? 'Rời quầy' : home ? 'Đi lại trong nhà' : 'Ra phố'}
          onClick={() => close && !sub ? close() : setView(sub ? view === 'shopping' ? 'recipes' : home ? 'activities' : '' : home ? '' : 'map')}>
          <Icon name="arrow-left" size={17} /> {sub ? 'Trở lại' : close ? 'Rời quầy' : home ? 'Về nhà' : 'Ra phố'}
        </button>}
      </div>
      {g.at === 'cafe' && !sub && <b>{schedule(g).label}{g.today.paid ? ' · Đã tan ca' : ''}</b>}
      {story?.id === 10 && g.at === 'store' && !sub && g.business.stage === 7 && <Keepsake g={g} id={10} />}
      {story && !sub && (!working || story.id === 6) && (story.quiz ? (
        <StoryQuiz key={story.quiz} g={g} quiz={story.quiz} send={send} say={speak} muted={session.muted} />
      ) : (
        <small>Dodo · {story.status === 'ready' ? 'Ra phố gặp Dodo nhận thưởng' : story.next?.label}
          {story.note && ' · ' + story.note}</small>
      ))}
      {home && !sub && <DayPlan g={g} />}
      {view === 'fund' ? <Transfer g={g} send={send} /> : view === 'recipes' ? (
        <>
          <b>Tủ lạnh</b>
          <Inventory items={g.fridge} say={speak} />
          {pending > 0 && <button type="button" onClick={() => setView('fridge')}>Cất đồ trong túi đi chợ · {pending} loại</button>}
          <small>Chọn thử thách hoặc món ăn. Giá chỉ tính nguyên liệu còn thiếu.</small>
        </>
      ) : (
        <>
          {!sub && g.feedback && !g.feedback.startsWith('我到了') && <p role="status">{g.feedback}</p>}
          {working && <ShiftOrders g={g} send={send} say={speak} muted={session.muted} stopSpeech={session.stop} />}
          {g.at === 'cafe' && <ShiftReport g={g} />}
          {g.at === 'cafe' && g.today.lostXp > 0 && !g.today.paid && <small>Vào ca trễ · −{g.today.lostXp} XP</small>}
          {g.at === 'store' && <p>Tồn kho {g.business.stock} · Quỹ {money(g.fund)} · Thu {money(g.business.revenue)} · Chi {money(g.business.costs)}</p>}
          {tea && <TeaWelcome g={g} say={speak} open={() => setView('drinks')} />}
          {home && dish && (
            <details>
              <summary>{word(dish[1]).vi} · Xem công thức</summary>
              <Inventory items={dish[2]} say={speak} />
              <p>{dish[3].map(item => word(item).vi).join(' → ')}</p>
            </details>
          )}
          {home && hasList && (
            <>
              <b>Cần mua · {money(cost(g.list, g))}</b>
              <ShoppingList g={g} say={speak} listen={!session.muted && !!g.dodoStudy && g.dodoStudy.mode !== 'read'} />
              <button type="button" className={s.primary} onClick={() => setView('shopping:market')}>
                去超市 · Đi siêu thị <Icon name="arrow-right" size={18} />
              </button>
            </>
          )}
          {view === 'shopping' && !hasList && <p>Đã có đủ nguyên liệu để nấu.</p>}
          {view === 'shopping' && <button type="button" onClick={() => setView('')}>Về nhà</button>}
        </>
      )}
      <div className={s.options}>
        {!sub && home && (
          <button type="button" onClick={() => {
            if (g.dodoMissions50?.active?.id === 3) send('dodo:m50:fridge:3');
            setView('fridge');
          }}>Tủ lạnh
            <small>{pending ? 'Cất đồ · ' + pending + ' loại' : 'Xem nguyên liệu'}</small>
          </button>
        )}
        {!sub && home && menu.some(cmd => cmd.key.startsWith('plan:')) && (
          <button type="button" onClick={() => setView('recipes')}>Lập danh sách<small>Đi siêu thị</small></button>
        )}
        {actions.map(cmd => (
          <button data-choice type="button" key={cmd.key} disabled={!!cmd.disabled} onClick={() => send(cmd.key)}>
            {cmd.note && <Product name={cmd.note.split(' · ')[0]} />}
            {cmd.label}<small>{cmd.disabled || cmd.note}</small>
          </button>
        ))}
        {!sub && !working && !tradeOf(g) && level(g) >= 7 && (
          <button type="button" onClick={() => setView('fund')}>Gửi tiết kiệm<small>Quỹ {money(g.fund)}</small></button>
        )}
        {!sub && home && <button type="button" onClick={() => setView('map')}>Ra phố<small>出门</small></button>}
      </div>
    </>
  );
}

// Tool questions use the actual furniture from the pixel map, not a cutaway scene.
function ToolChoices({ session }: { session: Session }) {
  const { step, animation, send } = session;
  if (!step?.spots) return null;
  return (
    <div className={s.options}>
      {step.choices.map(choice => {
        const item = furniture.flatMap(f => f.items).find(i => i.phrase.text === choice.text);
        const [x, y, x2, y2] = item?.box || [0, 0, 0, 0];
        return (
          <button data-choice type="button" key={choice.text} disabled={!!animation} aria-label={choice.vi}
            onClick={() => send(choice.text)}>
            {item ? <i className={s.tool} style={{ backgroundPosition: (32 - (x + x2) / 2) + 'px ' + (32 - (y + y2) / 2) + 'px' }} />
              : choice.text}
          </button>
        );
      })}
    </div>
  );
}

export function PixelActivity({ session, speak, toggle, wake, winter, tet = false }: {
  winter: boolean;
  tet?: boolean;
  session: Session; speak: Speak; toggle: () => void; wake: () => void;
}) {
  const { visible: g, show, step, muted, back, warnings, view } = session;
  const hud = (
    <>
      <header className={s.hud}>
        <button type="button" onClick={back} aria-label="Về menu"><Icon name="menu" size={19} /></button>
        <button type="button" aria-label="Tạm dừng" onClick={() => show('Tạm dừng')}>
          Ngày {g.day} · {clock(g.time)}
        </button>
        <button type="button" aria-label="Hồ sơ" onClick={() => show('Hồ sơ')}>
          <Icon name="star" size={17} /><span>Lv.{level(g)}</span>
        </button>
        <button type="button" aria-label="Hành trang" onClick={() => show('Hành trang')}>
          <Icon name="layers" size={17} /><span>{money(total(g.wallet))}</span>
        </button>
        <button type="button" aria-label="Sổ từ" onClick={() => show('Sổ từ')}><Icon name="book" size={19} /></button>
        <MusicControl />
        <button type="button" aria-label={muted ? 'Bật tiếng' : 'Tắt tiếng'} onClick={toggle}>
          <Icon name={muted ? 'muted' : 'volume'} size={19} />
        </button>
      </header>
      <div className={s.warnings}>{warnings}
        {!g.report && g.at !== 'home' && g.time >= 1200 && <p className={shared.warning} role="status">Đã qua 20:00 · Về nhà nghỉ nhé!</p>}
      </div>
    </>
  );
  if (g.at === 'cafe' && !g.route && !g.report) {
    return <Cafe session={session} speak={speak} hud={hud}
      activities={close => <Activities session={session} speak={speak} close={close} />} />;
  }
  return (
    <main className={s.room} aria-label="Thành phố DoDo" data-sleep={g.report}
      data-tea={g.at === 'tea' && !g.route && !step && view !== 'drinks'}>
      <PixelScene winter={winter} tet={tet} session={session} speak={speak} />
      {hud}
      <div className={s.sheet} key={step ? step.id + (step.value || step.answer) : view || g.at}>
        {g.report ? <Night g={g} wake={wake} show={show} speak={speak} /> : (
          <section className={shared.game + ' ' + s.dialog} aria-label="Hoạt động ở Thành phố DoDo">
            {step ? (
              <>
                <Interaction session={session} speak={speak} />
                <ToolChoices session={session} />
              </>
            ) : <Activities session={session} speak={speak} />}
          </section>
        )}
      </div>
    </main>
  );
}
