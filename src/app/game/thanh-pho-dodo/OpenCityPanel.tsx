'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from '../../../components/ui/Icon';
import type { Phrase } from '../gameWords';
import { level, levelXP, word, type Game } from '../life/model';
import { shuffled } from '../life/recall';
import { location } from './cityLife';
import { spritePosition } from './residents';
import {
  beds, crops, growing, postcard, postcards, ranks, stageOf, stopName, thresholds, trails, tripView,
  type Encounter, type Trail, type TripView,
} from './openCity';
import { farmGate, farmReady, farmCare } from './farm';
import { cityView, useCityLayout } from './CityMapProvider';
import s from './OpenCity.module.css';

export type WorldTab = 'square' | 'album' | 'garden' | 'farm' | Trail;
type Props = {
  g: Game;
  tab: WorldTab;
  select: (tab: WorldTab) => void;
  close: () => void;
  journey: () => void;
  guide: (at: string, tab: WorldTab) => void;
  near: (at: string) => boolean;
  say: (line: Phrase) => void;
  muted: boolean;
  stopSpeech: () => void;
  send: (key: string) => void;
};

const symbols = { kitchen: '食', detective: '信', festival: '灯' };

export function Landmark({ id, stage }: { id: Trail; stage: number }) {
  return <svg viewBox="0 0 48 39" width="56" height="46" shapeRendering="crispEdges" aria-hidden>
    <path d="M3 33h42v4H3z" fill="#472e2450"/>
    {stage >= 2 && <path fill="#ffbf43" stroke="#653f24" d="M4 12h2V6h2v6h2v6H4zM38 12h2V6h2v6h2v6h-6z"/>}
    {id === 'festival' ? <>
      <path fill="#705133" d="M10 9h3v24h-3zM35 9h3v24h-3zM8 7h32v4H8z"/>
      <path fill="#41845a" d="M5 33v-7h5v-3h6v4h3v6zm24 0v-6h4v-4h6v3h4v7z"/>
      <path fill="#f78691" d="M7 24h5v5H7zM34 22h4v5h-4zM14 28h4v4h-4z"/>
      <path fill="#bd4434" stroke="#7c3826" d="M18 12h12v10H18z"/>
      <path fill="#ffda74" d="M21 10h6v3h-6zm0 11h6v3h-6zm2 3h2v5h-2z"/>
    </> : id === 'kitchen' ? <>
      <path fill="#693e26" d="M9 12h3v20H9zm27 0h3v20h-3zM6 22h36v12H6z"/>
      <path fill="#edac52" d="M8 24h32v8H8zM11 3h26l6 10H5z"/>
      <path fill="#bf5034" d="M10 4h6l-4 11H4zm10 0h8v11h-8zm12 0h6l6 11h-8z"/>
      <path fill="#fff2c7" d="M15 19h5v3h-5zm7-2h6v5h-6zm8 2h4v3h-4z"/>
    </> : <>
      <path fill="#452c28" d="M21 23h6v12h-6zM14 33h20v3H14z"/>
      <path fill="#b54a38" stroke="#723c2d" d="M9 8h30v20H9z"/>
      <path fill="#285f62" d="M6 10V7h4V4h28v3h4v3z"/>
      <path fill="#5e3021" d="M13 13h22v3H13z"/>
      <path fill="#ffe7ae" d="M17 18h14v8H17z"/><path fill="none" stroke="#ba6745" d="m17 18 7 5 7-5"/>
    </>}
    {stage > 0 && Array.from({length:stage},(_,i) => <path key={i} fill="#ffdf71" stroke="#a65822" d="M0 0h5v5H0z" transform={'translate(' + (24 - stage*4 + i*8) + ' 31)'}/>)}
    {stage >= 3 && <path stroke="#ffdb51" strokeWidth="2" d="M3 1v6M0 4h6M44 1v6M41 4h6"/>}
  </svg>;
}

