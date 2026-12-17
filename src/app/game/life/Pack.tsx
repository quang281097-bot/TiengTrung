import { type ReactNode } from 'react';
import css from './Campaign.module.css';

// Small illustrated objects missing from the original kitchen and grocery sprite sheets.
const aqua = '#80cfc0',
  cream = '#fff3cd',
  red = '#e26b50',
  gold = '#f7bd55',
  blue = '#91c6e1';
function bottle(color: string, label: string) {
  return (
    <>
      <path fill={color} d="M18 11h12v6l6 6v18H12V23l6-6Z" />
      <path fill={red} d="M17 6h14v6H17Z" />
      <rect fill={cream} x="12" y="24" width="24" height="12" />
      <text x="24" y="34" stroke="none" fill="#573a29" fontSize="11" textAnchor="middle">
        {label}
      </text>
    </>
  );
}
function bag(color: string, mark: string) {
  return (
    <>
      <path fill={color} d="M8 6h32l-3 7 3 29H8l3-29Z" />
      <path d="M10 13h28M10 37h28" />
      <circle cx="24" cy="25" r="10" fill={cream} />
      <text x="24" y="30" stroke="none" fill="#553522" fontSize="13" textAnchor="middle">
        {mark}
      </text>
    </>
  );
}
function cake(color: string) {
  return (
    <>
      <ellipse cx="24" cy="39" rx="21" ry="5" fill={aqua} />
      <path fill={color} d="m6 22 23-10 13 8v16L6 39Z" />
      <path fill={cream} d="m6 22 23-10 13 8-36 4ZM6 29l36-3v4L6 33Z" />
      <circle cx="29" cy="13" r="6" fill={red} />
      <path d="m29 8 4-4" />
    </>
  );
}
function glass(color: string, garnish?: ReactNode) {
  return (
    <>
      <path fill={color} d="M10 14h28l-5 29H15Z" />
      <path d="M11 20h26M24 13l4-9h10" />
      <path fill={cream} d="M8 11h32v5H8Z" />
      <path d="m15 23 2 13" stroke="white" opacity=".8" />
      {garnish}
    </>
  );
}
const art: Record<string, ReactNode> = {
  樱桃: (
    <>
      <path d="M13 29Q24 16 25 5q0 10 10 23" />
      <path fill="#7fb747" d="M25 6q13-6 17 8-13 2-17-8Z" />
      <circle cx="14" cy="32" r="10" fill="#ea4854" />
      <circle cx="34" cy="30" r="10" fill="#c72e4c" />
      <path stroke="#ffb8a2" d="M9 31q0-3 4-4m16 2q0-3 4-4" />
    </>
  ),
  猕猴桃: (
    <g transform="rotate(25 24 24)">
      <ellipse cx="24" cy="24" rx="18" ry="21" fill="#ab7745" />
      <ellipse cx="24" cy="23" rx="15" ry="18" fill="#acdb55" stroke="none" />
      <ellipse cx="24" cy="23" rx="9" ry="11" strokeDasharray="1 5" strokeWidth="3" />
      <ellipse cx="24" cy="23" rx="5" ry="7" fill={cream} stroke="none" />
    </g>
  ),
  蓝莓: (
    <>
      <path fill="#81b365" d="M25 17Q21 2 38 3q-1 13-13 14Z" />
      {[[13, 19], [25, 14], [35, 21], [21, 24]].map(([x, y]) => (
        <g key={x} transform={'translate(' + x + ' ' + y + ')'} stroke="#373562">
          <circle r="9" fill="#737ac2" />
          <path d="M-3-4l3 2 2-3" />
        </g>
      ))}
      <path fill={aqua} d="M4 24h40l-5 18H9Z" />
      <path d="M6 29h36m-27 4v5m9-5v5m9-5v5" />
    </>
  ),
  椰子: (
    <>
      <circle cx="19" cy="21" r="17" fill="#a76840" />
      <path d="M9 15l2-1m5-5h1m0 9h1M5 24l2 4m19-18 3 5" strokeWidth="3.5" />
      <path fill="#905339" d="M12 27q6 25 25 15 9-6 7-21Z" />
      <ellipse cx="28" cy="25" rx="16" ry="10" transform="rotate(-12 28 25)" fill="white" />
      <ellipse cx="28" cy="25" rx="10" ry="5" transform="rotate(-12 28 25)" stroke="none" fill="#c6e2e6" />
    </>
  ),
  牛油果: (
    <g transform="rotate(26 24 24)">
      <path fill="#56984c" d="M16 9q8-12 16 0l8 16C49 51-1 51 8 25Z" />
      <path fill="#d6ea7b" stroke="none" d="M19 12q5-9 10 0l8 15C43 44 5 44 11 27Z" />
      <circle cx="24" cy="29" r="8" fill="#b76333" />
      <path d="M20 28q0-2 3-3" stroke="#f8bc7a" />
    </g>
  ),
  石榴: (
    <>
      <path fill="#e9554c" d="M19 11 16 4l6 3 2-5 3 5 6-3-4 7C51 18 47 44 24 44S-3 18 19 11Z" />
      <path fill={cream} d="M19 32q0-14 15-14 10 0 10 11T31 43Q19 43 19 32Z" />
      <path stroke="#bd3045" strokeWidth="5" strokeDasharray="0.2 7" d="M26 27l12-2m-14 9 16-2m-11 6h8" />
      <path stroke="#ffb983" d="M10 25q0-4 5-7" />
    </>
  ),
  玉米: (
    <g transform="rotate(31 24 24)">
      <rect x="14" y="3" width="20" height="38" rx="10" fill="#ffdc54" />
      <path d="M20 7v26m7-27v26M15 13h18m-18 6h18m-18 6h18" stroke="#ee942a" strokeWidth="2" />
      <path fill="#73ab52" d="M22 44Q9 36 8 16l14 11q6-6 18-10-7 9-8 18l-6 9Z" />
      <path d="M22 27l3 9" />
    </g>
  ),
  茄子: (
    <>
      <path fill="#9056ba" d="M31 10q-8 2-10 11C18 27 3 23 4 35s29 10 35-16Z" />
      <path fill="#8dbf4a" d="M23 13q4-7 11-5l5-6 4 3-5 6q6 4 3 11l-7-6-5 3 1-6Z" />
      <path d="M10 33q2-3 7-3" stroke="#deabf0" />
    </>
  ),
  西兰花: (
    <>
      <path fill="#a8d37a" d="m17 42 2-12L9 20l5-4 9 8 9-11 6 5-10 13 2 11Z" />
      <path fill="#489759" d="M15 26C-1 30-2 8 14 12 17-1 35 1 34 13 49 9 49 31 33 25q-10 9-18 1Z" />
      <path d="M9 18q1-3 5-2m6-5q2-4 7-2m3 11q2-5 7-4" stroke="#a4d77b" />
    </>
  ),
  冰淇淋: (
    <>
      <path fill={gold} d="m11 20 13 25 13-25Z" />
      <path d="m18 27 9 9m3-9-9 9" strokeWidth="1.5" />
      <path fill="#ff99a8" d="M10 16C12-1 37 0 38 16q9 10-5 9-6 6-11 0-5 5-9 0-12 1-3-9Z" />
      <path d="M17 13q1-3 5-3" stroke={cream} />
    </>
  ),
  奶粉: (
    <>
      <rect x="9" y="7" width="30" height="36" rx="5" fill={cream} />
      <rect x="7" y="4" width="34" height="9" rx="3" fill={gold} />
      <path fill={blue} d="M10 30q8-7 16 0t12-4v12H10Z" />
      <path fill="white" d="M24 16q12 14 0 15-12-1 0-15Z" />
    </>
  ),
  饼干: (
    <>
      <path fill="#ffb869" d="M5 6h38l-3 6v24l3 6H5l3-6V12Z" />
      <path d="M9 12h30M9 36h30" />
      <circle cx="24" cy="24" r="12" fill="#ffe0a3" />
      <path strokeWidth="4" strokeDasharray=".1 7" d="M18 20h13m-15 7h16m-8 4h1" />
    </>
  ),
  吐司: (
    <>
      <path fill="#d5873a" d="M10 40V22C-7 1 54-1 40 20v17l-7 5Z" />
      <path fill={cream} d="M8 42V25C-9 5 51 5 34 25v17Z" />
      <path d="M11 20q8-8 18-1m-15 8h1m10 5h1" stroke="#edbb71" />
    </>
  ),
  螃蟹: (
    <g fill="#f77847">
      <path d="M13 25 5 16m30 9 8-9M13 31l-7 1-3 5m33-6 7 1 2 5M16 36l-7 5m23-5 7 5" />
      <path d="M5 7 4 16Q17 22 14 6l-5 6Zm38 0 1 9Q31 22 34 6l5 6Z" />
      <ellipse cx="24" cy="28" rx="16" ry="11" />
      <path strokeWidth="4" d="M18 23v1m12-1v1" />
      <path d="M20 30q4 4 8 0" />
    </g>
  ),
  鸡腿: (
    <>
      <path fill={cream} d="m24 30-10 9q1 9-7 4-8-8 2-9l10-10Z" />
      <path fill="#e28a39" d="M13 24q0-10 13-17C43-3 54 29 30 32l-7 2q-11 2-10-10Z" />
      <path stroke="#ffca72" strokeWidth="4" d="M21 19q4-7 10-8" />
    </>
  ),
  西瓜汁: glass('#fb6f72', <g><path fill="#83c761" d="M4 5h20Q14 27 4 5Z" /><path d="M10 7h8" /></g>),
  雨伞: (
    <>
      <path d="M24 3v35q-2 11-9 2" strokeWidth="4" />
      <path fill="#ec7362" d="M3 25C3 1 45 1 45 25q-6-6-12 0-9-5-18 0-6-6-12 0Z" />
      <path fill={gold} d="M15 25q0-12 9-18 9 6 9 18-9-5-18 0Z" />
    </>
  ),
  口罩: (
    <>
      <path d="M12 14C-2 6 1 35 12 33m24-19c14-8 11 21 0 19" />
      <path fill={blue} d="M9 12q15-5 30 0v22q-15 8-30 0Z" />
      <path stroke="white" d="M15 19h18m-18 6h18m-18 6h18" />
    </>
  ),
  芥末: (
    <g transform="rotate(20 24 24)">
      <path fill="#b4cf56" d="M11 4h26l-7 32H18Z" />
      <path fill={cream} d="M14 14h20l-3 13H17Z" />
      <path fill="#579754" d="M18 36h12v8H18Z" />
      <path d="M14 9h20m-13 9 6 5m0-5-6 5" />
    </g>
  ),
  草莓蛋糕: cake('#ff9c96'),
  巧克力蛋糕: cake('#a86042'),
  橙汁: glass('#ffad33', <circle fill="#f78332" cx="12" cy="13" r="8" />),
  柠檬茶: glass(
    '#c88349',
    <g>
      <circle fill="#ffea73" cx="34" cy="20" r="9" />
      <path strokeWidth="1.5" d="M34 12v16m-8-8h16m-14 6 12-12" />
    </g>,
  ),
  奶茶: glass('#dba168', <path d="M13 23q12 10 21 0" stroke={cream} strokeWidth="5" />),
  绿茶: glass('#a0c85f', <path fill="#5c9343" d="M22 13Q5 18 5 3q17-1 17 10Z" />),
  水果茶: glass(
    '#ffb285',
    <g>
      <circle cx="22" cy="28" r="5" fill={red} />
      <circle cx="31" cy="22" r="5" fill={gold} />
      <circle cx="26" cy="36" r="4" fill="#a8ca58" />
    </g>,
  ),
  矿泉水: bottle(blue, '水'),
  美式咖啡: glass('#78432d'),
  摩卡: glass('#976147', <path d="M13 24h22m-21 7h20" stroke={cream} />),
  卡布奇诺: glass('#c99861', <path d="M11 12q-1-9 7-6 5-8 11-1 8-2 9 7Z" fill={cream} />),
  热巧克力: glass('#854830', <rect x="13" y="7" width="12" height="9" rx="3" fill="#9f5534" />),
  牛奶: bottle(cream, '奶'),
  生抽: bottle('#935031', '酱'),
  水: bottle(blue, '水'),
  洗发水: bottle(aqua, '洗'),
  糖: bag('#ef928b', '糖'),
  调味料: bag(gold, '料'),
  饺子皮: bag(aqua, '饺'),
  牙膏: (
    <>
      <path fill={cream} d="M4 10h9l25 20-7 8L5 17Z" />
      <path fill={aqua} d="m12 22 6-8 14 11-6 8Z" />
      <path fill={red} d="m38 29 6 5-8 10-6-6Z" />
    </>
  ),
  牙刷: (
    <>
      <path fill={aqua} d="m6 39 33-33 4 4L10 43Z" />
      <path d="m37 7-5-4m2 7-5-4m2 7-5-4m2 7-5-4" />
    </>
  ),
  肥皂: (
    <>
      <rect x="5" y="15" width="37" height="24" fill="#eea8a0" rx="10" />
      <ellipse cx="23" cy="25" rx="10" ry="5" fill="#ffd7c4" />
      <circle cx="35" cy="10" r="6" fill={blue} />
    </>
  ),
  毛巾: (
    <>
      <path fill={gold} d="M10 7h29l-2 35H9Z" />
      <path d="M5 10h38M10 34h27M10 38h27" />
    </>
  ),
  镜子: (
    <>
      <rect x="20" y="27" width="7" height="17" rx="3" fill={gold} />
      <ellipse cx="24" cy="18" rx="15" ry="16" fill={blue} />
      <path stroke="#fff" d="m15 20 9-11m-6 16 11-13" />
    </>
  ),
  洗手池: (
    <>
      <path d="M27 22V9q0-5-6-5t-6 6" />
      <path fill={blue} d="M6 22h36l-6 12h-8v9h-8v-9h-8Z" />
    </>
  ),
  梳子: (
    <>
      <rect x="4" y="10" width="40" height="8" rx="4" fill={red} />
      <path d="M8 18v16m5-16v16m5-16v16m5-16v16m5-16v16m5-16v16m5-16v16" />
    </>
  ),
  五花肉: (
    <>
      <path fill={red} d="M4 17 33 8l11 8v17L15 42 4 33Z" />
      <path d="m5 18 10 8 28-9M15 26v15" />
      <path stroke={cream} strokeWidth="4" d="m7 26 8 7 26-8" />
    </>
  ),
  牛肉: (
    <>
      <path fill="#b64838" d="M4 26C4 6 27 5 40 17S35 39 19 40Q4 41 4 26Z" />
      <path d="M8 24q11-2 17-11m-9 23q3-8 16-11" stroke={cream} />
      <circle cx="31" cy="20" r="5" fill={cream} />
    </>
  ),
  肉馅: (
    <>
      <path fill="#ed9185" d="M6 24q0-10 8-10 6-12 15-4 12-2 13 14Z" />
      <path d="M12 21q0-7 6-3t6-3m7-1q6 0 4 5" />
      <path fill={aqua} d="M4 24h40l-9 16H13Z" />
    </>
  ),
  白菜: (
    <>
      <ellipse cx="24" cy="20" rx="13" ry="17" fill="#b5d26f" />
      <path fill="#78b776" d="M23 42Q2 20 7 14q10-4 17 14 9-18 17-14 4 12-14 28Z" />
      <path stroke={cream} d="M24 40 13 20m11 20 11-20" />
    </>
  ),
  蘑菇: (
    <>
      <path fill={cream} d="m20 21-5 21h18l-5-21Z" />
      <path fill="#be7651" d="M4 24C4-2 44-2 44 24Q24 32 4 24Z" />
    </>
  ),
  冰箱: (
    <>
      <rect fill={blue} x="10" y="3" width="28" height="42" rx="4" />
      <path d="M10 20h28m-22-9v4m0 10v7" />
    </>
  ),
  锅: (
    <>
      <path fill={aqua} d="M8 18h32v13q0 7-7 7H15q-7 0-7-7Z" />
      <path d="M3 21h5m32 0h5M5 16h38L30 9H18Zm16-7V6h6v3" />
    </>
  ),
  碗: <path fill={blue} d="M4 17h40q-2 16-13 18v4H17v-4Q6 33 4 17Z" />,
  盘子: (
    <g>
      <ellipse cx="24" cy="24" rx="21" ry="15" fill="#fff9e6" />
      <ellipse cx="24" cy="24" rx="15" ry="9" stroke="#528997" />
    </g>
  ),
  勺子: (
    <g>
      <path d="M7 42 29 20" strokeWidth="6" />
      <ellipse transform="rotate(37 33 15)" cx="33" cy="15" rx="9" ry="13" fill={blue} />
    </g>
  ),
  筷子: <path strokeWidth="4" d="M7 42 31 4M19 43 39 6" />,
  菜刀: (
    <>
      <path fill="#dce3dd" d="M4 10h26v23H4Z" />
      <path fill="#986048" d="M30 11h14v7H30Z" />
    </>
  ),
  菜板: (
    <>
      <rect fill="#db9d57" x="4" y="10" width="40" height="29" rx="6" />
      <path d="M11 17v14m6-9h18m-16 8h14" />
    </>
  ),
  炉灶: (
    <>
      <rect x="4" y="9" width="40" height="32" rx="5" fill={cream} />
      <circle cx="24" cy="23" r="11" fill="#7a6964" />
      <circle cx="24" cy="23" r="6" fill={red} />
    </>
  ),
  水槽: (
    <>
      <rect x="4" y="17" width="40" height="25" rx="6" fill={blue} />
      <path d="M26 18V8q0-6-8-3l-3 6m-4 20h26" />
    </>
  ),
  沙发: (
    <>
      <rect x="9" y="9" width="30" height="27" rx="5" fill={aqua} />
      <path fill="#72ac7c" d="M3 19h9v9h24v-9h9v21H3Z" />
    </>
  ),
  电视: (
    <>
      <rect x="3" y="8" width="42" height="29" rx="3" fill="#665551" />
      <path fill={blue} d="M8 13h32v19H8Z" />
      <path d="m17 37-5 6m19-6 5 6" />
    </>
  ),
  桌子: (
    <>
      <path fill={gold} d="M3 13h42v9H3Z" />
      <path strokeWidth="5" d="M10 23v18m28-18v18" />
    </>
  ),
  椅子: (
    <>
      <path fill={gold} d="M10 5h23v15H10Zm0 21h26v6H10Z" />
      <path d="M11 18v25m21-24v24" />
    </>
  ),
  手机: (
    <>
      <rect fill="#60514a" x="12" y="3" width="24" height="42" rx="5" />
      <path fill={blue} d="M15 9h18v29H15Z" />
    </>
  ),
  书: (
    <>
      <path fill={red} d="M9 5h31v37H9Z" />
      <path fill={cream} d="M10 34h30v7H10ZM15 12h18v10H15Z" />
    </>
  ),
  垃圾桶: (
    <>
      <path fill={aqua} d="M9 14h30l-4 29H13Z" />
      <path d="M5 13h38M17 12V7h14v5M19 20v16m10-16v16" />
    </>
  ),
};
export function Pack({ name, fallback }: { name: string; fallback?: string }) {
  return art[name] ? (
    <svg
      className={css.pack}
      aria-hidden="true"
      viewBox="0 0 48 48"
      stroke="#683c25"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      {art[name]}
    </svg>
  ) : (
    fallback || null
  );
}
