import { memo, useId } from 'react';
import type { Look } from './boutique';
import s from './Chibi.module.css';

const ink = '#402924', skin = '#ffdbb5', cream = '#fff2d6', gold = '#efb55f';
const hair = [
  ['#37211c','#4e3028','#744535','#995e42','#dc9b66'],
  ['#24202a','#352e39','#474150','#655e74','#a39bac'],
  ['#482621','#6b3027','#963e2e','#c56540','#edac71'],
  ['#372339','#543350','#784c75','#996991','#d6a0bd'],
];
// The white shirt is layered under the chestnut cardigan from Tiểu Tuyết's street outfit.
const tops = [
  ['#b86b39','#8d4428','#dc975c'], ['#6398b5','#385c80','#a5d6e0'],
  ['#e9908c','#b3515a','#ffccc0'], ['#cb4238','#932036','#ffce56'],
  ['#459b80','#246254','#9ecfab'], ['#a982bc','#694579','#f2daaa'],
  ['#f5bf4d','#c67b2d','#fff8e8'], ['#913e64','#59233d','#ffbb85'],
];
const bottoms = [['#39333d','#261f2d'],['#464359','#302e41'],['#e5989e','#a34356'],['#62ad86','#205952'],['#a6424e','#672337']];
const shoes = ['#372836',cream,'#9f573a','#cd3945'];
const pair = [-1, 1];

function Flower({x, y, size=1}: {x:number; y:number; size?:number}) {
  return <g transform={`translate(${x} ${y}) scale(${size})`} stroke="#7d2b40" strokeWidth="1.2">
    {[0,72,144,216,288].map(r=><ellipse key={r} transform={`rotate(${r})`} cy="-3.6" rx="3.1" ry="4" fill="#ff6270"/>)}
    <circle r="3.1" fill={gold}/><circle cx="-.7" cy="-1" r="1.2" fill="#fffad7" stroke="none"/>
  </g>;
}

function Buns({id,side}:{id:number;side:boolean}) {
  const [line,dark,mid,light,glow] = hair[id];
  if (id !== 2) return null;
  return <g stroke={line}>
    {(side ? [-1] : pair).map(sign=><g key={sign} transform={`translate(${sign * (side ? 23 : 24)} 13) scale(${sign*.74} .75)`}>
      <g className={s.bun}>
        <path d="M-10 2C-16-10-3-18 8-14C21-10 18 7 9 11L-3 13Z" fill={mid}/>
        <path d="M-7-6Q5-16 11-5Q7-8 3-6L5-9Q0-6-7-6" fill={glow} stroke="none"/>
        <path d="M12-6Q16 3 5 6L-5 2L-1 12Q16 11 12-6" fill={dark} stroke="none"/>
        <path d="M-2-12Q11-11 10 0Q8-6 1-7" fill={light} stroke="none"/>
        <path d="M-3 5Q7 2 12 11L7 12L10 21L4 17L1 22Z" fill="#ea364b" strokeWidth="1.5"/>
        <circle cx="4" cy="9" r="3" fill={gold} strokeWidth="1.2"/>
      </g>
    </g>)}
  </g>;
}

function LongHair({id,side,back}:{id:number;side:boolean;back:boolean}) {
  if (id !== 0 && id !== 3) return null;
  const [line,dark,mid,light,glow] = hair[id];
  if (id===0) {
    const origin = side ? -26 : back ? 0 : -18;
    return <g transform={`translate(${origin} 50)`} stroke={line} strokeWidth="2.4">
      <g className={s.tail}>
        <path d="M-4 0C-18 9-19 27-9 31L-11 27Q-3 39 5 31Q14 27 11 16Q10 9 4 0Z" fill={dark}/>
        <path d="M-3 4Q-13 14-9 24Q-8 16-4 15Q-7 26 1 30Q-2 26 1 19Q4 14 1 7Q7 13 6 23Q13 12 3 4" fill={mid} stroke="none"/>
        <path d="M-4 9Q-9 12-9 17M1 9Q3 13 1 17" fill="none" stroke={light}/>
        <path d="M-6 2Q0-1 6 2" fill="none" stroke={cream} strokeWidth="4"/>
      </g>
    </g>;
  }
  return <g transform={side ? 'translate(-13 0) rotate(7 0 35) scale(.66 1)' : undefined}>
    <g className={s.locks} stroke={line}>
        <path d="M-18 29Q-32 43-26 59C-19 73-36 78-38 67C-44 82-28 90-16 82C-6 93 10 90 16 83C31 90 44 74 36 65C36 76 24 72 26 59Q34 43 15 30Z" fill={dark}/>
        {pair.map(k=><g key={k} transform={`scale(${k} 1)`} stroke="none">
          <path d="M25 47C14 57 29 69 17 75Q15 71 14 67Q10 84 28 82Q39 79 37 72Q34 77 28 75C19 70 29 63 25 47" fill={mid}/>
          <path d="M25 65Q18 80 34 77Q24 84 19 78L21 77Q19 70 25 65" fill={light}/>
          <path d="M25 78L31 78L27 80Z" fill={glow}/>
        </g>)}
    </g>
  </g>;
}

