'use client';

import { useEffect, useState } from 'react';
import type { Look } from './boutique';

// The Blender render packs three blocks of 18 layers, each with four views.
function layers(rows:number[],view:number,width:number|string){
  return <span aria-hidden style={{display:'block',position:'relative',width,aspectRatio:'3 / 4',margin:'auto',pointerEvents:'none'}}>
    {rows.map(row=><i key={row} style={{position:'absolute',inset:0,backgroundImage:'url(/game/boutique/looks.webp)',
      backgroundSize:'1200% 1800%',backgroundPosition:((Math.floor(row/18)*4+view)*100/11)+'% '+(row%18*100/17)+'%'}}/>)}
  </span>;
}
export function Doll({look,styleId=0,mood=0,view=0,walking=false,width='100%'}:{
  look:Look;styleId?:number;mood?:number;view?:number;walking?:boolean;width?:number|string;
}){
  const [step,setStep]=useState(0);
  useEffect(()=>{
    if(!walking)return;
    const id=window.setInterval(()=>setStep(s=>s===1?2:1),155);
    return ()=>window.clearInterval(id);
  },[walking]);
  const frame=walking?step:0;
  const [top,bottom,shoes,acc]=look;
  const extra=acc?[46+acc]:[];
  const behind=view===2&&acc!==2;
  return layers([...(behind?extra:[]),35+shoes+frame*4,20+bottom+frame*5,12+top,styleId*3+mood,...(behind?[]:extra)],view,width);
}
export function CatLook({item,width=64,view=0}:{item:number;width?:number;view?:number}){
  return layers(item?[51,51+item]:[51],view,width);
}
