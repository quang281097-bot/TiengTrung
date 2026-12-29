// The original 3 × 3 sheet ends with scallion tofu. Keep the new plates
// independent of the sprite order and the size of that sheet.
export function DishPlate({name,className}:{name:string;className:string}) {
  return <i className={className} style={{background:'none'}} aria-hidden>
    <svg viewBox="0 0 48 48" width="100%" height="100%" fill="none" strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="24" cy="28" rx="22" ry="16" fill="#9a6542" opacity=".28"/>
      <ellipse cx="24" cy="25" rx="22" ry="16" fill="#fffaf0" stroke="#547682" strokeWidth="1.5"/>
      <ellipse cx="24" cy="25" rx="18" ry="12" fill="#d7edf0" stroke="#8db8bf"/>
      {name==='玉米鸡蛋饼' && <>
        {[29,24,19].map(y=><ellipse key={y} cx="24" cy={y} rx="15" ry="9" fill="#ffcd56" stroke="#b96520" strokeWidth="2"/>)}
        <path d="M14 19h2m4-5h2m5 7h2m1-5h2m-13 7h2" stroke="#fff292" strokeWidth="3"/>
      </>}
      {name==='奶酪鸡蛋吐司' && <g transform="rotate(-14 24 24)">
        <rect x="11" y="11" width="26" height="26" rx="5" fill="#ffd18b" stroke="#a55327" strokeWidth="3"/>
        <path fill="#e45638" d="M12 18l22-4 3 19-23 2z"/>
        <path fill="#ffba2a" d="M14 13l24 6-8 18-19-7z"/>
        <path fill="ivory" d="M14 22q0-8 10-7t9 11q-2 9-12 5t-7-9"/>
        <circle cx="24" cy="23" r="5" fill="#ff991e"/>
      </g>}
      {name==='西兰花炒虾仁' && <>
        {[[15,17],[31,16],[24,30],[36,25],[12,27]].map(([x,y])=><g key={x} transform={`translate(${x} ${y})`}>
          <path d="M0 0l2 6" stroke="#90bd3e" strokeWidth="4"/>
          <path d="M-5 2Q-8-3-4-3Q-2-9 2-5Q8-5 5 2Z" fill="#358630" stroke="#246132"/>
        </g>)}
        <path d="M23 24a5 5 0 1 1 3-7m7 15a5 5 0 1 1 2-8m-19 5a4 4 0 1 0 3 5" stroke="#fb8250" strokeWidth="5"/>
      </>}
      {name==='肉末茄子' && <>
        <ellipse cx="24" cy="25" rx="16" ry="11" fill="#ad5531"/>
        <path d="M11 25l8-10m0 14l8-15m-3 18l9-14m-2 14l6-8" stroke="#66325d" strokeWidth="6"/>
        <path d="M12 25l7-9m0 13l8-14m-2 16l8-12m-1 12l5-7" stroke="#e9ad72" strokeWidth="3"/>
        <path d="M12 22h1m7-1h1m1 5h1m6 3h1m-3-10h1" stroke="#894022" strokeWidth="3"/>
      </>}
      {name==='蜂蜜柠檬鸡腿' && <>
        {[0,10].map(n=><g key={n} transform={`translate(${n} ${n*.6-4})`}>
          <path d="M19 25l-8 8m-2-2l4 4" stroke="#965834" strokeWidth="6"/>
          <path d="M19 25l-8 8m-2-2l4 4" stroke="#fff5dd" strokeWidth="3.5"/>
          <path d="M15 27Q13 10 24 10Q35 11 30 22Q27 28 15 27Z" fill="#df7324" stroke="#9c4217" strokeWidth="2"/>
          <path d="M19 20q1-6 6-6" stroke="#ffc968" strokeWidth="3"/>
        </g>)}
        <path d="M32 35a6 6 0 0 0 9-8Z" fill="#ffee62" stroke="#dc9b13"/>
      </>}
      {name==='蘑菇牛肉盖饭' && <>
        <ellipse cx="24" cy="25" rx="16" ry="12" fill="#fffcef" stroke="#dfcdb9"/>
        <path d="M11 24l5-7 7 2 4-6 9 8-2 7-11 4-7-5z" fill="#a4522c" stroke="#703520" strokeWidth="2"/>
        <path d="M14 22l4 2m6 5l4-4m-4-6l3-2" stroke="#ff9838" strokeWidth="3"/>
        {[[18,15],[31,23]].map(([x,y])=><path key={x} transform={`translate(${x} ${y})`}
          d="M-5 1a5 5 0 0 1 10 0H2v4h-4V1Z" fill="#eac494" stroke="#805138"/>)}
      </>}
      <path d="M17 20l2 1m7 5l1-2m3 6l2-1m-10 1l-1-1" stroke="#4a8f33" strokeWidth="2.5"/>
    </svg>
  </i>;
}
