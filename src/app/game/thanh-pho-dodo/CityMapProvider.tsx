'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import type { previewGeometry } from './customCity';
import {
  CORE_RESIDENT_SPOTS, DODO_SPOT, DYNAMIC_RESIDENT_SLOTS, NEW_MAP_IMAGE,
  SITE_ANCHORS, isWalkable, siteAnchor, spawnFor, sidewalks,
} from './newCityLayout';
import s from './NewCityMap.module.css';

const previewKey = 'dodo:city-preview:v1';
type CityLayout = ReturnType<typeof previewGeometry> & { image: string };
const original: CityLayout = {
  image: NEW_MAP_IMAGE, sites: SITE_ANCHORS, residents: CORE_RESIDENT_SPOTS,
  dodo: DODO_SPOT, slots: DYNAMIC_RESIDENT_SLOTS, isWalkable, siteAnchor, spawnFor,
  routeTo: sidewalks.routeTo, slide: sidewalks.slide, pavement: sidewalks.pavement, visible: 0, missing: 0,
};
type MapMode = 'default' | 'published' | 'local';
type Preview = {
  layout: CityLayout;
  mode: MapMode;
  busy: boolean;
  message: string;
  open: (file: File) => void;
  reset: () => void;
};
const MapContext = createContext<Preview | null>(null);
export function useCityLayout() {
  return useContext(MapContext)?.layout ?? original;
}

// Bind exterior illustrations to the same image and anchor as the street,
// including maps published or previewed in the editor.
export function cityView(layout: CityLayout, site: string, shade = '') {
  const { cropX, cropY } = layout.siteAnchor(site);
  return {
    backgroundImage: (shade ? shade + ',' : '') + 'url("' + layout.image + '")',
    // The map is two old maps wide. Keep storefronts at their previous size.
    backgroundSize: (shade ? 'cover,' : '') + '200% auto',
    backgroundPosition: cropX + '% ' + cropY + '%',
    backgroundRepeat: 'no-repeat',
  };
}

export function CityMapProvider({ children }: { children: ReactNode }) {
  const [layout, setLayout] = useState(original);
  const [mode, setMode] = useState<MapMode>('default');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const generation = useRef(0);
  const cancel = useCallback(() => { generation.current++; }, []);

  // Save only validated layer data locally. No files, paths or URLs from the
  // user are sent to game progress or used as external image sources.
  const open = useCallback(async (input: File | string, targetMode: MapMode = 'local') => {
    const version = ++generation.current;
    setBusy(true);
    setMessage('');
    try {
      const restoring = typeof input === 'string';
      if ((restoring ? input.length : input.size) > 1_000_000) throw new Error('Tệp quá lớn. Chọn bố cục JSON dưới 1 MB.');
      const text = restoring ? input : await input.text();
      const { renderPreview } = await import('./customCity');
      if (version !== generation.current) return;
      const preview = await renderPreview(text);
      if (version !== generation.current) return;
      const image = URL.createObjectURL(preview.blob);
      setLayout({ ...preview.geometry, image });
      setMode(targetMode);
      if (!restoring) {
        try { localStorage.setItem(previewKey, preview.text); }
        catch { setMessage('Đã áp dụng cho lần chơi này. Trình duyệt không cho lưu bản đồ.'); }
      }
    } catch (error) {
      if (version === generation.current) {
        setMessage(error instanceof Error ? error.message : 'Không mở được bản đồ. Hãy chọn lại tệp JSON.');
      }
    } finally {
      if (version === generation.current) setBusy(false);
    }
  }, []);

  const loadPublished = useCallback(async () => {
    try {
      const res = await fetch('/api/game/dodo/map', { cache: 'no-store' });
      if (!res.ok) return false;
      const data: { layout?: string | null } = await res.json();
      if (data.layout) {
        await open(data.layout, 'published');
        return true;
      }
    } catch { /* Fall back to default map. */ }
    return false;
  }, [open]);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(previewKey);
    } catch { /* Device storage is optional. */ }
    if (saved) void open(saved, 'local');
    else void loadPublished();
    return cancel;
  }, [open, loadPublished, cancel]);
  useEffect(() => () => {
    if (layout !== original) URL.revokeObjectURL(layout.image);
  }, [layout]);
  function reset() {
    cancel();
    setBusy(false);
    setLayout(original);
    setMode('default');
    setMessage('');
    try { localStorage.removeItem(previewKey); }
    catch { setMessage('Đã trở về bản gốc cho lần chơi này. Trình duyệt không cho xóa bản lưu.'); }
    void loadPublished();
  }
  return <MapContext.Provider value={{ layout, mode, busy, message, open: f => void open(f, 'local'), reset }}>{children}</MapContext.Provider>;
}

export function MapImport() {
  const context = useContext(MapContext);
  const file = useRef<HTMLInputElement>(null);
  if (!context) return null;
  const { layout, mode, busy, message, open, reset } = context;
  const localActive = mode === 'local';
  return <div className={s.importPanel}>
    <div>
      <strong>
        {busy
          ? 'Đang mở bản đồ…'
          : localActive
            ? 'Bản chơi thử · ' + layout.visible + ' đồ vật'
            : mode === 'published'
              ? 'Bản đồ Admin · ' + layout.visible + ' đồ vật'
              : 'Bản đồ mặc định'}
      </strong>
      <small>
        {localActive
          ? 'Chỉ áp dụng trên trình duyệt này.'
          : mode === 'published'
            ? 'Đang dùng bố cục bản đồ đã lưu từ trình sửa map.'
            : 'Chơi thử bố cục từ trình sửa bản đồ pixel.'}
      </small>
    </div>
    <input type="file" accept=".json,application/json" hidden ref={file} aria-label="Bố cục thành phố JSON" onChange={e => {
      const selected = e.currentTarget.files?.[0];
      e.currentTarget.value = '';
      if (selected) open(selected);
    }}/>
    <button type="button" disabled={busy} onClick={() => file.current?.click()}>Nhập JSON</button>
    {(localActive || message) && <button type="button" disabled={busy} onClick={reset}>Dùng bản gốc</button>}
    {layout.missing > 0 && <small role="status">{layout.missing} địa điểm bị ẩn hoặc bị xóa. Game giữ điểm tương tác ở vị trí cũ.</small>}
    {message && <small role="alert">{message}</small>}
  </div>;
}