function Prompt({ value, muted, say, listen }: Pick<Props,'say'|'muted'> & { value: string; listen: boolean }) {
  const latest = useRef({ say, muted });
  latest.current = { say, muted };
  const tapped = useRef(false);
  const [reveal,setReveal] = useState(!listen || muted);
  const phrase = word(value);
  useEffect(() => {
    const id = window.setTimeout(() => {
      if (!tapped.current && !latest.current.muted && !document.hidden) latest.current.say(word(value));
    },100);
    return () => window.clearTimeout(id);
  },[value]);
  return <div className={s.prompt}>
    <button type="button" onClick={() => { tapped.current = true; say(phrase); }}>
      <Icon name="volume" size={19}/>{reveal ? <b lang="zh-CN">{phrase.text}</b> : 'Nghe lại lời nhắn'}
    </button>
    {reveal ? <span>{phrase.pinyin}</span> :
      <button type="button" className={s.link} onClick={() => setReveal(true)}>Hiện chữ Hán và pinyin</button>}
  </div>;
}

function Challenge({ scene, trip, muted, say, solve }: Pick<Props,'muted'|'say'> & {
  trip: TripView; scene: Encounter; solve: (input: string) => void;
}) {
  const [picks,setPicks] = useState<number[]>([]);
  const [count,setCount] = useState([0,0,0]);
  const [value,setValue] = useState('');
  const [hint,setHint] = useState(false);
  const { run } = trip;
  const seed = run.seed + run.step * 131;
  const tiles = scene.mode === 'tiles' ? [...scene.parts, ...scene.extra.slice(0, run.rank ? 2 : 0)] : [];
  const order = shuffled(tiles.map((_,i) => i),seed);
  if (order.every((n,i) => n === i)) order.reverse();
  const heard = scene.mode === 'choose' || scene.mode === 'basket';
  return <div className={s.challenge}>
    <h3>{scene.task}</h3>
    <Prompt value={scene.line} say={say} muted={muted} listen={heard && run.rank > 0}/>
    {run.misses > 0 && <p role="alert" className={s.error}>Chưa khớp · {scene.tip}</p>}
    {scene.mode === 'basket' && <>
      {scene.items.map((item,i) => <div className={s.counter} key={item}>
        <button type="button" lang="zh-CN" onClick={() => say(word(item))}>{item} <Icon name="volume" size={16}/></button>
        {[-1,1].map(delta => <button key={delta} type="button" aria-label={(delta>0?'Thêm ':'Bớt ')+item}
          disabled={delta<0 ? !count[i] : count[i]>=9}
          onClick={() => setCount(count.map((n,j) => i===j ? n+delta : n))}>{delta>0?'+':'−'}</button>)}
        <strong>{count[i]}</strong>
      </div>)}
      <button type="button" className={s.main} disabled={!count.some(Boolean)} onClick={() => solve(count.join(','))}>Gói {count.reduce((x,y)=>x+y)} phần</button>
    </>}
    {scene.mode === 'choose' && <div className={s.options}>
      {shuffled(scene.options.map((_,i)=>i),seed + run.misses).map(i =>
        <button type="button" key={i} lang="zh-CN" onClick={() => solve(String(i))}>{scene.options[i]}</button>)}
    </div>}
    {scene.mode === 'number' && <form onSubmit={e => { e.preventDefault(); if (value) solve(value); }}>
      <input aria-label={scene.task} autoComplete="off" maxLength={5} value={value} inputMode="numeric"
        placeholder={scene.unit} onChange={e=>setValue(e.target.value.replace(/\D/g,''))}/>
      <button type="submit" className={s.main} disabled={!value}>Xác nhận</button>
    </form>}
    {scene.mode === 'tiles' && <>
      <div className={s.sentence} aria-live="polite">{picks.length ? picks.map(i => tiles[i]).join(' ') : 'Ghép ' + scene.parts.length + ' cụm từ' + (run.rank ? ' · Có từ thừa' : '')}</div>
      <div className={s.tiles}>{order.map(i =>
        <button type="button" key={i} disabled={picks.includes(i) || picks.length===scene.parts.length}
          onClick={() => setPicks([...picks,i])}>{tiles[i]}</button>)}</div>
      <div className={s.row}>
        <button type="button" disabled={!picks.length} onClick={() => setPicks(picks.slice(0,-1))}>Bỏ từ cuối</button>
        <button type="button" className={s.main} disabled={picks.length!==scene.parts.length} onClick={() => solve(picks.join(','))}>Gửi câu trả lời</button>
      </div>
    </>}
    <button type="button" className={s.link} onClick={() => setHint(!hint)}>{hint ? 'Ẩn gợi ý' : 'Xem nghĩa và gợi ý'}</button>
    {hint && <p>{word(scene.line).vi} {scene.tip}</p>}
    {run.misses >= 2 && scene.mode === 'tiles' && <p>Thử bắt đầu bằng “{scene.parts[0]} {scene.parts[1]}”.</p>}
  </div>;
}

