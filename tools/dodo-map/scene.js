// Nửa phía đông của phố DoDo. Tọa độ trong file tính từ mép trái khu mới (x = 756 trên bản đồ).
const INK = '#38231f';
const canvas = document.getElementById('map');
const c = canvas.getContext('2d');
let seed = 7;
const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
const surface = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(Error(src)); i.src = src; });
const fill = (color, x, y, w, h) => { c.fillStyle = color; c.fillRect(x, y, w, h); };
const frame = (x, y, w, h, color = INK) => { fill(color, x, y, w, 1); fill(color, x, y + h - 1, w, 1); fill(color, x, y, 1, h); fill(color, x + w - 1, y, 1, h); };
const box = (color, x, y, w, h, ink = INK) => { fill(color, x, y, w, h); frame(x, y, w, h, ink); };
function tone(hex, d) {
  const n = parseInt(hex.slice(1), 16);
  return 'rgb(' + [n >> 16, n >> 8 & 255, n & 255].map(v => Math.max(0, Math.min(255, Math.round(v + d)))).join(',') + ')';
}
function poly(color, points, ink = INK) {
  c.beginPath(); points.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath();
  c.fillStyle = color; c.fill();
  if (ink) { c.strokeStyle = ink; c.lineWidth = 1.4; c.stroke(); }
}

let city, plate;
const items = new Map(atlas.map(a => [a.id, a]));
const cache = new Map();
function sprite(id) {
  if (cache.has(id)) return cache.get(id);
  const a = items.get(id), s = surface(a.w, a.h), k = s.getContext('2d', { willReadFrequently: true });
  k.translate(-a.sourceX, -a.sourceY);
  if (a.mask) k.clip(new Path2D(a.mask));
  k.drawImage(city, 0, 0);
  for (const [x, y, w, h, dx, dy, dw, dh] of a.patches ?? []) k.drawImage(city, x, y, w, h, dx, dy, dw ?? w, dh ?? h);
  if (a.metal) {
    const d = k.getImageData(0, 0, a.w, a.h), p = d.data;
    for (let i = 0; i < p.length; i += 4)
      p[i + 3] = Math.max(0, Math.min(255, (146 - Math.max(p[i], p[i + 1], p[i + 2])) * 5, (36 - p[i + 1] + p[i + 2]) * 10));
    k.putImageData(d, 0, 0);
  }
  cache.set(id, s);
  return s;
}
// Đổi sắc độ trong một dải màu, giữ nguyên bóng và nét vẽ gốc.
function tint(src, from, to, hue, sat = 1, light = 1) {
  const s = surface(src.width, src.height), k = s.getContext('2d');
  k.drawImage(src, 0, 0);
  const d = k.getImageData(0, 0, s.width, s.height), p = d.data;
  for (let i = 0; i < p.length; i += 4) {
    const [r, g, b] = [p[i] / 255, p[i + 1] / 255, p[i + 2] / 255];
    const hi = Math.max(r, g, b), lo = Math.min(r, g, b), span = hi - lo;
    if (span < .07) continue;
    let h = hi === r ? (g - b) / span : hi === g ? 2 + (b - r) / span : 4 + (r - g) / span;
    h = (h * 60 + 360) % 360;
    if (from <= to ? h < from || h > to : h < from && h > to) continue;
    const l0 = (hi + lo) / 2, l = Math.min(1, l0 * light);
    const q = Math.min(1, (span / (1 - Math.abs(2 * l0 - 1) || 1)) * sat), a = q * Math.min(l, 1 - l);
    const f = n => { const t = (n + hue / 30) % 12; return l - a * Math.max(-1, Math.min(t - 3, 9 - t, 1)); };
    p[i] = f(0) * 255; p[i + 1] = f(8) * 255; p[i + 2] = f(4) * 255;
  }
  k.putImageData(d, 0, 0);
  return s;
}
function put(art, x, y, { flip = false, w, h } = {}) {
  const s = typeof art === 'string' ? sprite(art) : art;
  c.save();
  if (flip) { c.translate(x + (w ?? s.width), y); c.scale(-1, 1); } else c.translate(x, y);
  c.drawImage(s, 0, 0, w ?? s.width, h ?? s.height);
  c.restore();
}
const row = (id, y, ...xs) => xs.forEach(x => put(id, x, y));
function cut(x, y, r, b, shape) {
  const s = surface(r - x, b - y), k = s.getContext('2d');
  k.translate(-x, -y);
  if (shape) k.clip(new Path2D(shape));
  k.drawImage(city, 0, 0);
  return s;
}
const art = {};
function parts() {
  art.sash = cut(696, 221, 719, 259, 'M696 221H719V227H716V254H718V259H697V254H698V227H696Z');
  art.flower = cut(618, 817, 642, 857, 'M619 817H640V823H638V842H642V852H640V857H619V852H618V842H621V823H619Z');
  art.arch = cut(224, 555, 250, 601, 'M224 565L236 556L249 565V567H245V586H249V597H247V601H226V597H224V586H227V567H224Z');
  art.lit = cut(476, 295, 503, 321);
  art.lattice = cut(637, 279, 670, 307, 'M643 280H664Q670 281 670 293Q670 306 664 307H643Q637 306 637 293Q637 281 643 280Z');
  art.shop = cut(34, 873, 95, 908);
  art.books = cut(517, 877, 555, 914);
  art.books2 = cut(650, 891, 703, 918);
  art.door = cut(110, 880, 135, 925);
  art.tealDoor = cut(727, 886, 753, 932);
  art.pair = cut(519, 292, 557, 336);
  art.glass = cut(553, 612, 616, 666);
  art.awning = cut(72, 611, 173, 637, 'M75 611H170L173 630V633L170 637H75L72 633V630Z');
  const half = cut(109, 434, 203, 466, 'M109 442Q109 434 119 434H203V466H116Q109 466 109 459Z');
  art.hedge = surface(188, 32);
  const k = art.hedge.getContext('2d');
  k.drawImage(half, 0, 0); k.translate(188, 0); k.scale(-1, 1); k.drawImage(half, 0, 0);
  art.grass = surface(300, 120);
  art.grass.getContext('2d').drawImage(plate, 20, 230, 370, 180, 0, 0, 300, 146);
}

