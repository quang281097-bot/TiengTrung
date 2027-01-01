import { PlaneGeometry, type Group } from 'three';
import { hatTexture, silkTexture } from './fabric';
import { type Sculpt } from './sculpt';

export const skin = '#fde0c8';

// Default index 0 is jet-black/deep-espresso matching Áo bán tí viên lĩnh;
// index 1 is deep midnight ink; index 2 is warm chestnut.
export const hairColors: [string, string][] = [
  ['#221c1a', '#352c28'],
  ['#161522', '#2b283c'],
  ['#5c2d1f', '#80442d'],
];

function buildCenterPartHairCap() {
  const geo = new PlaneGeometry(1, 1, 144, 56);
  const { position, uv } = geo.attributes;
  for (let i = 0; i < position.count; i++) {
    const a = (uv.getX(i) - .5) * Math.PI * 2;
    const d = Math.abs(a);
    const line = .515 - .587 * Math.pow(Math.min(1, d / 1.39), 1.15) - .27 * Math.max(0, d - 1.32);
    const elevation = Math.asin((line - .03) / .84);
    const v = uv.getY(i);
    const e = elevation + v * (Math.PI / 2 - elevation);
    const part = .039 * Math.exp(-d * 32);
    const edge = .167 * Math.exp(-v * 90);
    const lock = .009 * Math.sin(45 * (v + .106 * d)) * Math.cos(e);
    uv.setXY(i, v + .084 * d, uv.getX(i));
    const r = Math.cos(e) * (1.028 - part - edge + lock);
    position.setXYZ(i, .875 * Math.sin(a) * r, .03 + .84 * Math.sin(e), .942 * Math.cos(a) * r - .079);
  }
  geo.computeVertexNormals();
  return geo;
}

export function portrait(head: Group, sculpt: Sculpt, style: number, color: number, sleeping = false) {
  const [hairBase, hairMid] = hairColors[color] ?? hairColors[0];
  const hairTex = sculpt.trackTexture(silkTexture(hairBase));
  const hairMat = { color: '#ffffff', map: hairTex, roughness: 0.56 };
  const hairAccent = { color: hairMid, roughness: 0.58 };

  // Cute rounded chibi ears tucked neatly below parted hair
  for (const side of [-1, 1]) {
    sculpt.oval(head, { color: skin, roughness: 0.80 }, [side * .755, -.21, .102], [.165, .204, .129]);
  }

  // Sculpted smooth center-parted hair cap
  sculpt.place(head, buildCenterPartHairCap(), hairMat);

  for (const side of [-1, 1]) {
    sculpt.curve(head, hairMat, .069, [[side * .675, .256, .369], [side * .739, .024, .304],
      [side * .703, -.206, .322]], true);
    sculpt.oval(head, { color: '#e69974' }, [side * .784, -.205, .177], [.09, .118, .048]);

  }

  // Hairstyle variations (style 0 = traditional low nape bun from reference!)
  if (style === 0) {
    sculpt.oval(head, hairMat, [0, -0.44, -0.64], [0.33, 0.27, 0.27]);
    sculpt.oval(head, hairAccent, [0, -0.39, -0.68], [0.25, 0.20, 0.21]);
  } else if (style === 1) {
    for (const side of [-1, 1]) {
      sculpt.oval(head, hairMat, [side * 0.62, -0.24, -0.22], [0.30, 0.40, 0.42]);
    }
    sculpt.oval(head, hairMat, [0, -0.34, -0.46], [0.62, 0.32, 0.34]);
  } else if (style === 2) {
    sculpt.oval(head, hairMat, [0, 0.88, -0.22], [0.33, 0.30, 0.31]);
    sculpt.torus(head, { color: '#d89a3c', roughness: 0.56 }, 0.28, 0.05, [0, 0.74, -0.22]);
  } else {
    for (const side of [-1, 1]) {
      sculpt.oval(head, hairMat, [side * 0.66, 0.56, -0.26], [0.29, 0.27, 0.28]);
      sculpt.torus(head, { color: '#d89a3c', roughness: 0.56 }, 0.24, 0.045, [side * 0.66, 0.45, -0.26], [0, 0, side * 0.42]);
    }
  }

  // Dark burgundy-maroon Khăn vấn (traditional wrapped fabric headband)
  sculpt.torus(
    head,
    { color: '#682026', roughness: 0.82 },
    0.76,
    0.155,
    [0, .158, -.196],
    [-.89, 0, 0],
    16,
    38,
  );

  // Oversized woven golden-straw Nón quai thao baked cleanly into head joint (width < 2.84)
  if (!sleeping) {
    head.name = 'non-quai-thao';
    for (const radius of [.875, 1.06, 1.218]) {
      const y = .202 - (radius - .9) * .22;
      sculpt.torus(head, { color: '#ae793e' }, radius, .016,
        [0, .235 + y * Math.cos(.787), -.75 - y * Math.sin(.787)], [-.787, 0, 0], 8, 72);
    }
    const hTex = sculpt.trackTexture(hatTexture());
    sculpt.lathe(
      head,
      { color: '#ffffff', map: hTex, roughness: 0.86, doubleSide: true },
      [0, .235, -.75],
      [
        [0.22, 0.001],
        [0.20, 0.90],
        [0.14, 1.22],
        [-0.16, 1.32],
        [-0.20, 1.38],
        [0.144, 1.40],
        [0.214, 1.36],
        [0.273, 1.19],
        [0.31, 0.001],
      ],
      { rot: [-.787, 0, 0], segments: 48, polarMax: 1.46 },
    );
    // Reinforced woven bamboo rim ring tilted to match the hat rim
    sculpt.torus(
      head,
      { color: '#cca052', roughness: 0.82 },
      1.36,
      0.038,
      [0, .235 - .18 * Math.cos(.787), -.75 + .18 * Math.sin(.787)],
      [-.787, 0, 0],
      12,
      44,
    );
  }
}
