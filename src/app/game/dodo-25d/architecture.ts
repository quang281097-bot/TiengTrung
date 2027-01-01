import {
  BoxGeometry, BufferGeometry, Color, CylinderGeometry, DoubleSide, ExtrudeGeometry,
  Float32BufferAttribute, Group, Mesh, MeshStandardMaterial, PlaneGeometry, PointLight,
  Shape, SphereGeometry, TorusGeometry, type Texture,
} from 'three';
import {
  createBambooTexture, createBluestoneSet, createJiangnanPlasterSet, createLanternTexture,
  createLatticeWindowTexture, createPlumScrollTexture, createRugTexture,
  createShadowBlobTexture, createSignboardTexture, createWoodSet, createXiaoqingwaSet,
} from './textures';

// True curved Jiangnan catenary roof wing with gently upturned flying eaves & corner lift (飞檐翘角)!
function buildCurvedRoofWing(width: number, depth: number, drop: number, sideSign: 1 | -1) {
  const segX = 24, segZ = 14;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iz = 0; iz <= segZ; iz++) {
    const tz = iz / segZ; // 0 = ridge, 1 = outer eave
    for (let ix = 0; ix <= segX; ix++) {
      const tx = ix / segX; // 0..1 across width
      const x = (tx - 0.5) * width;
      const edgeProx = Math.pow(Math.abs(tx - 0.5) * 2, 2.6); // 0 at center, 1 at outer gable corners
      // Authentic concave Jiangnan roof curve (steeper near ridge, sweeps gently flat & up at corners!)
      const concaveDrop = drop * Math.pow(tz, 0.72);
      const eaveCurveUp = 0.24 * Math.pow(tz, 3.0);
      const cornerFlyUp = 0.42 * edgeProx * Math.pow(tz, 1.8);
      const y = -concaveDrop + eaveCurveUp + cornerFlyUp;
      const z = sideSign * (tz * depth + 0.14 * edgeProx * Math.pow(tz, 2.0));
      positions.push(x, y, z);
      uvs.push(tx, tz);
    }
  }
  for (let iz = 0; iz < segZ; iz++) {
    for (let ix = 0; ix < segX; ix++) {
      const a = iz * (segX + 1) + ix;
      const b = a + segX + 1;
      if (sideSign > 0) indices.push(a, b, a + 1, b, b + 1, a + 1);
      else indices.push(a, a + 1, b, b, a + 1, b + 1);
    }
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

// True Arched Jiangnan Bluestone Footbridge (青石拱桥) spanning the canal!
function buildArchedStoneBridge(
  stoneMat: MeshStandardMaterial,
  darkStoneMat: MeshStandardMaterial,
  capMat: MeshStandardMaterial,
) {
  const bridge = new Group();
  const span = 4.6;
  const archH = 0.78;
  const deckW = 2.45;

  // Curved arched stone vault body extruded across bridge width
  const shape = new Shape();
  shape.moveTo(-span / 2, -0.35);
  shape.lineTo(-span / 2, 0.14);
  shape.quadraticCurveTo(0, archH + 0.45, span / 2, 0.14);
  shape.lineTo(span / 2, -0.35);
  shape.lineTo(span / 2 - 0.65, -0.35);
  shape.quadraticCurveTo(0, archH + 0.08, -span / 2 + 0.65, -0.35);
  shape.closePath();

  const extrude = new ExtrudeGeometry(shape, { depth: deckW, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.03, bevelSegments: 2 });
  extrude.translate(0, 0, -deckW / 2);
  const archMesh = new Mesh(extrude, stoneMat);
  archMesh.castShadow = true;
  archMesh.receiveShadow = true;
  bridge.add(archMesh);

  // Hand-chiseled stepped bluestone treads climbing up and over the arch
  const steps = 11;
  for (let i = 0; i < steps; i++) {
    const t = (i + 0.5) / steps;
    const x = (t - 0.5) * (span - 0.35);
    const u = 1 - Math.pow((t - 0.5) * 2, 2);
    const y = 0.12 + u * (archH * 0.68);
    const slab = new Mesh(new BoxGeometry(0.42, 0.09, deckW - 0.24), i % 2 === 0 ? stoneMat : darkStoneMat);
    slab.position.set(x, y, 0);
    slab.rotation.z = -(t - 0.5) * 0.58;
    slab.castShadow = true;
    slab.receiveShadow = true;
    bridge.add(slab);
  }

  // Carved stone balustrades & lotus-bud finials following the bridge arch!
  const posts = 5;
  for (const sz of [-deckW / 2 + 0.12, deckW / 2 - 0.12]) {
    for (let p = 0; p < posts; p++) {
      const t = p / (posts - 1);
      const x = (t - 0.5) * (span - 0.55);
      const u = 1 - Math.pow((t - 0.5) * 2, 2);
      const baseY = 0.12 + u * (archH * 0.66);

      const post = new Mesh(new BoxGeometry(0.18, 0.72, 0.18), stoneMat);
      post.position.set(x, baseY + 0.34, sz);
      post.castShadow = true;
      bridge.add(post);

      // Carved stone lotus-bud finial on top of each bridge pillar
      const finial = new Mesh(new SphereGeometry(0.115, 10, 8), capMat);
      finial.position.set(x, baseY + 0.76, sz);
      finial.scale.set(0.95, 1.18, 0.95);
      finial.castShadow = true;
      bridge.add(finial);

      if (p < posts - 1) {
        const tNext = (p + 1) / (posts - 1);
        const xNext = (tNext - 0.5) * (span - 0.55);
        const uNext = 1 - Math.pow((tNext - 0.5) * 2, 2);
        const baseYNext = 0.12 + uNext * (archH * 0.66);
        const dx = xNext - x, dy = baseYNext - baseY;
        const railLen = Math.hypot(dx, dy);
        const rail = new Mesh(new BoxGeometry(railLen, 0.12, 0.14), darkStoneMat);
        rail.position.set((x + xNext) * 0.5, (baseY + baseYNext) * 0.5 + 0.58, sz);
        rail.rotation.z = Math.atan2(dy, dx);
        rail.castShadow = true;
        bridge.add(rail);

        const panel = new Mesh(new BoxGeometry(railLen - 0.1, 0.28, 0.08), stoneMat);
        panel.position.set((x + xNext) * 0.5, (baseY + baseYNext) * 0.5 + 0.30, sz);
        panel.rotation.z = Math.atan2(dy, dx);
        panel.castShadow = true;
        bridge.add(panel);
      }
    }
  }

  return bridge;
}

export function buildJiangnanArchitecture(
  world: Group,
  track: (t: Texture) => void,
  addCollider: (minX: number, maxX: number, minZ: number, maxZ: number) => void,
) {
  const bluestoneSet = createBluestoneSet(track, 2.5, 1.5);
  const quaySet = createBluestoneSet(track, 6, 0.65);
  const deckWoodSet = createWoodSet(track, ['#ba7c48', '#aa6d3c', '#c38752'], 3, 2, 10);
  const furnitureWoodSet = createWoodSet(track, ['#9e6032', '#8e5328', '#aa6a3a'], 1.5, 1.5, 6);
  const darkTimberSet = createWoodSet(track, ['#56311c', '#482816', '#613820'], 1.5, 1.5, 5);
  const xiaoqingwaSet = createXiaoqingwaSet(track);
  const plasterSet = createJiangnanPlasterSet(track);
  const lanternTex = createLanternTexture(track);
  const scrollTex = createPlumScrollTexture(track);
  const signTex = createSignboardTexture(track);
  const windowTex = createLatticeWindowTexture(track);
  const rugTex = createRugTexture(track);
  const bambooTex = createBambooTexture(track);
  const shadowBlobTex = createShadowBlobTexture(track);

  const bluestoneMat = new MeshStandardMaterial({ map: bluestoneSet.map, bumpMap: bluestoneSet.bumpMap, bumpScale: 0.06, roughness: 0.85 });
  const darkBluestoneMat = new MeshStandardMaterial({ map: bluestoneSet.map, bumpMap: bluestoneSet.bumpMap, bumpScale: 0.06, color: '#838b87', roughness: 0.88 });
  const quayMat = new MeshStandardMaterial({ map: quaySet.map, bumpMap: quaySet.bumpMap, bumpScale: 0.08, color: '#8e9691', roughness: 0.84 });
  const woodDeckMat = new MeshStandardMaterial({ map: deckWoodSet.map, bumpMap: deckWoodSet.bumpMap, bumpScale: 0.05, roughness: 0.78 });
  const warmWoodMat = new MeshStandardMaterial({ map: furnitureWoodSet.map, bumpMap: furnitureWoodSet.bumpMap, bumpScale: 0.04, roughness: 0.74 });
  const darkWoodMat = new MeshStandardMaterial({ map: darkTimberSet.map, bumpMap: darkTimberSet.bumpMap, bumpScale: 0.04, roughness: 0.76 });
  const roofMat = new MeshStandardMaterial({
    map: xiaoqingwaSet.map, bumpMap: xiaoqingwaSet.bumpMap, bumpScale: 0.13, roughness: 0.80, side: DoubleSide,
  });
  const ridgeMat = new MeshStandardMaterial({ color: '#454a4f', roughness: 0.78 });
  const mortarEdgeMat = new MeshStandardMaterial({ color: '#e6dfd0', roughness: 0.88 });
  const plasterMat = new MeshStandardMaterial({ map: plasterSet.map, bumpMap: plasterSet.bumpMap, bumpScale: 0.04, roughness: 0.90 });
  const windowMat = new MeshStandardMaterial({
    map: windowTex, emissive: new Color('#ffcb70'), emissiveIntensity: 0.36, roughness: 0.52,
  });
  const lanternMat = new MeshStandardMaterial({
    map: lanternTex, emissiveMap: lanternTex, emissive: new Color('#ff8c3a'), emissiveIntensity: 0.65, roughness: 0.46,
  });
  const bambooMat = new MeshStandardMaterial({ map: bambooTex, roughness: 0.80 });
  const cupMat = new MeshStandardMaterial({ color: '#fff8ea', roughness: 0.24 });
  const shadowDecalMat = new MeshStandardMaterial({ map: shadowBlobTex, transparent: true, depthWrite: false, roughness: 1 });

  function addAO(parent: Group, x: number, y: number, z: number, sx: number, sz: number) {
    const m = new Mesh(new PlaneGeometry(sx, sz), shadowDecalMat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, y, z);
    parent.add(m);
  }

  function box(
    parent: Group, w: number, h: number, d: number, mat: MeshStandardMaterial,
    pos: [number, number, number], rot: [number, number, number] = [0, 0, 0], cast = true,
  ) {
    const m = new Mesh(new BoxGeometry(w, h, d), mat);
    m.position.set(...pos);
    m.rotation.set(...rot);
    m.castShadow = cast;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  // 1. Stepped Bluestone Canal Quays (青石驳岸) on East & West Banks + Waterside Steps (青石码头)!
  // East bank quay wall (courtyard side, x = -5.75)
  box(world, 0.52, 0.56, 30, quayMat, [-5.78, -0.14, 0], [0, 0, 0], false);
  // Copings overhanging the quay wall
  box(world, 0.64, 0.12, 30, bluestoneMat, [-5.78, 0.14, 0]);
  // West far-bank quay wall (x = -10.05)
  box(world, 0.56, 0.58, 30, quayMat, [-10.08, -0.14, 0], [0, 0, 0], false);
  box(world, 0.68, 0.12, 30, bluestoneMat, [-10.08, 0.14, 0]);

  // Authentic Jiangnan Bluestone Waterside Steps descending directly into the canal (z = 0.4)!
  for (let s = 0; s < 3; s++) {
    box(world, 0.44, 0.14, 2.2, s === 2 ? darkBluestoneMat : bluestoneMat, [-6.08 - s * 0.28, 0.04 - s * 0.11, 0.4]);
  }
  // Wooden mooring post tied beside steps
  const bollard = new Mesh(new CylinderGeometry(0.09, 0.10, 0.85, 10), darkWoodMat);
  bollard.position.set(-6.05, 0.32, 1.72);
  bollard.castShadow = true;
  world.add(bollard);

  // 2. Arched Jiangnan Bluestone Footbridge (青石拱桥) spanning canal at z = 4.9!
  const bridge = buildArchedStoneBridge(bluestoneMat, darkBluestoneMat, new MeshStandardMaterial({ color: '#d4cfc3', roughness: 0.72 }));
  bridge.position.set(-7.9, 0, 4.9);
  world.add(bridge);

  // 3. Authentic Jiangnan Waterside Teahouse (多多茶馆 — Xiaoqingwa Curved Roof + Matouqiang + Meirenkao!)
  const teaHouse = new Group();
  teaHouse.position.set(0, 0, -4.4);
  world.add(teaHouse);

  // Bluestone plinth + raised honey-oak timber deck + carved stone front steps
  box(teaHouse, 10.1, 0.24, 5.8, bluestoneMat, [0, 0.12, 0]);
  box(teaHouse, 9.6, 0.20, 5.4, woodDeckMat, [0, 0.30, 0]);
  box(teaHouse, 3.2, 0.14, 0.55, bluestoneMat, [0, 0.16, 2.98]);
  box(teaHouse, 3.4, 0.10, 0.45, darkBluestoneMat, [0, 0.05, 3.36]);

  // Woven red-gold traditional entrance rug
  const rug = new Mesh(new PlaneGeometry(2.25, 1.52), new MeshStandardMaterial({ map: rugTex, roughness: 0.92 }));
  rug.rotation.x = -Math.PI / 2;
  rug.position.set(0, 0.41, 1.76);
  rug.receiveShadow = true;
  teaHouse.add(rug);

  // White-washed Jiangnan plaster back wall + dark timber wainscoting + carved lattice windows
  box(teaHouse, 9.4, 3.65, 0.34, plasterMat, [0, 2.18, -2.5]);
  box(teaHouse, 9.55, 0.98, 0.40, darkWoodMat, [0, 0.85, -2.46]);
  for (const wx of [-2.85, 2.85]) {
    box(teaHouse, 2.38, 1.80, 0.16, windowMat, [wx, 2.46, -2.30], [0, 0, 0], false);
    box(teaHouse, 2.58, 0.12, 0.22, darkWoodMat, [wx, 1.52, -2.28]);
    box(teaHouse, 2.58, 0.12, 0.22, darkWoodMat, [wx, 3.38, -2.28]);
  }
  box(teaHouse, 2.15, 2.72, 0.24, darkWoodMat, [0, 1.72, -2.34]);
  box(teaHouse, 1.72, 2.38, 0.15, windowMat, [0, 1.68, -2.26], [0, 0, 0], false);

  // Authentic Stepped Horse-Head Gable Fire Walls (马头墙 — Matouqiang!) on East & West sides!
  for (const side of [-1, 1]) {
    const gx = side * 4.86;
    // Stepped white plaster gable tiers
    box(teaHouse, 0.34, 4.15, 5.6, plasterMat, [gx, 2.28, -0.05]);
    box(teaHouse, 0.34, 1.15, 3.8, plasterMat, [gx, 4.72, -0.05]);
    box(teaHouse, 0.34, 0.72, 1.8, plasterMat, [gx, 5.45, -0.05]);
    // Dark xiaoqingwa coping caps crowning each stepped tier!
    box(teaHouse, 0.56, 0.14, 5.85, ridgeMat, [gx, 4.38, -0.05]);
    box(teaHouse, 0.56, 0.14, 4.05, ridgeMat, [gx, 5.32, -0.05]);
    box(teaHouse, 0.56, 0.14, 2.08, ridgeMat, [gx, 5.84, -0.05]);
  }

  // Carved timber pillars on bluestone drum plinths (柱础) + decorative corner brackets (雀替)
  for (const px of [-4.45, 4.45]) {
    for (const pz of [-2.40, 2.38]) {
      const col = new Mesh(new CylinderGeometry(0.15, 0.165, 3.62, 14), darkWoodMat);
      col.position.set(px, 2.24, pz);
      col.castShadow = true;
      col.receiveShadow = true;
      teaHouse.add(col);
      const drum = new Mesh(new CylinderGeometry(0.22, 0.26, 0.24, 14), bluestoneMat);
      drum.position.set(px, 0.48, pz);
      drum.castShadow = true;
      teaHouse.add(drum);
    }
  }
  // Front eaves beam + carved corner brackets (雀替)
  box(teaHouse, 9.2, 0.24, 0.26, darkWoodMat, [0, 3.96, 2.38]);
  for (const bx of [-3.95, 3.95]) {
    box(teaHouse, 0.78, 0.22, 0.14, warmWoodMat, [bx, 3.74, 2.38], [0, 0, bx < 0 ? 0.22 : -0.22]);
  }

  // Authentic Meirenkao ("Beauty's Lean" 美人靠) curved bench-railing along both open porch sides!
  for (const side of [-1, 1]) {
    const mx = side * 4.22;
    // Low wooden seating plank
    box(teaHouse, 0.52, 0.08, 4.1, warmWoodMat, [mx, 0.82, 0]);
    // Outward-leaning ergonomic backrest slats (the signature curve of Jiangnan Meirenkao!)
    box(teaHouse, 0.09, 0.62, 4.1, darkWoodMat, [mx + side * 0.24, 1.12, 0], [0, 0, -side * 0.28]);
    box(teaHouse, 0.12, 0.10, 4.2, darkWoodMat, [mx + side * 0.34, 1.40, 0]);
  }

  // TRUE CURVED XIAOQINGWA ROOF (小青瓦飞檐翘角) + Exposed Rafter Tails (椽子) + Ridge Finials!
  const roofGroup = new Group();
  roofGroup.position.set(0, 5.56, 0);
  teaHouse.add(roofGroup);

  const frontWing = new Mesh(buildCurvedRoofWing(10.6, 3.45, 1.56, 1), roofMat);
  frontWing.castShadow = true;
  frontWing.receiveShadow = true;
  roofGroup.add(frontWing);

  const backWing = new Mesh(buildCurvedRoofWing(10.6, 3.35, 1.52, -1), roofMat);
  backWing.castShadow = true;
  backWing.receiveShadow = true;
  roofGroup.add(backWing);

  // White lime mortar eaves drip edge (滴水瓦当) + exposed dark-cedar rafter tails (椽子)
  box(roofGroup, 10.4, 0.08, 0.10, mortarEdgeMat, [0, -1.34, 3.42]);
  for (let i = -9; i <= 9; i++) {
    box(roofGroup, 0.09, 0.10, 0.85, darkWoodMat, [i * 0.52, -1.44, 3.05], [0.22, 0, 0], false);
  }
  // Curved charcoal roof ridge beam (正脊) + upturned ceramic end finials
  box(roofGroup, 10.5, 0.30, 0.34, ridgeMat, [0, 0.10, 0]);
  box(roofGroup, 10.2, 0.08, 0.38, mortarEdgeMat, [0, 0.02, 0]);
  for (const fx of [-5.2, 5.2]) {
    const fin = new Mesh(new CylinderGeometry(0.06, 0.18, 0.44, 8), ridgeMat);
    fin.position.set(fx, 0.32, 0);
    fin.rotation.z = fx < 0 ? 0.38 : -0.38;
    roofGroup.add(fin);
  }

  // Carved Wooden Signboard "多多茶馆" hung cleanly beneath the front beam
  const signBoard = new Mesh(new BoxGeometry(2.68, 0.80, 0.12), [
    darkWoodMat, darkWoodMat, darkWoodMat, darkWoodMat,
    new MeshStandardMaterial({ map: signTex, roughness: 0.52 }),
    darkWoodMat,
  ]);
  signBoard.position.set(0, 3.68, 2.52);
  signBoard.castShadow = true;
  teaHouse.add(signBoard);

  // Back wooden tea-jar apothecary shelf (8 glazed celadon & clay canisters)
  const shelf = new Group();
  shelf.position.set(-2.9, 1.42, -2.05);
  teaHouse.add(shelf);
  box(shelf, 2.18, 0.08, 0.42, darkWoodMat, [0, 0.46, 0]);
  box(shelf, 2.18, 0.08, 0.42, darkWoodMat, [0, 1.02, 0]);
  const jarColors = ['#7c9d89', '#d2a266', '#6b8e7b', '#c78d56'];
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 4; col++) {
      const jar = new Mesh(
        new CylinderGeometry(0.14, 0.15, 0.34, 14),
        new MeshStandardMaterial({ color: jarColors[(row * 4 + col) % 4], roughness: 0.36 }),
      );
      jar.position.set(-0.72 + col * 0.48, 0.67 + row * 0.56, 0);
      jar.castShadow = true;
      shelf.add(jar);
      const lid = new Mesh(new CylinderGeometry(0.11, 0.13, 0.07, 12), darkWoodMat);
      lid.position.set(jar.position.x, jar.position.y + 0.19, 0);
      shelf.add(lid);
    }
  }

  // Hanging Plum-Blossom Scroll Painting (梅花画)
  const scrollFrame = new Group();
  scrollFrame.position.set(2.85, 2.38, -2.18);
  teaHouse.add(scrollFrame);
  scrollFrame.add(new Mesh(new PlaneGeometry(0.92, 1.35), new MeshStandardMaterial({ map: scrollTex, roughness: 0.88 })));
  box(scrollFrame, 1.04, 0.06, 0.06, darkWoodMat, [0, 0.69, 0.02]);
  box(scrollFrame, 1.04, 0.06, 0.06, darkWoodMat, [0, -0.69, 0.02]);

  // Wooden Tea Service Counter (茶台) + clay teapot + bamboo steamer + warm steam
  box(teaHouse, 3.7, 1.04, 1.08, warmWoodMat, [0, 0.90, -0.35]);
  box(teaHouse, 3.9, 0.13, 1.24, darkWoodMat, [0, 1.44, -0.35]);
  addAO(teaHouse, 0, 0.405, -0.35, 4.3, 1.7);

  const teapot = new Mesh(new SphereGeometry(0.24, 16, 12), new MeshStandardMaterial({ color: '#6b3b2a', roughness: 0.34 }));
  teapot.position.set(-0.92, 1.68, -0.32);
  teapot.scale.set(1.1, 0.85, 1.1);
  teapot.castShadow = true;
  teaHouse.add(teapot);

  const steamer = new Mesh(new CylinderGeometry(0.33, 0.33, 0.28, 18), bambooMat);
  steamer.position.set(0.76, 1.62, -0.30);
  steamer.castShadow = true;
  teaHouse.add(steamer);
  for (const bx of [0.64, 0.88]) {
    const bao = new Mesh(new SphereGeometry(0.11, 12, 10), new MeshStandardMaterial({ color: '#fbf3e2', roughness: 0.84 }));
    bao.position.set(bx, 1.79, -0.30);
    bao.scale.set(1, 0.78, 1);
    teaHouse.add(bao);
  }
  for (const cx of [-0.28, -0.02]) {
    const cup = new Mesh(new CylinderGeometry(0.08, 0.06, 0.11, 12), cupMat);
    cup.position.set(cx, 1.55, -0.22);
    teaHouse.add(cup);
  }

  const steamPuffs: Mesh[] = [];
  const steamMat = new MeshStandardMaterial({ color: '#fffdf7', transparent: true, opacity: 0.56, roughness: 1 });
  for (let i = 0; i < 6; i++) {
    const puff = new Mesh(new SphereGeometry(0.10, 10, 8), steamMat);
    puff.position.set(i < 3 ? -0.92 : 0.76, 1.96, -0.30);
    teaHouse.add(puff);
    steamPuffs.push(puff);
  }

  // Hanging Glowing Ribbed Paper Lanterns under the curved front eaves
  const lanterns: Group[] = [];
  const lanternLights: PointLight[] = [];
  const redTasselMat = new MeshStandardMaterial({ color: '#b83222', roughness: 0.68 });
  for (const lx of [-2.85, 2.85]) {
    const lan = new Group();
    lan.position.set(lx, 3.86, 2.52);
    teaHouse.add(lan);
    box(lan, 0.04, 0.40, 0.04, darkWoodMat, [0, -0.20, 0], [0, 0, 0], false);
    const bulb = new Mesh(new SphereGeometry(0.35, 20, 14), lanternMat);
    bulb.position.set(0, -0.64, 0);
    bulb.scale.set(1, 1.15, 1);
    bulb.castShadow = true;
    lan.add(bulb);
    const capT = new Mesh(new CylinderGeometry(0.16, 0.19, 0.08, 12), darkWoodMat);
    capT.position.set(0, -0.27, 0);
    lan.add(capT);
    const capB = capT.clone();
    capB.position.set(0, -1.02, 0);
    lan.add(capB);
    const tassel = new Mesh(new CylinderGeometry(0.03, 0.06, 0.26, 8), redTasselMat);
    tassel.position.set(0, -1.16, 0);
    lan.add(tassel);
    const pt = new PointLight('#ff9a42', 0.55, 11, 1.45);
    pt.position.set(0, -0.68, 0.25);
    lan.add(pt);
    lanterns.push(lan);
    lanternLights.push(pt);
  }

  // Blue-and-white porcelain garden planters flanking entrance
  const porcelainMat = new MeshStandardMaterial({ color: '#eef4fa', roughness: 0.26 });
  const leafMat = new MeshStandardMaterial({ color: '#4d8a4b', roughness: 0.80 });
  for (const px of [-3.65, 3.65]) {
    const pot = new Group();
    pot.position.set(px, 0.40, 2.02);
    teaHouse.add(pot);
    const vase = new Mesh(new CylinderGeometry(0.28, 0.20, 0.44, 16), porcelainMat);
    vase.position.y = 0.22;
    vase.castShadow = true;
    pot.add(vase);
    const band = new Mesh(new TorusGeometry(0.26, 0.025, 8, 18), new MeshStandardMaterial({ color: '#2b5586', roughness: 0.32 }));
    band.rotation.x = Math.PI / 2;
    band.position.y = 0.34;
    pot.add(band);
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2;
      const bush = new Mesh(new SphereGeometry(0.20, 10, 8), leafMat);
      bush.position.set(Math.cos(a) * 0.13, 0.54 + (k % 2) * 0.11, Math.sin(a) * 0.13);
      bush.castShadow = true;
      pot.add(bush);
    }
  }

  // Tea house colliders
  addCollider(-5.0, 5.0, -7.2, -5.4);
  addCollider(-2.0, 2.0, -5.4, -4.0);
  addCollider(-5.0, -4.1, -7.0, -1.6);
  addCollider(4.1, 5.0, -7.0, -1.6);

  // 4. Courtyard Wooden Tea Tables, Benches, Candles & Stone Lantern
  function addTeaTable(tx: number, tz: number) {
    const g = new Group();
    g.position.set(tx, 0, tz);
    world.add(g);
    addAO(g, 0, 0.095, 0, 3.4, 2.2);
    box(g, 1.92, 0.14, 1.52, warmWoodMat, [0, 0.92, 0]);
    for (const lx of [-0.78, 0.78]) {
      for (const lz of [-0.58, 0.58]) {
        box(g, 0.12, 0.88, 0.12, darkWoodMat, [lx, 0.44, lz]);
      }
    }
    for (const bx of [-1.26, 1.26]) {
      box(g, 0.44, 0.10, 1.26, warmWoodMat, [bx, 0.50, 0]);
      box(g, 0.10, 0.46, 0.10, darkWoodMat, [bx, 0.24, -0.45]);
      box(g, 0.10, 0.46, 0.10, darkWoodMat, [bx, 0.24, 0.45]);
    }
    const candle = new Mesh(new CylinderGeometry(0.10, 0.11, 0.16, 12), new MeshStandardMaterial({
      color: '#ffe89c', emissive: '#ffaa33', emissiveIntensity: 0.9, roughness: 0.30,
    }));
    candle.position.set(0.45, 1.06, -0.35);
    g.add(candle);
    addCollider(tx - 1.55, tx + 1.55, tz - 0.95, tz + 0.95);
    return g;
  }

  const linTable = addTeaTable(4.5, 1.5);
  addTeaTable(-0.6, 4.4);

  // Served tea & baozi slot on Bà Lâm's table
  const servedGroup = new Group();
  servedGroup.position.set(-0.2, 1.0, 0.12);
  servedGroup.visible = false;
  linTable.add(servedGroup);
  const sCup = new Mesh(new CylinderGeometry(0.11, 0.08, 0.15, 14), cupMat);
  sCup.position.set(-0.22, 0.08, 0);
  servedGroup.add(sCup);
  const sTea = new Mesh(new CylinderGeometry(0.095, 0.095, 0.02, 14), new MeshStandardMaterial({ color: '#8ba149', roughness: 0.24 }));
  sTea.position.set(-0.22, 0.14, 0);
  servedGroup.add(sTea);
  const sPlate = new Mesh(new CylinderGeometry(0.18, 0.14, 0.03, 14), cupMat);
  sPlate.position.set(0.22, 0.02, 0);
  servedGroup.add(sPlate);
  const sBao = new Mesh(new SphereGeometry(0.13, 14, 10), new MeshStandardMaterial({ color: '#fbf2df', roughness: 0.84 }));
  sBao.position.set(0.22, 0.11, 0);
  sBao.scale.set(1, 0.8, 1);
  servedGroup.add(sBao);

  // Carved Stone Garden Lantern (石灯笼)
  const stoneLantern = new Group();
  stoneLantern.position.set(2.4, 0, 5.4);
  world.add(stoneLantern);
  addAO(stoneLantern, 0, 0.095, 0, 1.2, 1.2);
  box(stoneLantern, 0.58, 0.18, 0.58, bluestoneMat, [0, 0.09, 0]);
  const slPillar = new Mesh(new CylinderGeometry(0.14, 0.18, 0.9, 8), bluestoneMat);
  slPillar.position.y = 0.62;
  slPillar.castShadow = true;
  stoneLantern.add(slPillar);
  const slGlow = new Mesh(new BoxGeometry(0.32, 0.34, 0.32), new MeshStandardMaterial({
    color: '#ffe8a8', emissive: '#ffae3c', emissiveIntensity: 0.85, roughness: 0.38,
  }));
  slGlow.position.y = 1.22;
  stoneLantern.add(slGlow);
  const slRoof = new Mesh(new CylinderGeometry(0.08, 0.54, 0.30, 6), darkBluestoneMat);
  slRoof.position.y = 1.52;
  slRoof.castShadow = true;
  stoneLantern.add(slRoof);
  addCollider(2.0, 2.8, 5.0, 5.8);

  // Courtyard Bamboo/Cedar Garden Fence along East edge
  for (let i = 0; i < 6; i++) {
    const fz = -4.2 + i * 1.65;
    box(world, 0.14, 0.95, 0.14, darkWoodMat, [8.6, 0.48, fz]);
    if (i < 5) {
      box(world, 0.08, 0.10, 1.65, warmWoodMat, [8.6, 0.72, fz + 0.82]);
      box(world, 0.08, 0.10, 1.65, warmWoodMat, [8.6, 0.36, fz + 0.82]);
    }
  }

  // 5. Distant Far-Bank Jiangnan Water-Town Houses (fading naturally into atmospheric depth haze!)
  const farHouses = new Group();
  world.add(farHouses);
  const farSpecs: [number, number, number, number][] = [
    [-14.2, -5.2, 4.6, 4.4],
    [-14.6, -0.2, 4.2, 3.8],
    [-14.4, 9.2, 4.8, 4.2],
    [-2.5, -13.2, 5.4, 4.6],
    [4.2, -13.6, 5.0, 4.2],
  ];
  for (const [fx, fz, fw, fh] of farSpecs) {
    const h = new Group();
    h.position.set(fx, 0, fz);
    farHouses.add(h);
    box(h, fw, fh, 3.8, plasterMat, [0, fh / 2, 0], [0, 0, 0], false);
    box(h, fw + 0.6, 0.24, 4.2, ridgeMat, [0, fh + 0.12, 0], [0, 0, 0], false);
    // Sloped grey Xiaoqingwa roof silhouette
    const fr = new Mesh(buildCurvedRoofWing(fw + 0.8, 2.2, 0.95, 1), roofMat);
    fr.position.set(0, fh + 0.95, 0);
    h.add(fr);
    const br = new Mesh(buildCurvedRoofWing(fw + 0.8, 2.2, 0.95, -1), roofMat);
    br.position.set(0, fh + 0.95, 0);
    h.add(br);
    // Warm glowing paper window on far-bank house!
    box(h, 0.95, 0.95, 0.12, windowMat, [0, fh * 0.56, 1.92], [0, 0, 0], false);
  }

  function setMood(mood: 'morning' | 'sunset' | 'evening') {
    if (mood === 'morning') {
      windowMat.emissiveIntensity = 0.22;
      lanternMat.emissiveIntensity = 0.42;
      lanternLights.forEach(l => { l.intensity = 0.45; });
    } else if (mood === 'sunset') {
      windowMat.emissiveIntensity = 0.62;
      lanternMat.emissiveIntensity = 1.15;
      lanternLights.forEach(l => { l.intensity = 2.1; });
    } else {
      windowMat.emissiveIntensity = 1.45;
      lanternMat.emissiveIntensity = 2.1;
      lanternLights.forEach(l => { l.intensity = 4.8; });
    }
  }

  function animate(time: number) {
    lanterns.forEach((lan, idx) => {
      lan.rotation.z = Math.sin(time * 1.6 + idx * 1.5) * 0.065;
    });
    steamPuffs.forEach((puff, i) => {
      const ph = (time * 0.55 + (i % 3) * 0.33) % 1;
      puff.position.y = 1.92 + ph * 1.05;
      puff.position.x = (i < 3 ? -0.92 : 0.76) + Math.sin(ph * 5 + i) * 0.08;
      const sc = Math.sin(ph * Math.PI) * (0.6 + ph * 0.6);
      puff.scale.setScalar(Math.max(0.01, sc));
    });
  }

  return { servedGroup, setMood, animate, addAO };
}