function wall(x, y, w, h, color, kind = 'brick') {
  fill(color, x, y, w, h);
  if (kind === 'brick') {
    for (let r = 0; r * 4 < h; r++) {
      for (let q = -8 + (r % 2) * 4; q < w; q += 8) {
        const a = Math.max(0, q), b = Math.min(w, q + 7);
        if (b > a) fill(tone(color, (rnd() - .5) * 20), x + a, y + r * 4, b - a, Math.min(3, h - r * 4));
      }
      if (r * 4 + 3 < h) fill(tone(color, 17), x, y + r * 4 + 3, w, 1);
    }
  } else if (kind === 'stone') {
    for (let r = 0; r * 9 < h; r++) {
      fill(tone(color, -20), x, y + r * 9, w, 1);
      for (let q = (r % 2) * 9; q < w; q += 18) fill(tone(color, -20), x + q, y + r * 9, 1, Math.min(9, h - r * 9));
    }
  } else for (let i = 0; i < w * h / 420; i++) fill(tone(color, -13), x + 3 + rnd() * (w - 10), y + 3 + rnd() * (h - 6), 2 + rnd() * 4, 1);
  fill('#0002', x, y, w, 4); fill('#0001', x, y + 4, w, 2);
  fill('#ffffff18', x + 1, y, 2, h); fill('#00000024', x + w - 4, y, 3, h);
  frame(x, y, w, h);
}
function tiles(x, y, w, h, color, gable = true) {
  fill(color, x, y, w, h);
  for (let r = 0; r * 6 < h; r++) {
    for (let q = -11 + (r % 2) * 6; q < w; q += 11) {
      const a = Math.max(0, q), b = Math.min(w, q + 10);
      if (b > a) fill(tone(color, (r ? 0 : 24) + (rnd() - .5) * 14), x + a, y + r * 6, b - a, Math.min(5, h - r * 6));
      if (q > 0) fill(tone(color, -42), x + q - 1, y + r * 6, 1, Math.min(6, h - r * 6));
    }
    if (r * 6 + 5 < h) fill(tone(color, -42), x, y + r * 6 + 5, w, 1);
  }
  frame(x, y, w, h);
  if (gable) for (const q of [x - 2, x + w - 6]) { box('#dfcfae', q, y - 5, 8, h + 5); fill('#f2e6c9', q + 1, y - 4, 3, h + 2); }
  fill('#4a3b3a', x - 2, y + h - 1, w + 4, 5); fill('#a7a09c', x - 1, y + h, w + 2, 2);
}
function flat(x, y, w, h, trim, floor) {
  box(trim, x, y, w, h);
  fill(tone(trim, 22), x + 1, y + 1, w - 2, 2);
  fill(tone(trim, -45), x + 1, y + h - 7, w - 2, 6);
  box(floor, x + 7, y + 6, w - 14, h - 19, tone(trim, -95));
  fill('#0003', x + 8, y + 7, w - 16, 6); fill('#0002', x + 8, y + 7, 4, h - 21);
  for (let i = 0; i < w / 14; i++) fill(tone(floor, -24), x + 14 + rnd() * (w - 34), y + 17 + rnd() * Math.max(1, h - 38), 3 + rnd() * 5, 1);
}
function sign(x, y, w, h, text, bg, fg, { size = h - 9, edge = tone(bg, -45), icon, gap = 0 } = {}) {
  c.beginPath(); c.roundRect(x, y, w, h, 3); c.fillStyle = INK; c.fill();
  c.beginPath(); c.roundRect(x + 1, y + 1, w - 2, h - 2, 2); c.fillStyle = edge; c.fill();
  c.beginPath(); c.roundRect(x + 3, y + 3, w - 6, h - 6, 1); c.fillStyle = bg; c.fill();
  fill('#ffffff30', x + 4, y + 2, w - 8, 1);
  c.font = `700 ${size}px "Microsoft YaHei"`; c.textAlign = 'center'; c.textBaseline = 'middle';
  const cx = x + w / 2 + (icon ? size * .62 : 0), cy = y + h / 2 + .5;
  c.letterSpacing = gap + 'px';
  c.fillStyle = '#0005'; c.fillText(text, cx + gap / 2, cy + 1); c.fillStyle = fg; c.fillText(text, cx + gap / 2, cy);
  c.letterSpacing = '0px';
  if (icon) icon(cx - c.measureText(text).width / 2 - size * .72 - 4, y + h / 2);
}
function awning(x, y, w, hue, sat = 1, light = 1) {
  put(hue === null ? art.awning : tint(art.awning, 330, 40, hue, sat, light), x, y, { w, h: 26 });
  fill('#0003', x + 5, y + 26, w - 10, 3);
}
function column(x, y, h, color = '#e8dcc0') {
  box(color, x, y, 9, h); fill(tone(color, 16), x + 2, y + 5, 2, h - 9); fill(tone(color, -42), x + 6, y + 1, 2, h - 2);
  box(tone(color, 8), x - 2, y, 13, 5); box(tone(color, -8), x - 2, y + h - 5, 13, 6);
}
function steps(x, y, w, n) { for (let i = 0; i < n; i++) box(['#d9ceb6', '#cabda3', '#bbae95'][i % 3], x - i * 4, y + i * 4, w + i * 8, 5); }
const shadow = (x, y, w) => { fill('#2b2a3a30', x + 3, y, w + 4, 5); fill('#2b2a3a18', x + 6, y + 5, w + 3, 3); };
function lawn(x, y, w, h, hedge = true) {
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  for (let q = 0; q < w; q += 290) for (let r = 0; r < h; r += 118) c.drawImage(art.grass, x + q, y + r);
  c.restore();
  frame(x, y, w, h, '#6f7f3c');
  if (hedge) fill('#0001', x + 1, y + 1, w - 2, 3);
}
const flowers = (x, y) => put('home-roses', x, y);

