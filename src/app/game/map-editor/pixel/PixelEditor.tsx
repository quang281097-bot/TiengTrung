'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type PointerEvent as ReactPointer } from 'react';
import { Icon, MapMark } from '../Icons';
import { groups, height, width } from './atlas';
import { assets, bounds, box, clamp, draw, hit, loadArt, original, parse, resize, save, serialize, source,
  storageKey, title, translate, type Art, type Layer } from './layers';
import s from './pixel.module.css';

type Movement = { pointer: number; x: number; y: number; ids: Set<string>; before: Layer[]; pan?: [number, number] };
const searchText = (str: string) => str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replaceAll('đ', 'd');
const toggle = (ids: string[], id: string) => ids.includes(id) ? ids.filter(v => v !== id) : [...ids, id];
const landmarks = ['home', 'tea', 'cafe', 'market', 'bakery', 'books', 'florist', 'park-fountain'];
const priority = (l: Layer) => landmarks.indexOf(l.asset) < 0 ? landmarks.length : landmarks.indexOf(l.asset);
const clusters = [
  ['home', 'home-sign', 'home-roses', 'home-bed', 'home-bed-east', 'stones', 'cat'],
  ['tea', 'tea-sign', 'lantern', 'lantern2', 'lantern3', 'lantern4', 'lantern5', 'lantern6', 'tea-table', 'tea-chair1', 'tea-chair2'],
  ['cafe', 'cafe-ac', 'coffee-sign', 'cafe-swing', 'coffee-board', 'cafe-table2', 'cafe-chair2', 'cafe-chair4'],
  ['cafe-red', 'parasol', 'cafe-table', 'cafe-chair', 'cafe-chair3'],
  ['market', 'market-sign', 'market-ac', 'market-ac-small', 'market-hatch', 'market-vent', 'market-vent2',
    'fruit0', 'fruit1', 'fruit2', 'fruit-end', 'cart', 'cart2', 'cart3', 'ice-menu'],
  ['bakery', 'bakery-ac', 'bread-sign', 'basket'],
  ['books', 'books-ac', 'book-sign', 'book-menu', 'bookshelf', 'post'],
  ['florist', 'florist-sign', 'greenhouse', 'garden-wall', 'rose-stand', 'flowerpot-red', 'flowerpot-green', 'sunflowers', 'flowerpot-yellow'],
  ['green-shop', 'bookshelf2'], ['brick-house', 'bread-board', 'window-planter'],
  ['shelter', 'bus-bench', 'bin'], ['south-stop', 'south-seat'],
  ['yard-front', 'yard-right', 'gate-left', 'gate-right', 'mailbox'],
  ['stairs-nw', 'stairs-ne'], ['stairs-sw', 'stairs-se'],
];
function Eye({ hidden }: { hidden: boolean }) {
  return <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
    <path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/>
    {hidden && <path d="M3 3L21 21" strokeWidth="2.4"/>}
  </svg>;
}

