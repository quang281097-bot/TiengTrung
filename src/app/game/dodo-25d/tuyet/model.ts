import { buildTuyet as buildClassic } from './classic/model';
import { Group } from 'three';
import { creamClothTexture, silkTexture, skirtTexture, tunicTexture } from './fabric';
import { sculptFace } from './face';
import { hairColors, portrait, skin } from './portrait';
import { createSculpt, joint, type Sculpt } from './sculpt';

export type Costume = { variant?: 1 | 2; style: number; color: number; worn: string[] };
export type Pose = 'home' | 'street' | 'tray' | 'seated' | 'counter' | 'sleep' | 'preview';

// Default indigo matches the iconic Áo bán tí viên lĩnh; Wardrobe items tint the tunic while keeping golden stars!
const tunicColors: Record<string, string> = {
  rose: '#a63f66',
  coat: '#287a6b',
  indigo: '#273b63',
  honey: '#c67d24',
};

const shoeLeather = '#8c5327';
const shoeSole = '#5a3317';
const cordBlack = '#1f1b1a';
const linen = '#f4ead7';

function servingTray(parent: Group, s: Sculpt) {
  const tray = joint(parent, 0, 0.34, 0.91);
  tray.name = 'tray';
  const mat = (color: string) => ({ color, roughness: 0.56 });
  // Round warm wooden tray + porcelain teacup + steamed baozi batched into 1 mesh on tray joint
  s.lathe(tray, mat('#8e4d29'), [0, 0, 0], [
    [0, 0], [0, 0.47], [0.072, 0.50], [0.09, 0.495], [0.068, 0.44], [0.052, 0],
  ]);
  s.lathe(tray, mat('#e6a85c'), [0, 0, 0], [[0.058, 0.498], [0.078, 0.503]]);
  s.lathe(tray, mat('#fff6e4'), [-0.18, 0.058, 0], [
    [0, 0], [0, 0.095], [0.044, 0.102], [0.105, 0.142],
    [0.225, 0.152], [0.23, 0.14], [0.188, 0.132], [0.18, 0],
  ]);
  s.lathe(tray, mat('#58341c'), [-0.18, 0.258, 0], [[0, 0.134], [0.001, 0]]);
  s.lathe(tray, mat('#335d7c'), [-0.18, 0.058, 0], [[0.148, 0.149], [0.174, 0.152]]);
  s.curve(tray, mat('#fff6e4'), 0.025, [
    [-0.315, 0.236, 0], [-0.398, 0.216, 0], [-0.392, 0.136, 0], [-0.296, 0.114, 0],
  ]);
  s.oval(tray, mat(linen), [0.185, 0.078, 0], [0.20, 0.030, 0.20]);
  s.lathe(tray, mat('#fbf4e4'), [0.185, 0.088, 0], [
    [0, 0.001], [0.01, 0.14], [0.06, 0.17], [0.13, 0.14], [0.19, 0.075], [0.22, 0.03], [0.20, 0.001],
  ]);
}