function school(x, b) {
  shadow(x, b, 284);
  for (const q of [x, x + 186]) {
    tiles(q + 4, b - 152, 90, 47, '#a8453c');
    wall(q, b - 101, 98, 101, '#b7603f');
    fill('#e6d8b6', q + 1, b - 53, 96, 4); fill('#8d7a5f', q + 1, b - 49, 96, 1);
    for (let i = 0; i < 3; i++) { put(art.sash, q + 9 + i * 29, b - 94); put(art.flower, q + 8 + i * 29, b - 45); }
  }
  wall(x + 92, b - 130, 100, 130, '#c26c47');
  poly('#8c3530', [[x + 84, b - 128], [x + 142, b - 178], [x + 200, b - 128]]);
  poly('#e6d8b6', [[x + 98, b - 131], [x + 142, b - 168], [x + 186, b - 131]]);
  poly('#c98055', [[x + 107, b - 134], [x + 142, b - 163], [x + 177, b - 134]]);
  c.beginPath(); c.arc(x + 142, b - 143, 10, 0, 7); c.fillStyle = INK; c.fill();
  c.beginPath(); c.arc(x + 142, b - 143, 8.5, 0, 7); c.fillStyle = '#fbf3da'; c.fill();
  fill(INK, x + 141, b - 149, 2, 7); fill(INK, x + 142, b - 144, 5, 2);
  sign(x + 100, b - 122, 84, 28, '学校', '#6d3428', '#fff1cf', { gap: 5 });
  row(art.sash, b - 88, x + 100, x + 131, x + 162);
  column(x + 108, b - 46, 42); column(x + 167, b - 46, 42);
  box('#d9caa6', x + 100, b - 51, 84, 7);
  put(art.pair, x + 123, b - 44, { h: 41 });
  steps(x + 112, b - 3, 60, 3);
}
function library(x, b) {
  shadow(x, b, 144);
  tiles(x + 5, b - 158, 134, 54, '#475a86');
  for (const q of [x + 28, x + 96]) {
    poly('#5a70a0', [[q - 4, b - 124], [q + 9, b - 140], [q + 22, b - 124]]);
    box('#e6d8b6', q, b - 126, 18, 17); box('#39607d', q + 4, b - 122, 10, 10); fill('#e6d8b6', q + 8, b - 122, 1, 10);
  }
  wall(x, b - 100, 144, 100, '#a95a42');
  for (let i = 0; i < 4; i++) put(art.sash, x + 11 + i * 33, b - 93, { h: 34 });
  box('#29435f', x + 1, b - 56, 142, 56);
  sign(x + 12, b - 57, 120, 25, '图书馆', '#29435f', '#fff4d8', { gap: 7, edge: '#6f8fae' });
  put(art.books, x + 7, b - 31, { w: 40, h: 28 }); put(art.books, x + 97, b - 31, { w: 40, h: 28 });
  put(tint(art.pair, 0, 60, 212, .9), x + 53, b - 31, { h: 31 });
  put('bookshelf', x + 6, b - 7, { w: 42, h: 20 });
}
function museum(x, b) {
  shadow(x, b, 146);
  flat(x + 8, b - 168, 130, 58, '#cfc3a5', '#9c9486');
  wall(x + 5, b - 112, 136, 104, '#d8caa8', 'stone');
  poly('#cdbd98', [[x - 3, b - 100], [x + 73, b - 140], [x + 149, b - 100]]);
  poly('#e9dcba', [[x + 16, b - 104], [x + 73, b - 133], [x + 130, b - 104]]);
  // Bình cổ trên trán tường.
  poly('#3f7f86', [[x + 68, b - 124], [x + 78, b - 124], [x + 76, b - 120], [x + 81, b - 114], [x + 77, b - 107], [x + 69, b - 107], [x + 65, b - 114], [x + 70, b - 120]]);
  fill('#d9efe4', x + 68, b - 115, 10, 2);
  box('#eadfc2', x - 3, b - 101, 152, 6);
  sign(x + 22, b - 97, 102, 24, '博物馆', '#7a3c2c', '#ffe9b0', { gap: 6 });
  fill('#41352f', x + 12, b - 70, 122, 60);
  put(art.pair, x + 54, b - 57, { h: 48 });
  for (const q of [x + 29, x + 94]) put(art.lit, q, b - 55, { w: 22, h: 30 });
  for (const q of [x + 11, x + 45, x + 92, x + 126]) column(q, b - 72, 64);
  steps(x + 4, b - 8, 138, 3);
}
function clinic(x, b) {
  shadow(x, b, 142);
  flat(x, b - 190, 142, 74, '#dce5e2', '#a9b3b1');
  put('market-ac', x + 14, b - 176); put('market-vent', x + 98, b - 172);
  wall(x, b - 118, 142, 118, '#ece9dc', 'plaster');
  fill('#4f9b88', x + 1, b - 118, 140, 5);
  for (const q of [x + 9, x + 109]) { put(art.sash, q, b - 106); }
  box('#fffdf3', x + 58, b - 111, 26, 26, '#3a7265'); fill('#d34c43', x + 68, b - 107, 6, 18); fill('#d34c43', x + 62, b - 101, 18, 6);
  sign(x + 27, b - 81, 88, 27, '诊所', '#3f8a78', '#ffffff', { gap: 6 });
  awning(x + 34, b - 52, 74, 164, .75);
  put(art.glass, x + 40, b - 27, { w: 62, h: 27 });
  for (const q of [x + 7, x + 109]) { put(art.sash, q + 1, b - 46, { h: 32 }); put('window-planter', q - 9, b - 15, { w: 38, h: 22 }); }
}
function bank(x, b) {
  shadow(x, b, 142);
  flat(x, b - 188, 142, 66, '#b8b8b1', '#8a8b89');
  put('bakery-ac', x + 104, b - 176);
  wall(x, b - 124, 142, 124, '#b7b3a5', 'stone');
  box('#d6d1bf', x - 3, b - 127, 148, 8);
  for (const q of [x + 11, x + 43, x + 76, x + 108]) put(art.sash, q, b - 115, { h: 33 });
  sign(x + 14, b - 79, 114, 28, '银行', '#5a2323', '#ffd66b', { gap: 8, edge: '#c79a43', icon: (q, y) => {
    c.beginPath(); c.arc(q, y, 8, 0, 7); c.fillStyle = '#8a5a17'; c.fill();
    c.beginPath(); c.arc(q, y, 6.5, 0, 7); c.fillStyle = '#f7c647'; c.fill(); fill('#8a5a17', q - 2, y - 2, 4, 4);
  } });
  fill('#3c3834', x + 8, b - 48, 126, 44);
  put(art.pair, x + 52, b - 43, { h: 39 });
  put(art.lit, x + 24, b - 41); put(art.lit, x + 91, b - 41);
  for (const q of [x + 9, x + 42, x + 91, x + 124]) column(q, b - 50, 46, '#d6d1bf');
  steps(x + 5, b - 4, 132, 2);
}
function post(x, b) {
  shadow(x, b, 134);
  tiles(x + 5, b - 178, 124, 58, '#3f7a56');
  wall(x, b - 116, 134, 116, '#cfa36a');
  for (let i = 0; i < 4; i++) put(art.flower, x + 8 + i * 31, b - 109);
  box('#2d6345', x + 1, b - 65, 132, 65);
  sign(x + 9, b - 66, 116, 27, '邮局', '#2d6345', '#ffe58a', { gap: 6, edge: '#79ad77', icon: (q, y) => {
    box('#fff6db', q - 9, y - 6, 18, 13); c.beginPath(); c.moveTo(q - 8, y - 5); c.lineTo(q, y + 1); c.lineTo(q + 8, y - 5); c.strokeStyle = INK; c.lineWidth = 1; c.stroke();
  } });
  put(tint(art.door, 0, 60, 140, .6), x + 54, b - 37, { h: 37 });
  put(art.shop, x + 6, b - 35, { w: 44, h: 28 }); put(art.shop, x + 84, b - 35, { w: 44, h: 28 });
}
function inn(x, b) {
  const s = tint(sprite('home'), 0, 34, 214, .62, .92), h = sprite('home'), mix = surface(h.width, h.height), k = mix.getContext('2d');
  // Chỉ nhuộm phần mái, giữ khung gỗ và tường màu kem.
  k.drawImage(h, 0, 0);
  k.save(); k.clip(new Path2D('M0 0H171V78H93L88 80L49 36L9 80L0 84Z')); k.drawImage(s, 0, 0); k.restore();
  shadow(x + 10, b - 8, 156);
  put(mix, x, b - 174);
  sign(x + 97, b - 93, 66, 25, '客栈', '#6b3a24', '#ffe7ad', { gap: 3 });
  put('lantern', x + 92, b - 63); put('lantern', x + 146, b - 63);
  put('home-roses', x + 7, b - 23);
}
function cinema(x, b) {
  shadow(x, b, 184);
  flat(x, b - 192, 184, 66, '#7b4a63', '#5f5560');
  wall(x, b - 128, 184, 128, '#8a4658');
  box('#2c2234', x + 14, b - 172, 156, 44);
  sign(x + 18, b - 170, 148, 40, '电影院', '#a92f3a', '#fff1b8', { size: 27, gap: 9, edge: '#f0b43f' });
  for (let i = 0; i < 18; i++) for (const y of [b - 169, b - 133]) fill(i % 2 ? '#fff6c4' : '#ffce52', x + 22 + i * 8, y, 2, 2);
  for (const q of [x + 11, x + 133]) {
    box('#e0b04a', q, b - 117, 40, 52); box('#24304a', q + 3, b - 114, 34, 46);
  }
  // Hai áp phích, một phim đêm trăng và một phim về mèo.
  c.beginPath(); c.arc(x + 38, b - 101, 6, 0, 7); c.fillStyle = '#ffe08a'; c.fill();
  poly('#4b7a78', [[x + 15, b - 70], [x + 27, b - 90], [x + 36, b - 78], [x + 42, b - 86], [x + 47, b - 70]], null);
  fill('#e98755', x + 137, b - 113, 32, 44);
  poly('#3a2a2c', [[x + 143, b - 73], [x + 143, b - 97], [x + 148, b - 91], [x + 158, b - 91], [x + 163, b - 97], [x + 163, b - 73]], null);
  fill('#ffe27a', x + 147, b - 86, 3, 3); fill('#ffe27a', x + 156, b - 86, 3, 3);
  row(art.sash, b - 111, x + 62, x + 99);
  box('#e0b04a', x + 6, b - 60, 172, 12); fill('#3b2632', x + 8, b - 58, 168, 8);
  for (let i = 0; i < 21; i++) fill(i % 2 ? '#fff6c4' : '#ffc23d', x + 11 + i * 8, b - 55, 3, 3);
  fill('#33222c', x + 8, b - 48, 168, 48);
  put(tint(art.pair, 0, 60, 350, 1.1), x + 54, b - 45, { h: 45 }); put(tint(art.pair, 0, 60, 350, 1.1), x + 94, b - 45, { h: 45 });
  for (const q of [x + 12, x + 138]) { put(art.lit, q, b - 42, { w: 34, h: 32 }); }
}
function opera(x, b) {
  shadow(x + 18, b - 8, 226);
  put(tint(tint(sprite('tea'), 95, 190, 8, 1.15, 1.02), 20, 28, 24), x, b - 203);
  sign(x + 60, b - 102, 82, 35, '戏院', '#6b1f1c', '#ffdc7a', { gap: 6, edge: '#d9a23c' });
  row('lantern5', b - 133, x + 27, x + 159);
  row('lantern', b - 59, x + 9, x + 64, x + 119, x + 173);
}
function sports(x, b) {
  shadow(x, b, 134);
  flat(x, b - 142, 134, 52, '#d5dbe0', '#9aa3aa');
  put('books-ac', x + 100, b - 133);
  wall(x, b - 92, 134, 92, '#d98a45');
  sign(x + 6, b - 87, 122, 25, '体育用品店', '#245a8c', '#ffffff', { size: 17, gap: 2 });
  awning(x + 6, b - 59, 122, 210, .8);
  put(art.door, x + 12, b - 34, { h: 34 });
  box('#5a3a26', x + 45, b - 33, 80, 28); fill('#bcd3d8', x + 47, b - 31, 76, 24); fill('#80604a', x + 47, b - 18, 76, 2);
  const ball = (q, y, r, color, line) => { c.beginPath(); c.arc(q, y, r, 0, 7); c.fillStyle = INK; c.fill(); c.beginPath(); c.arc(q, y, r - 1, 0, 7); c.fillStyle = color; c.fill(); fill(line, q - r + 1, y, r * 2 - 2, 1); fill(line, q, y - r + 1, 1, r * 2 - 2); };
  ball(x + 56, b - 24, 5, '#e88638', '#703716'); ball(x + 70, b - 24, 5, '#ffffff', '#444444'); ball(x + 84, b - 24, 5, '#f4d244', '#3a68a8');
  for (const [q, color] of [[x + 96, '#c93d3d'], [x + 109, '#3d74c9']]) poly(color, [[q, b - 30], [q + 10, b - 30], [q + 12, b - 26], [q + 9, b - 25], [q + 9, b - 19], [q + 1, b - 19], [q + 1, b - 25], [q - 2, b - 26]]);
  for (const [i, color] of ['#c94c42', '#4576b8', '#e2b23f', '#50935c', '#ece7da'].entries()) { fill(INK, x + 50 + i * 14, b - 13, 11, 6); fill(color, x + 51 + i * 14, b - 13, 9, 4); }
}
function court(x, y, w, h) {
  box('#b9634a', x, y, w, h, '#6d3a30'); fill('#3f7f8d', x + 9, y + 9, w - 18, h - 18);
  c.strokeStyle = '#f3ead2'; c.lineWidth = 2;
  c.strokeRect(x + 10, y + 10, w - 20, h - 20);
  c.beginPath(); c.moveTo(x + w / 2, y + 10); c.lineTo(x + w / 2, y + h - 10); c.stroke();
  c.beginPath(); c.arc(x + w / 2, y + h / 2, 15, 0, 7); c.stroke();
  for (const s of [0, 1]) {
    c.strokeRect(s ? x + w - 38 : x + 10, y + h / 2 - 15, 28, 30);
    const q = s ? x + w - 10 : x + 4;
    box('#5c6470', q + 1, y + h / 2 - 30, 4, 32); box('#f8f4e6', q - (s ? 7 : -1), y + h / 2 - 42, 13, 17); fill('#cf4d3e', q - (s ? 4 : -4), y + h / 2 - 36, 7, 6);
    fill('#e67a35', q - (s ? 8 : -6), y + h / 2 - 26, 8, 2);
  }
}
function ice(x, b) {
  shadow(x, b, 126);
  flat(x, b - 128, 126, 46, '#f3c6cd', '#c79aa2');
  wall(x, b - 84, 126, 84, '#f6dfd3', 'plaster');
  // Cây kem trên mái.
  poly('#d99a4e', [[x + 52, b - 118], [x + 74, b - 118], [x + 63, b - 92]]);
  for (const [q, y, color] of [[56, 122, '#f08ca4'], [70, 122, '#fff1c9'], [63, 131, '#9fd8bd']]) { c.beginPath(); c.arc(x + q, b - y, 9, 0, 7); c.fillStyle = INK; c.fill(); c.beginPath(); c.arc(x + q, b - y, 7.8, 0, 7); c.fillStyle = color; c.fill(); fill('#fff9', x + q - 4, b - y - 4, 3, 2); }
  sign(x + 9, b - 82, 108, 24, '冰淇淋店', '#d9607c', '#fff8ec', { size: 17, gap: 3 });
  awning(x + 6, b - 56, 114, 338, .8, 1.12);
  put(tint(art.door, 0, 60, 345, .7, 1.15), x + 13, b - 32, { h: 32 });
  box('#a85a69', x + 46, b - 31, 70, 25); fill('#cfeaf0', x + 48, b - 29, 66, 21);
  ['#f08ca4', '#fff1c9', '#8a5a44', '#9fd8bd', '#f7c04a', '#b7a0da'].forEach((color, i) => { c.beginPath(); c.arc(x + 54 + i * 11, b - 14, 5, Math.PI, 0); c.fillStyle = color; c.fill(); fill('#98707a', x + 49 + i * 11, b - 14, 10, 3); });
}
function buns(x, b) {
  shadow(x, b, 126);
  wall(x + 5, b - 76, 116, 76, '#ead7ae', 'plaster');
  for (const q of [x + 5, x + 114]) box('#7a3b28', q, b - 78, 7, 78);
  // Mái ngói men, dùng đúng nét mái tiệm trà.
  const roof = tint(cut(630, 217, 687, 269), 95, 190, 38, .75, 1.05);
  put(roof, x - 2, b - 128, { w: 65, h: 52 }); put(roof, x + 63, b - 128, { w: 65, h: 52, flip: true });
  frame(x - 2, b - 128, 130, 3);
  sign(x + 21, b - 92, 84, 26, '包子铺', '#8e2f23', '#ffe9b3', { size: 18, gap: 3 });
  put(art.pair, x + 15, b - 42, { w: 36, h: 42 });
  box('#5c3323', x + 57, b - 50, 54, 47); fill('#f3d38c', x + 60, b - 47, 48, 24);
  for (const q of [62, 85]) for (let i = 0; i < 3; i++) { box('#c79a58', x + q, b - 27 - i * 7, 20, 7, '#6b4826'); fill('#e5c587', x + q + 1, b - 26 - i * 7, 18, 1); }
  for (const q of [66, 73, 89, 96]) { c.beginPath(); c.arc(x + q, b - 41, 4, 0, 7); c.fillStyle = '#fffaf0'; c.fill(); fill('#c7b89e', x + q - 1, b - 45, 2, 1); }
  c.fillStyle = '#ffffff70'; for (const [q, y, r] of [[78, 54, 4], [83, 60, 5], [80, 67, 4]]) { c.beginPath(); c.arc(x + q, b - y, r, 0, 7); c.fill(); }
  put('lantern', x - 5, b - 70); put('lantern', x + 113, b - 70);
}

