import { useEffect, useRef, useState } from 'react';
import { journeyText, useReading } from './Reading';
import Icon from '../../../components/ui/Icon';
import type { Phrase } from '../gameWords';
import { DayPlan } from './DayPlan';
import { atCounter, schedule } from '../life/career';
import { HouseholdTasks } from './HouseholdTasks';
import { availableAppliances } from './household';
import { foodLeft, hasCat, missingCat } from './petCare';
import { MuopSprite } from '../life/PixelCat';
import { clock, money, word, type Game } from '../life/model';
import { spending } from '../life/payment';
import type { Point } from '../life/walkMap';
import { total } from '../life/wallet';
import { people, residentByKey, spritePosition } from './residents';
import { doors } from './districts';
import { itinerary, kindNames, sceneSeconds, type Adventure, type Kind, type Scene } from './adventures';
import { KeyHint, TimedRound } from './GameControls';
import { bondReward, catalog, conditions, currentScene, dailyJobs, directory, friendship, goods, invitation, location,
  locked, progressOf, requiredLevel, reached, todayIncidents } from './cityLife';
import { cityView, useCityLayout } from './CityMapProvider';
import s from './Phone.module.css';
import { StreetPuzzle } from './StreetPuzzle';
import { RecallExercise } from '../life/RecallExercise';
import { shuffled } from '../life/recall';

type Base = { g: Game; winter: boolean };
type Props = Base & {
  muted: boolean; stopSpeech: () => void;
  initial: string; p: Point; send: (key: string) => void; say: (p: Phrase) => void;
  guide: (at: string, contact?: string) => void; close: () => void;
};
const tabs = { messages: ['chat', 'Tin nhắn'], contacts: ['users', 'Bạn bè'], clues: ['layers', 'Túi đồ'], room: ['home', 'Nhà'] } as const;
type Tab = keyof typeof tabs;
const tabZh={messages:'消息',contacts:'朋友',clues:'背包',room:'家'};
const kindZh={story:'街坊故事',favor:'邻居',daily:'今天',event:'惊喜',secret:'秘密'};
const kinds = Object.keys(kindNames) as Kind[];
const profile = (person: string) => residentByKey.get(person)!;

function Portrait({ person }: { person: string }) {
  return <span className={s.portrait} aria-hidden><i style={{ backgroundPosition: spritePosition(profile(person).tile) }} /></span>;
}

export function PhoneButton({ g, winter, atScene, open, room }: Base & { atScene: boolean; open: () => void; room?: () => void }) {
  const {short}=useReading();
  const scene = currentScene(g);
  const story = directory.story.find(job => !locked(g, job, winter));
  const favor = directory.favor.find(job => !locked(g, job, winter));
  const event = todayIncidents(g, winter).find(e => !progressOf(g, e));
  const pending = story ?? favor ?? event ?? dailyJobs(g.day).find(a => !locked(g, a, winter));
  const house = availableAppliances(g).length;
  const attention = atScene || (!scene && (!!pending || house > 0));
  const title = scene ? atScene ? 'Đã đến nơi · Mở (E)' : 'Nhiệm vụ · ' + location(scene.at).name.vi
    : pending ? kindNames[pending.kind] + ' · Ngày ' + g.day : house ? 'Sắm đồ gia dụng' : 'Nhiệm vụ & Tin nhắn';
  const subtitle = scene?.task ?? pending?.title ?? (house ? house + ' món đang chờ' : 'Mở điện thoại (phím P)');
  return (
    <div className={s.launchWrap}>
      <button
        type="button"
        className={s.launch}
        data-here={atScene}
        data-alert={attention}
        onClick={open}
        aria-label="Nhiệm vụ và điện thoại Tiểu Tuyết"
        title="Nhiệm vụ & Điện thoại (P)"
      >
        <span className={s.callIcon} data-ring={attention}>
          <Icon name={atScene ? 'chat' : 'bell'} size={17} />
        </span>
        <span role="status">
          <b>{short(scene?atScene?'已到达 · E':'任务 · '+location(scene.at).name.text:pending?'邻居 · 第'+g.day+'天':house?'添置家用品':'任务和消息',title)}</b>
          <small>{short(scene?journeyText(scene.task):pending?journeyText(pending.title):house?house+'件物品':'打开手机 (P)',subtitle)}</small>
        </span>
        {attention && <i aria-hidden>!</i>}
      </button>
      {missingCat(g) && scene && g.dodoLife?.pin !== 'story-1' && (
        <button type="button" className={s.firstHint} onClick={room ?? open}>{short('小猫不见了 · 去问林奶奶','Mướp mất tích · Hỏi bà Lâm')}</button>
      )}
      {!scene && house > 0 && (
        <button type="button" className={s.firstHint} onClick={room ?? open}>
          🏠 {short('家 · '+house+'件物品待购买','Nhà · '+house+' món cần học và mua')}
        </button>
      )}
    </div>
  );
}

