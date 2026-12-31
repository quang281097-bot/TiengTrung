'use client';

import { useEffect, useRef, useState } from 'react';
import { apparel, FittingRoom, Scanner } from './ShopGames';
import { useReading } from './Reading';
import type { Game } from '../life/model';
import type { Phrase } from '../gameWords';
import { location } from './cityLife';
import type { retailShift } from './missions50';
import { professions } from './professions';
import { correctPack, type StockLine } from './tradeMissions';
import s from './Missions50Panel.module.css';

export function WorkTicket({lines,submit,pinyin,meaning}:{lines: StockLine[]; submit:(input:string)=>void; pinyin:boolean; meaning:boolean}) {
  const [counts,setCounts]=useState(()=>lines.map(()=>0));
  function update(index:number,value:number) {
    setCounts(prev=>prev.map((n,i)=>i===index ? Math.max(0,Math.min(3,value)) : n));
  }
  const Counter=apparel(lines[0].key)?FittingRoom:Scanner;
  return <div className={s.ticket}>
    <Counter {...{lines,counts,update,pinyin,meaning}}/>
    <button type="button" className={s.primaryBtn} disabled={!counts.some(Boolean)}
      onClick={()=>submit(counts.join(','))}>{meaning?'Giao đơn':'交货'} · {counts.reduce((a,b)=>a+b,0)} {meaning?'món':'件'}</button>
  </div>;
}

export function RetailCounter({g,offer,say,send,close}:{
  g:Game; offer:NonNullable<ReturnType<typeof retailShift>>; say:(p:Phrase)=>void; send:(s:string)=>void; close:()=>void;
}) {
  const {pinyin,meaning,t,short}=useReading();
  const dialog=useRef<HTMLDialogElement>(null);
  const [wrong,setWrong]=useState(false);
  useEffect(()=>{dialog.current?.showModal()},[]);
  const {trade,order,yuan}=offer;
  return <dialog ref={dialog} className={s.counter} aria-label="Ca bán hàng" onCancel={close}>
    <div className={s.summaryTop}>
      <strong>{short(professions[trade].zh,professions[trade].name)} · {short('工作一小时','Ca 1 giờ')}</strong>
      <button type="button" className={s.secondaryBtn} onClick={close}>{short('关闭','Đóng')}</button>
    </div>
    <p>{short('每天一次','Mỗi ngày một ca')} · +¥{yuan} · +60 XP</p>
    <button type="button" className={s.promptBtn} onClick={()=>say(order.line)}>♫ <b lang="zh-CN">{t(order.line.text,order.line.vi)}</b></button>
    {wrong && <p role="alert" className={s.retryNote}>{t("订单不对，请核对后再交货。","Đơn chưa khớp. Kiểm tra từng món rồi giao lại nhé.")}</p>}
    <WorkTicket lines={order.lines} pinyin={pinyin} meaning={meaning} submit={input=>{
      if (!correctPack(order.lines,input)) {setWrong(true);return}
      const {x,y}=location(trade).point;
      send(['dodo','m50','work',g.day,g.rev,x,y,input].join(':'));
      close();
    }}/>
  </dialog>;
}
