import { CanvasTexture, RepeatWrapping, SRGBColorSpace, type Texture } from 'three';

export type TextureSet = {
  map: CanvasTexture;
  bumpMap: CanvasTexture;
};

function makeCanvas(w: number, h: number) {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  return cv;
}

function rng(seedStart: number) {
  let s = seedStart >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function wrapTex(cv: HTMLCanvasElement, repeatX: number, repeatY: number, isColor = true) {
  const tex = new CanvasTexture(cv);
  if (isColor) tex.colorSpace = SRGBColorSpace;
  tex.wrapS = tex.wrapT = RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  return tex;
}

// 1. Hand-painted meadow grass with mossy variation, clover & soft soil warmth
export function createGrassSet(track: (t: Texture) => void): TextureSet {
  const col = makeCanvas(512, 512);
  const c = col.getContext('2d')!;
  const bmp = makeCanvas(512, 512);
  const b = bmp.getContext('2d')!;
  const rand = rng(101);

  c.fillStyle = '#6f9653';
  c.fillRect(0, 0, 512, 512);
  b.fillStyle = '#808080';
  b.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 64; i++) {
    const x = rand() * 512, y = rand() * 512, r = 30 + rand() * 75;
    const g = c.createRadialGradient(x, y, 4, x, y, r);
    const warm = i % 3 === 0;
    const dark = i % 3 === 1;
    g.addColorStop(0, warm ? 'rgba(154, 189, 98, 0.36)' : dark ? 'rgba(72, 108, 56, 0.34)' : 'rgba(118, 154, 78, 0.28)');
    g.addColorStop(1, 'rgba(111, 150, 83, 0)');
    c.fillStyle = g;
    c.fillRect(x - r, y - r, r * 2, r * 2);
  }

  c.lineCap = 'round';
  b.lineCap = 'round';
  for (let i = 0; i < 2200; i++) {
    const x = rand() * 512, y = rand() * 512;
    const h = 5 + rand() * 10;
    const tilt = (rand() - 0.5) * 6;
    c.strokeStyle = i % 4 === 0 ? '#9cc26e' : i % 4 === 1 ? '#587e42' : i % 4 === 2 ? '#7ea75b' : '#8cb364';
    c.lineWidth = 1.4 + rand() * 1.3;
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + tilt * 0.5, y - h * 0.6, x + tilt, y - h);
    c.stroke();

    b.strokeStyle = i % 2 === 0 ? '#b0b0b0' : '#646464';
    b.lineWidth = 1.8;
    b.beginPath();
    b.moveTo(x, y);
    b.lineTo(x + tilt, y - h);
    b.stroke();
  }

  // Scattered tiny white clovers & fallen peach blossom petals
  for (let i = 0; i < 85; i++) {
    const x = rand() * 512, y = rand() * 512;
    if (i % 3 === 0) {
      c.fillStyle = 'rgba(255, 206, 222, 0.85)';
      c.beginPath();
      c.ellipse(x, y, 2.8, 1.8, rand() * Math.PI, 0, Math.PI * 2);
      c.fill();
    } else {
      c.fillStyle = 'rgba(255, 249, 224, 0.82)';
      c.beginPath();
      c.arc(x, y, 2.1, 0, Math.PI * 2);
      c.fill();
    }
  }

  const map = wrapTex(col, 6, 5, true);
  const bumpMap = wrapTex(bmp, 6, 5, false);
  track(map); track(bumpMap);
  return { map, bumpMap };
}