function entries(g: Game, kind: Kind, winter: boolean) {
  const current = kind === 'daily' ? dailyJobs(g.day) : kind === 'event' ? todayIncidents(g, winter) : directory[kind];
  const list = directory[kind].filter(job => current.includes(job) || progressOf(g, job));
  const rank = (job: Adventure) => g.dodoLife?.pin === job.id ? 0 : progressOf(g, job)?.claimed ? 4
    : progressOf(g, job) ? 1 : locked(g, job, winter) ? 3 : 2;
  return list.sort((a, b) => rank(a) - rank(b));
}

function Challenge({ scene, solve, say, retry, seed }: {
  scene: Scene; solve: (answer: string) => void; say: Props['say']; retry?: boolean; seed: number;
}) {
  const [chosen, setChosen] = useState<number[]>([]);
  const {t,short}=useReading();
  const prompt = word(scene.line);
  const arrange = scene.mode === 'arrange';
  const indices = scene.mode === 'choose' ? [0, 1] : shuffled(scene.answers.map((_, i) => i), seed);
  if (arrange && indices.every((v, i) => v === i)) indices.reverse();
  return <div className={s.challenge}>
    <button type="button" data-game-repeat className={s.line} onClick={() => say(prompt)}>
      <Icon name="volume" size={20}/>{t(prompt.text,prompt.vi)}
    </button>
    {retry && <p className={s.error} role="alert">{short("不对，再听一次吧。","Chưa khớp. Hãy nghe lại rồi thử tiếp.")}</p>}
    {arrange && <div className={s.sentence} lang="zh-CN" aria-live="polite">
      {chosen.length ? chosen.map(n => journeyText(scene.answers[n])).join(' ') : '…'}
    </div>}
    {scene.puzzle ? <StreetPuzzle scene={scene} indices={indices} solve={solve}/> : <div className={arrange ? s.words : s.choices}>
      {indices.map((n, i) => <button type="button" data-choice key={n} disabled={chosen.includes(n)}
        onClick={() => arrange ? setChosen([...chosen, n]) : solve(String(n))}>
        {i < 10 && <kbd>{(i + 1) % 10}</kbd>} {t(journeyText(scene.answers[n]),scene.answers[n])}
      </button>)}
    </div>}
    {arrange && <div className={s.controls}>
      <button type="button" data-game-undo disabled={!chosen.length} onClick={() => setChosen(chosen.slice(0, -1))}>{short("撤销","Bỏ từ cuối")}</button>
      <button type="button" data-game-submit className={s.main} disabled={chosen.length !== indices.length}
        onClick={() => { solve(chosen.join(',')); setChosen([]); }}>{short("回答","Trả lời")}</button>
    </div>}
    <KeyHint />
  </div>;
}

function JobCard({ job, g, winter, open }: Base & { job: Adventure; open: (j: Adventure) => void }) {
  const run = progressOf(g, job);
  const {short,meaning}=useReading();
  const lock = locked(g, job, winter);
  const hidden = job.kind === 'secret' && !run && lock;
  return <button type="button" data-choice className={s.card} onClick={() => open(job)}
    disabled={!!lock && !run} data-active={g.dodoLife?.pin === job.id} data-done={!!run?.claimed}>
    {hidden ? <span className={s.portrait}><Icon name="lock" /></span> : <Portrait person={job.person}/>}
    <span><small>{hidden ? short('未发现','Chưa khám phá') : short(profile(job.person).name.text,profile(job.person).name.vi)}
      {job.day && g.dodoMissions50 && short(' · 第'+job.day+'天',' · Ngày '+job.day)}{job.level && short(' · Lv.',' · Cấp ') + requiredLevel(g, job)}{job.shift && short(' · 咖啡店值班',' · Trong ca cà phê')}</small><b>{hidden ? short('秘密 ','Bí mật ') + job.id.split('-')[1] : short(journeyText(job.title),job.title)}</b>
      <em>{meaning ? lock || (run && !run.claimed ? 'Đang làm · ' + itinerary(job, run.branch)[run.step].task : job.intro) :
        run?.claimed?'已完成':lock?'尚未解锁':journeyText(itinerary(job,run?.branch)[run?.step??0].task)}</em></span>
    <strong>{run?.claimed ? '✓' : lock ? <Icon name="lock" size={15} /> : '+' + job.xp + ' XP'}</strong>
  </button>;
}

