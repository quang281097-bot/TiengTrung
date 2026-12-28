import { memo, useEffect, useId, useRef, useState } from 'react';
import { clamp, type Point } from '../life/walkMap';
import { NEW_MAP_H, NEW_MAP_W } from './newCityLayout';

export function useCityCamera(pos: Point, zoom: number, maxScale: number) {
  const viewportRef = useRef<HTMLElement>(null);
  const [viewport, setViewport] = useState({ w: 960, h: 720, dpr: 1 });

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const update = () => setViewport({ w: el.clientWidth, h: el.clientHeight, dpr: window.devicePixelRatio || 1 });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    window.addEventListener('resize', update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  const { w, h, dpr } = viewport;
  const fitX = w / NEW_MAP_W;
  const fitY = h / NEW_MAP_H;
  const scale = clamp(Math.max(fitX, fitY, 1) * zoom, Math.min(fitX, fitY) * 0.95, maxScale);
  const overflowX = NEW_MAP_W * scale - w;
  const overflowY = NEW_MAP_H * scale - h;
  const x = overflowX <= 0 ? overflowX / 2 : clamp(pos.x * scale - w / 2, 0, overflowX);
  const y = overflowY <= 0 ? overflowY / 2 : clamp(pos.y * scale - h * 0.56, 0, overflowY);

  // Align the whole scene to device pixels without rounding gameplay or pointer coordinates.
  const snap = (offset: number) => Math.round(offset * dpr) / dpr;
  const transform = `translate3d(${-snap(x)}px, ${-snap(y)}px, 0) scale(${scale})`;
  return { viewportRef, scale, transform };
}

// Only the static artwork needs edge contrast. Keep the sprites and labels on their own layer.
export const CityBackdrop = memo(function CityBackdrop({ src, className }: { src: string; className: string }) {
  const id = useId();
  return (
    <div className={className}>
      <svg width="0" height="0" aria-hidden style={{ position: 'absolute' }}>
        <filter id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feConvolveMatrix order="3" kernelMatrix="0 -0.09 0 -0.09 1.36 -0.09 0 -0.09 0" preserveAlpha="true" />
        </filter>
      </svg>
      {/* Keep the original pixel grid, including locally imported blob URLs. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt="Bản đồ Thành phố DoDo"
        width={NEW_MAP_W}
        height={NEW_MAP_H}
        style={{ display: 'block', filter: `url(#${id})` }}
        draggable={false}
      />
    </div>
  );
});
