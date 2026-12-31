import { useEffect, useRef, useState } from 'react';
import { useReading } from './Reading';
import Icon from '../../../components/ui/Icon';
import { level, levelXP, money, word, type Game, type QuestId } from '../life/model';
import type { Phrase } from '../gameWords';
import { dodo, orderSeed, type Quest } from './quests';
import { produce } from './farmProduce';
import { StoryBook, StoryPanel } from './StoryBook';
import { StudyPanel } from './StudyPanel';
import { duePages } from './cityStudy';
import { fruitCount } from './fruitOrder';
import type { StoryView } from './windowStory';
import { Dodo } from './Dodo';
import { Missions50Panel } from './Missions50Panel';
import { residentByKey } from './residents';
import { cityView, useCityLayout } from './CityMapProvider';
import { journeyMissions, nextMission50 } from './missions50';
import { tradeOf, needsCareer } from './professions';
import s from './Dodo.module.css';

const greeting = word('你好，我是多多！|Chào bạn, mình là Dodo!');
const thanks = word('太棒了！谢谢你！|Giỏi lắm! Cảm ơn bạn nhé!');
const icons = { items: 'home', neighbors: 'users', places: 'target', dialogue: 'chat', basket: 'layers', shops: 'headphones', crops: 'layers', harvest: 'target', animals: 'star' } as const;

export type BoardTab = 'm50' | 'story' | 'daily' | 'book' | 'study';
type BoardState = { quests: Quest[]; story: StoryView };
export function QuestGiver({ quests, story, meet, winter }: BoardState & { winter: boolean; meet: () => void }) {
  const mark = story.status === 'ready' || quests.some(q => q.status === 'ready') ? '✓'
    : story.status === 'available' || quests.some(q => q.status === 'available') ? '!' : '…';
  return (
    <button type="button" className={s.giver} onClick={meet} aria-label="Dodo · Nhiệm vụ"
      style={{ left: dodo.x, top: dodo.y }}>
      <span className={s.label}>Dodo <b data-ready={mark === '✓'}>{mark}</b></span>
      <Dodo winter={winter} mood={mark === '✓' ? 'ready' : 'calm'} />
    </button>
  );
}

export function QuestTracker({ quests, story, open, pin }: BoardState & {
  open: (tab: BoardTab) => void; pin: 'story' | QuestId;
}) {
  const job = quests.find(q => q.id === pin && (q.status === 'active' || q.status === 'ready'));
  const ready = (job ?? story).status === 'ready';
  const nextStop = job?.id === 'places' && job.targets.find(t => !t.done)?.phrase.vi;
  const title = story.quiz ? 'Trả lời câu hỏi' : story.status === 'complete' ? 'Sách đỏ'
    : story.status === 'active' ? story.next!.label : story.status === 'locked' ? (story.remaining ? 'Còn ' + story.remaining + ' XP' : 'Mở ở cấp ' + story.requiredLevel) : 'Câu chuyện mới';
  return (
    <button type="button" className={s.tracker} onClick={() => open(job ? 'daily' : story.status === 'complete' ? 'book' : 'story')}
      aria-label="Xem nhiệm vụ Dodo">
      <Icon name={ready ? 'check' : job ? icons[job.id] : 'book'} size={17} />
      <span aria-live="polite">{ready ? (job ? job.name + ' · Gặp Dodo nhận thưởng' : 'Gặp Dodo nhận thưởng')
        : nextStop ? 'Dạo phố · ' + nextStop : job ? job.title : title}</span>
      <b>{job ? job.found + '/' + job.targets.length : story.id + '/10'}</b>
    </button>
  );
}