// 2. Authentic Jiangnan Hand-Chiseled Bluestone Slabs (青石板) with mossy joints & chisel marks
export function createBluestoneSet(track: (t: Texture) => void, repeatX = 3, repeatY = 3): TextureSet {
  const col = makeCanvas(512, 512);
  const c = col.getContext('2d')!;
  const bmp = makeCanvas(512, 512);
  const b = bmp.getContext('2d')!;
  const rand = rng(211);

  // Dark mossy mortar seams
  c.fillStyle = '#4e554a';
  c.fillRect(0, 0, 512, 512);
  b.fillStyle = '#202020';
  b.fillRect(0, 0, 512, 512);

  const tones = ['#9aa19d', '#8e9693', '#a6aba4', '#868f8c', '#989f99', '#adb0a6'];
  const rows = 6;
  const rh = 512 / rows;

  for (let r = 0; r < rows; r++) {
    const y = r * rh;
    const cols = r % 2 === 0 ? 4 : 5;
    const cw = 512 / cols;
    const ox = (r % 2) * (cw * 0.45);
    for (let k = -1; k <= cols; k++) {
      const sx = k * cw + ox;
      const pad = 3.5;
      const w = cw - pad * 2;
      const h = rh - pad * 2;
      const tone = tones[Math.floor(rand() * tones.length)];

      const g = c.createLinearGradient(sx, y, sx + w, y + h);
      g.addColorStop(0, tone);
      g.addColorStop(1, '#757d79');
      c.fillStyle = g;
      c.beginPath();
      c.roundRect(sx + pad, y + pad, w, h, 5);
      c.fill();

      // Subtle warm sunlit stone patina & chisel texture
      for (let s = 0; s < 26; s++) {
        c.fillStyle = s % 2 ? 'rgba(255,250,235,0.08)' : 'rgba(42,50,48,0.10)';
        c.fillRect(sx + pad + rand() * w, y + pad + rand() * h, 8 + rand() * 14, 1.5);
      }

      // Edge bevel highlight
      c.strokeStyle = 'rgba(235, 240, 232, 0.24)';
      c.lineWidth = 1.6;
      c.stroke();

      // Bump slab relief
      b.fillStyle = '#d4d4d4';
      b.beginPath();
      b.roundRect(sx + pad, y + pad, w, h, 5);
      b.fill();
      for (let s = 0; s < 14; s++) {
        b.fillStyle = s % 2 ? '#e4e4e4' : '#b2b2b2';
        b.fillRect(sx + pad + rand() * w, y + pad + rand() * h, 10, 2);
      }
    }
  }

  // Moss creeping softly along stone joints
  for (let i = 0; i < 60; i++) {
    const my = Math.round(rand() * rows) * rh + (rand() - 0.5) * 8;
    const mx = rand() * 512;
    c.fillStyle = 'rgba(98, 134, 68, 0.36)';
    c.beginPath();
    c.ellipse(mx, my, 5 + rand() * 10, 2.5 + rand() * 4, rand() * 0.4, 0, Math.PI * 2);
    c.fill();
  }

  const map = wrapTex(col, repeatX, repeatY, true);
  const bumpMap = wrapTex(bmp, repeatX, repeatY, false);
  track(map); track(bumpMap);
  return { map, bumpMap };
}

// 3. Warm courtyard paving stones (slightly warmer limestone for cozy tea courtyard)
export function createCourtyardStoneSet(track: (t: Texture) => void): TextureSet {
  const col = makeCanvas(512, 512);
  const c = col.getContext('2d')!;
  const bmp = makeCanvas(512, 512);
  const b = bmp.getContext('2d')!;
  const rand = rng(222);

  c.fillStyle = '#6f6a58';
  c.fillRect(0, 0, 512, 512);
  b.fillStyle = '#222222';
  b.fillRect(0, 0, 512, 512);

  const stones = ['#cec3ad', '#c2b69e', '#d6ccb6', '#b7ab93', '#c8bea8'];
  const rows = 6, cols = 6;
  const cw = 512 / cols, ch = 512 / rows;

  for (let r = 0; r < rows; r++) {
    for (let k = -1; k <= cols; k++) {
      const sx = k * cw + (r % 2) * (cw * 0.5);
      const y = r * ch;
      const pad = 3.5;
      const w = cw - pad * 2, h = ch - pad * 2;
      const tone = stones[Math.floor(rand() * stones.length)];
      const g = c.createLinearGradient(sx, y, sx + w, y + h);
      g.addColorStop(0, tone);
      g.addColorStop(1, '#9d917c');
      c.fillStyle = g;
      c.beginPath();
      c.roundRect(sx + pad, y + pad, w, h, 7);
      c.fill();
      c.strokeStyle = 'rgba(255, 250, 236, 0.28)';
      c.lineWidth = 1.6;
      c.stroke();

      for (let s = 0; s < 16; s++) {
        c.fillStyle = s % 2 ? 'rgba(90, 78, 60, 0.10)' : 'rgba(255, 250, 238, 0.12)';
        c.fillRect(sx + pad + rand() * w, y + pad + rand() * h, 3, 3);
      }

      const bg = b.createRadialGradient(sx + cw * 0.5, y + ch * 0.5, 4, sx + cw * 0.5, y + ch * 0.5, cw * 0.58);
      bg.addColorStop(0, '#ededed');
      bg.addColorStop(0.84, '#c4c4c4');
      bg.addColorStop(1, '#3c3c3c');
      b.fillStyle = bg;
      b.beginPath();
      b.roundRect(sx + pad, y + pad, w, h, 7);
      b.fill();
    }
  }
  for (let i = 0; i < 48; i++) {
    c.fillStyle = 'rgba(112, 146, 76, 0.34)';
    c.beginPath();
    c.arc(rand() * 512, rand() * 512, 3 + rand() * 5, 0, Math.PI * 2);
    c.fill();
  }

  const map = wrapTex(col, 3.2, 3.2, true);
  const bumpMap = wrapTex(bmp, 3.2, 3.2, false);
  track(map); track(bumpMap);
  return { map, bumpMap };
}

