import { useState } from 'react';
import type { Scene } from './adventures';
import s from './Phone.module.css';

function Cat({ index }: { index: number }) {
  const coat = index === 1 ? '#efa34c' : '#fffaf0';
  return <svg viewBox="0 0 108 110" aria-hidden stroke="#633b28" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
    <rect width="108" height="110" fill="#cce6e0" stroke="none"/>
    <path d="M0 50Q16 9 46 45Q84 -6 108 38V100H0" fill="#67965e" stroke="none"/>
    <path d="M0 81Q56 57 108 85V110H0" stroke="none" fill="#a5bf5a"/>
    {index === 2 ? <g fill="#e9ac59">
      <path d="M72 51C72 13 103 13 103 51" fill="none" strokeWidth="5"/>
      <path d="M67 49H107L102 78H72Z"/>
      <path d="M69 55H106M71 65H104M79 51L81 76M90 51V76M100 51L98 76" fill="none"/>
    </g> : <g fill="#cb8955">
      <path d="M4 17H14V89H4ZM94 17H104V89H94Z"/>
      <rect x="1" y="7" width="106" height="15" rx="3"/>
      <path d="M6 12H102" stroke="#ffd09a"/>
    </g>}
    <ellipse cx="52" cy="94" rx="33" ry="6" fill="#4e4a20" opacity=".35" stroke="none"/>
    <path d="M63 84Q88 100 88 70" strokeWidth="12" fill="none"/>
    <path d="M63 84Q88 100 88 70" strokeWidth="7" stroke={coat} fill="none"/>
    <ellipse cx="56" cy="78" rx="20" ry="17" fill={coat}/>
    <path d="M28 56L29 32L42 42Q51 39 60 42L74 32L73 56Q77 73 51 73Q23 73 28 56Z" fill={coat}/>
    <path d="M40 56V59M60 56V59M48 62L51 64L54 62M36 62L22 60M36 65L22 68M66 62L81 60M66 65L81 68" fill="none"/>
    <path d="M42 73H62" stroke="#c94539" strokeWidth="4"/>
    <circle cx="52" cy="77" r="3" fill="#ffd363"/>
    <path d="M40 90Q44 84 50 90Q54 84 62 90V95H40Z" fill={coat}/>
  </svg>;
}

type PuzzleProps = { scene: Scene; indices: number[]; solve: (value: string) => void };

export function StreetPuzzle({ scene, indices, solve }: PuzzleProps) {
  const [digits, setDigits] = useState('');
  const [milk, setMilk] = useState(0);
  const [coffee, setCoffee] = useState(0);
  if (scene.puzzle === 'cats') return <div className={s.cats}>
    {indices.map(i => <button data-choice type="button" key={i} onClick={() => solve(String(i))} aria-label={scene.answers[i]}>
      <Cat index={i}/><small>{['白猫','黄猫','白猫'][i]} · {i === 2 ? '篮子旁边' : '桌子下面'}</small>
    </button>)}
  </div>;
  if (scene.puzzle === 'lock') return <>
    <div className={s.lock} aria-live="polite" aria-label="Mã mở rương">{digits.padEnd(3, '·')}</div>
    <div className={s.keys}>
      {[1,2,3,4,5,6,7,8,9,0].map(n => <button data-choice key={n} type="button" disabled={digits.length === 3}
        onClick={() => setDigits(digits + n)}>{n}</button>)}
      <button data-game-undo type="button" onClick={() => setDigits(digits.slice(0,-1))}>Xóa</button>
      <button data-game-submit type="button" className={s.main} disabled={digits.length !== 3}
        onClick={() => { solve(digits); setDigits(''); }}>Mở</button>
    </div>
  </>;
  const full = milk + coffee === 3;
  return <>
    <div className={s.cup} aria-label={'Sữa ' + milk + ' phần, cà phê ' + coffee + ' phần'}>
      <i style={{height: coffee * 100 / 3 + '%', background:'#78422a'}}/>
      <i style={{height: milk * 100 / 3 + '%', background:'#ffe2a7'}}/>
    </div>
    <div className={s.controls}>
      <button data-choice type="button" disabled={full} onClick={() => setCoffee(coffee + 1)}>咖啡 +1 · {coffee}</button>
      <button data-choice type="button" disabled={full} onClick={() => setMilk(milk + 1)}>牛奶 +1 · {milk}</button>
    </div>
    <div className={s.controls}>
      <button data-game-undo type="button" onClick={() => {setMilk(0);setCoffee(0);}}>Pha lại</button>
      <button data-game-submit type="button" className={s.main} disabled={!full} onClick={() => solve(String(milk))}>Nếm thử</button>
    </div>
  </>;
}