export function Pot({ crop, stage }: { crop: number; stage: number }) {
  const color = crops[crop].color;
  return <svg viewBox="0 0 32 36" width="36" height="40" aria-hidden shapeRendering="crispEdges">
    <path fill="#54301777" d="M3 31h26v4H3z"/>
    <path fill="#a84c32" stroke="#572d1e" d="M7 22h18l-3 11H10z"/>
    <path fill="#e89453" stroke="#633f20" d="M5 19h22v5H5z"/>
    <path stroke="#286346" strokeWidth="3" d={stage ? 'M16 21V6' : 'M16 21v-6'}/>
    <path fill="#65b353" stroke="#285537" d="M16 19H9v-3H6v-4h6v2h4zm1-2h5v-2h3v-4h-5v2h-3z"/>
    {stage>0 && <path fill={stage===2 ? color : '#9dce5b'} stroke="#64371d" d="M13 2h6v3h4v6h-4v3h-6v-3H9V5h4z"/>}
    {stage===2 && <path fill={crop===2 ? '#874023' : '#ffedbe'} d="M14 6h5v5h-5zM2 4h3v3H2zm25 4h3v3h-3z"/>}
  </svg>;
}

function GardenPanel({g,guide,near,send,say}: Pick<Props,'g'|'guide'|'near'|'send'|'say'>) {
  const [message,setMessage] = useState('');
  return <>
    <h2>Vườn nhỏ ven đường</h2>
    <p>Hạt giống miễn phí. Mỗi chỗ trồng được một cây. Tưới một lần hoặc gặp mưa sẽ rút ngắn một ngày. Về nhà ngủ để sang ngày mới.</p>
    {message && <p role="status">{message}</p>}
    {[...beds].sort((a,b)=>Number(near(b))-Number(near(a))).map(bed=>{
      const plant = growing(g,bed);
      const ready = plant?.left===0;
      const { x,y } = location(bed).point;
      const act = (verb:string,v:number) => {
        send(['dodo','world',verb,bed,v,x,y].join(':'));
        setMessage(verb==='harvest' && plant ? 'Đã thu hoạch · +¥'+plant.crop.price+' · +'+plant.xp+' XP · '+plant.crop.effect : '');
      };
      return <div className={s.bed} key={bed}>
        <div className={s.row}>
          {plant && <Pot crop={plant.plant.crop} stage={plant.stage}/>}
          <div><b>{stopName(bed)}</b>
            <small>{!plant ? 'Đất trống' : word(plant.crop.name).vi + (ready ? ' · Thu hoạch được rồi!' :
              ' · Còn '+plant.left+' ngày'+(plant.plant.watered ? ' · Đã tưới' : ''))}</small>
          </div>
          {!near(bed) ? <button type="button" onClick={()=>guide(bed,'garden')}>Đến đây</button>
            : plant && (ready ? <button type="button" className={s.main}
              onClick={()=>act('harvest',plant.plant.day)}>Thu hoạch</button> :
              !plant.plant.watered && <button type="button" onClick={()=>act('water',plant.plant.day)}>Tưới cây</button>)}
        </div>
        {near(bed) && !plant && crops.map((crop,i)=><div className={s.row} key={crop.name}>
          <Pot crop={i} stage={2}/>
          <div><button type="button" className={s.link} onClick={()=>say(word(crop.name))}>
            {word(crop.name).text} · {word(crop.name).vi} ♫</button>
            <small>{crop.days} ngày · ¥{crop.price} · {crop.effect}</small></div>
          <button type="button" className={s.main} onClick={()=>act('plant',i)}>Trồng</button>
        </div>)}
      </div>;
    })}
  </>;
}