// 4. Aged Honey-Oak & Dark Jiangnan Cedar Wood Planks (diffuse + bump)
export function createWoodSet(
  track: (t: Texture) => void,
  palette: [string, string, string],
  repeatX = 2,
  repeatY = 2,
  planks = 8,
): TextureSet {
  const col = makeCanvas(512, 512);
  const c = col.getContext('2d')!;
  const bmp = makeCanvas(512, 512);
  const b = bmp.getContext('2d')!;
  const rand = rng(palette[0].charCodeAt(1) * 37 + planks);

  const ph = 512 / planks;
  for (let p = 0; p < planks; p++) {
    const y0 = p * ph;
    const g = c.createLinearGradient(0, y0, 0, y0 + ph);
    g.addColorStop(0, palette[p % 3]);
    g.addColorStop(0.85, palette[(p + 1) % 3]);
    g.addColorStop(1, '#321a0d');
    c.fillStyle = g;
    c.fillRect(0, y0, 512, ph);

    b.fillStyle = '#c8c8c8';
    b.fillRect(0, y0, 512, ph);

    for (let s = 0; s < 18; s++) {
      const sy = y0 + 2 + rand() * (ph - 6);
      c.strokeStyle = s % 2 === 0 ? 'rgba(52, 26, 10, 0.17)' : 'rgba(255, 224, 180, 0.11)';
      c.lineWidth = 1.1 + rand() * 1.8;
      c.beginPath();
      c.moveTo(0, sy);
      c.bezierCurveTo(170, sy + (rand() - 0.5) * 8, 340, sy + (rand() - 0.5) * 8, 512, sy);
      c.stroke();

      b.strokeStyle = s % 2 === 0 ? '#a4a4a4' : '#dedede';
      b.lineWidth = 1.3;
      b.beginPath();
      b.moveTo(0, sy);
      b.lineTo(512, sy);
      b.stroke();
    }

    if (rand() > 0.45) {
      const kx = 60 + rand() * 390, ky = y0 + ph * (0.35 + rand() * 0.3);
      c.strokeStyle = 'rgba(54, 26, 10, 0.25)';
      c.lineWidth = 2;
      c.beginPath();
      c.ellipse(kx, ky, 14, 5, 0, 0, Math.PI * 2);
      c.stroke();
    }

    c.fillStyle = 'rgba(38, 18, 8, 0.72)';
    c.fillRect(0, y0 + ph - 2.5, 512, 2.5);
    c.fillStyle = 'rgba(255, 232, 198, 0.16)';
    c.fillRect(0, y0, 512, 1.5);
    b.fillStyle = '#202020';
    b.fillRect(0, y0 + ph - 3, 512, 3);

    const jointX = ((p * 173 + 95) % 420) + 40;
    c.fillStyle = 'rgba(38, 18, 8, 0.58)';
    c.fillRect(jointX, y0, 2.5, ph);
    b.fillStyle = '#2b2b2b';
    b.fillRect(jointX, y0, 3, ph);
  }

  const map = wrapTex(col, repeatX, repeatY, true);
  const bumpMap = wrapTex(bmp, repeatX, repeatY, false);
  track(map); track(bumpMap);
  return { map, bumpMap };
}

