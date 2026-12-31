import { useState } from 'react';
import { useReading } from './Reading';
import Icon from '../../../components/ui/Icon';
import type { Phrase } from '../gameWords';
import { money, word, type Game } from '../life/model';
import { atCounter } from '../life/career';
import { fruitNames, fruitTask, shoppingRequest } from './fruitOrder';
import { promotion } from './cityGame';
import { memories, pages, promise, questions, thanks, type QuestionId } from './storyPages';
import type { StoryView } from './windowStory';
import { spritePosition } from './residents';
import { RecallExercise } from '../life/RecallExercise';
import { KeyHint, TimedRound } from './GameControls';
import { shuffled } from '../life/recall';
import s from './StoryBook.module.css';

type Voice = { say: (phrase: Phrase) => void };
type Player = Voice & { g: Game; send: (key: string) => void; muted: boolean };

function Spoken({ line, say, listen }: Voice & { line: Phrase; listen?: boolean }) {
  const {pinyin,meaning}=useReading();
  return (
    <button type="button" data-game-repeat className={s.spoken} onClick={() => say(line)}>
      <Icon name="volume" size={18} />
      {listen && !meaning && !pinyin ? <span>Nghe lại · 请再说一遍</span> : <span><strong lang="zh-CN">{line.text}</strong>
        {pinyin && <small lang="zh-Latn">{line.pinyin}</small>}
        {meaning && <span lang="vi">{line.vi}</span>}
      </span>}
    </button>
  );
}

function Flower({ name }: { name: string }) {
  const color = name === '向日葵' ? '#ffbc18' : name === '玫瑰花' ? '#ea5163' : '#fffdf3';
  return (
    <svg className={s.flower} aria-hidden="true" viewBox="0 0 22 28" shapeRendering="crispEdges">
      <path fill="#245134" d="M10 9h2v10h2v-3h6v4h-3v2h-5v5h-2v-7H6v-2H3v-5h5v2h2z" />
      <path fill="#77af39" d="M4 14h3v2h2v3H7v-2H4zm11 3h4v2h-3v2h-3v-2h2z" />
      <path fill="#772f2a" d="M8 0h6v2h3v3h2v6h-3v3h-3v2H8v-2H5v-3H3V5h2V2h3z"/>
      <path fill={color} d="M9 1h4v3h2V3h1v3h2v4h-3v3h-3v2H9v-3H8v1H6v-3H4V6h3V5H6V3h2v2h1z"/>
      <path fill={name === '向日葵' ? '#813d25' : '#f2972b'} d="M9 5h4v1h1v4h-1v1H9v-1H8V6h1z"/>
    </svg>
  );
}

export function Keepsake({ g, id }: { g: Game; id: number }) {
  const flower = g.dodoStory?.flower;
  if (id === 5 || id === 10) return (
    <div className={s.postcard}>
      {id === 10 && (
        <div className={s.photo} role="img" aria-label={'Tiểu Tuyết cùng bà Lâm bên bàn số một' + (flower ? ' · ' + flower : '')}>
          <i style={{ backgroundPosition: spritePosition(3) }} /><i />
          <div>{flower && <Flower name={flower} />}</div>
        </div>
      )}
      <b>{id === 10 ? 'Bàn số một' : 'Thiệp mời khai trương'} · Kính mời bà Lâm</b>
      <span>{g.dodoStory?.openingDay ? 'Ngày ' + g.dodoStory.openingDay : 'Thiệp mời khai trương'} · Tiểu Mỹ</span>
      {id === 10 && <span>{flower} · {g.business.menu} · {g.business.staff}</span>}
    </div>
  );
  if (id === 4 && flower) return <div className={s.bloom}><Flower name={flower} />{flower}</div>;
  return null;
}

