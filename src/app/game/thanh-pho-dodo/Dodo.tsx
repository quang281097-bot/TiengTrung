import s from './Dodo.module.css';

// The school's owl on a 40 × 44 pixel grid. The eyes blink independently of the book.
export function Dodo({ winter = false }: { winter?: boolean }) {
  const ink = '#362136';
  return (
    <svg className={s.owl} aria-hidden viewBox="0 0 40 44" shapeRendering="crispEdges">
      <path fill={ink} d="M10 35h20v6h-2v2h-7v-2h-2v2h-7v-2h-2z" />
      <path fill="#ef8829" d="M12 38h6v3h-6zm10 0h6v3h-6z" />
      <path fill="#ffdc50" d="M13 39h2v2h-2zm3 0h1v2h-1zm7 0h2v2h-2zm3 0h1v2h-1z" />
      <path fill={ink} d="M9 20h22v3h3v4h2v7h-3v3h-4v2H11v-2H7v-3H4v-7h2v-4h3z" />
      <path fill="#b66346" d="M8 24h24v10h-4v3H12v-3H8z" />
      <path fill="#f6bb6e" d="M12 24h16v10H12z" />
      <path fill={ink} d="M2 8h3V7h3V6h3V5h3V4h3V3h6v1h3v1h3v1h3v1h3v1h3v3h-3v1h-3v4H8v-4H5v-1H2z" />
      <path fill="#425090" d="M5 9h3V8h3V7h3V6h3V5h6v1h3v1h3v1h3v1h3v1h-4v2H9v-2H5z" />
      <path fill="#7c93d2" d="M8 8h3V7h3V6h3V5h6v1h-6v1h-3v1h-3v1H8z" />
      <path fill="#1c2958" d="M11 10h5V9h9v1h5v5H11z" />
      <path fill="#ffc13c" d="M18 11h4v2h-4z" />
      <path fill={ink} d="M4 11h3v1h4v1h5v-1h8v1h5v-1h4v-1h3v6h-1v3h1v6h-2v3h-3v2H9v-2H6v-3H4v-6h1v-3H4z" />
      <path fill="#b75d47" d="M6 14h3v1h8v-1h6v1h8v-1h3v3h-2v2h2v7h-3v2H9v-2H6v-7h2v-2H6z" />
      <path fill="#e9945f" d="M7 14h2v1h8v-1h6v1h8v-1h2v2h-3v2H10v-2H7z" />
      <path fill="#ffd585" d="M15 15h2v1h1v1h-2v-1h-1zm7 1h1v-1h2v1h-1v1h-2z" />
      {[7, 21].map(x => (
        <g key={x} transform={`translate(${x} 17)`}>
          <path fill="#ffe4a5" d="M2 0h8v1h2v2h1v7h-2v2H2v-2H0V3h1V1h1z"/>
          <path fill="#fff9df" d="M3 0h6v1h2v2h1v6H1V3h1V1h1z"/>
          <path fill="#a2d9f4" d="M2 7h9v2H9v1H4V9H2z"/>
          <g className={s.eye}>
            <path fill={ink} d="M4 1h5v1h1v2h1v3h-1v1H9v1H4V8H3V7H2V4h1V2h1z"/>
            <path fill="#575484" d="M4 6h5v2H4z"/>
            <path fill="#fff" d="M4 2h3v3H4zm4 4h1v1H8z"/>
            <path fill="#ffe783" d="M4 6h2v2H4z"/>
          </g>
          <path fill="#ff9575" d="M1 9h3v1H1zm9 0h2v1h-2z" />
        </g>
      ))}
      <path fill={ink} d="M19 23h2v1h2v2h-1v1h-1v1h-2v-1h-1v-1h-1v-2h2z" />
      <path fill="#ffad2d" d="M19 24h2v1h1v1h-1v1h-2v-1h-1v-1h1z" />
      <path fill="#ffec85" d="M19 24h2v1h-2z" />
      <path fill={ink} d="M6 26h6v1h4v1h3v1h2v-1h3v-1h4v-1h6v10h-3v1h-4v1h-4v1h-6v-1h-4v-1h-3v-1H6z"/>
      <path fill="#fff5cd" d="M7 27h5v1h4v1h2v1h4v-1h2v-1h4v-1h5v3H7z"/>
      <path fill="#c52d41" d="M7 28h4v1h4v1h3v1h4v-1h3v-1h4v-1h4v7h-3v1h-4v1h-4v1h-4v-1h-4v-1h-4v-1H7z"/>
      <path fill="#ff5251" d="M9 29h2v1h4v1h3v4h-3v-1h-4v-1H9zm13 2h3v-1h4v-1h2v4h-3v2h-6z"/>
      <path fill="#ffda65" d="M19 31h2v6h-2zm7-1h1v6h-1zm-2 1h5v3h-5zm1 1v1h3v-1z" fillRule="evenodd"/>
      {[false,true].map(flip => (
        <g key={String(flip)} transform={flip ? 'translate(40 0) scale(-1 1)' : undefined}>
          <path fill={ink} d="M4 27h3v2h2v2h2v4H9v1H5v-1H3v-2H2v-4h2z" />
          <path fill="#b26146" d="M4 29h2v1h2v2h2v2H5v-1H4z" />
          <path fill="#eea066" d="M4 29h2v1h1v2H5v-1H4z" />
        </g>
      ))}
      {winter ? (
        <g>
          <path fill={ink} d="M2 9h3V7h4V5h4V2h4V0h11v2h4v2h3v4h3v7h-7v-2H7v-1H2z"/>
          <path fill="#b41f38" d="M6 9h4V7h4V4h4V2h9v1h4v2h2v2h2v3h-3V8h-3V6h-2v4H6z"/>
          <path fill="#fa4950" d="M11 8h4V6h3V4h9v2h-5v2h-6v1h-5z"/>
          <path fill={ink} d="M5 9h24v1h2v5H7v-1H5zM33 9h5v2h2v5h-2v2h-6v-2h-1v-5h2z"/>
          <path fill="#ffe9d7" d="M7 10h21v1h2v3H8v-1H7zM34 10h3v2h2v3h-2v2h-4v-2h-1v-3h2z"/>
          <path fill="white" d="M8 10h19v2H8zM34 11h3v3h-3z"/>
        </g>
      ) : <g className={s.tassel}>
        <path fill={ink} d="M30 6h3v1h2v2h2v6h2v6h-6v-5h1v-6h-2V8h-2z"/>
        <path fill="#ffae29" d="M31 7h2v1h1v1h2v7h1v4h-3v-4h1v-6h-2V9h-1V8h-1z"/>
        <path fill="#fff29c" d="M35 14h2v2h-2zm0 3h1v2h-1z"/>
      </g>}
    </svg>
  );
}