function Eye({x, flip=1, iris}:{x:number;flip?:number;iris:string}) {
  return <g transform={`translate(${x} 42) scale(${flip*.78} .86)`} stroke="none">
    <g className={s.eye}>
      <ellipse cy=".6" rx="7.4" ry="7.9" fill="#fffdf8"/>
      <ellipse rx="6.45" ry="7.9" fill={iris}/>
      <ellipse cy="-1.2" rx="4.25" ry="5.4" fill="#321d37"/>
      <path d="M-4.8 3.3Q0 7.8 4.8 3.3Q3 7.3 0 7.1Q-3.4 7-4.8 3.3" fill="#fff5b7" opacity=".88"/>
      <path d="M-7-1C-7-9 2-12 7-6L9-7.3Q9-4.8 7-4.2L9-4.4Q8.8-2.6 6.6-2.5C4-8.8-4.4-8.6-7-1" fill="#43263b"/>
      <circle cx={-flip*2.45} cy="-4.1" r="2.65" fill="white"/>
      <circle cx={flip*3.5} cy=".6" r="1.3" fill="white"/>
      <circle cx={-flip*2.3} cy="3.3" r=".8" fill="#ffdb90"/>
    </g>
  </g>;
}

const eyes = ['#a16133','#69819b','#bd6436','#995c93'];
const bangs = [
  'M-30 44Q-34 14-9 10Q4 3 12 11Q30 13 30 41Q26 37 23 30Q19 26 16 20Q10 14 6 23Q1 34-14 37Q-22 37-28 48Z',
  'M-29 41Q-32 11-2 9Q29 8 29 40L23 37Q19 32 18 27Q16 31 18 35Q11 35 9 29Q9 34 5 36Q-3 37-6 35L-5 29Q-8 37-18 36L-17 31Q-21 38-29 41Z',
  'M-29 39Q-33 11-1 9Q29 8 29 39Q18 39 11 29L13 34Q5 34 0 24Q-2 32-13 35Q-10 33-10 29Q-16 37-29 39Z',
  'M-28 43Q-33 12-1 9Q29 9 28 41Q19 38 14 26L15 32Q10 29 9 25Q0 38-17 36Q-12 34-9 30Q-16 36-24 37Z',
];