export function StoryQuiz({ g, quiz, say, send, muted }: Player & { quiz: QuestionId }) {
  const {pinyin,meaning}=useReading();
  const [show, setShow] = useState(false);
  const q = questions[quiz];
  const { claimed, recall, mistakes } = g.dodoStory!;
  const answer = (text: string) => send(['dodo', 'story', 'answer', claimed + 1, quiz, text].join(':'));
  const serving = atCounter(g);
  if (recall) return <RecallExercise line={serving ? { ...q.prompt, vi: '' } : q.prompt}
    hint={serving ? undefined : q.hint} say={say} submit={answer} />;
  const choices = shuffled(q.choices, g.day + claimed * 31 + mistakes);
  const listen = !muted && !!g.dodoStudy && g.dodoStudy.mode !== 'read';
  return (
    <div className={s.quiz}>
      <TimedRound key={quiz} seconds={20}>
      {quiz === 'profit' && <b>Hóa đơn số 1 · {g.business.menu} · {g.business.staff}</b>}
      <Spoken line={q.prompt} say={say} listen={!serving && listen && !show} />
      <div className={s.ask}>
        <b>{q.task}</b>
        {!serving && listen && !pinyin && !meaning && <button type="button" aria-pressed={show} onClick={() => setShow(!show)}>
          {show ? 'Ẩn chữ' : 'Xem chữ Hán'}
        </button>}
      </div>
      <div className={s.answers}>
        {choices.map(choice => (
          <button type="button" data-choice key={choice.text} onClick={() => answer(choice.text)}>
            {quiz === 'flower' && <Flower name={choice.text} />}
            <strong lang="zh-CN">{choice.text}</strong>
            {pinyin && <small lang="zh-Latn">{choice.pinyin}</small>}
            {meaning && <small lang="vi">{choice.vi}</small>}
          </button>
        ))}
      </div>
      <KeyHint />
      </TimedRound>
    </div>
  );
}

function Reward({ id }: { id: number }) {
  const page = pages[id - 1];
  return <div className={s.reward}><Icon name="star" size={16} />
    {page.xp ? '+' + page.xp.toLocaleString('vi-VN') + ' XP' : 'Người giữ lời hứa'}
    <b>+{money(page.coins)}</b></div>;
}

export function StoryBook({ g, story, say, resume }: Voice & {
  g: Game; story: StoryView; resume: () => void;
}) {
  const [selected, select] = useState(story.claimed || 1);
  const page = pages[selected - 1];
  const earned = selected <= story.claimed;
  return (
    <section className={s.book}>
      <div className={s.stamps} aria-label="Mười trang sách">
        {pages.map((p, i) => (
          <button key={p.title} type="button" aria-label={'Trang ' + (i + 1) + ' · ' + p.title}
            aria-pressed={selected === i + 1} data-earned={i < story.claimed} onClick={() => select(i + 1)}>
            {i + 1}
          </button>
        ))}
      </div>
      <div className={s.paper}>
        <span>{earned ? 'Kỷ niệm' : 'Xem trước'} · {selected}/10</span>
        <h3>{page.title}</h3>
        {g.dodoStudy?.pages[selected]?.learned === 3 && <b>✓ Dấu giao tiếp · Tự trả lời đúng cả hai tình huống</b>}
        {earned && <Keepsake g={g} id={selected} />}
        <p>{earned ? page.memory : page.intro}</p>
        {earned && <Spoken line={page.line} say={say} />}
        {earned && selected === 1 && <Spoken line={promise} say={say} />}
        {earned && selected === 10 && <Spoken line={thanks} say={say} />}
        {earned && memories[selected] && (
          <details key={selected}>
            <summary>Nghe lại hội thoại</summary>
            {memories[selected].map(key => {
              const q = questions[key];
              const reply = q.correct === null ? q.choices.find(c => c.text === g.dodoStory?.flower) : q.choices[q.correct];
              return <div key={key}>
                <Spoken line={q.prompt} say={say} />
                {reply && <Spoken line={reply} say={say} />}
              </div>;
            })}
          </details>
        )}
        <Reward id={selected} />
      </div>
      <footer>
        {story.claimed < 10 ? <button type="button" onClick={resume}>Về nhiệm vụ {story.id} <Icon name="arrow-right" /></button>
          : <p>Đã giữ lời hứa · 10/10 trang kỷ niệm</p>}
      </footer>
    </section>
  );
}

