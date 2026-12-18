import { useEffect, useRef, useState } from 'react';
import { distance, type Point } from './walkMap';

type CatState = {
  x: number;
  y: number;
  facingLeft: boolean;
  moving: boolean;
  stepFrame: 0 | 1;
};

/**
 * Mèo Mướp pixel 16×16 bám theo nhân vật Tiểu Tuyết sau khi hoàn thành nhiệm vụ nhận nuôi mèo (`cat` trong `dodoLife.worn`).
 * Có hoạt ảnh bước chân 2 khung hình khi đi theo và vẫy đuôi nhẹ khi đứng nghỉ.
 */
export function PixelCat({ target, house = false }: { target: Point; house?: boolean }) {
  const followDistance = house ? 54 : 38;
  const targetRef = useRef(target);
  targetRef.current = target;

  const posRef = useRef<Point>({ x: target.x - followDistance, y: target.y + 4 });
  const facingLeftRef = useRef(false);
  const stepAccumRef = useRef(0);
  const stepFrameRef = useRef<0 | 1>(0);

  const [cat, setCat] = useState<CatState>(() => ({
    x: target.x - followDistance,
    y: target.y + 4,
    facingLeft: false,
    moving: false,
    stepFrame: 0,
  }));

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const cur = posRef.current;
      const goal = targetRef.current;
      const dist = distance(cur, goal);

      // Nếu người chơi dịch chuyển tức thời (đổi khu/vào nhà), đưa mèo tới sát bên ngay.
      if (dist > 360) {
        const snapped = { x: goal.x - followDistance, y: goal.y + 4 };
        posRef.current = snapped;
        setCat({
          x: snapped.x,
          y: snapped.y,
          facingLeft: facingLeftRef.current,
          moving: false,
          stepFrame: 0,
        });
      } else if (dist > followDistance) {
        const dx = goal.x - cur.x;
        const dy = goal.y - cur.y;
        const speed = Math.min(260, Math.max(95, (dist - followDistance) * 4.2));
        const step = Math.min(dist - followDistance, speed * dt);
        const nx = cur.x + (dx / dist) * step;
        const ny = cur.y + (dy / dist) * step;
        posRef.current = { x: nx, y: ny };

        if (Math.abs(dx) > 1.5) facingLeftRef.current = dx < 0;
        stepAccumRef.current += step;
        if (stepAccumRef.current >= 14) {
          stepAccumRef.current = 0;
          stepFrameRef.current = stepFrameRef.current === 0 ? 1 : 0;
        }

        setCat({
          x: nx,
          y: ny,
          facingLeft: facingLeftRef.current,
          moving: true,
          stepFrame: stepFrameRef.current,
        });
      } else {
        setCat((prev) =>
          prev.moving
            ? {
                ...prev,
                moving: false,
                stepFrame: 0,
              }
            : prev,
        );
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [followDistance]);

  const size = house ? 52 : 34;

  return (
    <div
      role="img"
      aria-label="Mèo Mướp"
      style={{
        position: 'absolute',
        left: cat.x,
        top: cat.y,
        width: size,
        height: size,
        transform: `translate(-50%, -88%) scaleX(${cat.facingLeft ? -1 : 1})`,
        pointerEvents: 'none',
        zIndex: Math.round(cat.y) - 1,
        imageRendering: 'pixelated',
      }}
    >
      <svg
        viewBox="0 0 16 16"
        width={size}
        height={size}
        shapeRendering="crispEdges"
        style={{
          display: 'block',
          overflow: 'visible',
          transform: cat.moving && cat.stepFrame === 1 ? 'translateY(-1.5px)' : 'none',
          transition: 'transform 70ms steps(1)',
        }}
      >
        {/* Bóng dưới chân */}
        <rect x="3" y="14" width="10" height="2" fill="#4f2912" opacity="0.28" />

        {/* Đuôi cong (vẫy giữa 2 vị trí) */}
        {cat.stepFrame === 0 ? (
          <>
            <rect x="1" y="7" width="2" height="2" fill="#c96b27" />
            <rect x="2" y="9" width="2" height="2" fill="#e69138" />
            <rect x="1" y="6" width="1" height="1" fill="#ffd99a" />
          </>
        ) : (
          <>
            <rect x="0" y="8" width="2" height="2" fill="#c96b27" />
            <rect x="2" y="9" width="2" height="2" fill="#e69138" />
            <rect x="0" y="7" width="1" height="1" fill="#ffd99a" />
          </>
        )}

        {/* Thân mèo mướp cam */}
        <rect x="4" y="8" width="7" height="5" fill="#f3a645" />
        <rect x="5" y="8" width="1" height="2" fill="#b9581f" />
        <rect x="7" y="8" width="1" height="2" fill="#b9581f" />
        <rect x="9" y="8" width="1" height="2" fill="#b9581f" />
        {/* Bụng trắng kem */}
        <rect x="6" y="11" width="4" height="2" fill="#fff1d6" />

        {/* Vòng cổ đỏ + chuông vàng nhỏ */}
        <rect x="9" y="7" width="3" height="1" fill="#d93829" />
        <rect x="11" y="8" width="2" height="2" fill="#ffe15c" />
        <rect x="11" y="8" width="1" height="1" fill="#fff9c4" />

        {/* Đầu + tai mèo */}
        <rect x="9" y="2" width="1" height="2" fill="#c96b27" />
        <rect x="13" y="2" width="1" height="2" fill="#c96b27" />
        <rect x="9" y="3" width="6" height="5" fill="#ffbf61" />
        {/* Sọc trán chữ M */}
        <rect x="11" y="3" width="1" height="1" fill="#b9581f" />
        <rect x="13" y="3" width="1" height="1" fill="#b9581f" />
        {/* Mắt + mũi hồng */}
        <rect x="11" y="5" width="1" height="1" fill="#3a2013" />
        <rect x="14" y="5" width="1" height="1" fill="#3a2013" />
        <rect x="13" y="6" width="1" height="1" fill="#f07b7b" />
        <rect x="10" y="6" width="1" height="1" fill="#fff1d6" />

        {/* Chân bước 2 khung hình */}
        {cat.moving && cat.stepFrame === 1 ? (
          <>
            <rect x="4" y="13" width="2" height="2" fill="#fff1d6" />
            <rect x="9" y="12" width="2" height="2" fill="#fff1d6" />
            <rect x="10" y="13" width="2" height="2" fill="#e69138" />
          </>
        ) : (
          <>
            <rect x="5" y="13" width="2" height="2" fill="#fff1d6" />
            <rect x="9" y="13" width="2" height="2" fill="#fff1d6" />
          </>
        )}
      </svg>
    </div>
  );
}
