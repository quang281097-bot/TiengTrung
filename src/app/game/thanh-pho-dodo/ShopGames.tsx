'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Product } from '../life/Product';
import { word } from '../life/model';
import type { StockLine } from './tradeMissions';
import s from './ShopGames.module.css';

const fabrics:Record<string,string>={
  白色:'white',蓝色:'blue',红色:'red',黑色:'black',绿色:'green',黄色:'yellow',粉色:'pink',紫色:'purple',
};
const sizes=['S','M','L','XL'];
type Aids={meaning:boolean;pinyin:boolean};
type Counter=Aids & {lines:StockLine[];counts:number[];update:(i:number,n:number)=>void};
function Term({value,meaning,pinyin}:Aids & {value:string}){
  const line=word(value);
  return <span><b lang="zh-CN">{line.text}</b>
    {pinyin && <small lang="zh-Latn">{line.pinyin}</small>}
    {meaning && <small lang="vi">{line.vi}</small>}
  </span>;
}
function Cart({lines,counts,update, ...aids}:Counter){
  return <div className={s.cart}>
    {counts.map((n,i)=>n>0 && <button key={lines[i].key} type="button" onClick={()=>update(i,n-1)}>
      − <Term {...aids} value={lines[i].label}/> × {n}
    </button>)}
    {!counts.some(Boolean) && <small>{aids.meaning?'Chưa có món nào':'还没有商品'}</small>}
  </div>;
}

export function Scanner(props:Counter){
  const {lines,counts,update,meaning}=props;
  const [index,select]=useState<number>();
  const [replaced,replace]=useState<number[]>([]);
  const [flag,warn]=useState(false);
  const item=index===undefined?undefined:lines[index];
  const barcode=lines.reduce((seed,l,i)=>seed+(l.key.charCodeAt(0)+l.count)*(i+1),0);
  const damaged=(i:number)=>!replaced.includes(i) && i===barcode%lines.length;
  const sum=counts.reduce((n,c,i)=>n+c*lines[i].price,0);
  return <div className={s.game}>
    <div className={s.display}>
      <Image src="/game/seasons/scanner.png" alt="" width={80} height={80} unoptimized/>
      <div><b>{meaning?'Quầy quét mã':'扫码台'} · {counts.reduce((a,b)=>a+b,0)} {meaning?'món':'件'} {sum>0 && '· ¥'+sum}</b>
        <small>{meaning?'Chọn hàng, kiểm tra mã rồi quét từng món. Chạm món trên phiếu để bớt.':'先选商品，再检查条码，逐件扫码。点小票上的商品可撤销。'}</small></div>
    </div>
    <div className={s.goods}>{lines.map((l,i)=><button type="button" key={l.key}
      aria-pressed={index===i} onClick={()=>{select(i);warn(false)}}>
      <span className={s.product}><Product name={l.key}/></span>
      <Term {...props} value={l.label}/>
      <small>{l.price>0 && '¥'+l.price+' '}× {counts[i]}</small>
    </button>)}</div>
    {item && index!==undefined && <>
      <div className={s.controls}>
        <span role="status">{damaged(index)?(meaning?'Mã bị rách':'条码破损'):(meaning?'Mã nguyên vẹn':'条码完整')}</span>
        {damaged(index) && <button type="button" onClick={()=>{replace([...replaced,index]);warn(false)}}>{meaning?'Đổi món mới':'换一件'}</button>}
        <button type="button" className={s.active} disabled={counts[index]>=3} onClick={()=>{
          if(damaged(index)){warn(true);return}
          update(index,counts[index]+1);
        }}>{meaning?'Quét mã':'扫码'} · {counts[index]}/3</button>
      </div>
      {flag && <small role="alert">{meaning?'Máy không đọc được. Đổi hàng rồi quét lại nhé.':'无法识别，请换一件再扫码。'}</small>}
    </>}
    <Cart {...props}/>
  </div>;
}

function outfit(garment:string,color:string){
  const style=garment.includes('裤')?'pants':garment.includes('裙')?'skirt':'shirt';
  return '/game/seasons/'+style+'-'+fabrics[color]+'.png';
}
export function Mannequin({garment,color,size}:{garment:string;color:string;size:string}){
  const width=76+Math.max(0,sizes.indexOf(size))*8;
  return <Image src={outfit(garment,color)} width={width} height={width} alt={color+garment+' '+size} unoptimized/>;
}
export function apparel(key:string){
  return !!fabrics[key.slice(0,2)] && sizes.includes(key.split(' ')[1]);
}
export function FittingRoom(props:Counter){
  const {lines,counts,update,meaning}=props;
  const [color,tint]=useState(lines[0].key.slice(0,2));
  const [size,fit]=useState('');
  const colors=[...new Set(lines.map(l=>l.key.slice(0,2)))];
  const garment=lines[0].key.slice(2).split(' ')[0];
  const index=lines.findIndex(l=>l.key===color+garment+' '+size);
  return <div className={s.game}>
    <div className={s.display}>
      <Mannequin garment={garment} color={color} size={size}/>
      <div><b>{meaning?'Phòng thử đồ':'试衣间'}</b>
        <small>{meaning?'Chọn màu và cỡ rồi gói từng chiếc. Chạm món đã gói để bớt.':'先选颜色和尺码，再逐件打包。点已打包的衣服可撤销。'}</small>
        {index>=0 && <strong><Term {...props} value={lines[index].label}/> · ¥{lines[index].price}</strong>}
      </div>
    </div>
    <div className={s.goods}>{colors.map(c=><button type="button" key={c} aria-pressed={color===c}
      onClick={()=>{tint(c);fit('')}}><Image width={48} height={48} alt="" src={outfit(garment,c)} unoptimized/>
      <Term {...props} value={c+'|'+({白色:'Trắng',蓝色:'Xanh dương',红色:'Đỏ',黑色:'Đen',绿色:'Xanh lá',黄色:'Vàng'} as Record<string,string>)[c]}/>
    </button>)}</div>
    <div className={s.sizes}>{sizes.map(v=><button key={v} type="button" disabled={!lines.some(l=>l.key===color+garment+' '+v)}
      aria-pressed={size===v} onClick={()=>fit(v)}>{v}</button>)}</div>
    <button type="button" className={s.active} disabled={index<0||counts[index]>=3} onClick={()=>update(index,counts[index]+1)}>
      {meaning?'Gói một chiếc':'打包一件'} {index>=0 && '· '+counts[index]+'/3'}
    </button>
    <Cart {...props}/>
  </div>;
}