// 5. Authentic Jiangnan Xiaoqingwa (小青瓦) Charcoal-Slate Curved Roof Tiles with moss patina!
export function createXiaoqingwaSet(track: (t: Texture) => void): TextureSet {
  const col = makeCanvas(512, 512);
  const c = col.getContext('2d')!;
  const bmp = makeCanvas(512, 512);
  const b = bmp.getContext('2d')!;
  const rand = rng(412);

  c.fillStyle = '#363b40';
  c.fillRect(0, 0, 512, 512);
  b.fillStyle = '#2d2d2d';
  b.fillRect(0, 0, 512, 512);

  const cols = 12, rows = 10;
  const tw = 512 / cols, th = 512 / rows;

  for (let r = 0; r < rows; r++) {
    const y = r * th;
    for (let k = 0; k < cols; k++) {
      const x = k * tw;
      const v = Math.floor(rand() * 18) - 9;
      // Blue-charcoal Jiangnan fired clay tile tone
      const cr = 68 + v, cg = 74 + v, cb = 80 + v;

      // Concave pan + convex barrel rib rhythm
      const g = c.createLinearGradient(x, y, x + tw, y);
      g.addColorStop(0.0, `rgb(${cr - 22},${cg - 22},${cb - 20})`);
      g.addColorStop(0.32, `rgb(${cr + 16},${cg + 18},${cb + 20})`);
      g.addColorStop(0.55, `rgb(${cr + 4},${cg + 5},${cb + 6})`);
      g.addColorStop(0.85, `rgb(${cr - 14},${cg - 14},${cb - 12})`);
      g.addColorStop(1.0, `rgb(${cr - 24},${cg - 24},${cb - 22})`);

      c.fillStyle = g;
      c.beginPath();
      c.moveTo(x + 1.5, y);
      c.lineTo(x + tw - 1.5, y);
      c.lineTo(x + tw - 1.5, y + th - 8);
      c.quadraticCurveTo(x + tw * 0.5, y + th + 5, x + 1.5, y + th - 8);
      c.closePath();
      c.fill();

      // Subtle weathered lime dust & moss patina
      if (rand() > 0.72) {
        c.fillStyle = 'rgba(116, 138, 86, 0.24)';
        c.beginPath();
        c.arc(x + tw * 0.5, y + th * 0.6, tw * 0.32, 0, Math.PI * 2);
        c.fill();
      }

      // Drip lip highlight & dark overlap shadow
      c.strokeStyle = 'rgba(218, 226, 232, 0.22)';
      c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(x + 3, y + th - 9);
      c.quadraticCurveTo(x + tw * 0.5, y + th + 3, x + tw - 3, y + th - 9);
      c.stroke();

      c.strokeStyle = 'rgba(14, 16, 20, 0.62)';
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(x + 1, y + th - 6);
      c.quadraticCurveTo(x + tw * 0.5, y + th + 7, x + tw - 1, y + th - 6);
      c.stroke();

      // Strong fluted barrel bump relief
      const bg = b.createLinearGradient(x, y, x + tw, y);
      bg.addColorStop(0, '#363636');
      bg.addColorStop(0.45, '#f2f2f2');
      bg.addColorStop(1, '#363636');
      b.fillStyle = bg;
      b.fillRect(x + 2, y, tw - 4, th - 4);
      b.fillStyle = '#141414';
      b.fillRect(x, y + th - 5, tw, 5);
    }
  }

  const map = wrapTex(col, 3.0, 1.5, true);
  const bumpMap = wrapTex(bmp, 3.0, 1.5, false);
  track(map); track(bumpMap);
  return { map, bumpMap };
}

// 6. Weathered Jiangnan White-Washed Plaster (粉墙 — soft cream-white with subtle damp rain patina!)
export function createJiangnanPlasterSet(track: (t: Texture) => void): TextureSet {
  const col = makeCanvas(512, 512);
  const c = col.getContext('2d')!;
  const bmp = makeCanvas(512, 512);
  const b = bmp.getContext('2d')!;
  const rand = rng(509);

  const grad = c.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0.0, '#e3dac8'); // Soft rain stain beneath eave coping
  grad.addColorStop(0.16, '#f4efe2');
  grad.addColorStop(0.82, '#efe8d8');
  grad.addColorStop(1.0, '#cfc7b6'); // Subtle dampness near stone foundation
  c.fillStyle = grad;
  c.fillRect(0, 0, 512, 512);

  b.fillStyle = '#808080';
  b.fillRect(0, 0, 512, 512);

  // Hand-troweled lime plaster brushwork + poetic Jiangnan ink-wash weathering streaks
  for (let i = 0; i < 650; i++) {
    const x = rand() * 512, y = rand() * 512, r = 8 + rand() * 26;
    c.fillStyle = i % 2 === 0 ? 'rgba(255,253,246,0.14)' : 'rgba(154,142,122,0.08)';
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
    b.fillStyle = i % 2 === 0 ? 'rgba(205,205,205,0.16)' : 'rgba(92,92,92,0.16)';
    b.beginPath();
    b.arc(x, y, r * 0.7, 0, Math.PI * 2);
    b.fill();
  }
  for (let i = 0; i < 18; i++) {
    const sx = rand() * 512;
    const sg = c.createLinearGradient(sx, 0, sx, 160 + rand() * 140);
    sg.addColorStop(0, 'rgba(104, 108, 100, 0.16)');
    sg.addColorStop(1, 'rgba(104, 108, 100, 0)');
    c.fillStyle = sg;
    c.fillRect(sx - 6, 0, 12 + rand() * 16, 260);
  }

  const map = wrapTex(col, 1, 1, true);
  const bumpMap = wrapTex(bmp, 1, 1, false);
  track(map); track(bumpMap);
  return { map, bumpMap };
}

