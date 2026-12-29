import { useEffect, useRef, useState, type PointerEvent as Pointer } from 'react';
import { clamp, copyWorld, grasses, isPlant, isRoad, paint, place, plants, roads, tile, trace, within,
  type Ground, type Material, type Point, type Tree, type World } from './map';
import { byDepth, drawTree, hitTree, swatch, terrain, treeBounds, type Sprites } from './render';
import { Icon, type Glyph } from './Icons';
import s from './editor.module.css';

const tools = { paint: 'Vẽ', move: 'Di chuyển cây', erase: 'Tẩy', pan: 'Kéo bản đồ' };
type Tool = keyof typeof tools;
const groups = [
  { title: 'Cây & bụi', items: Object.keys(plants) },
  { title: 'Đường đi', items: Object.keys(roads) },
  { title: 'Thảm cỏ', items: Object.keys(grasses) },
];
const nameOf = (id: Material) => isPlant(id) ? plants[id].name : isRoad(id) ? roads[id] : grasses[id];
const cell = (p: Point) => ({ x: Math.floor(p.x), y: Math.floor(p.y) });
const center = { x: 0, y: 0 };

type Stroke = {
  pointer: number;
  from: Point;
  last: Point;
  lastTree?: Point;
  started?: boolean;
  tool: Tool;
  draft: World;
  moving?: Tree;
  offset: Point;
  panStart: Point;
  palette?: Material;
};

function Sample({ kind }: { kind: Ground }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => { swatch(canvas.current!, kind); }, [kind]);
  return <canvas ref={canvas} width="78" height="52" aria-hidden/>;
}

function Action({ icon, title, active, onClick, disabled, size }: {
  icon: Glyph; title: string; active?: boolean; onClick: () => void; disabled?: boolean; size?: number;
}) {
  return <button type="button" aria-label={title} title={title} aria-pressed={active}
    disabled={disabled} onClick={onClick}><Icon name={icon} size={size}/></button>;
}

export function drawMap(c: CanvasRenderingContext2D, map: World, sprites: Sprites) {
  terrain(c, map);
  for (const t of [...map.trees].sort(byDepth)) drawTree(c, t, sprites);
}