function Head({id,side,back,acc}:{id:number;side:boolean;back:boolean;acc:number}) {
  const [line,dark,mid,light,glow] = hair[id];
  const uid = useId().replace(/:/g,'');
  const paint = (key:string) => `url(#${uid}${key})`;
  return <g className={s.head} stroke={line} strokeWidth="2.35">
    <defs>
      <linearGradient id={uid+'cap'} x2="0" y2="1">
        <stop stopColor={light}/><stop offset=".55" stopColor={mid}/><stop offset="1" stopColor={dark}/>
      </linearGradient>
      <linearGradient id={uid+'iris'} x2="0" y2="1">
        <stop offset=".28" stopColor="#321d37"/><stop offset=".68" stopColor={dark}/><stop offset="1" stopColor={eyes[id]}/>
      </linearGradient>
      <radialGradient id={uid+'peach'} cx=".5" cy=".66" r=".66">
        <stop stopColor="#fff4db"/><stop offset=".65" stopColor="#ffe6d1"/><stop offset="1" stopColor="#ffb5a4"/>
      </radialGradient>
      <radialGradient id={uid+'blush'}>
        <stop stopColor="#ff8591"/><stop offset="1" stopColor="#ff94a6" stopOpacity="0"/>
      </radialGradient>
    </defs>
    <Buns id={id} side={side}/>
    <path fill={paint('cap')} d={side
      ? 'M-32 45C-37 22-23 7-5 6Q-7 4-11 4Q-4 0 3 6C25 7 35 21 31 41Q26 62 1 64Q-25 64-30 55L-33 57Q-31 51-32 45Z'
      : 'M-32 45C-37 22-23 7-5 6Q-7 4-11 4Q-4 0 3 6C25 7 37 24 32 46Q31 54 33 56L29 55Q26 64 0 64Q-25 64-30 55L-33 57Q-31 51-32 45Z'}/>
    {!back && <>
      <g transform={side ? 'translate(8 0) scale(.89 1)' : undefined}>
        <path fill={paint('peach')} d={side
          ? 'M-21 30Q-28 60 0 64C20 65 31 59 27 47L25 25L-12 21Z'
          : 'M-26 32C-26 48-23 55-14 60Q0 68 14 60C23 55 26 48 26 32Q4 5-26 32Z'}/>
        <path d="M-24 35Q-14 41-2 35Q9 38 14 31Q19 36 24 37L22 26L-18 23Z" stroke="none" fill="#eb977d" opacity=".34"/>
        {(side ? [1] : pair).map(k=><g key={k} transform={`scale(${k} 1)`}>
          <path d="M8 32Q13 28 18 31" fill="none" stroke={dark} strokeWidth="2"/>
          <g transform={`translate(${side?9:17} 50)`} stroke="none">
            <ellipse rx="8.2" ry="4.8" fill={paint('blush')}/>
            <path d="M-2.6.9l.8-1.7M0 1l.8-1.7M2.6.7l.65-1.3" stroke="#ffecdb" strokeWidth=".95"/>
          </g>
        </g>)}
        {side ? <Eye x={15} iris={paint('iris')}/> : <><Eye x={-12.7} flip={-1} iris={paint('iris')}/><Eye x={12.7} iris={paint('iris')}/></>}
        <g stroke="#813e35" strokeWidth="1.85">
          <path d={side?'M19 53q3 2 6 0':'M-5 52.5Q0 57 5 52.5'} fill="none"/>
          {!side && <g className={s.smile}>
            <path d="M-5 53Q0 55 5 53C3 61-3 61-4 54Z" fill="#98394f"/>
            <ellipse cy="57.3" rx="2.2" ry="1.25" stroke="none" fill="#ff999b"/>
          </g>}
        </g>
        {acc===1 && <g fill="none" stroke="#553047" strokeWidth="1.5">
          {side ? <><circle cx="15" cy="42" r="9"/><path d="M6 41L-17 41"/></> :
            <><circle cx="-12.7" cy="42" r="10"/><circle cx="12.7" cy="42" r="10"/><path d="M-2.7 41h5.4M23 41h4M-23 41h-4"/></>}
        </g>}
      </g>
      {side ? <>
        <path fill={paint('cap')} strokeWidth="1.4" d="M-30 37Q-28 10 3 9Q29 11 31 36Q26 36 21 30L23 36Q15 34 10 27Q9 37-2 45L-2 39L-8 55L-13 51L-22 57Q-30 51-30 37Z"/>
        <path fill={dark} stroke="none" d="M-31 32Q-25 47-11 34L-18 44L-6 38Q-12 55-26 53"/>
        <path d="M-5 51C-14 54-16 41-9 41Q-5 41-5 45" fill={skin} strokeWidth="1.4"/>
        <circle cx="-8" cy="52" r="1.8" fill={gold} strokeWidth="1"/>
      </> : <>
        {pair.map(k=><g key={k} transform={`scale(${k} 1)`}>
          <path fill={skin} d="M26 43C34 38 35 53 26 52" strokeWidth="1.4"/>
          <path d={id===1 ? 'M25 26Q35 44 31 57Q27 62 22 62L25 53L22 55Q26 44 21 30' :
            'M26 24Q31 46 24 53Q23 43 21 36L18 28'} fill={mid} strokeWidth="1.35"/>
          <circle cx="28" cy="53" r="1.65" fill={cream} strokeWidth=".9"/>
        </g>)}
        <path d={bangs[id]} fill={paint('cap')} strokeWidth="1.4"/>
        <path d="M-27 38Q-26 47-25 48M24 35Q26 38 25 42" fill="none" stroke={light} strokeWidth="1.1"/>
      </>}
    </>}
    <path d="M-31 34C-31 15-15 7 1 7C19 7 31 18 31 35C26 19 16 16 8 15Q12 18 12 22Q3 16-6 20L-2 16Q-22 16-31 34Z" fill={light} stroke="none"/>
    <path d="M-26 23Q-19 12-6 13L-10 17L-12 16L-17 20L-18 18ZM12 14Q23 16 26 26L20 22L21 21Z" fill={glow} opacity=".85" stroke="none"/>
    <path d="M-22 23L-19 21M-15 18L-13 17" stroke="#fff1d0" opacity=".82" strokeWidth="1.6"/>
    <path d="M-29 27Q-22 10-5 10" stroke={glow} strokeWidth="1.1" fill="none"/>
    {back && <>
      <path fill={dark} opacity=".8" stroke="none" d="M-30 40Q-26 53-13 54L-16 47Q-7 59 11 53L8 57Q24 54 30 40Q26 63 0 62Q-25 62-30 40Z"/>
      {pair.map(sign => <g key={sign} transform={`scale(${sign} 1)`} fill="none" strokeWidth="1.1">
        <path d="M29 32Q29 44 23 48M19 51L21 49" stroke={light}/>
        <path d="M23 29Q24 44 13 50M17 41Q14 50 6 53" stroke={dark} opacity=".65"/>
      </g>)}
      {id===0 && <>
        <path d="M-30 35Q-23 49 0 49Q23 48 30 35Q24 54 0 55Q-24 54-30 35" fill={mid} strokeWidth="1.3"/>
        <path fill="#f7637f" d="M0 49Q-15 39-11 55L-4 53L-8 62L-2 60L0 53L4 62L8 60L4 53L11 55Q15 39 0 49Z"/>
        <Flower x={0} y={51} size={.65}/>
      </>}
    </>}
    {id===2 && (side?[-1]:pair).map(sign => <g key={sign} transform={`translate(${sign*(side?25:29)} 26) rotate(${sign*22})`}>
      <path fill="#f03751" strokeWidth="1.2" d="M0 0Q-10-10-6 2L-1 2L-5 9L0 7L2 10L3 3Q12 5 6-5Z"/>
      <circle r="2.35" fill={gold} strokeWidth="1.1"/>
    </g>)}
    {id===0 && !back && <><Flower x={side?1:23} y={27} size={1.12}/><Flower x={side?-7:16} y={20} size={.61}/></>}
    {id===1 && !back && <path d={side?'M-8 27l6 5M-4 25l6 5':'M-25 26l6-4M-22 30l6-4'} stroke={gold} strokeWidth="2.7"/>}
    {id===3 && <g transform={`translate(${side?-12:back?-21:22} 24) rotate(12)`} fill={gold} strokeWidth="1.4">
      <path d="M0-8L2-2L8-1L4 3L5 8L0 5L-6 8L-4 2L-8-2L-2-3Z"/><circle r="2.4" fill={cream} stroke="none"/>
    </g>}
    {acc===2 && <g fill="#f6c566"><path d="M-25 21Q-23 2 1 3Q24 2 26 21Z"/><path fill="#ec6851" d="M-25 15Q0 11 25 15L27 22H-27Z"/><ellipse cy="22" rx="39" ry="6"/></g>}
  </g>;
}