// 7. Gnarled Peach / Willow Tree Bark (diffuse + deep vertical bump!)
export function createBarkSet(track: (t: Texture) => void): TextureSet {
  const col = makeCanvas(256, 512);
  const c = col.getContext('2d')!;
  const bmp = makeCanvas(256, 512);
  const b = bmp.getContext('2d')!;
  const rand = rng(707);

  c.fillStyle = '#5c4132';
  c.fillRect(0, 0, 256, 512);
  b.fillStyle = '#707070';
  b.fillRect(0, 0, 256, 512);

  for (let i = 0; i < 240; i++) {
    const x = rand() * 256, y = rand() * 512, len = 40 + rand() * 110;
    c.strokeStyle = i % 3 === 0 ? '#402a1f' : i % 3 === 1 ? '#785946' : '#533b2d';
    c.lineWidth = 2 + rand() * 4;
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + (rand() - 0.5) * 14, y + len * 0.5, x + (rand() - 0.5) * 8, y + len);
    c.stroke();

    b.strokeStyle = i % 2 === 0 ? '#242424' : '#e2e2e2';
    b.lineWidth = 3;
    b.beginPath();
    b.moveTo(x, y);
    b.lineTo(x, y + len);
    b.stroke();
  }
  // Subtle green lichen spots on old bark
  for (let i = 0; i < 22; i++) {
    c.fillStyle = 'rgba(118, 146, 86, 0.28)';
    c.beginPath();
    c.ellipse(rand() * 256, rand() * 512, 8 + rand() * 12, 5 + rand() * 8, 0, 0, Math.PI * 2);
    c.fill();
  }

  const map = wrapTex(col, 1, 2, true);
  const bumpMap = wrapTex(bmp, 1, 2, false);
  track(map); track(bumpMap);
  return { map, bumpMap };
}

