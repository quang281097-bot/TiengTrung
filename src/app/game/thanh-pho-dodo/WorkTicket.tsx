'use client';

import { useEffect, useRef, useState } from 'react';
import { Product } from '../life/Product';
import type { Game } from '../life/model';
import type { Phrase } from '../gameWords';
import { location } from './cityLife';
import type { retailShift } from './missions50';
import { professions } from './professions';
import { correctPack, type StockLine } from './tradeMissions';
import s from './Missions50Panel.module.css';

const fabric:Record<string,string>={'白色':'#fff','蓝色':'#558ddd','红色':'#e05c52','黑色':'#393342','绿色':'#5bab7b','黄色':'#f6c54d'};
function Sample({item}:{item:string}) {
  const fill=fabric[item.slice(0,2)];
  if (!fill) return <Product name={item}/>;
  const outline=item.includes('裤') ? 'M7 4h18l2 24h-8l-3-15-3 15H5Z'
    : item.includes('裙') ? 'M10 5h12l6 21Q16 30 4 26Z'
    : 'M11 4q5 7 10 0l9 6-4 6-4-2v14H10V14l-4 2-4-6Z';
  return <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden><path d={outline} fill={fill} stroke="#523930" strokeWidth="1.6" strokeLinejoin="round"/></svg>;
}

export function WorkTicket({lines,submit}:{lines: StockLine[]; submit:(input:string)=>void}) {
  const [counts,setCounts]=useState(()=>lines.map(()=>0));
  function change(index:number,by:number) {
    setCounts(prev=>prev.map((n,i)=>i===index ? Math.max(0,Math.min(3,n+by)) : n));
  }
  return <div className={s.ticket}>
    {lines.map((l,i)=>{
      const [zh,vi]=l.label.split('|');
      return <div key={l.key}>
        <span aria-hidden><Sample item={l.key}/></span>
        <span><b lang="zh-CN">{zh}</b><small>{vi} · ¥{l.price}</small></span>
        <button type="button" aria-label={'Bớt '+vi} disabled={!counts[i]} onClick={()=>change(i,-1)}>−</button>
        <output>{counts[i]}</output>
        <button type="button" aria-label={'Thêm '+vi} disabled={counts[i]>=3} onClick={()=>change(i,1)}>+</button>
      </div>;
    })}
    <button type="button" className={s.primaryBtn} disabled={!counts.some(Boolean)}
      onClick={()=>submit(counts.join(','))}>Giao đơn · {counts.reduce((a,b)=>a+b,0)} món</button>
  </div>;
}

export function RetailCounter({g,offer,say,send,close}:{
  g:Game; offer:NonNullable<ReturnType<typeof retailShift>>; say:(p:Phrase)=>void; send:(s:string)=>void; close:()=>void;
}) {
  const dialog=useRef<HTMLDialogElement>(null);
  const [wrong,setWrong]=useState(false);
  useEffect(()=>{dialog.current?.showModal()},[]);
  const {trade,order,yuan}=offer;
  return <dialog ref={dialog} className={s.counter} aria-label="Ca bán hàng" onCancel={close}>
    <div className={s.summaryTop}>
      <strong>{professions[trade].name} · Ca 1 giờ</strong>
      <button type="button" className={s.secondaryBtn} onClick={close}>Đóng</button>
    </div>
    <p>Mỗi ngày một ca · +¥{yuan} · +60 XP</p>
    <button type="button" className={s.promptBtn} onClick={()=>say(order.line)}>♫ <b lang="zh-CN">{order.line.text}</b></button>
    <details><summary>Gợi ý tiếng Việt</summary>{order.line.vi}</details>
    {wrong && <p role="alert" className={s.retryNote}>Đơn chưa khớp. Kiểm tra từng món rồi giao lại nhé.</p>}
    <WorkTicket lines={order.lines} submit={input=>{
      if (!correctPack(order.lines,input)) {setWrong(true);return}
      const {x,y}=location(trade).point;
      send(['dodo','m50','work',g.day,g.rev,x,y,input].join(':'));
      close();
    }}/>
  </dialog>;
}