function east() {
  c.drawImage(plate, 0, 0, 756, 1344);
  // Tầng trên.
  put('top-hedge-west', 10, 10); put('top-hedge', 128, 10); put('top-bench', 226, 22); put('balcony-pot', 280, 8);
  put('north-shop', 520, 0); put('top-hedge-east', 436, 10); put('north-hedge', 644, 10);
  put('rail-nw', 0, 58); put('rail-angle-left', 162, 56); put('rail-nw-inner', 181, 69); put('rail-ne-inner', 427, 69); put('rail-angle-right', 571, 56); put('rail-ne', 588, 58);
  for (const id of ['stairs-nw', 'stairs-ne', 'stairs-sw', 'stairs-se']) put(id, items.get(id).x, items.get(id).y);

  // Dãy 1 · trường học, thư viện, bảo tàng.
  put('park-shade', 244, 88);
  school(30, 340);
  put('home-roses', 36, 345); put('home-roses', 226, 345); put('park-shade', 545, 78);
  library(437, 340); museum(597, 334);
  put('park-seat', 550, 348);

  // Dãy 2 · phòng khám, ngân hàng, nhà trọ, bưu điện.
  lawn(18, 446, 304, 60); lawn(434, 446, 310, 66);
  put(art.hedge, 100, 446); put(art.hedge, 440, 446, { w: 130 }); put('park-shade', 582, 392);
  clinic(20, 678); bank(174, 678);
  inn(428, 684); post(608, 678);
  put('post', 724, 674);

  // Dãy 3 · rạp phim, một căn nhà ở, nhà hát.
  cinema(18, 932);
  shadow(208, 931, 108);
  put(tint(sprite('cafe-red'), 340, 28, 186, .55, 1.02), 206, 731, { flip: true });
  put('bread-board', 184, 916); put('cafe-table', 238, 918); put('cafe-chair', 222, 915); put('cafe-chair3', 266, 916);
  opera(436, 940);
  put('home-roses', 592, 908); put('garden-tree', 672, 815);

  // Dãy 4 · thể thao, kem, bánh bao.
  sports(30, 1192);
  put(art.hedge, 178, 1064, { w: 124, h: 26 }); court(172, 1096, 134, 104);
  put('park-daisies', 50, 1204); put('park-pink', 116, 1204); put(art.hedge, 180, 1206, { w: 118, h: 26 });
  ice(446, 1186); buns(604, 1186);
  put('garden-flowers', 578, 1140);
  row('cafe-table', 1196, 502); row('cafe-chair', 1194, 484); row('cafe-chair3', 1195, 530);
  put('park-seat', 612, 1194); put('flower-box', 688, 1188);

  // Hạ bờ nam cho thẳng hàng với bờ tường ở mép phải ảnh cũ.
  for (const [q, w] of [[0, 328], [428, 328]]) c.drawImage(plate, q * 941 / 756, 1227 * 1672 / 1344, w * 941 / 756, 38 * 1672 / 1344, q, 1257, w, 38);
  c.save(); c.beginPath(); c.rect(0, 1240, 327, 104); c.rect(429, 1240, 327, 104); c.clip();
  for (const q of [0, 164, 428, 592]) put('rail-nw', q, 1266);
  put('south-house', 60, 1296); put('south-left-tree', 0, 1306); put('south-right-tree', 560, 1296); put('south-tree', 452, 1312);
  c.restore();
  for (const y of [3, 286, 393, 618, 729, 873, 982, 1140]) { put('lamp-1', 308, y); put('lamp-1', 429, y); }
  seam();
}