// All joints are measured in the same 120-unit cell as the street sprite.
// Knees and elbows have their own pivots so the cuffs follow the moving limbs.
function Leg({look,side,back,near}:{look:Look;side:boolean;back:boolean;near:boolean}) {
  const [,bottom,shoe] = look;
  const [base,shadow] = bottoms[bottom];
  const pant = bottom < 2;
  return <g transform={`translate(${side ? near ? -1 : 1 : near ? 5.8 : -5.8} 67)`}>
    <g className={s.leg} data-far={!near}>
      <path d="M-5.6-4H5.6L5.3 17A5.3 5.3 0 0 1-5.3 17Z" fill={pant?base:skin}/>
      {pant && <g stroke="none">
        <path d="M-4.6-1L-2 7L-2 17H-4.5Z" fill={shadow}/>
        <path d="M3 5L3.6 15" stroke="#f1d9ca" opacity=".25" strokeWidth="1"/>
      </g>}
      <g transform="translate(0 17)">
        <g className={s.shin}>
          <g transform="translate(0 19)">
            <g className={s.foot}>
              <path fill={shoes[shoe]} d={side?'M-5-4H4L6-1Q13 0 11 6H-5Q-7 4-5-4Z':'M-4-4H4Q8 2 5 6Q0 8-5 6Q-8 2-4-4Z'}/>
              <path d={side?'M-5 4H11':'M-5 4Q0 5.5 5 4'} stroke={shoe===1?'#ad7050':'#efc394'} strokeWidth="2"/>
              {!back && <path d={side?'M3 1L5-1':'M-2.5 0H2.5'} stroke={shoe===1?'#917963':'#ffdda7'} strokeWidth="1.3"/>}
            </g>
          </g>
          {pant ? <>
            <path d="M-5.3-2L-5.9 16Q0 18 5.9 16L5.3-2" fill={base}/>
            <path d="M-4.5-2L-2-2L-2 10L3 14L-5 15Z" fill={shadow} stroke="none"/>
            <path d="M-4.6 14Q0 15.5 4.6 14M3.6-2L3.7 10" fill="none" stroke="#f1d9ca" opacity=".25" strokeWidth="1"/>
          </> : <>
            <path d="M-5-2L-3.6 17H3.6L5-2" fill={skin}/>
            <path d="M-4.6 7Q0 8 4.6 7L4 17H-4Z" fill={cream}/>
            <path d="M-4 9H4" stroke={shadow} strokeWidth="1"/>
          </>}
        </g>
      </g>
    </g>
  </g>;
}