function JobDetail({ job, game, act, open, switchTab }: {
  job: Adventure; game: Props; act: (action: string) => void; open: (j: Adventure) => void; switchTab: (tab: Tab) => void;
}) {
  const {t,short,meaning}=useReading();
  const { g, p, say, guide, winter } = game;
  const run = progressOf(g, job);
  const path = itinerary(job, run?.branch);
  const count = path.length + (run?.branch === undefined && job.scenes.some(a => a.paths) ? 1 : 0);
  const current = path[run?.step ?? 0];
  const pinned = job.id === g.dodoLife?.pin;
  const friend = profile(job.person);
  const done = !!run?.claimed;
  const items = path.slice(0, run?.step ?? 0).map(a => a.item).filter(Boolean);
  const ending = run?.branch === undefined ? '' : job.scenes.find(a => a.endings)?.endings?.[run.branch];
  const next = job.kind === 'story' ? directory.story[directory.story.indexOf(job) + 1] : undefined;
  const dest = current && location(current.at);
  const { muted, stopSpeech } = game;
  const voice = useRef({ say, muted });
  voice.current = { say, muted };
  const counter = atCounter(g);
  const outsideShift = job.shift && !counter;
  const line = done || outsideShift ? undefined : current?.line;
  const step = run?.step ?? 0;
  // Read once per opened message or new step. A pin change and timer ticks are not new lines.
  useEffect(() => {
    if (!line) return;
    const start = window.setTimeout(() => {
      if (!document.hidden && !voice.current.muted) voice.current.say(word(line));
    }, 0);
    return () => { window.clearTimeout(start); stopSpeech(); };
  }, [job.id, step, line, stopSpeech]);
  const solve = (answer: string) => act(['solve', job.id, step, p.x, p.y, answer].join(':'));
  return <>
    <div className={s.heading}><Portrait person={job.person}/>
      <span><small>{short(friend.name.text,friend.name.vi)} · {short(kindZh[job.kind],kindNames[job.kind])}</small><h2>{t(journeyText(job.title),job.title)}</h2></span>
    </div>
    <div className={s.prizes}><b>+{job.xp} XP</b><b>+¥{job.yuan}</b><b>♥ +{bondReward(job)}</b></div>
    {run && run.step > 0 && !done && <p className={s.hint} role="status">✓ {short(journeyText(path[run.step-1].task),path[run.step-1].item||path[run.step-1].task)}</p>}
    {done ? <div className={s.finish} role="status">
      <strong>✓ {short('已领奖 · 第'+run.claimed+'天','Đã nhận thưởng · Ngày '+run.claimed)}</strong>
      {meaning && <p>{ending} {job.finish}</p>}
      {next && (!counter || next.shift) && !locked(g, next, winter) && <button type="button" data-game-submit className={s.main} onClick={() => open(next)}>{short('下一个','Tiếp theo')} · {t(journeyText(next.title),next.title)} →</button>}
      {(job.id === 'story-1' || job.id === 'story-30') &&
        <button type="button" onClick={() => switchTab('room')}>{job.id === 'story-1' ? short('回家看猫','Về xem Mướp') : short('查看庆典照片','Xem ảnh lễ hội')}</button>}
      <button type="button" data-game-submit onClick={() => switchTab('messages')}>{counter ? short('回柜台','Trở lại quầy') : short('回到收件箱','Về hộp thư')}</button>
    </div> : <>
      {!pinned && meaning && <p className={s.intro}>{job.intro}</p>}
      <div className={s.meter} aria-label={'Bước ' + ((run?.step ?? 0) + 1) + ' trên ' + count}>
        {Array.from({length: count}, (_, i) => <i key={i} data-done={i < (run?.step ?? 0)} data-active={i === (run?.step ?? 0)} />)}
      </div>
      <div className={s.detail}>
        <small>{short('步骤','BƯỚC')} {(run?.step ?? 0) + 1}/{count} · {short('多多街 · '+dest.name.text,'Phố DoDo · '+dest.name.vi)}</small>
        <h3>{t(journeyText(current.task),current.task)}</h3>
        {outsideShift && <p>{short('去咖啡店上班，接待客人。',schedule(g).label+' · Nhận ca tại quầy cà phê để phục vụ khách.')}</p>}
        {!outsideShift && (!pinned || !reached(current.at, p)) && <small>{sceneSeconds(current)} {short('秒内回答','giây để trả lời khi đến nơi')}</small>}
        {!pinned ? <button type="button" data-game-submit className={s.main} onClick={() => act('start:' + job.id + ':' + (winter ? 'snow' : 'regular'))}>
          {run ? short('继续','Tiếp tục') : short('接受任务','Nhận nhiệm vụ')} →
        </button> : outsideShift ? (
          <button type="button" className={s.main} onClick={() => guide('cafe')}>{short("查看去咖啡店的路线","Xem đường đến quán cà phê")}</button>
        ) : !reached(current.at, p) ? <>
          {doors[current.at] && <p>{short("站在门口按 E 或点任务按钮。","Đứng trước cửa rồi nhấn E hoặc chạm vào nút nhiệm vụ.")}</p>}
          <button type="button" data-game-repeat className={s.line} onClick={() => say(dest.name)}><Icon name="volume" size={18}/>
            {t(dest.name.text,dest.name.vi)}</button>
          <button type="button" data-game-submit className={s.main} onClick={() => guide(current.at)}>
            <Icon name="target" size={17}/> {short('地图 · '+dest.name.text,'Xem trên bản đồ · '+dest.name.vi)}
          </button>
        </> : run?.retry && current.mode === 'answer'
          ? <RecallExercise line={word(job.shift ? current.line.split('|')[0] : current.line)} say={say} submit={solve} />
          : <TimedRound key={[job.id, step, run!.wrong].join('-')} seconds={sceneSeconds(current)}>
            <Challenge scene={current} say={say} retry={run?.retry}
              seed={job.title.charCodeAt(0) * 71 + step * 19 + run!.day + run!.wrong} solve={solve}/>
          </TimedRound>}
      </div>
    </>}
    {meaning && !!items.length && <div className={s.items}><small>Đã thu thập</small>{items.map((v, i) => <span key={i}>{v}</span>)}</div>}
    {pinned && <button type="button" className={s.subtle} onClick={() => { act('pause:' + job.id); switchTab('messages'); }}>
      {short('暂停并保存进度','Tạm gác và giữ tiến độ')}
    </button>}
  </>;
}

