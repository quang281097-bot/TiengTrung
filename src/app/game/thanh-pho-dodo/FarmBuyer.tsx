import { useEffect, useRef, useState } from 'react';
import type { Phrase } from '../gameWords';
import { money, word, type Game } from '../life/model';
import { total } from '../life/wallet';
import { marketPrice, marketSaleKey, products, produce, seeds, shop, type Product } from './farm';
import { orderSeed, quest } from './quests';
import s from './FarmBuyer.module.css';

type Props = {
  g: Game;
  say: (line: Phrase) => void;
  send: (key: string) => void;
  close: () => void;
  outside?: boolean;
};

const icons: Partial<Record<Product,number>> = { eggs:19, fish:15, milk:36, mushroom:37, apple:20, orange:21 };
for (const seed of seeds) icons[seed] = shop[seed].sprite;

import { useReading } from './Reading';

export function FarmBuyer({g, say, send, close, outside}: Props) {
  const {pinyin,meaning}=useReading();
  const dialog = useRef<HTMLDialogElement>(null);
  const [sale, setSale] = useState<{rev:number; receipt:string}>();
  const barn = g.dodoWorld?.farm?.barn;
  const order = quest(g,'harvest');
  const requested = order.status==='active' && order.targets.find(t=>!t.done)?.key==='market' ? orderSeed(g) : undefined;
  const items = products.filter(k=>barn?.[k]);
  useEffect(()=>{
    const el = dialog.current!;
    el.showModal();
    return ()=>el.close();
  },[]);
  function sell(item: Product, count: number) {
    const name = word(produce[item].name).vi.toLowerCase();
    setSale({rev:g.rev+1, receipt:'Đã bán '+count+' '+name+' · +¥'+marketPrice(item)*count});
    send(marketSaleKey(g,item,count,outside));
  }
  return <dialog ref={dialog} className={s.buyer} aria-label="Quầy thu mua · Siêu thị" data-farm-map
    onCancel={close}>
    <header>
      <div><small lang="zh-CN">超市 · 农产品收购</small><h2>Siêu thị thu mua</h2></div>
      <button type="button" onClick={close} aria-label="Đóng quầy thu mua">✕</button>
    </header>
    <div className={s.summary}><span>Kho nông trại</span><b>Ví · {money(total(g.wallet))}</b></div>
    <div className={s.list}>
      {!items.length && <p>Kho trống. Hãy thu hoạch cây, hái quả, nhặt trứng, vắt sữa hoặc bắt cá rồi quay lại nhé!</p>}
      {items.map(item=>{
        const icon = icons[item]!;
        const count = barn![item]!;
        const price = marketPrice(item);
        const name = word(produce[item].name);
        return <div className={s.row} key={item} role="group" aria-label={name.vi}>
          <i aria-hidden style={{backgroundPosition:-(icon%8)*48+'px '+(-48*Math.floor(icon/8))+'px'}}/>
          <div>
            <b>{meaning && name.vi} × {count}{requested===item && ' ★'}</b>
            <button type="button" className={s.word} onClick={()=>say(name)} aria-label={'Nghe '+name.text}>
              <span lang="zh-CN">{name.text}</span> {pinyin && name.pinyin} ♫
            </button>
          </div>
          <button type="button" onClick={()=>sell(item,1)}>Bán 1<br/>¥{price}</button>
          {count>1 && <button type="button" className={s.bulk} onClick={()=>sell(item,count)}>
            Bán cả {count}<br/>¥{price*count}
          </button>}
        </div>;
      })}
    </div>
    <footer role="status">{sale?.rev===g.rev ? sale.receipt : 'Giá thu mua cao hơn quầy ở trại ¥1 mỗi món.'}
      {order.status==='ready' && <div>✓ Xong đơn mùa vụ · Gặp Dodo nhận thưởng</div>}
    </footer>
  </dialog>;
}