function Arm({top,near,side}:{top:number;near:boolean;side:boolean}) {
  const [base,shadow,trim] = tops[top];
  return <g transform={`translate(${side?0:near?11.5:-11.5} 47)`}>
    <g className={s.arm} data-far={!near}>
      <path d="M-5 2Q-5-4 0-4Q5-4 5 2L4.7 13A4.7 4.7 0 0 1-4.7 13Z" fill={base}/>
      <path d="M-4 1L-2 4V13H-4Z" fill={shadow} stroke="none"/>
      <path d="M-1 2V11M2 1V11" fill="none" stroke={trim} strokeWidth=".9" opacity=".7"/>
      <g transform="translate(0 13)">
        <g className={s.forearm}>
          <path d="M-3.7 10Q-5 16-2 18Q2 20 3 16Q6 14 3 10Z" fill={skin}/>
          <path d="M-4.7-2L-5 11Q0 13 5 11L4.7-2" fill={base}/>
          <path d="M-4-2H-2V6L4 8V11H-4Z" fill={shadow} stroke="none"/>
          <path d="M-4 8Q0 9 4 8M-1-2V5M2-2V6" fill="none" stroke={trim} strokeWidth=".9" opacity=".7"/>
        </g>
      </g>
    </g>
  </g>;
}

