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
