'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { emptyWorld, expandWorld, landscape, maxSide, minSide, portraitSize, readWorld, roadPlan96, starter, tile, type World } from './map';
import { loadSprites, type Sprites } from './render';
import Workspace, { drawMap } from './Workspace';
import { Icon, MapMark } from './Icons';
import s from './editor.module.css';

const draftKey = 'dodo:map-editor:v1';
const saved = 'Đã lưu trên máy';
const sizes = [
  { title: 'Ngang', ...landscape }, { title: 'Dọc', ...portraitSize }, { title: 'Vuông', cols: 96, rows: 96 },
];
function download(blob: Blob, extension: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'DoDo-map.' + extension;
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 30000);
}

export default function MapEditor({ roadsOnly = false, pixelUrl }: { roadsOnly?: boolean; pixelUrl?: string }) {
  const key = roadsOnly ? draftKey + ':roads96' : draftKey;
  const [map, setMap] = useState(() => roadsOnly ? roadPlan96() : starter());
  const [sprites, setSprites] = useState<Sprites>();
  const [loadingError, setLoadingError] = useState(false);
  const past = useRef<World[]>([]);
  const future = useRef<World[]>([]);
  const upload = useRef<HTMLInputElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [panel, setPanel] = useState<'help' | 'create' | 'expand' | 'export'>('help');
  const [cols, setCols] = useState(String(map.cols));
  const [rows, setRows] = useState(String(map.rows));
  const expanding = panel === 'expand';
  const canExpand = map.cols < maxSide || map.rows < maxSide;
  const wide = Math.min(maxSide, map.cols * 2);
  const tall = Math.min(maxSide, map.rows * 2);
  const options = expanding ? [
    ...(wide > map.cols ? [{ title: 'Rộng hơn', cols: wide, rows: map.rows }] : []),
    ...(tall > map.rows ? [{ title: 'Cao hơn', cols: map.cols, rows: tall }] : []),
    ...(wide > map.cols && tall > map.rows ? [{ title: 'Cả hai', cols: wide, rows: tall }] : []),
  ] : sizes;
  const layout = +rows > +cols ? portraitSize : landscape;
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      const draft = localStorage.getItem(key);
      if (draft) setMap(readWorld(draft));
      else if (!roadsOnly && window.matchMedia('(max-width: 900px) and (orientation: portrait)').matches) setMap(starter(true));
      setStatus(draft ? saved : 'Tự động lưu');
    } catch {
      setStatus('Chưa lưu');
      setError('Không đọc được bản lưu trên máy. Bạn có thể mở tệp JSON.');
    }
    loadSprites().then(setSprites).catch(() => setLoadingError(true));
  }, [key, roadsOnly]);

  const replace = useCallback((next: World) => {
    setMap(next);
    setError('');
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setStatus(saved);
    } catch {
      setStatus('Chưa lưu');
      setError('Không lưu được trên máy. Hãy xuất tệp JSON để giữ bản đồ.');
    }
  }, [key]);
  function commit(next: World) {
    if (JSON.stringify(next) === JSON.stringify(map)) return;
    past.current.push(map);
    if (past.current.length > 60) past.current.shift();
    future.current = [];
    replace(next);
  }
  const step = useCallback((redo: boolean) => {
    const from = redo ? future : past;
    const to = redo ? past : future;
    const next = from.current.pop();
    if (next) {
      to.current.push(map);
      replace(next);
    }
  }, [map, replace]);

  useEffect(() => {
    function keys(e: KeyboardEvent) {
      if (dialog.current?.open || !(e.ctrlKey || e.metaKey)) return;
      const code = e.key.toLowerCase();
      if (code === 'z' || code === 'y') {
        e.preventDefault();
        step(e.shiftKey || code === 'y');
      }
    }
    window.addEventListener('keydown', keys);
    return () => window.removeEventListener('keydown', keys);
  }, [step]);

  function show(id: typeof panel) {
    setPanel(id);
    setCols(String(id === 'expand' ? wide : map.cols));
    setRows(String(id === 'expand' ? tall : map.rows));
    dialog.current?.showModal();
  }
  async function openFile(file: File) {
    try {
      if (file.size > 1024 * 1024) throw new Error();
      const loaded = readWorld(await file.text());
      setError('');
      commit(loaded);
    } catch {
      setError('Không mở được bản đồ. Hãy chọn tệp JSON đã xuất từ Xưởng bản đồ (tối đa 1 MB).');
    }
  }
  function exportImage() {
    if (!sprites) return;
    const canvas = document.createElement('canvas');
    canvas.width = map.cols * tile;
    canvas.height = map.rows * tile;
    drawMap(canvas.getContext('2d')!, map, sprites);
    canvas.toBlob(blob => {
      if (blob) download(blob, 'png');
      else setError('Không xuất được ảnh PNG. Hãy thử lại.');
    });
    dialog.current?.close();
  }

  return <main className={s.editor}>
    <header className={s.header}>
      <div className={s.brand}><MapMark/><h1>Xưởng bản đồ <span>DoDo</span></h1></div>
      <div className={s.history}>
        <button type="button" disabled={!past.current.length} onClick={() => step(false)} title="Hoàn tác (Ctrl + Z)" aria-label="Hoàn tác"><Icon name="undo"/></button>
        <button type="button" disabled={!future.current.length} onClick={() => step(true)} title="Làm lại (Ctrl + Y)" aria-label="Làm lại"><Icon name="redo"/></button>
      </div>
      <span className={s.saved} role="status"><Icon name="saved" size={17}/>{status}</span>
      <div className={s.actions}>
        <button type="button" onClick={() => show('help')} aria-label="Hướng dẫn" title="Hướng dẫn"><Icon name="help"/></button>
        <button type="button" onClick={() => show('expand')} title={canExpand ? 'Mở rộng bản đồ hiện tại' : 'Bản đồ đã đạt kích thước tối đa'}
          aria-label="Mở rộng" disabled={!sprites || !canExpand}>
          <Icon name="expand"/><span>Mở rộng</span>
        </button>
        <button type="button" onClick={() => show('create')} title="Tạo mới" aria-label="Tạo mới" disabled={!sprites}>
          <Icon name="plus"/><span>Tạo mới</span>
        </button>
        <button type="button" onClick={() => upload.current?.click()} aria-label="Mở bản đồ" title="Mở bản đồ JSON" disabled={!sprites}>
          <Icon name="folder"/><span>Mở tệp</span>
        </button>
        <button type="button" className={s.primary} onClick={() => show('export')} aria-label="Xuất bản đồ" title="Xuất bản đồ" disabled={!sprites}>
          <Icon name="download"/><span>Xuất bản đồ</span><Icon name="down" size={14}/>
        </button>
      </div>
      <input ref={upload} type="file" hidden accept=".json,application/json" aria-label="Tệp bản đồ" onChange={e => {
        const file = e.target.files?.[0];
        e.target.value = '';
        if (file) void openFile(file);
      }}/>
    </header>
    {sprites ? <Workspace key={map.cols + '-' + map.rows} map={map} sprites={sprites} commit={commit} help={() => show('help')}/>
      : <section className={s.loading}>{loadingError ? 'Không tải được thư viện cây. Hãy tải lại trang.' : 'Đang mở bản đồ…'}</section>}
    {error && <div className={s.notice} role="alert">{error}<button type="button" onClick={() => setError('')} aria-label="Đóng thông báo"><Icon name="close"/></button></div>}
    <dialog className={s.dialog} ref={dialog} aria-labelledby="editor-panel-title" onClick={e => {
      if (e.target === e.currentTarget) dialog.current?.close();
    }}>
      <section>
        <div>
          <h2 id="editor-panel-title">{panel === 'help' ? 'Cách tạo bản đồ' : expanding ? 'Mở rộng bản đồ' : panel === 'create' ? 'Tạo bản đồ mới' : 'Xuất bản đồ'}</h2>
          <button type="button" aria-label="Đóng" onClick={() => dialog.current?.close()}><Icon name="close"/></button>
        </div>
        {panel === 'help' && <div className={s.tips}>
          <p><b>Đặt vật liệu</b> Kéo từ thư viện vào bản đồ hoặc chọn một ô vật liệu rồi nhấn vào bản đồ. Giữ và kéo để vẽ liên tục.</p>
          <p><b>Di chuyển cây</b> Chọn nút bốn mũi tên rồi kéo cây đến ô trống.</p>
          <p><b>Tẩy</b> Dùng nút tẩy hoặc chuột phải để xóa cây hay trả mặt đất về cỏ non. Chọn cỏ để phủ lên đường và giữ nguyên cây.</p>
          <p><b>Điều hướng</b> Cuộn để phóng to. Dùng bàn tay hoặc giữ phím cách trên bản đồ để kéo khung nhìn.</p>
          <p><b>Hoàn tác</b> Dùng Ctrl + Z để lùi và Ctrl + Y để làm lại. Nhấn Esc để hủy nét đang vẽ.</p>
          <p>Trình duyệt tự lưu bản gần nhất. Xuất tệp JSON để giữ nhiều bản hoặc chuyển sang máy khác.</p>
        </div>}
        {panel === 'export' && <div className={s.formats}>
          <button type="button" onClick={exportImage}><Icon name="image" size={24}/><span>Ảnh PNG<small>{map.cols * tile} × {map.rows * tile} px, không có lưới</small></span></button>
          <button type="button" onClick={() => {
            download(new Blob([JSON.stringify(map)], { type: 'application/json' }), 'json');
            dialog.current?.close();
          }}><Icon name="file" size={24}/><span>Tệp bản đồ JSON<small>Mở lại để tiếp tục chỉnh sửa</small></span></button>
        </div>}
        {(panel === 'create' || expanding) && <form onSubmit={e => {
          e.preventDefault();
          commit(expanding ? expandWorld(map, +cols, +rows) : emptyWorld(+cols, +rows));
          dialog.current?.close();
        }}>
          {expanding
            ? <p>Giữ nguyên bản đồ {map.cols} × {map.rows} ô ở giữa và thêm cỏ non quanh mép. Mỗi chiều tối đa {maxSide} ô.</p>
            : <p>Chọn nền cỏ trống từ {minSide} đến {maxSide} ô mỗi chiều. Mỗi ô rộng {tile} px.</p>}
          <div className={s.options}>{options.map(d => <button type="button" key={d.title}
            aria-pressed={+cols === d.cols && +rows === d.rows}
            onClick={() => { setCols(String(d.cols)); setRows(String(d.rows)); }}>
            {d.title}<small>{d.cols} × {d.rows}</small></button>)}</div>
          <div className={s.dimensions}>
            <label>Chiều rộng (ô)<input required type="number" min={expanding ? map.cols : minSide} max={maxSide} value={cols} onChange={e => setCols(e.target.value)}/></label>
            <label>Chiều cao (ô)<input required type="number" min={expanding ? map.rows : minSide} max={maxSide} value={rows} onChange={e => setRows(e.target.value)}/></label>
          </div>
          {expanding
            ? <p>Bạn có thể hoàn tác sau khi mở rộng và trước khi tải lại trang.</p>
            : <p>Bản đồ mới sẽ thay bản tự lưu. Bạn có thể hoàn tác trước khi tải lại trang.</p>}
          <div className={s.options}>
            {expanding
              ? <button type="button" onClick={() => dialog.current?.close()}>Hủy</button>
              : +cols === 96 && +rows === 96
              ? <button type="button" onClick={() => { commit(roadPlan96()); dialog.current?.close(); }}>Đường phố 96 × 96</button>
              : <button type="button" onClick={() => { commit(starter(+rows > +cols)); dialog.current?.close(); }}>DoDo {layout.cols} × {layout.rows}</button>}
            <button type="submit" className={s.primary} disabled={expanding && +cols === map.cols && +rows === map.rows}>
              {expanding ? 'Thêm đất' : 'Tạo nền trống'}
            </button>
          </div>
        </form>}
        {panel === 'create' && pixelUrl && <a className={s.pixelLink} href={pixelUrl}>
          <Icon name="layers" size={22}/>
          <span>City Pixel Map With Home<small>Xếp từng đồ vật trong bản đồ thành phố. Bản này lưu riêng.</small></span>
        </a>}
      </section>
    </dialog>
  </main>;
}