function ProjectStatus({ trip }: { trip: TripView }) {
  const { project, track, id, journal, titles } = trip;
  const stage = stageOf(track);
  return <><div className={s.progress}>
    <Landmark id={id} stage={stage}/>
    <div><b>{project.stages[stage]}</b>
      <small>{stage === 3 ? 'Hoàn thiện · Thêm 6 tệ mỗi chuyến' :
        'Còn ' + (thresholds[stage+1]-track.stars) + ' ★ để mở ' + project.stages[stage+1]}</small>
    </div>
  </div>
    <details className={s.notes}>
      <summary>Nhật ký · {journal.length}/{titles.length} chuyến khác nhau</summary>
      <p>Mỗi quyển có đủ {titles.length} chuyến. Viết xong một quyển, bạn sẽ bắt đầu quyển mới với những yêu cầu khác.</p>
      {titles.map((title,i)=><p key={title}>{journal.includes(i) ? '✓ ' : '○ '}{title}</p>)}
    </details>
  </>;
}
export function OpenCityPanel({g,tab,select,close,journey,guide,near,say,muted,stopSpeech,send}:Props) {
  const layout = useCityLayout();
  const modal = useRef<HTMLDialogElement>(null);
  const [submitted,setSubmitted] = useState<TripView>();
  const [showClue,setShowClue] = useState(false);
  const card = postcard(g);
  const album = g.dodoWorld?.stamps ?? [];
  const lv = level(g);
  const next = levelXP(g,lv+1);
  const trip = tab === 'square' || tab === 'album' || tab === 'garden' || tab === 'farm' ? undefined : tripView(g,tab);
  const scene = trip?.steps[trip.run.step];
  const success = submitted && trip && submitted.id===trip.id && submitted.track.count < trip.track.count ? submitted : undefined;
  const active = !!trip?.track.trip;
  const at = scene?.at;
  const view = [tab, active, trip?.run.step, success?.id].join(':');
  useEffect(() => {
    const dialog=modal.current!;
    dialog.showModal();
    return () => dialog.close();
  },[]);
  useEffect(() => {
    modal.current?.scrollTo(0,0);
    return () => stopSpeech();
  },[view,stopSpeech]);
  function review(key: WorldTab) {
    setSubmitted(undefined);
    select(key);
  }
  return <dialog ref={modal} className={s.board} aria-label="Phố tự do" onCancel={close}>
    <header>
      {tab !== 'square' && <button type="button" aria-label="Về phố tự do" onClick={()=>review('square')}><Icon name="arrow-left" size={18}/></button>}
      <strong>{tab === 'farm' ? 'Nông trại ven hồ' : 'Phố tự do'}</strong>
      <small>Ngày {g.day} · {g.time >= 1080 ? 'Phố lên đèn' : g.weather === 1 ? 'Trời mưa' : 'Ban ngày'}</small>
      <button type="button" onClick={close} aria-label="Đóng phố tự do"><Icon name="x" size={18}/></button>
    </header>
    <div className={s.content}>
      {tab === 'square' ? <>
        <div className={s.intro} style={cityView(layout,'street','linear-gradient(0deg,#201607ef,#3c210d70)')}>
          <h2>Hôm nay đi đâu, Tiểu Tuyết?</h2>
          <p>Cấp {lv} · {next ? 'Còn ' + Math.max(0,next-g.xp) + ' XP lên cấp ' + (lv+1) : g.xp + ' XP'} · {trails.reduce((sum,id)=>sum+(g.dodoWorld?.tracks[id]?.count ?? 0),0)} chuyến</p>
        </div>
        <p>Bạn có thể nhận cả ba chuyến và làm tiếp vào ngày mai. Khi đi bộ, chạm ✦ để khám phá các quầy nhỏ gần bạn.</p>
        <div className={s.cards}>{trails.map(id=>{
          const t=tripView(g,id);
          const {project,track,run}=t;
          return <button type="button" className={s.card} key={id} onClick={()=>review(id)}>
            <span className={s.picture} style={cityView(layout, id === 'kitchen' ? 'bakery' : project.at)}><b>{symbols[id]}</b></span>
            <span className={s.copy}>
              <small>{project.title} · {ranks[run.rank]}</small>
              <strong>{t.title}</strong>
              <span>{track.trip ? 'Bước ' + (run.step+1) + '/' + t.steps.length + ' · ' + stopName(t.steps[run.step].at) : project.skill + ' · Hai lựa chọn'}</span>
              <small>{track.stars} ★ · {project.stages[stageOf(track)]}</small>
            </span>
          </button>;
        })}</div>
        <button type="button" className={s.farmLink} onClick={()=>review('farm')}>
          <b><span lang="zh-CN">农场</span> Nông trại ven hồ</b>
          <span>{farmCare(g).urgent ? 'Cần cứu cây hoặc vật nuôi ngay!' : farmReady(g) ? 'Có thể thu hoạch!' : 'Ruộng · Chuồng trại · Ao cá'}</span>
        </button>
        <div className={s.sideTrips}>
        <button className={s.album} type="button" onClick={()=>review('album')}>
          <b>✉ Bưu thiếp giấu trong phố</b>
          <span>{album.length}/{postcards.length} · {card.found ? 'Đã tìm thấy' : near(card.at) ? 'Ở ngay đây!' : 'Nghe manh mối'}</span>
        </button>
        <button type="button" className={s.album} onClick={()=>review('garden')}>
          <b>✿ Vườn nhỏ ven đường</b>
          <span>{beds.some(b=>growing(g,b)?.left===0) ? 'Đến lúc thu hoạch!' : Object.keys(g.dodoWorld?.garden ?? {}).length + '/6 · Trồng cây'}</span>
        </button>
        </div>
        <button type="button" className={s.main} onClick={journey}>
          {g.dodoMissions50?.completed.length===50 ? 'Ôn lại 50 nhiệm vụ' : g.dodoMissions50?.completed.length ? 'Tiếp tục hành trình DoDo' : 'Gặp bà Lâm · Bắt đầu hành trình'}
        </button>
        <small>XP từ mọi hoạt động đều giúp lên cấp. Chọn nghề trong Hành trình sau nhiệm vụ 05.</small>
      </> : tab === 'farm' ? <>
        <div className={s.farmPreview} role="img" aria-label="Vườn cây, tám luống rau, khu chăn nuôi và ao sen"/>
        <h2>Bên kia cầu gỗ</h2>
        <p>Dùng cần điều khiển, WASD hoặc phím mũi tên để đi bộ. Đến gần rồi chạm vào quầy, luống hoặc chuồng để tương tác. Có 8 luống, mỗi luống 9 ô. Theo dõi các nhiệm vụ Trồng trọt, Đơn mùa vụ và Chăn nuôi ngay tại trại hoặc trong mục Hằng ngày của Dodo.</p>
        <button className={s.main} type="button" onClick={()=>guide(farmGate,'farm')}>Dẫn đường đến nông trại</button>
        <button className={s.link} type="button" onClick={close}>Tự đi tới biển 农场 ở công viên</button>
      </> : tab === 'garden' ? <GardenPanel g={g} guide={guide} near={near} send={send} say={say}/> : tab === 'album' ? <>
        <h2>Săn bưu thiếp · {album.length}/{postcards.length}</h2>
        {card.found ? <p role="status">Đã đóng dấu “{card.title}” · +{album.length===postcards.length?90:40} XP. Ngày mai có một manh mối mới!</p> : <>
          <p>Mỗi ngày có một bưu thiếp. Nghe câu đố rồi tự tìm trên bản đồ. Tới gần, bạn sẽ thấy phong thư vàng.</p>
          <Prompt value={card.hint} say={say} muted={muted} listen={false}/>
          {near(card.at) ? <button type="button" className={s.main} onClick={()=>{
            const p=location(card.at).point;
            send(['dodo','world','stamp',g.day,p.x,p.y].join(':'));
          }}>Nhặt bưu thiếp</button> : <div className={s.row}>
            <button type="button" className={s.main} onClick={close}>Để mình tự tìm</button>
            <button type="button" onClick={()=>setShowClue(true)}>Cần gợi ý</button>
          </div>}
          {showClue && !near(card.at) && <button type="button" className={s.link} onClick={()=>guide(card.at,'album')}>{word(card.hint).vi} · Dẫn đường</button>}
        </>}
        <div className={s.stamps}>{postcards.map(([where,name],i)=><span key={where} data-found={album.includes(i)}>
          <b>{album.includes(i) ? '✦' : '·'}</b>{album.includes(i) ? name : 'Chưa tìm thấy'}
        </span>)}</div>
        <small>Mỗi bưu thiếp cho 40 XP. Khi đủ bộ, mỗi lần tìm thấy sẽ cho 90 XP.</small>
      </> : trip && scene && at && <>
        <div className={s.host}>
          <i aria-hidden style={{backgroundPosition:spritePosition((success ?? trip).host.tile)}}/>
          <div><small>{(success ?? trip).host.name.vi} · {trip.project.title} · {ranks[(success ?? trip).run.rank]}</small>
            <h2>{success ? 'Hoàn thành · ' + success.title : trip.title}</h2></div>
        </div>
        {success ? <>
          <p role="status">{success.host.name.vi} cảm ơn bạn! +{success.xp} XP · +¥{success.yuan} · +{success.hearts} thân thiết · +{success.stars} ★</p>
          {stageOf(success.track)<stageOf(trip.track) && <p>Phố vừa đổi diện mạo! Ghé {stopName(trip.project.at)} để xem {trip.project.stages[stageOf(trip.track)]}.</p>}
          <ProjectStatus trip={trip}/>
          <button className={s.main} type="button" onClick={()=>review(tab)}>Chuyến mới · {trip.title}</button>
          <button className={s.link} type="button" onClick={()=>review('square')}>Chọn việc khác</button>
        </> : !active ? <>
          <ProjectStatus trip={trip}/>
          <p>Chọn nơi bạn muốn giúp. Sao góp vào công trình trên phố. Làm đúng ngay từ đầu được thêm 25 XP.</p>
          {[trip,tripView(g,tab,1)].map(option=><button className={s.contract} key={option.run.route} type="button"
            onClick={()=>send(['dodo','world','take',tab,trip.track.count,option.run.route].join(':'))}>
            <b>{option.run.route ? 'Nhận việc riêng' : 'Góp sức cho phố'} · {stopName(option.finale)}</b>
            <span>{option.story}</span>
            <strong>+{option.xp-25} XP · ¥{option.yuan} · +{option.hearts} thân thiết · {option.stars} ★</strong>
          </button>)}
          <small>Độ khó thay đổi theo cấp nhân vật và kết quả gần đây của riêng hoạt động này.</small>
        </> : <>
          <p>{trip.story}</p>
          <div className={s.route}>{trip.steps.map((step,i)=><span key={i} data-current={i===trip.run.step}>
            {i<trip.run.step?'✓':i+1} {stopName(step.at)}</span>)}</div>
          {near(at) ? <Challenge key={view} scene={scene} trip={trip} say={say} muted={muted} solve={input=>{
            const p=location(at).point;
            setSubmitted(trip);
            send(['dodo','world','solve',trip.id,trip.track.count,trip.run.step,p.x,p.y,input].join(':'));
          }}/> : <>
            <h3>Bước {trip.run.step+1} · {scene.task}</h3>
            <button className={s.main} type="button" onClick={()=>guide(at,tab)}>Dẫn đường đến {stopName(at)}</button>
            <button type="button" className={s.link} onClick={close}>Tự đi tìm trên phố</button>
          </>}
          {trip.run.step>0 && <details className={s.notes}><summary>Sổ ghi chép · Xem lại manh mối</summary>
            {trip.steps.slice(0,trip.run.step).map((st,i)=><p key={i}>{word(st.line).text} · {word(st.line).vi}</p>)}
          </details>}
        </>}
      </>}
    </div>
  </dialog>;
}
