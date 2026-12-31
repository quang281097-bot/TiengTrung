import { useContext, useEffect, useRef, useState } from 'react';
import Icon from '../../../components/ui/Icon';
import { MusicContext } from '../MusicControl';
import { usePronunciationRecording } from '../../../lib/usePronunciationRecording';
import type { Phrase } from '../gameWords';
import { goods, orderLine, quantities } from '../life/kitchen';
import { word, type Game } from '../life/model';
import { Product } from '../life/Product';
import { basketRecall, duePages, mistakes, modes, type Study } from './cityStudy';
import { RecallExercise } from '../life/RecallExercise';
import { KeyHint, TimedRound } from './GameControls';
import { shuffled } from '../life/recall';
import { fruitCount, fruitNames, shoppingRequest } from './fruitOrder';
import { practiceCards } from './practiceCards';
import { pages } from './storyPages';
import { useReading } from './Reading';
import s from './Study.module.css';

type Voice = { say: (line: Phrase) => void; muted: boolean };
type Props = Voice & { g: Game; send: (key: string) => void };
type Round = Voice & { state: Study; act: (command: string) => void };

function Prompt({ line, state, muted, say, act }: Round & { line: Phrase }) {
  const {pinyin,meaning}=useReading();
  const [reveal,setReveal]=useState(false);
  const show = reveal || muted || state.mode === 'read' || pinyin || meaning;
  const a = state.card ?? state.basket!;
  const list = state.basket && !state.basket.selected;
  const text = <span>
    {show ? <strong lang="zh-CN">{line.text}</strong> : list ? 'Chọn từng món bên dưới để nghe lại' : 'Nghe yêu cầu'}
    {pinyin && <small lang="zh-Latn">{line.pinyin}</small>}
    {meaning && <small lang="vi">{line.vi}</small>}
  </span>;
  return <div className={s.prompt}>
    {list ? text : <button data-game-repeat type="button" onClick={() => {
      say(line);
      if (!a.heard && !muted) act('heard');
    }}>
      <Icon name="volume" size={20} />
      {text}
    </button>}
    {!show && <button type="button" className={s.hint} onClick={() => {
      if (!a.help) act('help');
      setReveal(true);
    }}>Xem chữ Hán</button>}
  </div>;
}

function Repeat({ line, say }: { line: Phrase; say: Voice['say'] }) {
  const {pinyin,meaning}=useReading();
  const { setQuiet } = useContext(MusicContext);
  useEffect(() => {
    setQuiet(true);
    return () => setQuiet(false);
  }, [setQuiet]);
  const mic = usePronunciationRecording(line.text, true);
  return <div className={s.repeat}>
    <button type="button" onClick={() => say(line)}>
      <Icon name="volume" size={17} /><span lang="zh-CN">{line.text}</span>
    </button>
    {pinyin && <small lang="zh-Latn">{line.pinyin}</small>}
    {meaning && <small lang="vi">{line.vi}</small>}
    {mic.support?.record ? <>
      <button type="button" disabled={mic.phase === 'opening' || mic.phase === 'processing'}
        onClick={() => mic.phase === 'recording' ? mic.finish() : void mic.start(line.text)}>
        {mic.phase === 'recording' ? 'Dừng ghi âm' : mic.phase === 'opening' ? 'Đang mở mic…' : 'Thu âm và tự nghe'}
      </button>
      <small>Thu âm tùy chọn, chỉ nghe lại trên máy này.</small>
      {mic.message && <small role="status">{mic.message}</small>}
      {mic.audioUrl && <audio controls src={mic.audioUrl} />}
    </> : <small>Bạn có thể đọc theo giọng mẫu mà không cần mic.</small>}
  </div>;
}

function Assemble({ parts, submit }: { parts: string[]; submit: (answer: string) => void }) {
  const [tokens] = useState(() => {
    const order = shuffled(parts, parts.join('').charCodeAt(0));
    return order.join('') === parts.join('') ? order.reverse() : order;
  });
  const [picked, choose] = useState<number[]>([]);
  const result = picked.map(index => tokens[index]);
  return <>
    <p lang="zh-CN" className={s.sentence} aria-live="polite">{result.join(' ') || '…'}</p>
    <div className={s.row}>
      {tokens.map((part, i) => <button data-choice key={i} lang="zh-CN" type="button" disabled={picked.includes(i)}
        onClick={() => choose([...picked, i])}>{part}</button>)}
    </div>
    <div className={s.row}>
      <button data-game-undo type="button" disabled={!picked.length} onClick={() => choose(picked.slice(0, -1))}>Xóa từ cuối</button>
      <button data-game-submit type="button" className={s.primary} disabled={picked.length !== parts.length}
        onClick={() => { submit(result.join('/')); choose([]); }}>Xác nhận</button>
    </div>
  </>;
}