// 8. Ghibli Alpha-Cutout Peach Blossom Cluster Card (512x512 transparent RGBA for InstancedMesh!)
export function createPeachCardTexture(track: (t: Texture) => void): CanvasTexture {
  const cv = makeCanvas(512, 512);
  const c = cv.getContext('2d')!;
  const rand = rng(888);
  c.clearRect(0, 0, 512, 512);

  // Soft green young leaves tucked at perimeter of blossom cluster
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + rand() * 0.4;
    const dist = 105 + rand() * 72;
    const lx = 256 + Math.cos(a) * dist;
    const ly = 256 + Math.sin(a) * dist;
    c.save();
    c.translate(lx, ly);
    c.rotate(a);
    c.fillStyle = i % 2 === 0 ? '#78a85a' : '#90be6e';
    c.beginPath();
    c.ellipse(0, 0, 34, 15, 0, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  // Organic fluffy overlapping 5-petal peach blossoms (irregular edge silhouette, ZERO square borders!)
  const tones = ['#ffbfd4', '#ffd9e6', '#f79fba', '#ffecf2', '#f490b0'];
  for (let i = 0; i < 42; i++) {
    const a = rand() * Math.PI * 2;
    const rDist = Math.sqrt(rand()) * 155;
    const cx = 256 + Math.cos(a) * rDist;
    const cy = 256 + Math.sin(a) * rDist;
    const size = 26 + rand() * 24;
    const tone = tones[Math.floor(rand() * tones.length)];

    c.save();
    c.translate(cx, cy);
    c.rotate(rand() * Math.PI);
    c.fillStyle = tone;
    for (let p = 0; p < 5; p++) {
      const pa = (p / 5) * Math.PI * 2;
      c.beginPath();
      c.ellipse(Math.cos(pa) * size * 0.56, Math.sin(pa) * size * 0.56, size * 0.48, size * 0.38, pa, 0, Math.PI * 2);
      c.fill();
    }
    // Delicate warm rose-gold stamen center
    c.fillStyle = '#e56f8c';
    c.beginPath();
    c.arc(0, 0, size * 0.22, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#ffe594';
    c.beginPath();
    c.arc(0, 0, size * 0.11, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  const tex = new CanvasTexture(cv);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 4;
  track(tex);
  return tex;
}

// 9. Alpha-Cutout Weeping Willow Vine Curtain Texture (512x512 transparent RGBA)
export function createWillowFrondTexture(track: (t: Texture) => void): CanvasTexture {
  const cv = makeCanvas(256, 512);
  const c = cv.getContext('2d')!;
  const rand = rng(919);
  c.clearRect(0, 0, 256, 512);

  // 4 delicate drooping willow stems with slender lance-shaped leaves
  const stems = [52, 108, 158, 208];
  for (const sx of stems) {
    const endY = 390 + rand() * 110;
    c.strokeStyle = '#6c8d48';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(sx, 0);
    c.quadraticCurveTo(sx + (rand() - 0.5) * 18, endY * 0.5, sx + (rand() - 0.5) * 14, endY);
    c.stroke();

    for (let y = 18; y < endY; y += 16) {
      for (const side of [-1, 1]) {
        c.save();
        c.translate(sx + side * 4, y);
        c.rotate(side * (0.45 + rand() * 0.35));
        c.fillStyle = (y + sx) % 3 === 0 ? '#97c468' : (y + sx) % 3 === 1 ? '#79a852' : '#aed478';
        c.beginPath();
        c.ellipse(side * 12, 6, 18, 4.8, side * 0.2, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }
    }
  }

  const tex = new CanvasTexture(cv);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 4;
  track(tex);
  return tex;
}

// 10. Glowing ribbed rice-paper lantern
export function createLanternTexture(track: (t: Texture) => void): CanvasTexture {
  const cv = makeCanvas(512, 256);
  const c = cv.getContext('2d')!;
  const grad = c.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#be2e1e');
  grad.addColorStop(0.22, '#ee652d');
  grad.addColorStop(0.55, '#ffa748');
  grad.addColorStop(0.82, '#eb5b29');
  grad.addColorStop(1, '#ae2619');
  c.fillStyle = grad;
  c.fillRect(0, 0, 512, 256);

  for (let y = 20; y < 245; y += 22) {
    c.strokeStyle = 'rgba(126, 28, 14, 0.35)';
    c.lineWidth = 3;
    c.beginPath(); c.moveTo(0, y); c.lineTo(512, y); c.stroke();
    c.strokeStyle = 'rgba(255, 236, 175, 0.28)';
    c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(0, y + 2); c.lineTo(512, y + 2); c.stroke();
  }
  for (let x = 0; x < 512; x += 42.66) {
    c.strokeStyle = 'rgba(128, 30, 14, 0.26)';
    c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 256); c.stroke();
  }
  c.strokeStyle = 'rgba(255, 224, 132, 0.56)';
  c.lineWidth = 3;
  for (let x = 64; x < 512; x += 128) {
    c.beginPath();
    c.moveTo(x, 94); c.lineTo(x + 26, 128); c.lineTo(x, 162); c.lineTo(x - 26, 128);
    c.closePath();
    c.stroke();
  }
  const tex = wrapTex(cv, 1, 1, true);
  track(tex);
  return tex;
}

// 11. Hanging Plum-Blossom Scroll, Carved Signboard, Lattice Window, Rug & Bamboo
export function createPlumScrollTexture(track: (t: Texture) => void): CanvasTexture {
  const cv = makeCanvas(256, 384);
  const c = cv.getContext('2d')!;
  c.fillStyle = '#e5d1aa';
  c.fillRect(0, 0, 256, 384);
  c.fillStyle = '#f6ebd4';
  c.fillRect(20, 24, 216, 336);
  c.strokeStyle = '#9c784c';
  c.lineWidth = 3;
  c.strokeRect(20, 24, 216, 336);

  c.strokeStyle = '#4b3328';
  c.lineWidth = 8;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(46, 334);
  c.quadraticCurveTo(96, 238, 152, 168);
  c.quadraticCurveTo(188, 120, 206, 72);
  c.stroke();
  c.lineWidth = 5;
  c.beginPath();
  c.moveTo(114, 214); c.quadraticCurveTo(164, 210, 202, 186);
  c.moveTo(148, 168); c.quadraticCurveTo(106, 136, 74, 108);
  c.stroke();

  const spots = [[154, 162], [182, 128], [202, 86], [192, 188], [164, 206], [104, 134], [82, 114], [128, 186]];
  for (const [x, y] of spots) {
    c.fillStyle = '#d9534f';
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      c.beginPath();
      c.arc(x + Math.cos(a) * 7, y + Math.sin(a) * 7, 6, 0, Math.PI * 2);
      c.fill();
    }
    c.fillStyle = '#ffe082';
    c.beginPath(); c.arc(x, y, 3, 0, Math.PI * 2); c.fill();
  }
  c.fillStyle = '#b93126';
  c.fillRect(46, 54, 18, 26);

  const tex = new CanvasTexture(cv);
  tex.colorSpace = SRGBColorSpace;
  track(tex);
  return tex;
}

export function createSignboardTexture(track: (t: Texture) => void): CanvasTexture {
  const cv = makeCanvas(512, 160);
  const c = cv.getContext('2d')!;
  const grad = c.createLinearGradient(0, 0, 0, 160);
  grad.addColorStop(0, '#4e2815');
  grad.addColorStop(1, '#33180b');
  c.fillStyle = grad;
  c.fillRect(0, 0, 512, 160);
  c.strokeStyle = '#e8ba62';
  c.lineWidth = 8;
  c.strokeRect(12, 12, 488, 136);
  c.lineWidth = 2.5;
  c.strokeRect(24, 24, 464, 112);

  c.fillStyle = '#fce299';
  c.font = 'bold 68px "Microsoft YaHei", "PingFang SC", serif';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText('多多茶馆', 256, 84);

  const tex = new CanvasTexture(cv);
  tex.colorSpace = SRGBColorSpace;
  track(tex);
  return tex;
}

export function createLatticeWindowTexture(track: (t: Texture) => void): CanvasTexture {
  const cv = makeCanvas(256, 256);
  const c = cv.getContext('2d')!;
  const grad = c.createRadialGradient(128, 128, 14, 128, 128, 180);
  grad.addColorStop(0, '#fff8da');
  grad.addColorStop(0.7, '#f8d898');
  grad.addColorStop(1, '#ddaa60');
  c.fillStyle = grad;
  c.fillRect(0, 0, 256, 256);

  c.strokeStyle = '#562e16';
  c.lineWidth = 12;
  c.strokeRect(6, 6, 244, 244);
  c.lineWidth = 6;
  for (const p of [64, 128, 192]) {
    c.beginPath();
    c.moveTo(p, 0); c.lineTo(p, 256);
    c.moveTo(0, p); c.lineTo(256, p);
    c.stroke();
  }
  // Traditional Jiangnan inner diamond lattice (冰裂/菱花格)
  c.strokeStyle = '#6e3d1e';
  c.lineWidth = 5;
  c.beginPath();
  c.moveTo(128, 36); c.lineTo(220, 128); c.lineTo(128, 220); c.lineTo(36, 128);
  c.closePath();
  c.stroke();

  const tex = new CanvasTexture(cv);
  tex.colorSpace = SRGBColorSpace;
  track(tex);
  return tex;
}

export function createRugTexture(track: (t: Texture) => void): CanvasTexture {
  const cv = makeCanvas(256, 256);
  const c = cv.getContext('2d')!;
  c.fillStyle = '#a22b23';
  c.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 3) {
    c.fillStyle = y % 6 === 0 ? 'rgba(255,220,170,0.06)' : 'rgba(40,8,4,0.08)';
    c.fillRect(0, y, 256, 1.5);
  }
  c.strokeStyle = '#ecc06b';
  c.lineWidth = 12;
  c.strokeRect(18, 18, 220, 220);
  c.lineWidth = 4;
  c.strokeRect(34, 34, 188, 188);
  for (const cy of [76, 128, 180]) {
    c.fillStyle = '#286058';
    c.beginPath();
    c.moveTo(128, cy - 22); c.lineTo(158, cy); c.lineTo(128, cy + 22); c.lineTo(98, cy);
    c.closePath();
    c.fill();
    c.strokeStyle = '#f2ce78';
    c.lineWidth = 4;
    c.stroke();
  }
  const tex = new CanvasTexture(cv);
  tex.colorSpace = SRGBColorSpace;
  track(tex);
  return tex;
}

export function createBambooTexture(track: (t: Texture) => void): CanvasTexture {
  const cv = makeCanvas(256, 256);
  const c = cv.getContext('2d')!;
  c.fillStyle = '#d7ab66';
  c.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 16) {
    for (let x = 0; x < 256; x += 32) {
      const ox = (y / 16) % 2 === 0 ? 0 : 16;
      c.fillStyle = '#e5be7c';
      c.fillRect((x + ox) % 256, y + 1, 28, 13);
      c.strokeStyle = '#9c6e34';
      c.lineWidth = 2;
      c.strokeRect((x + ox) % 256, y + 1, 28, 13);
    }
  }
  const tex = wrapTex(cv, 2, 1, true);
  track(tex);
  return tex;
}

// 12. Character craft textures
export function createFeatherTexture(track: (t: Texture) => void): CanvasTexture {
  const cv = makeCanvas(256, 256);
  const c = cv.getContext('2d')!;
  c.fillStyle = '#f5e4c4';
  c.fillRect(0, 0, 256, 256);
  c.strokeStyle = '#b48758';
  c.lineWidth = 4;
  c.lineCap = 'round';
  for (let y = 18; y < 256; y += 26) {
    const ox = (y / 26) % 2 === 0 ? 0 : 18;
    for (let x = -16; x < 272; x += 36) {
      c.beginPath();
      c.arc(x + ox, y, 13, 0.25 * Math.PI, 0.75 * Math.PI);
      c.stroke();
    }
  }
  const tex = wrapTex(cv, 2, 2, true);
  track(tex);
  return tex;
}

export function createBrocadeTexture(track: (t: Texture) => void): CanvasTexture {
  const cv = makeCanvas(256, 256);
  const c = cv.getContext('2d')!;
  c.fillStyle = '#5c7c58';
  c.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 256; i += 4) {
    c.fillStyle = 'rgba(255,255,255,0.045)';
    c.fillRect(0, i, 256, 1);
    c.fillRect(i, 0, 1, 256);
  }
  c.strokeStyle = 'rgba(232, 206, 136, 0.34)';
  c.lineWidth = 2;
  for (let y = 32; y < 256; y += 64) {
    for (let x = 32; x < 256; x += 64) {
      c.beginPath(); c.arc(x, y, 14, 0, Math.PI * 2); c.stroke();
      c.beginPath(); c.arc(x, y, 5, 0, Math.PI * 2); c.stroke();
    }
  }
  const tex = wrapTex(cv, 2, 2, true);
  track(tex);
  return tex;
}