export function StoryPanel({ g, story, say, send, talking, act, meet, guide, daily, book, muted }: Player & {
  story: StoryView; talking: boolean; act: (action: 'accept' | 'claim') => void;
  meet: () => void; guide: (target: string) => void; daily: () => void; book: () => void;
}) {
  const { id, status, page, quiz, next, found } = story;
  const ready = status === 'ready';
  const active = status === 'active';
  const list = g.dodoStory?.receipt ?? (g.marketTask === 'fruit' ? g.list : undefined);
  const fruits = list && Object.keys(list).filter(k => fruitNames.includes(k));
  const listen = !muted && !!g.dodoStudy && g.dodoStudy.mode !== 'read';
  const {pinyin,meaning}=useReading();
  const [show, reveal] = useState(false);
  const note = id === 8 && g.career < 5 ? 'C' + g.career + ' → C' + (g.career + 1) + ' · ' +
    (promotion(g) || 'Đủ điều kiện thi tại quầy.') : story.note;
  if (status === 'complete') return <StoryBook g={g} story={story} say={say} resume={book} />;
  return (
    <section className={s.story}>
      <div className={s.chapter}>
        <b>Nhiệm vụ {id}/10 · Cấp {story.requiredLevel}</b>
        <Reward id={id} />
      </div>
      <h3>{page.title}</h3>
      <p>{ready ? page.memory : page.intro}</p>
      {(ready || (active && id === 10)) && <Keepsake g={g} id={id} />}
      {quiz ? <StoryQuiz key={quiz} quiz={quiz} g={g} say={say} send={send} muted={muted} /> : (
        <>
          <div className={s.voice}>
            <b>{ready && id === 1 ? 'Tiểu Tuyết' : ready && id === 10 ? 'Bà Lâm' : page.speaker}</b>
            <Spoken line={id === 3 && list && fruits?.length ? shoppingRequest(list, fruits)
              : ready && id === 1 ? promise : ready && id === 10 ? thanks : page.line} say={say} listen={listen && !show} />
          </div>
          {listen && !pinyin && !meaning && <button type="button" onClick={() => reveal(!show)}>{show ? 'Ẩn chữ' : 'Xem chữ Hán'}</button>}
          {id === 3 && !list && <p>Chọn “{fruitTask}” để nhận đơn của bà.</p>}
          {id === 3 && list?.牙膏 && <Spoken line={word('一支牙膏|Món phụ · Một tuýp kem đánh răng')} say={say} />}
          <ol className={s.todo}>
            {story.tasks.map((t, i) => (
              <li key={i} data-current={active && t === next} data-done={t.done}>
                <span>{t.done ? <Icon name="check" size={14} /> : i + 1}</span>{t.label}
              </li>
            ))}
          </ol>
        </>
      )}
      <footer aria-live="polite">
        {active && !quiz && note && <p>{note}</p>}
        {status === 'locked' ? <>
          <p>Mở ở cấp {story.requiredLevel} · {story.remaining ? 'Còn ' + story.remaining.toLocaleString('vi-VN') + ' XP' : 'Tiếp tục hành trình 50 cấp'}</p>
          <button type="button" onClick={daily}>Xem nhiệm vụ hằng ngày <Icon name="arrow-right" /></button>
        </> : active ? !quiz && next?.target && (
          <button type="button" onClick={() => guide(next.target)}>
            <Icon name="target" />{next.target === 'bike' ? 'Chọn xe đạp' : 'Xem trên bản đồ'} · {found}/3
          </button>
        ) : !talking ? <button type="button" onClick={meet}>
          Tìm Dodo trên bản đồ <Icon name="target" />
        </button> : (
          <button type="button" onClick={() => act(ready ? 'claim' : 'accept')}>
            {ready ? 'Nhận thưởng' : 'Nhận nhiệm vụ'} <Icon name={ready ? 'star' : 'book'} />
          </button>
        )}
      </footer>
    </section>
  );
}
