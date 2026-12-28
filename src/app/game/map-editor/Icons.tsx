const paths = {
  expand: 'M9 3H3v6m0-6 7 7m5 11h6v-6m0 6-7-7M15 3h6v6m0-6-7 7M9 21H3v-6m0 6 7-7',
  maximize: 'M9 4H4v5m0-5 6 6m5 10h5v-5m0 5-6-6',
  minimize: 'M4 9h5V4M4 4l5 5m11 6h-5v5m5 0-5-5',
  paint: 'm10 14 9-11a2 2 0 0 1 3 3L11 16M10 13c-6-2-5 6-8 7 5 2 11 0 9-5z',
  erase: 'm9 20-6-6a2 2 0 0 1 0-3l8-8a2 2 0 0 1 3 0l6 6a2 2 0 0 1 0 3l-8 8H9ZM7 7l9 9m-6 4h12',
  move: 'M12 2v20M2 12h20M9 5l3-3 3 3m-6 14 3 3 3-3M5 9l-3 3 3 3m14-6 3 3-3 3',
  pan: 'M7 12V5a1.6 1.6 0 0 1 3.2 0v6-8a1.6 1.6 0 0 1 3.2 0v8-6a1.6 1.6 0 0 1 3.2 0v7-4a1.6 1.6 0 0 1 3.2 0v7a7 7 0 0 1-7 7h-1q-3 0-5-3l-4-6c-1-2 1-4 3-2L7 12',
  undo: 'M3 10h12a5 5 0 0 1 0 10h-4M8 5l-5 5 5 5',
  redo: 'M21 10H9a5 5 0 0 0 0 10h4m3-15 5 5-5 5',
  grid: 'M3 3h18v18H3zM9 3v18m6-18v18M3 9h18M3 15h18',
  fit: 'M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5',
  plus: 'M12 5v14m-7-7h14',
  minus: 'M5 12h14',
  check: 'm4 12 5 5L20 6',
  folder: 'M3 18V5q0-1 1-1h5l3 3h7q1 0 1 1v2M3 19l3-9h16l-3 10H4q-1 0-1-2',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  down: 'm6 9 6 6 6-6',
  saved: 'M6 18a5 5 0 0 1-1-9.8A7 7 0 0 1 18.5 9a4.5 4.5 0 0 1-.5 9M8 15l3 3 5-6',
  layers: 'M12 2 2 7l10 5 10-5-10-5ZM2 12l10 5 10-5M2 17l10 5 10-5',
  image: 'M3 3h18v18H3zM3 18l6-6 3 3 4-5 5 5M9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
  file: 'M5 2h9l5 5v15H5zM14 2v6h5M9 13h6m-6 4h4',
  close: 'M5 5l14 14M19 5 5 19',
  mouse: 'm4 3 6 18 3-8 8-3L4 3Z',
  help: 'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 4 3q-1 .5-1 2m0 3v.1',
};
export type Glyph = keyof typeof paths;
export function Icon({ name, size = 18 }: { name: Glyph; size?: number }) {
  return <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}

export function MapMark() {
  return <svg width="42" height="42" viewBox="0 0 44 44" fill="none" aria-hidden>
    <g stroke="#473427" strokeWidth="1.6" strokeLinejoin="round">
      <path d="M3 13 15 9l14 4 11-4 1 26-12 5-14-5-12 4Z" fill="#f8d98c" />
      <path d="M3 13 15 9v26L3 39Z" fill="#a8cf7b"/>
      <path d="M29 13 40 9l1 26-12 5Z" fill="#77af89"/>
      <path d="M5 27q6-6 12-2t12 4 10-6" stroke="#ffefbe" strokeWidth="4"/>
      <path d="M21 24c-2-2-9-10-9-14a9 9 0 0 1 18 0c0 5-7 12-9 14Z" fill="#c53c28"/>
      <circle cx="21" cy="10.5" r="3.5" fill="#fff9de"/>
    </g>
  </svg>;
}