export function createTabbyTexture(track: (t: Texture) => void): CanvasTexture {
  const cv = makeCanvas(256, 256);
  const c = cv.getContext('2d')!;
  c.fillStyle = '#e79b4b';
  c.fillRect(0, 0, 256, 256);
  c.fillStyle = '#be6a24';
  for (let y = 12; y < 256; y += 34) {
    c.beginPath();
    c.moveTo(0, y);
    c.quadraticCurveTo(128, y + 14, 256, y);
    c.lineTo(256, y + 13);
    c.quadraticCurveTo(128, y + 26, 0, y + 13);
    c.closePath();
    c.fill();
  }
  const tex = wrapTex(cv, 1, 1, true);
  track(tex);
  return tex;
}

// 13. Submerged pebbled riverbed texture visible beneath translucent canal water!
export function createRiverbedTexture(track: (t: Texture) => void): CanvasTexture {
  const cv = makeCanvas(512, 512);
  const c = cv.getContext('2d')!;
  const rand = rng(999);
  c.fillStyle = '#335357';
  c.fillRect(0, 0, 512, 512);
  const pebbles = ['#4a6b68', '#3e5e5e', '#5d7b70', '#2e494d', '#687e6d'];
  for (let i = 0; i < 420; i++) {
    c.fillStyle = pebbles[Math.floor(rand() * pebbles.length)];
    c.beginPath();
    c.ellipse(rand() * 512, rand() * 512, 4 + rand() * 12, 3 + rand() * 8, rand() * Math.PI, 0, Math.PI * 2);
    c.fill();
  }
  const tex = wrapTex(cv, 1.5, 6, true);
  track(tex);
  return tex;
}

// 14. Soft radial contact AO blob texture (grounds benches, tables, planters, NPCs!)
export function createShadowBlobTexture(track: (t: Texture) => void): CanvasTexture {
  const cv = makeCanvas(128, 128);
  const c = cv.getContext('2d')!;
  const g = c.createRadialGradient(64, 64, 6, 64, 64, 60);
  g.addColorStop(0, 'rgba(26, 18, 12, 0.42)');
  g.addColorStop(0.55, 'rgba(26, 18, 12, 0.18)');
  g.addColorStop(1, 'rgba(26, 18, 12, 0)');
  c.fillStyle = g;
  c.fillRect(0, 0, 128, 128);
  const tex = new CanvasTexture(cv);
  track(tex);
  return tex;
}