function Outfit({look,side,back}:{look:Look;side:boolean;back:boolean}) {
  const [top,bottom,,acc] = look;
  const [base,shadow,trim] = tops[top];
  const [skirt,hem] = bottoms[bottom];
  const cardigan = top < 3 || top === 4;
  return <g transform={side?'scale(.76 1)':undefined}>
    <path d="M-5 35H5L6 45H-6Z" fill={skin}/>
    <path fill={bottom<2?hem:skirt} d={bottom<2?'M-10 59H10L11 68H-11Z':'M-10 60H10L16 79Q0 84-16 79Z'}/>
    {bottom>=2 && <>
      <path d="M-12 78L-8 67L-9 79M-3 79L0 66L2 79M8 79L7 68L12 78" fill={hem} stroke="none"/>
      <path d="M-15 77Q0 81 15 77" stroke={trim} fill="none" strokeWidth="1.6"/>
    </>}
    <path fill={base} d="M-5 41Q-14 43-12 50L-11 58L-12 70Q0 73 12 70L11 58L12 50Q14 43 5 41Z"/>
    <path fill={shadow} stroke="none" d="M-11 47L-8 56L-9 63Q1 68 10 63L11 70Q0 72-11 70L-10 58Z"/>
    <path fill="none" d="M-11 67Q0 69 11 67M-9 47V62M9 47V62" opacity=".8" stroke={trim} strokeWidth=".9"/>
    {!back && <g transform={side?'translate(8 0) scale(.5 1)':undefined}>
      {cardigan && <>
        <path d="M-6 42Q-3 53-5 71H5Q3 53 6 42Z" fill={hem} strokeWidth="1.2"/>
        <path d="M-6 42Q-3 52-4.5 62Q0 63 4.5 62Q3 52 6 42Z" fill={top===0?cream:'#fff5df'} strokeWidth="1.2"/>
        <path d="M-7 42Q-5 51-6 70M7 42Q5 51 6 70" fill="none" stroke={shadow} strokeWidth="1"/>
        <path d="M-4 64H4" stroke={skirt} strokeWidth="1.8"/>
      </>}
      <path d="M-4 39V42L-6 43Q0 49 6 43L4 42V39" fill={skin} strokeWidth="1.3"/>
      <path d="M-3 39H3V41Q0 43-3 41Z" fill="#db9471" stroke="none"/>
      {top!==5 && [51,58,65].map(y=><circle key={y} cx={cardigan?-7.4:0} cy={y} r="1.2" fill={gold} strokeWidth=".9"/>)}
      {(top===7||top===2) && <Flower x={8} y={51} size={.49}/>}
      {top===5 && <path d="M-11 54H11M-11 58H11" stroke={trim}/>}
    </g>}
    {acc===3 && <path d="M-12 40Q0 44 12 40L12 47L5 48L8 62L2 64L-1 48L-12 47Z" fill="#cd3945"/>}
    {acc===4 && <>
      <path d={back?'M10 42L-11 66':'M-10 42L11 66'} stroke="#703c2b" strokeWidth="3"/>
      <g transform={`translate(${back?-11:11} 66)`}>
        <rect x="-6" y="-5" width="13" height="11" rx="3" fill="#c47d41"/>
        <path d="M-5-2Q0 3 6-2" fill="none" strokeWidth="1.4"/><circle r="1.8" fill={gold} strokeWidth="1"/>
      </g>
    </>}
  </g>;
}

type Props = { styleId:number; look:Look; view:number; walking:boolean; greeting?:boolean; still?:boolean };
export const Chibi = memo(function Chibi({styleId,look,view,walking,greeting,still}:Props) {
  const side = view === 1 || view === 3, back = view === 2;
  const locks = <g transform="translate(0 4) scale(.59 .67)"><LongHair id={styleId} side={side} back={back}/></g>;
  const arm = (near:boolean) => <Arm top={look[0]} near={near} side={side}/>;
  const waving = greeting && view===0 && !walking && !still;
  return <svg aria-hidden="true" viewBox="0 0 120 120" className={s.figure} data-style={styleId}
    data-view={view} data-side={side} data-motion={still?'still':walking?'walk':greeting && view===0?'hello':'idle'}
    stroke={ink} strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
    <g transform={view===3?'translate(60 0) scale(-1 1)':'translate(60 0)'}>
      <Leg look={look} side={side} back={back} near={false}/>
      <Leg look={look} side={side} back={back} near/>
      <g className={s.body}>
        {!back && locks}
        {arm(false)}
        {!side && !waving && arm(true)}
        <Outfit look={look} side={side} back={back}/>
        {side && arm(true)}
        {back && locks}
        <g transform="translate(0 3) scale(.59 .56)">
          <Head id={styleId} side={side} back={back} acc={look[3]}/>
        </g>
        {waving && arm(true)}
      </g>
    </g>
  </svg>;
});