export default function Workspace({ map, sprites, commit, help }: {
  map: World; sprites: Sprites; commit: (map: World) => void; help: () => void;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stroke = useRef<Stroke | null>(null);
  const [tool, setTool] = useState<Tool>('paint');
  const [kind, setKind] = useState<Material>(() =>
    !map.trees.length && map.cells.some(isRoad) ? 'sand' : 'oak');
  const [brush, setBrush] = useState(kind === 'sand' ? 4 : 2);
  const [treeSize, setTreeSize] = useState(3);
  const [showGrid, setGrid] = useState(false);
  const [wideView, setWideView] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState(center);
  const [view, setView] = useState({ w: 1, h: 1 });
  const [hover, setHover] = useState<Point>();
  const [draft, setDraft] = useState<World>();
  const [drag, setDrag] = useState<Point>();
  const [space, setSpace] = useState(false);
  const current = draft ?? map;
  const planting = isPlant(kind) && tool === 'paint';
  const size = planting ? treeSize : brush;
  const setSize = planting ? setTreeSize : setBrush;
  const padding = view.w < 640 ? 12 : 24;
  const unit = Math.max(.1, Math.min((view.w - padding) / map.cols, (view.h - padding) / map.rows)) * zoom;
  const width = unit * map.cols, height = unit * map.rows;
  // Keep the work canvas close to display resolution. PNG export always uses full tiles.
  const pixels = Math.min(tile, Math.max(10, Math.ceil(unit * 1.5)));
  const active = space ? 'pan' : tool;
  const hovered = hover && within(map, hover) ? cell(hover) : null;
  const target = hover && hovered && (active === 'erase' || active === 'move') ? hitTree(current, hover) : undefined;
  const preview = hovered && !draft && !space && active !== 'pan'
    ? (active === 'paint' && isPlant(kind) ? { kind, ...hovered, size } : target) : undefined;
  const bounds = preview && treeBounds(preview);

  useEffect(() => {
    const el = viewport.current!;
    const observer = new ResizeObserver(() => {
      setView({ w: el.clientWidth, h: el.clientHeight });
      setPan(center);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const c = canvas.current!.getContext('2d')!;
    c.setTransform(pixels / tile, 0, 0, pixels / tile, 0, 0);
    drawMap(c, current, sprites);
  }, [current, sprites, pixels]);

  function fit() { setZoom(1); setPan(center); }
  function limitPan(x: number, y: number, scale = 1) {
    const dx = Math.max(0, (width * scale - view.w + padding) / 2);
    const dy = Math.max(0, (height * scale - view.h + padding) / 2);
    return { x: clamp(x, -dx, dx), y: clamp(y, -dy, dy) };
  }
  function changeZoom(factor: number, anchor = center) {
    const next = clamp(zoom * factor, 1, 6);
    if (next === 1) return fit();
    const k = next / zoom;
    setPan(limitPan((pan.x - anchor.x) * k + anchor.x, (pan.y - anchor.y) * k + anchor.y, k));
    setHover(undefined);
    setZoom(next);
  }
  useEffect(() => {
    const el = viewport.current!;
    function scroll(e: WheelEvent) {
      e.preventDefault();
      if (stroke.current || !e.deltaY) return;
      const r = el.getBoundingClientRect();
      changeZoom(e.deltaY < 0 ? 1.2 : 1 / 1.2, { x: e.clientX - r.left - r.width / 2, y: e.clientY - r.top - r.height / 2 });
    }
    el.addEventListener('wheel', scroll, { passive: false });
    return () => el.removeEventListener('wheel', scroll);
  });

  function cancel() {
    stroke.current = null;
    setDraft(undefined);
    setDrag(undefined);
    setHover(undefined);
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        if (!stroke.current) setWideView(false);
        cancel();
      }
      if (e.code === 'Space' && e.target === viewport.current) { e.preventDefault(); setSpace(true); }
    }
    function up(e: KeyboardEvent) { if (e.code === 'Space') setSpace(false); }
    function blur() { setSpace(false); cancel(); }
    window.addEventListener('keydown', key);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', blur);
    return () => {
      window.removeEventListener('keydown', key);
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', blur);
    };
  }, []);
  useEffect(() => { cancel(); }, [map]);

  function local(e: Pointer) {
    const r = canvas.current!.getBoundingClientRect();
    return { x: (e.clientX - r.left) * map.cols / r.width, y: (e.clientY - r.top) * map.rows / r.height };
  }
  function start(e: Pointer<HTMLElement>, palette?: Material) {
    if (stroke.current || !e.isPrimary || e.button > 2) return;
    const p = local(e);
    const mode = palette ? 'paint' : e.button === 1 ? 'pan' : e.button === 2 ? 'erase' : active;
    if (!palette && mode !== 'pan' && !within(map, p)) return;
    if (palette) { setKind(palette); setTool('paint'); }
    else viewport.current!.focus({ preventScroll: true });
    e.currentTarget.setPointerCapture(e.pointerId);
    const moving = mode === 'move' ? hitTree(map, p) : undefined;
    const at = cell(p);
    stroke.current = {
      pointer: e.pointerId, tool: mode, draft: copyWorld(map), moving, last: at, palette,
      from: { x: e.clientX, y: e.clientY }, panStart: pan,
      offset: moving ? { x: moving.x - at.x, y: moving.y - at.y } : center,
    };
    if (!palette) update(e);
  }

  function stamp(a: Stroke, at: Point, p: Point) {
    const m = a.draft;
    const id = a.palette ?? kind;
    if (a.tool === 'erase') {
      const tree = hitTree(m, p);
      if (tree) m.trees = m.trees.filter(t => t !== tree);
      else paint(m, at, 'grass', brush);
    } else if (isPlant(id)) {
      const distance = Math.max(1, Math.round(plants[id].width * (.4 + treeSize * .12)));
      if (a.lastTree && Math.hypot(at.x - a.lastTree.x, at.y - a.lastTree.y) < distance) return;
      place(m, { ...at, kind: id, size: treeSize });
      a.lastTree = at;
    } else {
      paint(m, at, id, brush);
    }
  }

  function update(e: Pointer<HTMLElement>, dropping = false) {
    const a = stroke.current;
    if (a && a.pointer !== e.pointerId) return;
    const p = local(e);
    const at = cell(p);
    setHover(within(map, p) ? p : undefined);
    if (!a) return;
    if (a.palette && !dropping) {
      if (Math.hypot(e.clientX - a.from.x, e.clientY - a.from.y) > 4) setDrag({ x: e.clientX, y: e.clientY });
      return;
    }
    if (a.tool === 'pan') {
      setPan(limitPan(a.panStart.x + e.clientX - a.from.x, a.panStart.y + e.clientY - a.from.y));
      return;
    }
    if (!within(map, p)) return;
    if (a.tool === 'move') {
      if (!a.moving) return;
      const next = { ...a.moving, x: at.x + a.offset.x, y: at.y + a.offset.y };
      if (!within(map, next) || map.trees.some(t => t !== a.moving && t.x === next.x && t.y === next.y)) return;
      a.draft.trees = map.trees.map(t => t === a.moving ? next : t);
    } else if (!a.started) {
      a.started = true;
      stamp(a, at, p);
    } else {
      if (at.x === a.last.x && at.y === a.last.y) return;
      trace(a.last, at, point => stamp(a, point, { x: point.x + .5, y: point.y + .5 }), isRoad(kind) && brush === 1);
    }
    a.last = at;
    setDraft({ ...a.draft });
  }

  function finish(e: Pointer<HTMLElement>) {
    const a = stroke.current;
    if (!a || a.pointer !== e.pointerId) return;
    update(e, true);
    if (a.tool !== 'pan' && (!a.palette || within(map, local(e)))) commit(a.draft);
    cancel();
  }
  const handlers = {
    onPointerMove: (e: Pointer<HTMLElement>) => update(e), onPointerUp: finish,
    onPointerCancel: cancel, onLostPointerCapture: (e: Pointer<HTMLElement>) => {
      if (stroke.current?.pointer === e.pointerId) cancel();
    },
  };
  const hint = {
    paint: planting ? 'Nhấn để đặt cây hoặc kéo để trồng liên tiếp' : 'Giữ và kéo để tô nhiều ô liên tiếp',
    erase: 'Kéo để xóa cây hoặc trả nền về cỏ non',
    move: 'Kéo cây trên bản đồ đến vị trí mới',
    pan: 'Phóng to rồi kéo để di chuyển khung nhìn',
  };
  return <>
    <aside className={s.library} aria-label="Thư viện vật liệu">
      <div className={s.libraryTitle}><Icon name="layers" size={21}/>Thư viện</div>
      <div className={s.groups}>
        {groups.map(({ title, items }) => <section key={title}>
          <h2>{title}</h2>
          <div className={s.cards}>{(items as Material[]).map(id =>
            <button key={id} type="button" aria-label={nameOf(id)} title={'Kéo thả hoặc chọn ' + nameOf(id)}
              aria-pressed={tool === 'paint' && kind === id} onPointerDown={e => start(e, id)}
              onClick={() => { setTool('paint'); setKind(id); }} {...handlers}>
              <span className={s.thumb}>{isPlant(id)
                ? <span style={{ backgroundImage: 'url(' + sprites[id].src + ')' }} />
                : <Sample kind={id}/>}</span>
              {nameOf(id)}
              {tool === 'paint' && kind === id && <i><Icon name="check" size={12}/></i>}
            </button>)}</div>
        </section>)}
      </div>
      <button type="button" className={s.help} onClick={help}><Icon name="help" size={17}/>Hướng dẫn & phím tắt</button>
    </aside>
    <section className={s.workspace} data-wide={wideView} aria-label="Khu vực chỉnh sửa">
      <div className={s.toolbar}>
        <div className={s.cluster}>
          {(Object.keys(tools) as Tool[]).map(id => <Action key={id} icon={id} title={tools[id]}
            active={active === id} onClick={() => setTool(id)}/>)}
        </div>
        <div className={s.sizing}>
          <span>{planting ? 'Cỡ cây' : 'Cỡ cọ'}</span>
          <Action icon="minus" size={15} title="Giảm kích thước" disabled={size <= 1 || tool === 'pan' || tool === 'move'} onClick={() => setSize(size - 1)}/>
          <strong>{size}{!planting && <span> ô</span>}</strong>
          <Action icon="plus" size={15} title="Tăng kích thước" disabled={size >= 5 || tool === 'pan' || tool === 'move'} onClick={() => setSize(size + 1)}/>
        </div>
        <div className={s.zoom}>
          <Action icon="grid" title="Lưới ô" active={showGrid} onClick={() => setGrid(!showGrid)}/>
          <span/>
          <Action icon="minus" title="Thu nhỏ" disabled={zoom <= 1} onClick={() => changeZoom(.8)}/>
          <button type="button" title="Vừa khung" onClick={fit}>{Math.round(zoom * 100)}%</button>
          <Action icon="plus" title="Phóng to" disabled={zoom >= 6} onClick={() => changeZoom(1.25)}/>
          <Action icon="fit" title="Vừa khung bản đồ" onClick={fit}/>
          <Action icon={wideView ? 'minimize' : 'maximize'} title={wideView ? 'Hiện thư viện' : 'Mở rộng khung nhìn'}
            active={wideView} onClick={() => setWideView(v => !v)}/>
        </div>
      </div>
      <div ref={viewport} className={s.viewport} tabIndex={0} aria-label="Bản đồ" data-tool={active}
        onContextMenu={e => e.preventDefault()} onPointerDown={e => start(e)}
        onPointerLeave={() => setHover(undefined)} {...handlers}>
        <div style={{ width, height, left: (view.w - width) / 2 + pan.x, top: (view.h - height) / 2 + pan.y }} className={s.paper}>
          <canvas ref={canvas} width={map.cols * pixels} height={map.rows * pixels} aria-label="Bản đồ đang chỉnh sửa"/>
          {showGrid && <div className={s.grid} style={{ backgroundSize: unit + 'px ' + unit + 'px' }}/>}
          {bounds && preview && <div className={s.preview} data-mode={active} style={{
            left: bounds.left * unit / tile, top: bounds.top * unit / tile, width: bounds.w * unit / tile,
            height: bounds.h * unit / tile, backgroundImage: 'url(' + sprites[preview.kind].src + ')',
          }}/>}
          {hovered && !preview && (active === 'erase' || (active === 'paint' && !planting)) &&
            <div className={s.brush} style={{ left: (hovered.x - Math.floor((brush - 1) / 2)) * unit,
              top: (hovered.y - Math.floor((brush - 1) / 2)) * unit, width: brush * unit, height: brush * unit }}>
              {active === 'paint' && !isPlant(kind) && <Sample kind={kind}/>}
            </div>}
        </div>
      </div>
      <footer className={s.status}>
        <Icon name="mouse" size={15}/><span>{hint[active]}</span>
        <b>{active === 'paint' ? nameOf(kind) : tools[active]}</b>
        <span>{hovered ? 'X ' + (hovered.x + 1) + ' · Y ' + (hovered.y + 1) : ''}</span>
        <span>{map.cols} × {map.rows} ô</span>
      </footer>
    </section>
    {drag && !hovered && <div className={s.ghost} style={{ left: drag.x, top: drag.y }}>
      {isPlant(kind) ? <span style={{ backgroundImage: 'url(' + sprites[kind].src + ')' }}/> : <Sample kind={kind}/>}
    </div>}
  </>;
}
