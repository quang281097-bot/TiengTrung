import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three';

function makeCanvas(width: number, height: number) {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

function finalize(canvas: HTMLCanvasElement, repeat = true) {
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 4;
  if (repeat) {
    tex.wrapS = RepeatWrapping;
    tex.wrapT = RepeatWrapping;
  }
  return tex;
}

// Woven golden-straw bamboo texture for the oversized flat Nón quai thao (polar UVs).
export function hatTexture() {
  const canvas = makeCanvas(512, 512);
  if (!canvas) return null;
  const c = canvas.getContext('2d')!;
  const cx = 256, cy = 256;
  const grad = c.createRadialGradient(cx, cy, 8, cx, cy, 256);
  grad.addColorStop(0, '#ebd090');
  grad.addColorStop(0.55, '#e2be74');
  grad.addColorStop(0.88, '#d4a858');
  grad.addColorStop(1, '#c39142');
  c.fillStyle = grad;
  c.fillRect(0, 0, 512, 512);

  for (let r = 10; r < 254; r += 7) {
    c.strokeStyle = r % 14 === 0 ? 'rgba(130, 84, 30, 0.28)' : 'rgba(255, 245, 214, 0.26)';
    c.lineWidth = r % 14 === 0 ? 1.8 : 1.2;
    c.beginPath();
    c.arc(cx, cy, r, 0, Math.PI * 2);
    c.stroke();
  }
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    c.strokeStyle = i % 2 === 0 ? 'rgba(116, 72, 24, 0.28)' : 'rgba(255, 246, 220, 0.22)';
    c.lineWidth = i % 4 === 0 ? 2.4 : 1.3;
    c.beginPath();
    c.moveTo(cx + Math.cos(a) * 6, cy + Math.sin(a) * 6);
    c.lineTo(cx + Math.cos(a) * 255, cy + Math.sin(a) * 255);
    c.stroke();
  }
  c.fillStyle = '#c59244';
  c.beginPath();
  c.arc(cx, cy, 9, 0, Math.PI * 2);
  c.fill();
  return finalize(canvas, false);
}

// Fine matte cotton-linen indigo Áo bán tí with cross-collar lapel & scattered golden 5-pointed stars.
export function tunicTexture(baseColor: string) {
  const canvas = makeCanvas(512, 512);
  if (!canvas) return null;
  const c = canvas.getContext('2d')!;
  c.fillStyle = baseColor;
  c.fillRect(0, 0, 512, 512);

  // Delicate matte woven cotton grain
  for (let y = 0; y < 512; y += 3) {
    c.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.045)';
    c.fillRect(0, y, 512, 1.4);
  }
  for (let x = 0; x < 512; x += 3) {
    c.fillStyle = x % 6 === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.04)';
    c.fillRect(x, 0, 1.4, 512);
  }

  // Subtle cross-collar fold centered at u = 0.5 (x = 256, +Z front)
  c.strokeStyle = 'rgba(12, 18, 34, 0.52)';
  c.lineWidth = 8;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(292, 48);
  c.lineTo(179, 403);
  c.stroke();
  c.beginPath();
  c.moveTo(218, 48);
  c.lineTo(244, 212);
  c.stroke();

  c.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  c.lineWidth = 2.5;
  c.beginPath();
  c.moveTo(297, 48);
  c.lineTo(184, 403);
  c.stroke();

  function drawStar(cx: number, cy: number, rOut: number, rIn: number, rot: number) {
    c.save();
    c.translate(cx, cy);
    c.rotate(rot);
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const r = i % 2 === 0 ? rOut : rIn;
      if (i === 0) c.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    c.closePath();
    c.fillStyle = '#e8bf70';
    c.fill();
    c.strokeStyle = 'rgba(182, 130, 32, 0.65)';
    c.lineWidth = 1.4;
    c.stroke();
    c.restore();
  }

  const stars: [number, number, number, number, number][] = [
    // Front chest & waist
    [248, 250, 20, 9.0, 0.14],
    [300, 325, 16, 7.2, -0.22],
    [194, 174, 18, 8.0, 0.28],
    [318, 184, 18, 8.0, -0.12],
    [216, 376, 14, 6.2, 0.36],
    [264, 134, 13, 5.8, -0.32],
    [340, 266, 12, 5.4, 0.18],
    [170, 294, 15, 6.6, -0.2],
    [270, 430, 13, 5.8, 0.1],
    // Sides
    [122, 214, 17, 7.6, 0.22],
    [136, 362, 14, 6.2, -0.28],
    [390, 218, 17, 7.6, -0.18],
    [378, 366, 14, 6.2, 0.28],
    // Back
    [48, 192, 18, 8.0, 0.15],
    [464, 200, 17, 7.6, -0.2],
    [76, 332, 16, 7.2, -0.15],
    [434, 342, 15, 6.8, 0.24],
    [20, 418, 13, 5.8, 0.1],
    [492, 418, 13, 5.8, -0.1],
    [94, 122, 12, 5.4, 0.38],
    [418, 126, 12, 5.4, -0.34],
  ];
  for (const [x, y, ro, ri, rot] of stars) drawStar(x, y, ro, ri, rot);

  // Subtle hem stitch shading
  c.fillStyle = 'rgba(10, 15, 28, 0.32)';
  c.fillRect(0, 496, 512, 16);

  return finalize(canvas, true);
}