const orders = [...catalog.values()].filter(job => job.shift);

export function ShiftOrders({ g, send, say, muted, stopSpeech }: Pick<Props, 'g' | 'send' | 'say' | 'muted' | 'stopSpeech'>) {
  const {short}=useReading();
  const [order, setOrder] = useState('');
  if (!atCounter(g)) return null;
  const available = orders.filter(job => !locked(g, job, false));
  const close = () => { stopSpeech(); setOrder(''); };
  return <>
    {available.map(job => <button type="button" key={job.id} onClick={() => setOrder(job.id)}>
      {progressOf(g, job) ? short('继续','Tiếp tục') : short('特殊订单','Đơn đặc biệt')} · {short(journeyText(job.title),job.title)} · +{job.xp} XP
    </button>)}
    {order && <Phone g={g} send={send} say={say} muted={muted} stopSpeech={stopSpeech}
      initial={order} p={doors.cafe} winter={false} close={close} guide={close} />}
  </>;
}

export function Phone(props: Props) {
  const {short,t}=useReading();
  const { initial, g, winter, close, send, say } = props;
  const layout = useCityLayout();
  const cover = (site: string) => cityView(layout, site, 'linear-gradient(95deg,#311c14ed,#4b280fac 70%,#5b241682)');
  const dialog = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(initial.startsWith('@') ? '' : initial);
  const job = catalog.get(selected);
  const [kind, setKind] = useState<Kind>(() => job?.kind ??
    (['story', 'favor', 'event', 'daily', 'secret'] as Kind[]).find(k =>
      directory[k].some(a => !locked(g, a, winter))) ?? 'story');
  const [tab, setTab] = useState<Tab>(initial === '#room' ? 'room' : initial.startsWith('@') ? 'contacts' : 'messages');
  const [contact, setContact] = useState(initial.startsWith('@') ? initial.slice(1) : '');
  const [wait, setWait] = useState(false);
  const [search, setSearch] = useState('');
  const s0 = g.dodoLife;
  const who = residentByKey.get(contact);
  const relationship = friendship(g, contact);
  const invite = invitation(g, contact);
  const weather = conditions(g, winter);
  const act = (action: string) => send('dodo:life:' + action);
  function switchTab(t: Tab) {
    if (atCounter(g)) return close();
    setTab(t);
    setContact('');
    setSelected('');
    setWait(false);
  }
  function open(item: Adventure) {
    if (!atCounter(g)) switchTab('messages');
    setKind(item.kind);
    setSelected(item.id);
  }
  const step = job && progressOf(g, job)?.step;
  useEffect(() => {
    const d = dialog.current!;
    d.showModal();
    return () => d.close();
  }, []);
  useEffect(() => {
    const panel = body.current;
    panel?.scrollTo(0, 0);
    panel?.querySelector<HTMLButtonElement>('button[data-choice]:enabled, button[data-game-submit]:enabled')
      ?.focus({ preventScroll: true });
  }, [selected, tab, kind, contact, step, s0?.pin]);
  const button = (item: Adventure) => <JobCard key={item.id} job={item} g={g} winter={winter} open={open}/>;
  const started = [...catalog.values()].filter(a => progressOf(g, a));
  const pending = started.filter(a => !progressOf(g, a)?.claimed);
  const finished = started.filter(a => progressOf(g, a)?.claimed);
  const count = (type: Kind) => finished.filter(a => a.kind === type).length;
  const list = !job && tab === 'messages' ? entries(g, kind, winter) : [];
  return <dialog ref={dialog} className={s.phone} aria-label="Điện thoại Tiểu Tuyết" onCancel={close} onKeyDown={event => event.stopPropagation()}>
    <header>
      {(job || who) ? <button type="button" aria-label="Quay lại" onClick={() => switchTab(tab)}><Icon name="arrow-left"/></button>
        : <Icon name="chat" size={23}/>}
      <div><small>{short('第'+g.day+'天','Ngày '+g.day)} · {clock(g.time)} · {weather.includes('snow') ? short('雪','Tuyết') : weather.includes('rain') ? short('雨','Mưa') : short('晴','Trời quang')}</small>
        <b>{short(atCounter(g)?'柜台订单':tabZh[tab],atCounter(g) ? 'Đơn tại quầy' : tab === 'messages' ? 'Phố kể chuyện' : tabs[tab][1])}</b></div>
      <button type="button" aria-label="Đóng điện thoại" onClick={close}><Icon name="x"/></button>
    </header>
    <div className={s.scroll} ref={body}>
      {job ? <JobDetail job={job} game={props} act={act} open={open} switchTab={switchTab} />
      : tab === 'messages' ? <>
        <div className={s.categories}>
          {kinds.map(k => <button type="button" key={k} aria-pressed={kind === k} onClick={() => {setKind(k);setWait(false);}}>
            {short(kindZh[k],kindNames[k])} {(k === 'event' ? todayIncidents(g, winter) : directory[k]).some(a => !locked(g, a, winter)) && '•'}
          </button>)}
        </div>
        {kind === 'story' && !count(kind) && <div className={s.cover} style={cover('home')}>
          <small>{short("小雪 · 多多街","TIỂU TUYẾT · PHỐ DODO")}</small>
          {g.day === 1 && g.dodoMissions50 ? <><b>{short("和小猫的第一天","Ngày đầu cùng Mướp")}</b><span>{short("先完成旅程，去见林奶奶。第一个街坊故事明天开启。","Hãy gặp bà Lâm trong hành trình 50 cấp. Chuyện phố đầu tiên mở vào ngày mai.")}</span></>
            : <><b>{short("小猫去哪儿了？","Mướp đâu rồi?")}</b><span>{short("林奶奶在门口看到了小铃铛，去问问她吧！","Bà Lâm vừa thấy chiếc chuông nhỏ trước cổng. Gặp bà để hỏi thăm nhé!")}</span></>}
        </div>}
        <div className={s.counter}><b>{short(kindZh[kind],kindNames[kind])} · {count(kind)}/{directory[kind].length}</b>
          <small>{pending.length} {short('进行中','đang làm')}</small></div>
        {kind === 'daily' && <DayPlan g={g} />}
        {g.time >= 1200 && <button type="button" className={s.card} onClick={() => props.guide('home')}>{short("晚上八点了 · 找路回家","Đã qua 20:00 · Tìm đường về nhà")}</button>}
        {kind === 'daily' && <p>{short("每天三件新任务，已接受的任务可以留到明天。","Ba việc mới mỗi ngày trong game. Việc đã nhận vẫn chờ bạn ngày mai.")}</p>}
        {kind === 'event' && <div className={s.notice}>
          <p>{short("不同的日子、天气和时间会遇到不同的人。可在菜单里切换季节。","Cuộc gặp thay đổi theo ngày, mưa, tuyết và buổi tối. Bạn có thể đổi mùa trong menu.")}</p>
          {g.time < 1140 && (!wait ?
            <button type="button" onClick={() => setWait(true)}>{short("等到19:00","Chờ đến 19:00")}</button> : <>
            <p>Đồng hồ sẽ chuyển tới 19:00. {!schedule(g).off && !g.today.paid && 'Nếu chưa nhận ca, bạn sẽ bỏ lỡ ca hôm nay.'}</p>
            <button type="button" onClick={() => setWait(false)}>{short("留下来","Ở lại")}</button>
            <button type="button" onClick={() => {act('evening');setWait(false);}}>{short("等到晚上","Đến tối")}</button></>)}
        </div>}
        {kind === 'secret' && <p>{short("每个秘密都是隐藏成就。按提示解锁信件。","Mỗi bí mật là một thành tựu ẩn. Làm theo gợi ý để mở thư.")}</p>}
        {list.map(button)}
      </> : tab === 'contacts' ? who ? <>
        <div className={s.heading}><Portrait person={contact}/><h2>{t(who.name.text,who.name.vi)}</h2></div>
        <p>♥ {relationship.title} · {relationship.points} điểm {relationship.next ? ' · Còn ' + (relationship.next - relationship.points) + ' điểm lên bậc mới' : ' · Bậc 5/5'}</p>
        <div className={s.detail}>
          <small>{s0?.chats[contact] === g.day ? 'Đã liên lạc hôm nay' : 'Lời nhắn thoại'}</small>
          {who.lines.slice(0, Math.min(3,relationship.rank)).map(line =>
            <button key={line.text} type="button" className={s.line} onClick={() => say(line)}>
              <Icon name="volume" size={17}/>{t(line.text,line.vi)}
            </button>)}
          {relationship.rank >= 4 && <p>{relationship.rank === 5 ? t('谢谢你一直陪着我！','Cảm ơn bạn đã luôn ở bên mình!') : t('有空来坐坐吧！','Rảnh ghé chơi nhé!')}</p>}
          {invite && <>
            <small>LỜI MỜI · ♥ +10 · Tâm trạng +5</small>
            <button type="button" className={s.line} onClick={() => say(invite.line)}>
              <Icon name="volume" size={16}/>{t(invite.line.text,invite.line.vi)}
            </button>
            {reached(invite.at, props.p)
              ? <button type="button" className={s.main} onClick={() => {
                say(who.lines[2]);
                act(['meet',contact,invite.at,props.p.x,props.p.y].join(':'));
              }}>Gặp {who.name.vi}</button>
              : <button type="button" className={s.main} onClick={() => props.guide(invite.at, contact)}>
                Xem điểm hẹn trên bản đồ · {location(invite.at).name.vi}
              </button>}
          </>}
          {s0?.chats[contact] !== g.day && <div className={s.controls}>
            <button type="button" className={s.main} onClick={() => {
              say(who.lines[(g.day - 1) % Math.min(relationship.rank, 3)]);
              act('chat:' + contact + ':call');
            }}>Gọi · ♥ +5</button>
            {relationship.rank >= 2 && <button type="button" disabled={spending(g) < 50} onClick={() => act('chat:' + contact + ':gift')}>Tặng ¥5 · ♥ +10</button>}
          </div>}
        </div>
        {directory.favor.filter(a => a.person === contact).map(button)}
      </> : <>
        <input className={s.search} aria-label="Tìm cư dân" placeholder="Tìm trong 43 cư dân…" value={search} onChange={e => setSearch(e.target.value)}/>
        {people.filter(person => (person.name.text + person.name.vi).toLowerCase().includes(search.trim().toLowerCase()))
          .sort((a,b) => friendship(g,b.key).points - friendship(g,a.key).points).map(person => {
            const f = friendship(g, person.key);
            return <button key={person.key} type="button" className={s.card} onClick={() => setContact(person.key)}>
              <Portrait person={person.key}/><span><b>{short(person.name.text,person.name.vi)}</b><em>{f.title} · Bậc {f.rank}/5{invitation(g,person.key) && ' · Có lời mời'}</em></span><strong>♥ {f.points}</strong>
            </button>;
          })}
      </> : tab === 'clues' ? <>
        <div className={s.counter}><b>Đang làm · {pending.length}</b><small>{count('secret')}/15 bí mật</small></div>
        {s0?.runs['story-30']?.claimed && <div className={s.cover} style={cover('park')}><small>DANH HIỆU</small><b>Người thắp đèn</b></div>}
        {!pending.length && <p>Nhận một lời nhắn để bắt đầu thu thập vật phẩm.</p>}
        {[...pending, ...finished.reverse()].map(item => {
          const run = progressOf(g, item)!;
          const items = itinerary(item, run.branch).slice(0,run.step).map(a => a.item).filter(Boolean);
          return <button type="button" key={item.id} className={s.log} onClick={() => open(item)}>
            <b>{run.claimed ? '✓ ' : ''}{item.title}</b>
            <span>{items.join(' · ') || 'Chưa có vật phẩm'} </span>
          </button>;
        })}
      </> : <>
        <div className={s.counter}><b>Ví · {money(total(g.wallet))}</b><small>Có thể chi {money(spending(g))}</small></div>
        {hasCat(g) && <div className={s.notice}>
          <b>Mướp · Còn {foodLeft(g)} phần ăn</b>
          <p>{g.today.catFed ? '✓ Đã ăn' : 'Về nhà cho ăn'} · {g.today.litterClean ? '✓ Cát sạch' : 'Cần thay cát'}</p>
          <button type="button" onClick={() => props.guide('pets')}>Tìm tiệm thú cưng</button>
        </div>}
        {missingCat(g) && <button type="button" className={s.main} onClick={() => open(directory.story[0])}>Tìm Mướp cùng bà Lâm</button>}
        <HouseholdTasks g={g} p={props.p} say={say} act={act} guide={() => props.guide('tech', '#room')} />
        <p>Sắm đồ cho phòng khách và phòng ngủ. Chọn lại món đã sở hữu để cất hoặc dùng.</p>
        {goods.map(item => {
          const owned = s0?.owned.includes(item.key);
          const worn = s0?.worn.includes(item.key);
          if (item.key === 'cat' && missingCat(g)) return null;
          const unavailable = !owned && item.after && !s0?.runs[item.after]?.claimed;
          return <button type="button" key={item.key} className={s.card} disabled={!!unavailable || (!owned && spending(g) < item.price * 10)}
            onClick={() => act('shop:' + item.key + (owned ? ':toggle' : ':buy'))}>
            <span className={s.itemIcon}>{item.key === 'cat' ? <MuopSprite /> : item.icon}</span>
            <span><b>{item.key === 'cat' && owned ? 'Mướp' : item.name}</b><em>{unavailable ? 'Xong “' + catalog.get(item.after!)!.title + '”' :
              worn ? 'Đang dùng' : owned ? 'Đã sở hữu' : item.price ? 'Mua và sử dụng' : 'Quà kỷ niệm'}</em></span>
            <strong>{unavailable ? 'Khóa' : worn ? 'Cất' : owned ? 'Dùng' : item.price ? '¥' + item.price : 'Nhận'}</strong>
          </button>;
        })}
      </>}
    </div>
    {!atCounter(g) && <nav aria-label="Điện thoại">{(Object.keys(tabs) as Tab[]).map(t =>
      <button type="button" key={t} aria-pressed={tab === t} onClick={() => switchTab(t)}>
        <Icon name={tabs[t][0]} size={19}/>{short(tabZh[t],tabs[t][1])}{t === 'room' && availableAppliances(g).length > 0 && ' •'}
      </button>)}</nav>}
  </dialog>;
}