function buildQuaiThao(body: Group, s: Sculpt) {
  const cordTex = s.trackTexture(silkTexture(cordBlack));
  const cordMat = { color: cordBlack, roughness: 0.58 };
  const silkMat = { color: '#ffffff', map: cordTex, roughness: 0.60 };

  // Anchored cleanly to inner left & right rims of Nón quai thao (width 2.40 < 3.0)
  const anchorL: [number, number, number] = [-1.19, 2.386, -.381];
  const anchorR: [number, number, number] = [1.19, 2.386, -.381];

  // Smooth diagonal black silk V-strap draping cleanly across front chest/waist above clasped hands
  s.curve(body, cordMat, 0.031, [
    anchorL,
    [-0.927, 1.16, .285],
    [-0.42, 0.36, 0.612],
    [0, 0.16, 0.62],
    [0.42, 0.36, 0.612],
    [0.927, 1.16, .285],
    anchorR,
  ], false, 36);

  // Left hanging tassel (iconic looped multi-strand silk bundle -> knot -> fluffy fringe)
  const tasselL = joint(body, ...anchorL);
  tasselL.scale.y = .947;
  s.lathe(tasselL, silkMat, [0, -0.74, 0], [
    [-0.72, 0.032], [-0.40, 0.092], [-0.08, 0.102], [0.34, 0.060], [0.74, 0.032],
  ], { segments: 16 });
  s.oval(tasselL, silkMat, [0, -1.48, 0], [0.076, 0.074, 0.076], [0, 0, 0], 12, 10);
  s.lathe(tasselL, silkMat, [0, -1.90, 0], [
    [-0.42, 0.001], [-0.42, 0.158], [-0.26, 0.165], [0.08, 0.128], [0.34, 0.080], [0.42, 0.040],
  ], { segments: 18 });

  // Right hanging tassel (clean straight black silk cord -> knot -> fluffy fringe)
  const tasselR = joint(body, ...anchorR);
  tasselR.scale.y = 1.059;
  s.curve(tasselR, silkMat, 0.033, [[0, 0, 0], [0.02, -0.82, 0], [0.02, -1.62, 0]], false, 12);
  s.oval(tasselR, silkMat, [0.02, -1.66, 0], [0.076, 0.074, 0.076], [0, 0, 0], 12, 10);
  s.lathe(tasselR, silkMat, [0.02, -2.08, 0], [
    [-0.42, 0.001], [-0.42, 0.158], [-0.26, 0.165], [0.08, 0.128], [0.34, 0.080], [0.42, 0.040],
  ], { segments: 18 });

  for (const pendant of [tasselL, tasselR]) {
    const right = pendant === tasselR;
    const x = right ? .02 : 0, y = right ? -1.66 : -1.48;
    for (let n = 0; n < 18; n++) {
      const a = n * Math.PI / 9;
      const u = Math.cos(a), v = Math.sin(a);
      s.curve(pendant, silkMat, .012, [[x + .054 * u, y - .059, .054 * v],
        [x + .139 * u, y - .464, .139 * v], [x + .17 * u, y - .788, .17 * v],
        [x + .19 * u, y - .87 + .014 * Math.cos(7 * a), .19 * v]], false, 8);
    }
  }
  return { tasselL, tasselR };
}