function Dialogue(props: Round & { rev: number }) {
  const {t}=useReading();
  const { state, act, say } = props;
  const c = state.card!;
  const q = practiceCards[c.id - 1][c.variant];
  const [choices] = useState(() => shuffled(q.choices, props.rev));
  const assemble = state.mode === 'speak';
  if (state.pages[c.id]?.recall) return <RecallExercise line={q.reply} hint={q.tip} say={say}
    submit={input => act('answer:' + input)} />;
  return <>
    <h3>{c.id} · {pages[c.id - 1].title}</h3>
    {c.done ? <>
      <p role="status">{state.pages[c.id]?.learned === 3 ? '✓ Đã có dấu kỷ niệm trong Sách đỏ.' :
        c.wrong || c.help ? '✓ Đã sửa xong. Dodo sẽ nhắc bạn ôn lại.' : '✓ Chính xác ngay lần đầu!'}</p>
      <Repeat line={q.reply} say={say} />
      <p>{q.tip}</p>
      <button type="button" className={s.primary} onClick={() => act('open:' + c.id)}>Thử tình huống khác</button>
    </> : <TimedRound seconds={assemble ? 20 + 4 * q.parts.length : 20}>
      <p>{q.task}</p>
      <Prompt {...props} line={q.prompt} />
      {assemble ? <Assemble parts={q.parts} submit={answer => act('answer:' + answer)} />
        : choices.map(choice => <button data-choice key={choice.text} type="button" lang="zh-CN"
          onClick={() => act('answer:' + choice.text)}>{t(choice.text,choice.vi)}</button>)}
      {c.wrong && assemble && <p role="status" className={s.tip}>Thử lại nhé. {q.tip}</p>}
      <KeyHint />
    </TimedRound>}
  </>;
}

const repeat = word('请再说一遍。|Xin nói lại một lần nữa.');
function TrialBasket(props: Round) {
  const { state, act, say, muted } = props;
  const b = state.basket!;
  const keys = Object.keys(b.list);
  const pending = keys.filter(k => !b.picked.includes(k));
  const order = b.selected ? [b.selected] : pending;
  const [rack] = useState(() => shuffled(fruitNames, state.seed));
  const [request, setRequest] = useState('');
  const listen = state.mode !== 'read' && !muted;
  const announced = useRef(false);
  useEffect(() => {
    if (announced.current || b.heard || b.recall || b.selected || b.picked.length) return;
    announced.current = true;
    if (muted) return;
    say(shoppingRequest(b.list));
    act('heard');
  }, [b, muted, say, act]);
  if (b.recall) return <RecallExercise line={basketRecall(b)} hint={b.feedback} say={say}
    submit={input => act('answer:' + input)} />;
  if (!pending.length) return <>
    <h3>Đã đủ {fruitCount} loại quả</h3>
    <p>Tự làm đúng ngay {b.first}/{fruitCount} món. Giỏ luyện tập không trừ tiền.</p>
    <Repeat line={shoppingRequest(b.list)} say={say} />
    <button type="button" className={s.primary} onClick={() => act('basket')}>Nhận đơn khác</button>
  </>;
  return <>
    <h3>Giỏ luyện · {b.picked.length}/{fruitCount}</h3>
    <TimedRound key={b.picked.length + '-' + b.selected} seconds={b.selected ? 20 : 40}>
    <p>{b.selected ? 'Chọn số lượng cho món vừa tìm.' : 'Nghe từng món rồi chọn hình trên kệ theo thứ tự bất kỳ.'}</p>
    <Prompt {...props} line={shoppingRequest(b.list, order)} />
    {state.mode === 'speak' && <details>
      <summary>Ghép câu xin nói lại</summary>
      <Assemble parts={['请', '再', '说', '一遍']} submit={answer => {
        const ok = answer === '请/再/说/一遍';
        setRequest(ok ? repeat.text : 'Bắt đầu với 请, rồi đến 再.');
        if (ok) say(repeat);
      }} />
      <p role="status">{request}</p>
    </details>}
    {b.feedback && <p className={s.tip} role="status">{b.feedback}</p>}
    {b.selected ? <>
      <div className={s.selected}><Product name={b.selected} />{word(goods[b.selected].name).vi}</div>
      <div className={s.row}>{quantities.map((n, i) => <button data-choice type="button" key={n}
        onClick={() => act('count:' + (i + 1))}>{i + 1}</button>)}</div>
    </> : <>
      <div className={s.row}>
        {pending.map((k, index) => <button data-game-repeat key={k} type="button" onClick={() => {
          say(word(orderLine(k, b.list[k])));
          if (!b.heard && !muted) act('heard');
        }}><Icon name="volume" size={15} />{listen ? index + 1 : orderLine(k, b.list[k])}</button>)}
      </div>
      <div className={s.rack}>
        {rack.map(k => <button data-choice key={k} type="button" disabled={b.picked.includes(k)} aria-label={k}
          onClick={() => act('pick:' + k)}><Product name={k} /></button>)}
      </div>
    </>}
    <KeyHint />
    </TimedRound>
  </>;
}

