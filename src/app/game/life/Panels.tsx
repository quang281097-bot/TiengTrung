import { useReading } from '../thanh-pho-dodo/Reading';
import { useState, type ReactNode } from 'react';
import Icon from '../../../components/ui/Icon';
import type { Phrase } from '../gameWords';
import { jobs } from './career';
import { bagFood, cost, goods, orderLine } from './kitchen';
import { level, levelXP, money, skill, levelTitle, word, type Counts, type Game } from './model';
import { tradeOf, tradeRank } from '../thanh-pho-dodo/professions';
import { spending } from './payment';
import { notes, total } from './wallet';
import { Product } from './Product';
import { roomNames } from './rooms';
import css from './Campaign.module.css';

export type Panel = 'Sổ từ' | 'Hành trang' | 'Hồ sơ' | 'Khám phá' | 'Tạm dừng';
export type Props = { g: Game; send: (key: string) => void; say: (p: Phrase) => void };
export function Xp({ g }: { g: Game }) {
  const lv = level(g),
    floor = levelXP(g, lv),
    cap = levelXP(g, lv + 1) ?? floor;
  return (
    <div className={css.progress}>
      <p>
        <b>
          Cấp {lv} · {word(levelTitle(g, lv)).vi}
        </b>
        <span>
          {g.xp.toLocaleString('vi-VN')} / {cap.toLocaleString('vi-VN')} XP
        </span>
      </p>
      <div>
        <i style={{ width: (cap === floor ? 100 : Math.min(100, Math.max(0, (100 * (g.xp - floor)) / (cap - floor)))) + '%' }} />
      </div>
    </div>
  );
}
export function Row({ children }: { children: ReactNode }) {
  return <div className={css.row}>{children}</div>;
}
export function ShoppingList({ g, say, listen }: { g: Game; say: Props['say']; listen?: boolean }) {
  const {t,short}=useReading();
  if (!g.marketTask) return <Inventory items={g.list} say={say} />;
  return (
    <div className={css.inventory}>
      {Object.entries(g.list).map(([key, n], i) => {
        const line = word(orderLine(key, n));
        return (
          <button type="button" key={key} onClick={() => say(line)}>
            {listen ? <span>{short('听商品','Nghe món')} {i + 1}</span> : <span>
              {t(line.text,line.vi)}
            </span>}
            <Icon name="volume" size={15} />
          </button>
        );
      })}
    </div>
  );
}
export function Inventory({ items, say }: { items: Counts; say: Props['say'] }) {
  const {t,short}=useReading();
  const keys = Object.keys(items).filter((k) => items[k] > 0 && k !== 'needPaste');
  return (
    <div className={css.inventory}>
      {!keys.length
        ? short('空','Trống')
        : keys.map((k) => {
            const p = word(goods[k]?.name || k);
            return (
              <button type="button" key={k} onClick={() => say(p)}>
                <Product name={k} />
                <span>
                  {t(p.text,p.vi)} × {items[k]}
                </span>
                <Icon name="volume" size={15} />
              </button>
            );
          })}
    </div>
  );
}
export function Transfer({ g, send }: Pick<Props, 'g' | 'send'>) {
  const [input, setInput] = useState('');
  const max = spending(g);
  const amount = /^\d+(?:[.,]\d)?$/.test(input) ? Math.round(Number(input.replace(',', '.')) * 10) : 0;
  const valid = amount > 0 && amount <= max;
  return (
    <form
      className={css.quantity}
      onSubmit={(e) => {
        e.preventDefault();
        if (valid) send('save:' + amount);
      }}
    >
      <p>
        Đã gửi {money(g.fund)} / ¥10.000. Có thể gửi thêm <b>{money(max)}</b> sau khi giữ tiền dự phòng và mua
        sắm.
      </p>
      <label htmlFor="save-amount">Số tiền muốn gửi (¥)</label>
      <div className={css.amount}>
        <input
          id="save-amount"
          inputMode="decimal"
          placeholder="Ví dụ 235,5"
          value={input}
          aria-invalid={!!input && !valid}
          onChange={(e) => setInput(e.target.value.trim())}
        />
        <button type="button" disabled={!max} onClick={() => setInput(String(max / 10))}>
          Tất cả
        </button>
      </div>
      {input && !valid && (
        <small role="alert">
          {amount > max ? 'Vượt số dư có thể gửi.' : 'Nhập số dương, tối đa một chữ số sau dấu phẩy.'}
        </small>
      )}
      <button type="submit" className={css.primary} disabled={!valid}>
        {valid ? 'Gửi ' + money(amount) : 'Gửi vào quỹ'}
      </button>
    </form>
  );
}
export function ShiftReport({ g }: { g: Game }) {
  const d = g.today,
    stat = d.service;
  if (!d.paid || !stat.guests) return null;
  const wage = g.transactions.find((t) => t.day === g.day && t.label === 'Ca ' + g.shifts)?.sum || 0;
  return (
    <section className={css.shiftReport} aria-label="Tổng kết ca">
      <h3>
        Tổng kết ca {g.shifts} · {stat.completed - stat.departed} khách đã phục vụ
        {stat.departed > 0 && ' · ' + stat.departed + ' bỏ đi'}
      </h3>
      <Row>
        <span>
          Đúng ngay {stat.first}/{stat.completed}
        </span>
        <span>Phàn nàn {stat.complaints}</span>
      </Row>
      <p>
        Lương {money(wage)} · {stat.tipped} khách tip {money(stat.tips)}
      </p>
      <b>
        Thu nhập {money(wage + stat.tips)}
        {d.lostXp > 0 && ' · Đi trễ −' + d.lostXp + ' XP'}
      </b>
    </section>
  );
}
export function Incidents({ g }: { g: Game }) {
  return (
    <>
      {g.today.incidents.map((note, index) => (
        <p className={css.error} key={index}>
          {note}
        </p>
      ))}
      {!!g.unpaidFines && <p>Tiền phạt chờ khấu trừ vào thu nhập · {money(g.unpaidFines)}</p>}
    </>
  );
}
export function Drawer({ g, panel, close, say, children, playerName = 'Tiểu Tuyết', muted }: { panel: Panel; children?: ReactNode; close: () => void; playerName?: string; muted?: boolean } & Omit<Props, 'send'>) {
  const {t:read,short,meaning,pinyin}=useReading();
  const panels:Record<string,string>={'Sổ từ':'生词本','Hành trang':'背包','Tạm dừng':'暂停','Hồ sơ':'个人资料','Khám phá':'探索'};
  const [filter, setFilter] = useState(g.report ? 'Cần ôn' : 'Tất cả');
  const b = g.business;
  const terms = Object.values(g.words)
    .reverse()
    .filter((e) =>
      filter === 'Mới'
        ? e.seen === 1
        : filter === 'Đang học'
          ? e.stage < 7 && e.seen > 1
          : filter === 'Đã nhớ'
            ? e.stage >= 7
            : filter === 'Cần ôn'
              ? e.due <= g.day || g.today.errors[e.term.text]
              : true,
    );
  return (
    <div className={css.scrim} onClick={close}>
      <section
        className={css.drawer}
        role="dialog"
        aria-modal="true"
        aria-label={panel}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={css.heading}>
          <h2>{short(panels[panel]??panel,panel)}</h2>
          <button type="button" aria-label="Đóng" onClick={close} autoFocus>
            <Icon name="x" />
          </button>
        </div>
        {panel === 'Khám phá' && children}
        {panel === 'Sổ từ' && (
          <>
            <Row>
              {['Tất cả', 'Mới', 'Đang học', 'Đã nhớ', 'Cần ôn'].map((k,i) => (
                <button type="button" key={k} aria-pressed={filter === k} onClick={() => setFilter(k)}>
                  {short(['全部','新词','学习中','已记住','待复习'][i],k)}
                </button>
              ))}
            </Row>
            {!terms.length && <p>{short("这组还没有生词。","Chưa có từ trong nhóm này.")}</p>}
            {terms.map((e) => (
              <article key={e.term.text} className={css.entry}>
                <button type="button" onClick={() => say(e.term)}>
                  <Product name={e.term.text} />
                  <strong lang="zh-CN">{e.term.text}</strong> · D{e.stage}
                  <Icon name="volume" />
                </button>
                <b>
                  {pinyin && e.term.pinyin}{meaning && ' · '+e.term.vi}
                </b>
                <button type="button" onClick={() => say(e.example)}>
                  {read(e.example.text,e.example.vi)}
                </button>
                <small>
                  {roomNames[e.room]} · {e.seen} lượt · {e.right} đúng · {e.wrong} sai · {e.hints} gợi ý ·{' '}
                  {(e.elapsed / e.seen).toFixed(1)}s · Ôn ngày {e.due}
                </small>
                {e.wrong > 0 && (
                  <small>
                    Đã nhầm ·{' '}
                    {Object.entries(e.confused)
                      .map(([t, n]) => (t === '@timeout' ? 'Hết giờ' : t) + ' × ' + n)
                      .join(', ')}
                  </small>
                )}
              </article>
            ))}
          </>
        )}
        {panel === 'Hành trang' && (
          <>
            <h3>
              Ví {money(total(g.wallet))} · Có thể chi {money(spending(g))}
            </h3>
            <p>
              Dự phòng {money(g.reserve)} · Quỹ {money(g.fund)}
            </p>
            <Row>
              {notes.map((n) => (
                <span key={n}>
                  {money(n)} × {g.wallet[n] || 0}
                </span>
              ))}
            </Row>
            <Incidents g={g} />
            <b>Danh sách · {money(cost(g.list, g))}</b>
            <ShoppingList g={g} say={say} listen={!muted && !!g.dodoStudy && g.dodoStudy.mode !== 'read'} />
            <b>Giỏ hàng · {money(cost(g.cart, g))}</b>
            <Inventory items={g.cart} say={say} />
            <b>Túi đồ</b>
            {bagFood(g).length > 0 && (
              <p>Về nhà, mở Tủ lạnh để cất thực phẩm trong túi.</p>
            )}
            <Inventory items={g.bag} say={say} />
            <b>Tủ lạnh</b>
            <Inventory items={g.fridge} say={say} />
            {g.transactions
              .slice()
              .reverse()
              .map((t, i) => (
                <p key={i}>
                  Ngày {t.day} · {t.label} · {money(t.sum)}
                </p>
              ))}
          </>
        )}
        {panel === 'Hồ sơ' && (
          <>
            <Xp g={g} />
            <h3>
              {playerName} · {tradeRank(g) || ('C'+g.career+' '+word(jobs[g.career - 1]).vi)}
            </h3>
            <p>
              XP tiếng Trung {g.chinese} · Nghề {g.work} · Sinh hoạt {g.life}
            </p>
            <p>
              Nấu ăn K{skill(g.cooking)} · Giao tiếp {skill(g.social)} · Nghe {skill(g.hearing)}
            </p>
            <p>
              Thể lực {g.energy} · Độ no {g.fullness} · Tâm trạng {g.mood} · Uy tín {g.rep}
            </p>
            <p>
              {tradeOf(g) ? Math.min(35,g.dodoMissions50!.completed.length-5)+'/35 nhiệm vụ nghề'
                : g.shifts+' ca · Đúng ngay '+(g.served ? Math.round((100 * g.accurate) / g.served) : 0)+'%'}
            </p>
            {g.metDay && (
              <p>
                Gặp Tiểu Mỹ lần gần nhất ngày {g.metDay} · {g.favorite}
              </p>
            )}
            <Row>
              {Object.entries(g.friends).map(([k, n]) => (
                <span key={k}>
                  {k} +{n}
                </span>
              ))}
            </Row>
            {b.stage > 0 && (
              <p>
                Quán {b.design} · {b.menu} · {b.staff} · Tồn kho {b.stock} · Lợi nhuận lũy kế{' '}
                {money(b.revenue - b.costs)}
              </p>
            )}
            {g.dodoMissions50?.completed.includes(50) && <strong>Người giữ lửa bên hồ · 湖畔团圆</strong>}
            {g.history
              .slice()
              .reverse()
              .map((line, i) => (
                <small key={i}>{line}</small>
              ))}
          </>
        )}
        <button type="button" className={css.primary} onClick={close}>
          Tiếp tục <Icon name="play" />
        </button>
      </section>
    </div>
  );
}