export function buildTuyet(costume: Costume, pose: Pose) {
  if (costume.variant !== 2) return buildClassic(costume, pose);
  const { style, color, worn } = costume;
  const tunicColor = tunicColors[worn.find(id => Object.hasOwn(tunicColors, id)) ?? ''] ?? '#273b63';
  const [hairline] = hairColors[color] ?? hairColors[0];
  const s = createSculpt();

  const root = new Group();
  root.name = 'Tiểu Tuyết 2';
  root.scale.setScalar(pose === 'sleep' ? .96 : pose === 'seated' ? .89 : .922);
  const seated = pose === 'seated';
  const carrying = pose === 'tray';
  const sleeping = pose === 'sleep';

  const hips = joint(root, 0, seated ? 1.12 : 2.02, 0);
  const body = joint(hips);
  const head = joint(body, 0, 1.847, 0.02);

  const face = sculptFace(head, sleeping, hairline);
  portrait(head, s, style, color, sleeping);

  if (sleeping) {
    hips.position.y = 0;
    s.oval(root, { color: '#fff5e4', roughness: 0.88 }, [-0.18, 0.78, -0.12], [1.07, 0.35, 0.63], [0, 0, -0.13]);
    s.oval(root, { color: '#e58d76', roughness: 0.88 }, [0.56, 0.89, 0.01], [0.63, 0.47, 0.52], [0, 0, -0.42]);
    s.oval(root, { color: skin, roughness: 0.82 }, [-0.21, 0.82, 0.56], [0.31, 0.10, 0.15], [0, 0, -0.22]);
    s.oval(root, { color: linen, roughness: 0.86 }, [0.40, 0.70, 0.59], [0.45, 0.18, 0.24], [0, 0, -0.08]);
    s.oval(root, { color: skin, roughness: 0.82 }, [-0.07, 0.95, 0.61], [0.20, 0.09, 0.12], [0, 0, -0.43]);
    s.oval(root, { color: linen, roughness: 0.86 }, [0.33, 0.84, 0.60], [0.33, 0.13, 0.18], [0, 0, -0.26]);
    head.position.set(-0.18, 1.40, 0.12);
    head.rotation.set(-0.18, 0.20, 0.65);
    const dispose = s.finish(face.dispose);
    return {
      root,
      dispose,
      animate(time: number) {
        body.position.y = 0.014 * Math.sin(time * 1.77);
      },
    };
  }

  const creamTex = s.trackTexture(creamClothTexture());
  const tunicTex = s.trackTexture(tunicTexture(tunicColor));
  const skirtTex = s.trackTexture(skirtTexture());

  const creamMat = { color: '#ffffff', map: creamTex, roughness: 0.88, doubleSide: true };
  const tunicMat = { color: '#ffffff', map: tunicTex, roughness: 0.86, doubleSide: true };
  const skirtMat = { color: '#ffffff', map: skirtTex, roughness: 0.88, doubleSide: true };

  // 1. Floor-length 16-pleat golden-ochre skirt (shortened cleanly when seated!)
  const skirt = joint(hips, 0, 0.04, 0);
  const skirtLen = seated ? -1.00 : -1.765;
  s.lathe(
    skirt,
    skirtMat,
    [0, 0, 0],
    [
      [skirtLen, 0.001],
      [skirtLen, seated ? 0.74 : 0.82],
      [skirtLen + 0.10, seated ? 0.76 : 0.86],
      [skirtLen * 0.66, 0.79],
      [skirtLen * 0.34, 0.69],
      [-0.14, 0.58],
      [0.06, 0.49],
      [0.08, 0.001],
    ],
    { seated, segments: 128, pleats: 16, pleatDepth: 0.066, depth: 0.94 },
  );

  // 2. Inner cream blouse (Áo viên lĩnh) + crisp crossed collar + neck
  s.lathe(body, creamMat, [0, 0, 0], [
    [-0.02, 0.001], [-0.02, 0.48], [0.36, 0.46], [0.74, 0.41], [0.92, 0.30], [1.00, 0.19], [1.00, 0.001],
  ], { depth: 0.88 });
  s.oval(body, creamMat, [0, .925, .24], [.174, .076, .094]);
  s.oval(body, { color: skin, roughness: 0.82 }, [0, 1.08, 0], [0.18, 0.22, 0.17]);

  // 3. Navy-indigo star-patterned Áo bán tí over-tunic + bell short sleeves batched into body
  s.lathe(body, tunicMat, [0, 0, 0], [
    [0.02, 0.001],
    [0.02, 0.58],
    [0.14, 0.59],
    [0.42, 0.56],
    [0.70, 0.52],
    [0.86, 0.42],
    [0.96, 0.27],
    [0.97, 0.21],
  ], { segments: 44, depth: 0.88 });

  for (const side of [-1, 1]) {
    s.lathe(body, tunicMat, [side * 0.482, 0.664, 0], [
      [-0.24, 0.289],
      [-0.04, 0.248],
      [0.16, 0.213],
      [0.26, 0.16],
      [0.27, 0.001],
    ], { segments: 24, rot: [0, 0, side * 0.52] });
  }

  for (const side of [-1, 1]) {
    s.curve(body, creamMat, .04, [[side * .173, 1.018, .105], [side * .122, .955, .249], [-side * .016, .837, .385]]);
    s.curve(body, { color: tunicColor }, .052, [[side * .231, .967, .074],
      [side * .18, .916, .28], [-side * .018, .747, .452]]);
  }
  // Optional wardrobe accessories (satchel & red winter scarf)
  if (worn.includes('satchel')) {
    s.curve(body, { color: '#6b3a21', roughness: 0.58 }, 0.042, [
      [-0.36, 0.94, 0.02], [-0.30, 0.86, 0.42], [-0.02, 0.52, 0.58], [0.40, 0.06, 0.44], [0.58, -0.14, 0.24],
    ]);
    s.oval(body, { color: '#884321', roughness: 0.58 }, [0.54, -0.22, 0.20], [0.22, 0.24, 0.14]);
    s.oval(body, { color: '#da8639', roughness: 0.56 }, [0.54, -0.13, 0.25], [0.22, 0.13, 0.12]);
    s.oval(body, { color: '#ffd978', roughness: 0.50 }, [0.55, -0.20, 0.37], [0.044, 0.055, 0.016]);
  }
  if (worn.includes('scarf')) {
    s.torus(body, { color: '#bc2724', roughness: 0.86 }, 0.31, 0.12, [0, 0.98, 0.02]);
    s.curve(body, { color: '#d8382a', roughness: 0.86 }, 0.09, [
      [0.14, 0.98, 0.30], [0.22, 0.78, 0.48], [0.34, 0.38, 0.44],
    ]);
  }

  // 4. Black silk Quai thao cords & articulated swaying tassels
  const { tasselL, tasselR } = buildQuaiThao(body, s);

  // 5. Café serving tray when carrying
  if (carrying) servingTray(body, s);

  // 6. Grounded legs & traditional brown slippers (batched per leg) + cream long sleeves & hands
  const legY = seated ? -0.46 : -1.36;
  const limbs = [-1, 1].map(side => {
    const leg = joint(hips, side * 0.24, legY, seated ? .697 : 0.04);
    const shoeOffsetY = -0.54;
    s.oval(leg, { color: skin, roughness: 0.56 }, [0, -0.22, 0], [0.11, 0.32, 0.11]);
    s.oval(leg, { color: shoeSole, roughness: 0.56 }, [0, shoeOffsetY - 0.08, 0.12], [0.18, 0.042, 0.29], [0, side * 0.16, 0]);
    s.oval(leg, { color: shoeLeather, roughness: 0.56 }, [0, shoeOffsetY, 0.12], [0.175, 0.11, 0.285], [0, side * 0.16, 0]);

    const arm = joint(body, side * .502, .644, .034);
    const reach = carrying ? .321 : .249;
    const wristX = carrying ? -.041 : -.269;
    const wristZ = carrying ? .708 : .588;
    const wristY = carrying ? -.398 : -.529;
    const wrist: [number, number, number] = [side * wristX, wristY, wristZ];
    s.curve(arm, creamMat, .177, [
      [0, 0, 0], [side * .107, -.236, .075], [side * .132, -.41, reach],
      [side * .044, wristY, wristZ - .126], wrist,
    ]);
    const cuff = joint(arm, ...wrist);
    cuff.rotation.y = side * (carrying ? -.89 : -1.179);
    const end = joint(cuff, 0, 0, -.028);
    end.rotation.x = -Math.PI / 2;
    s.lathe(end, creamMat, [0, 0, 0], [[.042, .001], [.018, .138], [-.079, .153], [-.086, .207], [-.056, .213], [.069, .193],
      [.143, .179], [.205, .17], [.24, .125]]);
    s.torus(end, creamMat, .205, .009, [0, -.02, 0]);
    const hand = joint(cuff, 0, .001 + side * .038, .147);
    const palm = { color: skin, roughness: .72 };
    s.oval(hand, palm, [0, 0, -.027], [.14, .121, .204]);
    s.oval(hand, palm, [side * .079, .065, .049], [.051, .052, .104]);
    for (let i = 0; i < 4; i++)
      s.oval(hand, palm, [(i - 1.5) * .046, -.014, .112], [.036, .056, .119 - Math.abs(i - 1) * .018]);
    return { side, leg, arm };
  });

  const dispose = s.finish(face.dispose);

  function animate(time: number, phase: number, stride: number, turn: number, wave = 0) {
    const swing = Math.sin(phase) * stride;
    const breath = 0.015 * Math.sin(time * 2.2);
    root.rotation.y = turn;

    // Keep feet tightly grounded across the entire walk cycle
    const stepLift = (1 - Math.cos(swing * 0.36)) * 0.62;
    hips.position.y = seated ? 1.12 : 2.025 + stepLift * 0.15;
    hips.rotation.z = carrying ? 0 : swing * 0.024;
    skirt.rotation.x = seated ? -.106 : 0;
    skirt.rotation.z = -swing * 0.036;

    body.position.y = breath;
    body.rotation.y = swing * (carrying ? 0.018 : 0.072);

    const idleTilt = 0.035 * (1 - stride);
    head.rotation.set(
      -0.05 + breath * 0.6,
      -body.rotation.y * 0.65 + (1 - stride) * 0.04 * Math.sin(time * 0.9),
      idleTilt - swing * 0.03 + 0.018 * Math.sin(time * 1.4),
    );

    // Natural pendulum sway on both hanging black silk Quai thao tassels
    const swayZ = swing * 0.10 + 0.03 * Math.sin(time * 1.7);
    const swayX = 0.04 * stride * Math.cos(phase * 2) + 0.015 * Math.sin(time * 1.1);
    tasselL.rotation.set(swayX, 0, swayZ - 0.015);
    tasselR.rotation.set(swayX, 0, swayZ + 0.015);

    face.blink(time);

    for (const { side, leg, arm } of limbs) {
      leg.rotation.x = seated ? 0 : -side * swing * .388;
      const greeting = !carrying && side === -1 ? wave : 0;
      arm.rotation.z = -greeting * (1.89 + .14 * Math.sin(time * 10));
      arm.rotation.x = carrying ? 0 : breath + side * swing * .043;
    }
  }

  return { root, animate, dispose };
}