export function StudyPanel({ g, send, say, muted }: Props) {
  const state = g.dodoStudy;
  const mode = state?.mode ?? 'read';
  const due = duePages(g);
  const act = (command: string) => send('dodo:study:' + command);
  const active = state?.card || state?.basket;
  return <section className={s.panel}>
    {active ? <>
      <button type="button" onClick={() => act('back')}><Icon name="arrow-left" size={15} /> Chọn bài khác</button>
      {state.card ? <Dialogue key={[state.card.id, state.card.variant, !!state.pages[state.card.id]?.recall].join('-')}
          rev={g.rev} state={state} say={say} muted={muted} act={act} />
        : <TrialBasket key={state.seed} state={state} say={say} muted={muted} act={act} />}
    </> : <>
      <h3>Học cùng Dodo</h3>
      <div className={s.row} role="group" aria-label="Mức hỗ trợ">
        {Object.entries(modes).map(([key, label]) => <button key={key} type="button"
          aria-pressed={mode === key} onClick={() => act('mode:' + key)}>{label}</button>)}
      </div>
      <p>{mode === 'read' ? 'Chạm vào chữ Hán để nghe. Chọn Pinyin và Nghĩa tiếng Việt trong Cài đặt.'
        : (muted ? 'Đang tắt tiếng. Game sẽ hiện chữ để bạn đọc. ' : 'Nghe trước, mở gợi ý khi cần. ') +
          (mode === 'speak' ? 'Ghép từ thành câu trong bài hội thoại.' : 'Áp dụng cả ở siêu thị và quán cà phê.')}</p>
      {!!due.length && <div className={s.review}>
        <b>Ôn lại cùng Dodo · {due.length} bài</b>
        {due.map(id => <button key={id} type="button" onClick={() => act('open:' + id)}>{pages[id - 1].title}</button>)}
      </div>}
      <button className={s.primary} type="button" onClick={() => act('basket')}>
        <Product name="樱桃" /> Giỏ luyện {fruitCount} món <Icon name="arrow-right" size={16} />
      </button>
      <small>Luyện miễn phí từ cấp 1. Nhận nhiệm vụ Hội thoại hoặc Giỏ quả trong mục Hằng ngày trước khi luyện để kiếm thêm XP.</small>
      <h3>10 tình huống giao tiếp</h3>
      <div className={s.topics}>
        {pages.map((p, i) => <button key={p.title} type="button" onClick={() => act('open:' + (i + 1))}>
          <b>{state?.pages[i + 1]?.learned === 3 ? '✓' : i + 1}</b>{p.title}</button>)}
      </div>
      {state && <details>
        <summary>Kết quả luyện tập</summary>
        <p>Đúng ngay lần đầu · Nghe {state.listen} · Đọc {state.read} · Đã sửa hoặc dùng gợi ý {state.assisted}</p>
        <p>Lỗi trong thành phố và bài luyện</p>
        {Object.entries(mistakes).map(([k, name]) => <small key={k}>{name} · {state.errors[k as keyof typeof mistakes]}</small>)}
        <small>Tự trả lời đúng cả hai tình huống của một bài để nhận dấu trong Sách đỏ.</small>
      </details>}
      <div className={s.row}>
        <a href="/learn?level=1&lesson=10" target="_blank" rel="noreferrer">HSK 1 · Bài 10 · Mua sắm</a>
        <a href="/learn?level=1&lesson=13" target="_blank" rel="noreferrer">HSK 1 · Bài 13 · Đồ uống</a>
      </div>
    </>}
  </section>;
}