export default function PixelEditor() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const file = useRef<HTMLInputElement>(null);
  const history = useRef<Layer[][]>([]);
  const future = useRef<Layer[][]>([]);
  const movement = useRef<Movement>();
  const [art, setArt] = useState<Art>();
  const [layers, setLayers] = useState(original);
  const [picked, setPicked] = useState(['home']);
  const [hover, setHover] = useState('');
  const [draft, setDraft] = useState<Layer[]>();
  const [status, setStatus] = useState('Tự lưu trên máy');
  const [error, setError] = useState('');
  const [zoom, setZoom] = useState(1);
  const [fit, setFit] = useState(.5);
  const [pan, setPan] = useState(false);
  const [multi, setMulti] = useState(false);
  const [groundOnly, setGroundOnly] = useState(false);
  const [compare, setCompare] = useState(false);
  const [group, setGroup] = useState('');
  const [filter, setFilter] = useState('');
  const [mobile, setMobile] = useState<'items'|'position'>();
  const [exportOpen, setExportOpen] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [hasPublished, setHasPublished] = useState(false);
  const current = draft ?? layers;
  const ids = new Set(picked);
  const selected = current.filter(l => ids.has(l.id));
  const last = selected[selected.length - 1];
  const many = selected.length > 1;
  const cluster = !many && last ? clusters.find(members => members.includes(last.id)) : undefined;
  const companions = cluster ? layers.filter(l => cluster.includes(l.id)).map(l => l.id) : [];
  const rect = last ? box(selected) : null;
  const hovered = current.find(l => l.id === hover);
  const scale = fit * zoom;
  const disabled = compare || groundOnly;
  const items = current.filter(l => {
    const a = assets.get(l.asset)!;
    return (!group || a.group === group) && searchText(a.title + ' ' + a.id).includes(searchText(filter.trim()));
  }).reverse().sort((a,b) => priority(a) - priority(b));

  useEffect(() => {
    loadArt().then(setArt).catch(() => setError('Không tải được nền hoặc đồ vật. Hãy tải lại trang.'));
    let hadLocal = false;
    try {
      const draftText = localStorage.getItem(storageKey);
      if (draftText) {
        const data = parse(draftText);
        setLayers(data);
        setPicked(data.some(l => l.id === 'home') ? ['home'] : []);
        setStatus('Đã lưu trên máy');
        hadLocal = true;
      }
    } catch { setError('Không đọc được bản lưu. Hãy mở tệp JSON nếu bạn có bản sao.'); }

    fetch('/api/admin/game-map', { cache: 'no-store' })
      .then(r => r.ok ? r.json() : null)
      .then((data: { layout?: string | null } | null) => {
        if (!data?.layout) return;
        setHasPublished(true);
        if (!hadLocal) {
          const parsed = parse(data.layout);
          setLayers(parsed);
          setPicked(parsed.some(l => l.id === 'home') ? ['home'] : []);
          setStatus('Đang mở bản phát hành trên game');
        }
      })
      .catch(() => { /* Keep local draft if offline. */ });
  }, []);
  useEffect(() => {
    const el = viewport.current!;
    const observer = new ResizeObserver(() => {
      const gap = el.clientWidth < 550 ? 12 : 28;
      setFit(Math.max(.1, Math.min((el.clientWidth - gap) / width, (el.clientHeight - gap) / height)));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (art && canvas.current) draw(canvas.current, art, groundOnly ? [] : current);
  }, [art, current, groundOnly]);

  function apply(next: Layer[], selection: string[]) {
    setLayers(next);
    setPicked(selection);
    setHover('');
    setError('');
    try {
      localStorage.setItem(storageKey, serialize(next));
      setStatus('Đã lưu trên máy');
    } catch { setError('Không tự lưu được. Hãy tải bố cục JSON để giữ thay đổi.'); }
  }
  function commit(next: Layer[], selection = picked) {
    if (serialize(layers) === serialize(next)) return;
    history.current.push(layers);
    if (history.current.length > 70) history.current.shift();
    future.current = [];
    apply(next, selection);
  }
  function undo(redo = false) {
    if (movement.current) return;
    const previous = (redo ? future : history).current.pop();
    if (previous) {
      (redo ? history : future).current.push(layers);
      apply(previous, picked.filter(id => previous.some(l => l.id === id)));
    }
  }
  function cancel() {
    movement.current = undefined;
    setDraft(undefined);
    setHover('');
  }
  function focusLayer(l: Layer) {
    const el = viewport.current!;
    const { x, y, w, h } = bounds(l);
    el.scrollTo({ left: (x + w/2) * scale - el.clientWidth/2, top: (y + h/2) * scale - el.clientHeight/2 });
  }
  function magnify(next: number, around?: [number, number]) {
    const el = viewport.current!;
    const value = clamp(next, 1, 8);
    const frame = el.getBoundingClientRect();
    const paper = canvas.current!.getBoundingClientRect();
    const cx = around ? around[0] - frame.left : el.clientWidth / 2;
    const cy = around ? around[1] - frame.top : el.clientHeight / 2;
    const x = !around && rect && next > zoom ? rect.x + rect.w / 2 : (frame.left + cx - paper.left) / scale;
    const y = !around && rect && next > zoom ? rect.y + rect.h / 2 : (frame.top + cy - paper.top) / scale;
    setZoom(value);
    requestAnimationFrame(() => { el.scrollLeft = x * fit * value - cx; el.scrollTop = y * fit * value - cy; });
  }
  function under(e: ReactPointer) {
    const r = canvas.current!.getBoundingClientRect();
    return art && !disabled ? hit(art, current, (e.clientX - r.left) / scale, (e.clientY - r.top) / scale) : undefined;
  }
  function start(e: ReactPointer<HTMLDivElement>) {
    if (!e.isPrimary || e.button > 1 || !art) return;
    const l = under(e);
    const el = viewport.current!;
    el.focus({ preventScroll: true });
    const drag: Movement = { pointer: e.pointerId, x: e.clientX, y: e.clientY, ids, before: layers };
    if (pan || !l || e.button === 1) {
      drag.pan = [el.scrollLeft, el.scrollTop];
      if (!pan && !l && !disabled && zoom === 1) setPicked([]);
    } else if (e.shiftKey || e.ctrlKey || e.metaKey || (multi && !ids.has(l.id))) {
      setPicked(toggle(picked, l.id));
      return;
    } else if (!ids.has(l.id)) {
      drag.ids = new Set([l.id]);
      setPicked([l.id]);
    }
    movement.current = drag;
    el.setPointerCapture(e.pointerId);
  }
  function dragItems(e: ReactPointer<HTMLDivElement>) {
    const m = movement.current;
    if (!m || m.pointer !== e.pointerId) return;
    const dx = e.clientX - m.x, dy = e.clientY - m.y;
    if (m.pan) {
      viewport.current!.scrollLeft = m.pan[0] - dx;
      viewport.current!.scrollTop = m.pan[1] - dy;
      return;
    }
    return translate(m.before, m.ids, dx / scale, dy / scale);
  }
  function nudge(dx: number, dy: number) {
    if (last) commit(translate(layers, ids, dx, dy));
  }
  function remove() { commit(layers.filter(l => !ids.has(l.id)), []); }
  function clone() {
    if (!last) return;
    if (layers.length + selected.length > 1000) return setError('Đã đạt giới hạn 1.000 đồ vật.');
    const copies = translate(selected, ids, 12, 12).map(l => ({
      ...l, id: crypto.randomUUID?.() ?? crypto.getRandomValues(new Uint32Array(4)).join('-'), hidden: false,
    }));
    commit([...layers, ...copies], copies.map(l => l.id));
  }
  function order(front: boolean) {
    const rest = layers.filter(l => !ids.has(l.id));
    commit(front ? [...rest, ...selected] : [...selected, ...rest]);
  }
  function hide(which: Set<string>) {
    const hidden = layers.some(l => which.has(l.id) && !l.hidden);
    commit(layers.map(l => which.has(l.id) ? { ...l, hidden } : l));
  }
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') { cancel(); setMobile(undefined); setExportOpen(false); setCompare(false); setGroundOnly(false); return; }
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement || movement.current || disabled) return;
      const key = e.key.toLowerCase();
      const amount = e.shiftKey ? 10 : 1;
      if ((e.ctrlKey || e.metaKey) && ['z','y','d'].includes(key)) {
        e.preventDefault();
        if (key === 'd') clone();
        else undo(key === 'y' || e.shiftKey);
      } else if (last && ['ArrowRight','ArrowLeft','ArrowDown','ArrowUp','Backspace','Delete'].includes(e.key)) {
        e.preventDefault();
        if (key === 'backspace' || key === 'delete') remove();
        else nudge((Number(key === 'arrowright') - Number(key === 'arrowleft')) * amount,
          (Number(key === 'arrowdown') - Number(key === 'arrowup')) * amount);
      }
    }
    function wheel(e: WheelEvent) {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        if (!movement.current) magnify(e.deltaY < 0 ? zoom * 1.2 : zoom / 1.2, [e.clientX, e.clientY]);
      }
    }
    const el = viewport.current!;
    window.addEventListener('keydown', onKey);
    window.addEventListener('blur', cancel);
    el.addEventListener('wheel', wheel, { passive: false });
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('blur', cancel);
      el.removeEventListener('wheel', wheel);
    };
  });
  async function publishToGame() {
    if (publishing) return;
    setPublishing(true);
    setError('');
    try {
      const res = await fetch('/api/admin/game-map', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ layout: serialize(layers) }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.error || 'Không lưu được lên game.');
      try { localStorage.removeItem('dodo:city-preview:v1'); } catch { /* ignore */ }
      setHasPublished(true);
      setStatus('Đã lưu lên game');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không lưu được lên game.');
    } finally {
      setPublishing(false);
    }
  }
  async function resetPublishedGame() {
    if (publishing) return;
    setPublishing(true);
    setError('');
    setExportOpen(false);
    try {
      const res = await fetch('/api/admin/game-map', { method: 'DELETE' });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.error || 'Không khôi phục được bản gốc.');
      try { localStorage.removeItem('dodo:city-preview:v1'); } catch { /* ignore */ }
      setHasPublished(false);
      setStatus('Game đã trở về bản gốc');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không khôi phục được bản gốc.');
    } finally {
      setPublishing(false);
    }
  }
  function exportPng(asset?: string) {
    if (!art) return;
    const target = asset === 'ground' ? art.ground : asset ? art.sprites.get(asset)!.canvas : document.createElement('canvas');
    if (!asset) {
      target.width = width;
      target.height = height;
      draw(target, art, layers);
    }
    target.toBlob(blob => {
      if (blob) save(blob, (asset || 'City-Pixel-Map-With-Home') + '.png');
      else setError('Không xuất được ảnh. Hãy thử lại.');
    });
    setExportOpen(false);
  }
  async function load(file: File) {
    try {
      if (file.size > 1_000_000) throw new Error();
      commit(parse(await file.text()), []);
      setGroundOnly(false);
      setCompare(false);
      setFilter('');
      setGroup('');
    } catch { setError('Hãy chọn bố cục JSON của City Pixel Map With Home.'); }
  }
  function listItem(l: Layer) {
    const a = assets.get(l.asset)!;
    return <li key={l.id} data-id={l.id} data-selected={ids.has(l.id)} data-hidden={l.hidden}>
      <button type="button" title={a.title} aria-pressed={ids.has(l.id)} onClick={e => {
        setPicked(multi || e.shiftKey || e.ctrlKey || e.metaKey ? toggle(picked, l.id) : [l.id]);
        setGroundOnly(false);
        setCompare(false);
        setPan(false);
        if (!multi) setMobile(undefined);
        focusLayer(l);
      }}>
        <i style={{ backgroundImage: 'url(' + art!.sprites.get(l.asset)!.url + ')' }}/>
        <span>{a.title}<small>{l.x}, {l.y} px</small></span>
      </button>
      <button type="button" aria-label={(l.hidden ? 'Hiện ' : 'Ẩn ') + a.title} onClick={() => hide(new Set([l.id]))}><Eye hidden={l.hidden}/></button>
    </li>;
  }

  return <main className={s.editor}>
    <header className={s.header}>
      <Link href="/game/thanh-pho-dodo" className={s.backLink} title="Quay lại Thành phố DoDo">← Về game</Link>
      <MapMark/><h1>Sửa bản đồ DoDo<small>{status}</small></h1>
      <button title="Hoàn tác (Ctrl Z)" aria-label="Hoàn tác" disabled={!history.current.length} onClick={() => undo()}><Icon name="undo"/></button>
      <button title="Làm lại (Ctrl Y)" aria-label="Làm lại" disabled={!future.current.length} onClick={() => undo(true)}><Icon name="redo"/></button>
      <div className={s.spacer}/>
      <button title="Khôi phục bố cục ban đầu" aria-label="Khôi phục" onClick={() => {
        commit(original, ['home']); setCompare(false); setGroundOnly(false); setZoom(1);
      }}><Icon name="fit"/><span>Khôi phục</span></button>
      <button title="Mở bố cục JSON" aria-label="Mở JSON" onClick={() => file.current?.click()}><Icon name="folder"/><span>Mở JSON</span></button>
      <input ref={file} hidden type="file" accept=".json,application/json" onChange={e => {
        const f = e.target.files?.[0]; if (f) void load(f); e.target.value = '';
      }}/>
      <button className={s.primary} disabled={!art || publishing} onClick={() => void publishToGame()}>
        <Icon name="check"/><span>{publishing ? 'Đang lưu…' : 'Lưu lên game'}</span>
      </button>
      <button aria-expanded={exportOpen} disabled={!art} onClick={() => setExportOpen(!exportOpen)}>
        <Icon name="download"/><span>Xuất</span><Icon name="down" size={14}/>
      </button>
      {exportOpen && <>
        <div className={s.backdrop} onClick={() => setExportOpen(false)}/>
        <div className={s.menu}>
          <button onClick={() => exportPng()}>Ảnh bản đồ PNG</button>
          <button onClick={() => { save(new Blob([serialize(layers)], { type: 'application/json' }), 'City-Pixel-Map-With-Home.json'); setExportOpen(false); }}>Bố cục JSON</button>
          <button disabled={!last || many} onClick={() => exportPng(last.asset)}>PNG vật thể đã chọn</button>
          <button onClick={() => exportPng('ground')}>PNG nền trống</button>
          {hasPublished && <button disabled={publishing} onClick={() => void resetPublishedGame()}>Đặt lại bản gốc trên game</button>}
        </div>
      </>}
    </header>
    {mobile && <div className={s.backdrop} onClick={() => setMobile(undefined)}/>}
    <aside className={s.list} data-open={mobile === 'items'}>
      <div className={s.heading}><Icon name="layers"/>Đồ vật <small>{layers.length}</small>
        <button aria-label="Đóng danh sách" onClick={() => setMobile(undefined)}><Icon name="close"/></button>
      </div>
      <input aria-label="Tìm đồ vật" type="search" placeholder="Tìm nhà, đèn, cây…" value={filter} onChange={e => setFilter(e.target.value)}/>
      <select aria-label="Nhóm đồ vật" value={group} onChange={e => setGroup(e.target.value)}>
        <option value="">Tất cả nhóm</option>
        {Object.entries(groups).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
      </select>
      <div className={s.row}>
        <button aria-pressed={multi} onClick={() => setMulti(!multi)}><Icon name="check" size={15}/>Chọn nhiều</button>
        <button disabled={!picked.length} onClick={() => setPicked([])}>Bỏ chọn</button>
      </div>
      <ul>{art && items.map(listItem)}{!items.length && <li>Không có đồ vật</li>}</ul>
    </aside>
    <section className={s.stage}>
      <div className={s.toolbar}>
        <button title="Chọn và kéo" aria-label="Chọn và kéo" aria-pressed={!pan} onClick={() => setPan(false)}><Icon name="mouse"/></button>
        <button title="Kéo khung nhìn" aria-label="Kéo khung nhìn" aria-pressed={pan} onClick={() => setPan(true)}><Icon name="pan"/></button>
        <button aria-pressed={groundOnly} onClick={() => { setGroundOnly(!groundOnly); setCompare(false); }}>Nền</button>
        <button aria-pressed={compare} onClick={() => { setCompare(!compare); setGroundOnly(false); }}>Ảnh gốc</button>
        <div className={s.spacer}/>
        <button aria-label="Thu nhỏ" disabled={zoom === 1} onClick={() => magnify(zoom / 1.4)}><Icon name="minus"/></button>
        <button title="Vừa khung" onClick={() => magnify(1)}>{Math.round(zoom * 100)}%</button>
        <button aria-label="Phóng to" disabled={zoom === 8} onClick={() => magnify(zoom * 1.4)}><Icon name="plus"/></button>
      </div>
      <div ref={viewport} className={s.viewport} tabIndex={0} data-pan={pan || disabled}
        onPointerDown={start}
        onPointerMove={e => {
          if (!movement.current) setHover(under(e)?.id ?? '');
          else setDraft(dragItems(e));
        }} onPointerLeave={() => setHover('')}
        onPointerCancel={cancel} onLostPointerCapture={cancel}
        onPointerUp={e => {
          if (e.pointerId !== movement.current?.pointer) return;
          const next = dragItems(e);
          if (next) commit(next);
          cancel();
        }}>
        <div className={s.paper} style={{ width: width * scale, height: height * scale }}>
          <canvas aria-label="Bản đồ có thể kéo thả" ref={canvas} width={width} height={height}/>
          {!art && <p>Đang mở bản đồ…</p>}
          {compare && <div className={s.compare} style={{backgroundImage:'url(' + source + ')'}}/>}
          {!disabled && current.filter(l => !l.hidden && (l.id === hover || ids.has(l.id))).map(l => {
            const b = bounds(l);
            return <i className={s.outline} key={l.id} data-picked={ids.has(l.id)}
              style={{ left: b.x * scale, top: b.y * scale, width: b.w * scale, height: b.h * scale }}/>;
          })}
        </div>
      </div>
      <footer>
        <button onClick={() => setMobile('items')}><Icon name="layers" size={15}/>Đồ vật</button>
        <span>{compare ? 'Đang xem ảnh gốc' : groundOnly ? 'Đang xem nền' : hovered ? title(hovered) :
          many ? selected.length + ' đồ vật' : last ? title(last) : 'Chọn một đồ vật'}</span>
        <span>756 × 1344 px</span>
        <button onClick={() => setMobile('position')}>Vị trí<Icon name="move" size={15}/></button>
      </footer>
    </section>
    <aside className={s.properties} data-open={mobile === 'position'}>
      <div className={s.heading}><Icon name="move"/>Vị trí
        <button aria-label="Đóng thuộc tính" onClick={() => setMobile(undefined)}><Icon name="close"/></button>
      </div>
      {disabled && <button className={s.primary} onClick={() => { setCompare(false); setGroundOnly(false); }}>Trở lại chỉnh sửa</button>}
      {!disabled && last && rect && art ? <>
        <div className={s.preview}>
          {selected.map(l => {
            const b = bounds(l);
            const ratio = Math.min(172 / rect.w, 94 / rect.h);
            return <span key={l.id} style={{ backgroundImage: 'url(' + art.sprites.get(l.asset)!.url + ')',
              width: b.w * ratio, height: b.h * ratio,
              left: `calc(50% + ${(b.x - rect.x - rect.w/2) * ratio}px)`,
              top: `calc(50% + ${(b.y - rect.y - rect.h/2) * ratio}px)` }}/>;
          })}
        </div>
        <h2>{many ? selected.length + ' đồ vật' : title(last)}</h2>
        <small>{rect.w} × {rect.h} px {last.hidden && !many ? '· Đang ẩn' : ''}</small>
        {companions.length > 1 && <button className={s.cluster} onClick={() => {
          setPicked(companions); setPan(false); setMobile(undefined);
        }}><Icon name="layers" size={15}/>Chọn cả cụm ({companions.length})</button>}
        {many && <button className={s.cluster} onClick={() => { setPicked([]); setMulti(false); setMobile(undefined); }}>Bỏ chọn cả nhóm</button>}
        <div className={s.pair}>
          {(['x','y'] as const).map(axis => <label key={axis}>{axis.toUpperCase()}
            <input type="number" aria-label={'Tọa độ ' + axis.toUpperCase()} min={0}
              max={axis === 'x' ? width - rect.w : height - rect.h}
              key={picked.join(',') + rect[axis]} defaultValue={rect[axis]}
              onKeyDown={e => { if (e.key === 'Enter') e.currentTarget.blur(); }}
              onBlur={e => {
                const diff = Math.round(e.target.valueAsNumber) - rect[axis];
                e.target.value = String(rect[axis]);
                if (Number.isFinite(diff)) nudge(axis === 'x' ? diff : 0, axis === 'y' ? diff : 0);
              }}/>
          </label>)}
        </div>
        {!many && <label className={s.size}>Kích thước
          <select aria-label="Kích thước" value={last.scale} onChange={e => commit(layers.map(l => l.id === last.id ? resize(l, +e.target.value) : l))}>
            {[.25,.5,.75,1,1.25,1.5,1.75,2].map(n => <option key={n} value={n}>{n*100}%</option>)}
          </select></label>}
        <div className={s.pair}>
          <button onClick={() => order(true)}>Lên trước</button>
          <button onClick={() => order(false)}>Ra sau</button>
          <button onClick={() => hide(ids)}><Eye hidden={last.hidden}/>{selected.every(l => l.hidden) ? 'Hiện' : 'Ẩn'}</button>
          <button onClick={clone}>Nhân đôi</button>
        </div>
        <button className={s.remove} onClick={remove}>Xóa {many ? selected.length + ' đồ vật' : 'đồ vật'}</button>
      </> : !disabled && <p>Chạm vào đồ vật trên bản đồ hoặc chọn từ danh sách để chỉnh vị trí.</p>}
      <p>Kéo để di chuyển. Giữ Shift và chọn thêm để kéo cả nhóm. Dùng phím mũi tên để dịch 1 px, giữ Shift để dịch 10 px.</p>
      <p>Chọn bàn tay để kéo khung nhìn. Nhấn vào tỷ lệ để xem toàn bản đồ.</p>
    </aside>
    {error && <div className={s.error} role="alert">{error}<button aria-label="Đóng" onClick={() => setError('')}><Icon name="close"/></button></div>}
  </main>;
}