function seam() {
  // Hòa màu đường và vỉa hè ở những hàng không có nhà.
  for (const [y, b] of [[84, 118], [354, 456], [682, 722], [938, 983], [1226, 1262]]) {
    const w = 36, s = surface(w, b - y), k = s.getContext('2d');
    k.save(); k.translate(w, 0); k.scale(-1, 1); k.drawImage(city, 756 - w, y, w, b - y, 0, 0, w, b - y); k.restore();
    const fade = k.createLinearGradient(0, 0, w, 0); fade.addColorStop(0, '#000'); fade.addColorStop(1, '#0000');
    k.globalCompositeOperation = 'destination-in'; k.fillStyle = fade; k.fillRect(0, 0, w, b - y);
    c.drawImage(s, 0, y);
  }
  // Đóng đầu hồi cho bốn ngôi nhà vốn bị cắt ở mép ảnh cũ.
  for (const [y, eave, b, trim] of [[153, 208, 339, '#d9ccb0'], [497, 546, 677, '#c9b591'], [757, 808, 932, '#dccfae']]) {
    put(cut(751, eave, 756, b), 0, eave, { flip: true });
    fill(trim, 0, y, 7, eave - y); fill('#fff4d855', 1, y, 2, eave - y);
    fill(INK, 7, y, 1, eave - y); fill(INK, 0, y, 7, 1); fill(INK, 5, eave, 1, b - eave); fill('#0003', 0, eave, 5, 4);
    fill('#2b2a3a28', 6, eave + 6, 5, b - eave - 4);
  }
  put(cut(748, 984, 756, 1176), 0, 984, { flip: true }); fill(INK, 8, 984, 1, 192);
  // Khép những tán cây bị cắt đôi.
  put(cut(704, 110, 756, 153, items.get('right-tree').mask), 0, 110, { flip: true });
  put('market-tree', 0, 377, { flip: true });
  put(cut(716, 724, 756, 756, items.get('small-shrub').mask), 0, 724, { flip: true });
  put('florist-tree', 0, 1096, { flip: true });
}

(async () => {
  await document.fonts.load('700 20px "Microsoft YaHei"', '学');
  [city, plate] = await Promise.all([load(SOURCE), load(PLATE)]);
  parts();
  c.drawImage(city, 0, 0);
  c.save(); c.translate(756, 0); c.beginPath(); c.rect(0, 0, 756, 1344); c.clip();
  east();
  c.restore();
})().catch(e => console.error(e.stack || e));
