import { useCityLayout } from './CityMapProvider';
import { appliances } from './household';
import type { Game } from '../life/model';

// Each entry is the top left of a 120 × 144 cell in house coordinates.
const decorPositions = {
  1: [[534, 467], [642, 557], [195, 754]],
  2: [[496, 28], [330, 128], [593, 261]],
} as const;

// Decorative objects use the same 1536 × 1024 space as the house. Leave all floor hit targets intact.
export function Furnishings({ g }: { g: Game }) {
  const layout = useCityLayout();
  const worn = g.dodoLife?.worn ?? [];
  return <svg aria-hidden viewBox="0 0 1536 1024" style={{ position: 'absolute', inset: 0, width: '100%', pointerEvents: 'none' }}
    stroke="#67331a" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
    {g.dodoSeasons?.decor.slice(0,3).map((room,i)=>{
      if(room!==1 && room!==2)return null;
      const [baseX,y]=decorPositions[room][i];
      const x=room===1 && i===0 && worn.includes('chair') ? 522 : baseX;
      return <svg key={i} x={x} y={y} width="120" height="144" viewBox={i*120+' 0 120 144'} overflow="hidden">
        <image width="360" height="144" href="/game/seasons/furnishings.png" style={{imageRendering:'pixelated'}}/>
      </svg>;
    })}
    {appliances.filter(item => worn.includes(item.key)).map(item =>
      <g key={item.key} transform={'translate(' +
        (item.key==='vacuum' && g.dodoSeasons?.decor[2]===1 ? 356 : item.x) + ',' + item.y + ')'}>
        <rect x="-41" y="-45" width="82" height="72" rx="12" fill="#ffedcc" />
        <text fontSize="32" textAnchor="middle" stroke="none" y="-7">{item.icon}</text>
        <text fontSize="18" textAnchor="middle" stroke="none" fill="#59331f" y="16">{item.term.split('|')[0]}</text>
      </g>)}
    {worn.includes('chair') && <g transform="translate(595,537)">
      <ellipse cx="45" cy="119" rx="51" ry="11" fill="#662700" opacity=".24" stroke="none" />
      <path d="M8 120L6 3Q40 -6 76 3L79 120M20 0V60M40 0V60M61 0V60" fill="#c07836" strokeWidth="8"/>
      <path d="M8 120L6 3Q40 -6 76 3L79 120M20 0V60M40 0V60M61 0V60" fill="none" stroke="#e8a756" strokeWidth="3"/>
      <path d="M6 57H79L92 79V91H0V79Z" fill="#b95426"/>
      <path d="M8 57H77L90 77H1Z" fill="#ecb35a"/>
      <path d="M5 90V124H14L16 90M78 90L80 124H89V90" fill="#bb682f"/>
    </g>}
    {worn.includes('plant') && <g transform="translate(539,215)">
      <ellipse cy="28" rx="29" ry="7" fill="#6e2300" opacity=".3" />
      <path d="M-23 -5L-16 25Q0 35 16 25L23 -5Z" fill="#df7954"/>
      <path d="M-20 6H20M-18 16H18" stroke="#ffdfa0" />
      {[0, -42, 42, -78, 78].map(a => <g key={a} transform={'rotate(' + a + ')'}>
        <path d="M0 0Q-28 -20 0 -42Q22 -21 0 0" fill={a < 0 ? '#779a27' : '#47772a'} stroke="#374921"/>
        <path d="M0 -2V-31" stroke="#bbc949"/>
      </g>)}
    </g>}
    {worn.includes('lamp') && <g transform="translate(707,485)">
      <path d="M0 0V100" strokeWidth="4"/><path d="M-7 78V100M7 78V100" stroke="#cb4b20" strokeWidth="4"/>
      <rect x="-29" y="18" width="58" height="56" rx="23" fill="#e64116"/>
      <ellipse cy="46" rx="17" ry="28" fill="#ff8521" stroke="#af3e17"/>
      <path d="M-14 18H14M-14 74H14" stroke="#ffbc50" strokeWidth="6"/>
      <path d="M-8 46L0 35L8 46L0 57Z" fill="#ffea88" stroke="#e36d20"/>
    </g>}
    {worn.includes('photo') && <g transform="translate(58,47)">
      <rect width="115" height="51" rx="3" fill="#d5984a"/>
      <image x="6" y="6" width="103" height="39" preserveAspectRatio="xMidYMid slice" href={layout.image}/>
    </g>}
  </svg>;
}