// Warm golden-ochre pleated skirt fabric synced with 16 sculpted vertical folds.
export function skirtTexture() {
  const canvas = makeCanvas(512, 512);
  if (!canvas) return null;
  const c = canvas.getContext('2d')!;
  const grad = c.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#e39a29');
  grad.addColorStop(0.68, '#dc8c1e');
  grad.addColorStop(1, '#c87715');
  c.fillStyle = grad;
  c.fillRect(0, 0, 512, 512);

  const pleats = 16;
  for (let i = 0; i < pleats; i++) {
    const x0 = (i / pleats) * 512;
    const w = 512 / pleats;
    const g = c.createLinearGradient(x0, 0, x0 + w, 0);
    g.addColorStop(0.0, 'rgba(255, 226, 146, 0.26)');
    g.addColorStop(0.45, 'rgba(150, 72, 10, 0.25)');
    g.addColorStop(0.55, 'rgba(126, 56, 6, 0.30)');
    g.addColorStop(1.0, 'rgba(255, 226, 146, 0.26)');
    c.fillStyle = g;
    c.fillRect(x0, 0, w, 512);
  }
  for (let y = 0; y < 512; y += 3) {
    c.fillStyle = y % 6 === 0 ? 'rgba(255, 245, 218, 0.045)' : 'rgba(110, 52, 8, 0.035)';
    c.fillRect(0, y, 512, 1.2);
  }
  return finalize(canvas, true);
}

// Soft ivory cotton texture for Áo viên lĩnh inner sleeves and collar.
export function creamClothTexture() {
  const canvas = makeCanvas(256, 256);
  if (!canvas) return null;
  const c = canvas.getContext('2d')!;
  c.fillStyle = '#f2e9da';
  c.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 256; i += 3) {
    c.fillStyle = 'rgba(176, 150, 118, 0.065)';
    c.fillRect(0, i, 256, 1);
    c.fillRect(i, 0, 1, 256);
  }
  return finalize(canvas, true);
}

// Fine vertical silk strand sheen for black Quai thao tassels and sculpted hair.
export function silkTexture(baseColor: string) {
  const canvas = makeCanvas(256, 256);
  if (!canvas) return null;
  const c = canvas.getContext('2d')!;
  c.fillStyle = baseColor;
  c.fillRect(0, 0, 256, 256);
  for (let x = 0; x < 256; x += 3) {
    c.fillStyle = x % 6 === 0 ? 'rgba(255, 246, 232, 0.055)' : 'rgba(0, 0, 0, 0.12)';
    c.fillRect(x, 0, 1.4, 256);
  }
  return finalize(canvas, true);
}