export function QuestBoard({ winter, g, story, send, quests, talking, say, close, act, guide, meet, muted,
  tab, select, pin, setPin, storyGuide, phone, initialM50Id, missionPoint, missionTalk }: BoardState & {
  phone: () => void;
  winter: boolean;
  g: Game;
  muted: boolean;
  send: (key: string) => void;
  tab: BoardTab;
  select: (tab: BoardTab) => void;
  pin: 'story' | QuestId;
  setPin: (id: 'story' | QuestId) => void;
  storyGuide: (key: string) => void;
  talking: boolean;
  say: (p: Phrase) => void;
  close: () => void;
  act: (action: 'accept' | 'claim', id: QuestId | 'story') => void;
  guide: (id: QuestId, key: string) => void;
  meet: () => void;
  initialM50Id?: number;
  missionPoint?: { x: number; y: number };
  missionTalk?: () => void;
}) {
  const layout = useCityLayout();
  const shade = 'linear-gradient(90deg,#43151aed 0%,#53121bc4 46%,#41131033)';
  const mission = needsCareer(g) ? undefined : journeyMissions(g)[(initialM50Id ?? 0)-1] ?? nextMission50(g);
  const site = tab === 'm50' ? mission?.at ?? 'park' : tab === 'study' ? 'books' : story.page.site;
  const cover = site ? cityView(layout, site, shade) : { backgroundImage: shade + ',url(' + story.page.image + ')' };
  const {t,short,pinyin,meaning}=useReading();
  const dialog = useRef<HTMLDialogElement>(null);
  const [chosen, setChosen] = useState(() => quests.find(q => q.id === pin && (q.status === 'ready' || q.status === 'active'))?.id
    ?? (quests.find(q => q.status === 'ready')
    ?? quests.find(q => q.status === 'active') ?? quests.find(q => q.status === 'available') ?? quests[0]).id);
  const q = quests.find(item => item.id === chosen)!;
  const order = quests.find(item=>item.id==='harvest');
  const next = q.targets.find(t => !t.done);
  const line = q.status === 'claimed' ? thanks : greeting;
  const lv = level(g);
  const floor = levelXP(g, lv), cap = levelXP(g, lv + 1);
  const practice = q.id === 'dialogue' || q.id === 'basket';
  const { card, basket } = g.dodoStudy ?? {};
  const unfinished = (card && !card.done) || (basket && basket.picked.length < fruitCount);
  function train() {
    setPin(q.id);
    if (!unfinished && next) send('dodo:study:' + (q.id === 'basket' ? 'basket' : 'open:' + next.key));
    select('study');
  }
  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    return () => node.close();
  }, []);
  const basketOpen = !!g.dodoStudy?.basket;
  useEffect(() => { dialog.current?.scrollTo(0, 0); }, [tab, story.quiz, g.dodoStudy?.card?.id, basketOpen]);
  const journal = tab === 'book' || (tab === 'story' && story.status === 'complete');
  const celebrating = (tab === 'daily' && (q.status === 'ready' || q.status === 'claimed'))
    || (tab === 'story' && (story.status === 'ready' || story.status === 'complete'));
  const asking = tab === 'study' || (tab === 'story' && story.quiz);
  return (
    <dialog className={s.board} ref={dialog} aria-label="Nhiệm vụ của Dodo" onCancel={close}>
      <header className={tab !== 'daily' ? s.cover : undefined}
        style={tab !== 'daily' ? cover : undefined}>
        <div className={s.portrait}>
          <Dodo winter={winter} pose={celebrating ? 'happy' : asking ? 'curious' : 'guide'} />
        </div>
        {tab !== 'daily' ? <div>
          <small>{short('多多城','THÀNH PHỐ DODO')} · {tab === 'm50' ? `${g.dodoMissions50?.completed.length ?? 0}/50` : `${story.claimed}/10`}</small>
          <h2>{tab === 'm50' ? t('城市旅程','Hành trình 50 cấp') : tab === 'study' ? t('每日中文','Tiếng Trung mỗi ngày') : journal ? t('多多的红皮书','Sách đỏ của Dodo') : t('窗边的桌子','Chiếc bàn bên cửa sổ')}</h2>
        </div> : <div>
          <h2>Dodo <span lang="zh-CN">多多</span></h2>
          <button className={s.greet} type="button" onClick={() => say(line)}>
            <b lang="zh-CN">{t(line.text,line.vi)}</b><Icon name="volume" size={17} />
          </button>

        </div>}
        <button type="button" className={s.close} aria-label="Đóng nhiệm vụ" onClick={close}>
          <Icon name="x" size={21} />
        </button>
      </header>
      <div className={s.switcher} role="group" aria-label="Loại nhiệm vụ">
        <button type="button" aria-pressed={tab === 'm50'} onClick={() => select('m50')}>
          {short('旅程','50 Cấp')} ({g.dodoMissions50?.completed.length ?? 0}/50)
        </button>
        <button type="button" aria-pressed={tab === 'story'} onClick={() => select('story')}>{short('故事','Câu chuyện')}</button>
        <button type="button" aria-pressed={tab === 'daily'} onClick={() => select('daily')}>
          {short('日常','Hằng ngày')}{quests.some(item => item.status === 'ready') && ' ✓'}
        </button>
        <button type="button" aria-pressed={tab === 'book'} onClick={() => select('book')}>{short('红皮书','Sách đỏ')}</button>
        <button type="button" aria-pressed={tab === 'study'} onClick={() => select('study')}>
          {short('练习','Luyện tập')}{duePages(g).length > 0 && ' •'}
        </button>
      </div>
      {(tab === 'story' || tab === 'daily') && (
        <button type="button" className={s.phoneLink} onClick={phone}>
          <Icon name="chat" size={16}/> {short('街坊消息','Phố kể chuyện · Xem tin nhắn')} <Icon name="arrow-right" size={16}/>
        </button>
      )}
      {tab === 'm50' && order && ((g.dodoMissions50?.completed.length ?? 0) >= 5 || g.dodoWorld?.farm) && (
        <button type="button" className={s.phoneLink}
          onClick={()=>{setChosen('harvest');setPin('harvest');select('daily')}}>
          <Icon name="layers" size={16}/> {short('种植任务','Nhiệm vụ trồng trọt')} · {short(word(produce[orderSeed(g)].name).text,word(produce[orderSeed(g)].name).vi)} · {order.status==='ready' ? short('领奖','Nhận thưởng') :
            order.status==='claimed' ? short('已领取','Đã nhận') : order.found+'/'+order.targets.length}
          <Icon name="arrow-right" size={16}/>
        </button>
      )}
      {tab === 'm50' ? (
        <Missions50Panel
          g={g}
          say={say}
          send={send}
          muted={muted}
          initialMissionId={initialM50Id}
          point={missionPoint}
          talk={missionTalk}
          story={() => { setPin('story'); select('story'); }}
          daily={() => select('daily')}
          close={close}
          guide={(at) => storyGuide(at)}
        />
      ) : tab === 'study' ? <>
        {practice && pin === q.id && (q.status === 'active' || q.status === 'ready') && (
          <div className={s.practiceTask} aria-live="polite">
            <strong>{q.title} · {q.found}/{q.targets.length}</strong>
            {q.status === 'ready' ? (
              <button type="button" onClick={() => select('daily')}>✓ Xem thưởng +{q.xp} XP</button>
            ) : !unfinished ? (
              <button type="button" onClick={train}>{q.id === 'basket' ? 'Mở giỏ luyện' : 'Câu tiếp theo'} →</button>
            ) : <button type="button" onClick={() => select('daily')}>Xem nhiệm vụ</button>}
          </div>
        )}
        <StudyPanel g={g} say={say} send={send} muted={muted} />
      </>
        : tab === 'book' ? <StoryBook g={g} story={story} say={say} resume={() => select('story')} />
        : tab==='story' && tradeOf(g) && story.id>1 ?
          <button type="button" className={s.phoneLink} onClick={()=>select('m50')}>
            Câu chuyện này dành cho nhánh cà phê. Tiếp tục hành trình nghề của bạn →
          </button>
        : tab === 'story' ? <StoryPanel key={story.id} g={g} story={story} say={say} talking={talking} send={send} muted={muted}
          meet={meet} daily={() => select('daily')} book={() => select('book')}
          act={action => {
            setPin('story');
            act(action, 'story');
            if (action === 'claim') select('book');
          }}
          guide={target => { setPin('story'); storyGuide(target); }} /> : <>
      <div className={s.xp} aria-live="polite">
        <strong>Cấp {lv}</strong>
        <progress aria-label="Tiến độ cấp nhân vật" value={cap ? g.xp - floor : 1} max={cap ? cap - floor : 1} />
        <span>{cap ? 'Còn ' + (cap - g.xp).toLocaleString('vi-VN') + ' XP lên cấp ' + (lv + 1) : 'Đã đạt cấp cao nhất'}</span>
      </div>
      <div className={s.tabs} role="group" aria-label="Chọn nhiệm vụ">
        {quests.map(item => (
          <button type="button" key={item.id} aria-pressed={chosen === item.id} onClick={() => setChosen(item.id)}>
            <Icon name={icons[item.id]} size={17} />{item.name}
            <small>{item.status === 'available' ? '+' + item.xp + ' XP' : item.status === 'claimed' ? '✓ Đã nhận'
              : item.status === 'ready' ? 'Nhận thưởng' : item.found + '/' + item.targets.length}</small>
          </button>
        ))}
      </div>
      <section>
        <h3>{q.title}<span>+{q.xp} XP　{money(q.coins)}</span></h3>
        <button type="button" className={s.instruction} onClick={() => say(q.line)}>
          <b lang="zh-CN">{q.line.text}</b> <Icon name="volume" size={15} />
          {pinyin && <small lang="zh-Latn">{q.line.pinyin}</small>}
          {meaning && <small lang="vi">{q.line.vi}</small>}
        </button>
        <div className={s.list}>
          {q.targets.map(({ key, phrase, done }, i) => (
            <button key={key} type="button" onClick={() => say(phrase)} data-done={done}>
              <i>{done ? '✓' : i + 1}</i>
              <span>{q.id === 'neighbors' && <small>{meaning?residentByKey.get(key)?.name.vi:residentByKey.get(key)?.name.text} · </small>}
                <b lang="zh-CN">{phrase.text}</b> {pinyin && <small lang="zh-Latn">{phrase.pinyin}</small>}
                {meaning && <em lang="vi">{phrase.vi}</em>}
              </span>
              <Icon name="volume" size={17} />
            </button>
          ))}
        </div>
        <footer aria-live="polite">
          {q.status === 'claimed' ? (
            <p>✓ Đã nhận {q.xp} XP và {money(q.coins)}. Hẹn bạn ngày mai!</p>
          ) : q.status === 'active' && next ? (
            <>
              <p>Đã xong {q.found}/{q.targets.length} · Làm xong, quay lại gặp Dodo.</p>
              {practice ? <button type="button" onClick={train}>
                {unfinished ? 'Tiếp tục bài đang dở' : q.id === 'basket' ? 'Mở giỏ luyện' : 'Luyện hội thoại'} <Icon name="arrow-right" size={18} />
              </button> : <button type="button" onClick={() => { setPin(q.id); guide(q.id, next.key); }}>
                {q.id==='harvest' && next.key==='market' ? 'Đến siêu thị' :
                  q.id === 'crops' || q.id === 'animals' || q.id==='harvest' ? 'Đến nông trại' : 'Xem trên bản đồ'} <Icon name="target" size={18} />
              </button>}
            </>
          ) : !talking && q.status==='available' && (q.id==='harvest' || q.id==='crops' || q.id==='animals') ? (
            <button type="button" onClick={()=>{setPin(q.id);guide(q.id,q.targets[0].key)}}>Đến nông trại <Icon name="target" size={18}/></button>
          ) : !talking ? (
            <button type="button" onClick={meet}>Tìm Dodo trên bản đồ <Icon name="target" size={18} /></button>
          ) : q.status === 'ready' ? (
            <button type="button" onClick={() => act('claim', q.id)}>Nhận thưởng <Icon name="star" size={19} /></button>
          ) : (
            <button type="button" onClick={() => { setPin(q.id); act('accept', q.id); }}>Nhận nhiệm vụ <Icon name="arrow-right" size={18} /></button>
          )}
        </footer>
      </section>
      </>}
    </dialog>
  );
}
