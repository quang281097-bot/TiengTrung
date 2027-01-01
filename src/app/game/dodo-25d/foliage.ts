import {
  CatmullRomCurve3, Color, DoubleSide, Group, InstancedBufferAttribute, InstancedMesh,
  Mesh, MeshStandardMaterial, Object3D, PlaneGeometry, ShaderMaterial, SphereGeometry,
  TubeGeometry, Vector3, type Texture,
} from 'three';
import { createBarkSet, createPeachCardTexture, createWillowFrondTexture } from './textures';

function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// Tapered organic branch / root tube along a CatmullRom spline
function buildTaperedBranch(points: [number, number, number][], rStart: number, rEnd: number, segs = 16) {
  const curve = new CatmullRomCurve3(points.map(p => new Vector3(...p)));
  const radial = 9;
  const geo = new TubeGeometry(curve, segs, 1, radial, false);
  const pos = geo.getAttribute('position');
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const c = curve.getPointAt(t);
    const radius = rStart * (1 - t) + rEnd * t;
    // Slight organic gnarl along bark
    const gnarl = 1 + 0.08 * Math.sin(t * 14);
    for (let j = i * (radial + 1); j <= i * (radial + 1) + radial; j++) {
      const vx = pos.getX(j) - c.x;
      const vy = pos.getY(j) - c.y;
      const vz = pos.getZ(j) - c.z;
      pos.setXYZ(j, c.x + vx * radius * gnarl, c.y + vy * radius * gnarl, c.z + vz * radius * gnarl);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

// Ghibli-style Stylized Peach Blossom Canopy Shader:
// Uses InstancedMesh alpha-cutout flower cluster cards with TRANSFERRED SPHERICAL NORMALS
// so light wraps softly across entire canopy volumes instead of harsh intersecting flat quads!
const GHIBLI_CANOPY_VS = /* glsl */ `
  uniform float uTime;
  attribute vec3 aClusterCenter;
  attribute float aColorMix;

  varying vec2 vUv;
  varying vec3 vSphereNormal;
  varying vec3 vWorldPos;
  varying float vColorMix;

  void main() {
    vUv = uv;
    vColorMix = aColorMix;

    vec4 instWorld = modelMatrix * instanceMatrix * vec4(position, 1.0);
    // Gentle breeze flutter scaling with height above ground
    float swayAmp = max(0.0, instWorld.y - 1.4) * 0.032;
    float phase = instWorld.x * 0.9 + instWorld.z * 0.7 + uTime * 1.65;
    instWorld.x += sin(phase) * swayAmp;
    instWorld.y += cos(phase * 1.3) * swayAmp * 0.45;
    instWorld.z += cos(phase * 0.85) * swayAmp * 0.65;

    vWorldPos = instWorld.xyz;
    vec3 clusterWorld = (modelMatrix * vec4(aClusterCenter, 1.0)).xyz;
    // Transferred outward spherical puff normal (the signature Ghibli foliage trick!)
    vSphereNormal = normalize(instWorld.xyz - clusterWorld + vec3(0.0, 0.22, 0.0));

    gl_Position = projectionMatrix * viewMatrix * instWorld;
  }
`;

const GHIBLI_CANOPY_FS = /* glsl */ `
  precision highp float;

  uniform sampler2D uMap;
  uniform vec3 uSunDir;
  uniform vec3 uLightTint;
  uniform vec3 uShadowTint;
  uniform vec3 uBacklightColor;
  uniform vec3 uFogColor;
  uniform float uFogDensity;

  varying vec2 vUv;
  varying vec3 vSphereNormal;
  varying vec3 vWorldPos;
  varying float vColorMix;

  void main() {
    vec4 tex = texture2D(uMap, vUv);
    if (tex.a < 0.46) discard;

    vec3 N = normalize(vSphereNormal);
    vec3 L = normalize(uSunDir);
    vec3 V = normalize(cameraPosition - vWorldPos);

    // Soft painterly 2-band stylized Ghibli ramp on spherical cluster normal
    float ndl = dot(N, L);
    float band1 = smoothstep(-0.35, 0.25, ndl);
    float band2 = smoothstep(0.28, 0.68, ndl);
    vec3 lighting = mix(uShadowTint, uLightTint, band1 * 0.76 + band2 * 0.24);

    // Translucent backlit peach-petal rim glow!
    float rim = pow(1.0 - max(dot(N, V), 0.0), 2.6);
    float backScatter = pow(max(dot(-V, L), 0.0), 2.0) * 0.35;
    vec3 tint = mix(vec3(1.0, 0.96, 0.98), vec3(0.95, 0.85, 0.90), vColorMix);

    vec3 col = tex.rgb * tint * lighting + uBacklightColor * (rim * 0.22 + backScatter * 0.25);

    // Match scene atmospheric fog
    float camDist = length(cameraPosition - vWorldPos);
    float fogFactor = 1.0 - exp(-pow(camDist * uFogDensity, 2.0));
    col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

    gl_FragColor = vec4(col, 1.0);
  }
`;

const WILLOW_VS = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    vec3 pos = position;
    // Hang factor: 0 at top attachment (uv.y = 1), 1 at bottom dangling tip (uv.y = 0)
    float hang = 1.0 - uv.y;
    vec4 wp = modelMatrix * vec4(pos, 1.0);
    float sway = sin(uTime * 1.55 + wp.x * 0.8 + wp.z * 0.9) * 0.24 * hang * hang;
    float swayZ = cos(uTime * 1.2 + wp.z * 0.7) * 0.14 * hang * hang;
    pos.x += sway;
    pos.z += swayZ;
    vec4 finalWorld = modelMatrix * vec4(pos, 1.0);
    vWorldPos = finalWorld.xyz;
    gl_Position = projectionMatrix * viewMatrix * finalWorld;
  }
`;

const WILLOW_FS = /* glsl */ `
  precision highp float;
  uniform sampler2D uMap;
  uniform vec3 uTint;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    vec4 tex = texture2D(uMap, vUv);
    if (tex.a < 0.42) discard;
    // Soft sun-drenched bright tips vs cooler inner shade
    float tipGlow = mix(0.86, 1.12, 1.0 - vUv.y);
    vec3 col = tex.rgb * uTint * tipGlow;
    float camDist = length(cameraPosition - vWorldPos);
    float fogFactor = 1.0 - exp(-pow(camDist * uFogDensity, 2.0));
    col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));
    gl_FragColor = vec4(col, 1.0);
  }
`;

export function buildFoliageSystem(
  parent: Group,
  track: (t: Texture) => void,
  addCollider: (minX: number, maxX: number, minZ: number, maxZ: number) => void,
) {
  const group = new Group();
  parent.add(group);

  const barkSet = createBarkSet(track);
  const barkMat = new MeshStandardMaterial({
    map: barkSet.map,
    bumpMap: barkSet.bumpMap,
    bumpScale: 0.09,
    roughness: 0.92,
    metalness: 0,
  });

  const peachCardTex = createPeachCardTexture(track);
  const canopyMat = new ShaderMaterial({
    vertexShader: GHIBLI_CANOPY_VS,
    fragmentShader: GHIBLI_CANOPY_FS,
    side: DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uMap: { value: peachCardTex },
      uSunDir: { value: new Vector3(15, 9, 8).normalize() },
      uLightTint: { value: new Color('#fff0dc') },
      uShadowTint: { value: new Color('#8c5d72') },
      uBacklightColor: { value: new Color('#ffc29e') },
      uFogColor: { value: new Color('#eccba2') },
      uFogDensity: { value: 0.012 },
    },
  });

  // Collect ALL peach blossom card instances across all peach trees into ONE GPU InstancedMesh!
  const cardTransforms: { pos: Vector3; rot: [number, number, number]; scale: number; center: Vector3; mix: number }[] = [];
  const rand = seeded(31415);

  function addPeachTree(tx: number, tz: number, scale = 1.0, rotY = 0) {
    const tree = new Group();
    tree.position.set(tx, 0, tz);
    tree.rotation.y = rotY;
    tree.scale.setScalar(scale);
    group.add(tree);

    // 1. Gnarled main trunk + flared roots gripping the soil
    const trunk = new Mesh(
      buildTaperedBranch([[0, -0.05, 0], [0.06, 0.85, 0.04], [-0.08, 1.75, -0.05], [0.04, 2.55, 0.05]], 0.34, 0.16, 16),
      barkMat,
    );
    trunk.castShadow = true;
    trunk.receiveShadow = true;
    tree.add(trunk);

    for (let r = 0; r < 4; r++) {
      const a = (r / 4) * Math.PI * 2 + 0.3;
      const rootMesh = new Mesh(
        buildTaperedBranch(
          [[Math.cos(a) * 0.12, 0.32, Math.sin(a) * 0.12], [Math.cos(a) * 0.42, 0.10, Math.sin(a) * 0.42], [Math.cos(a) * 0.68, -0.04, Math.sin(a) * 0.68]],
          0.14, 0.04, 8,
        ),
        barkMat,
      );
      rootMesh.castShadow = true;
      tree.add(rootMesh);
    }

    // 2. Five organic crooked spreading boughs reaching visibly into the blossom clusters!
    const boughs: { pts: [number, number, number][]; cluster: [number, number, number]; radius: number }[] = [
      { pts: [[-0.04, 1.85, 0], [-0.75, 2.38, 0.35], [-1.38, 2.68, 0.55]], cluster: [-1.25, 2.82, 0.48], radius: 1.15 },
      { pts: [[0.04, 1.95, 0], [0.82, 2.45, 0.25], [1.42, 2.74, 0.42]], cluster: [1.28, 2.92, 0.38], radius: 1.18 },
      { pts: [[0.0, 2.05, -0.04], [0.22, 2.58, -0.78], [0.38, 2.92, -1.28]], cluster: [0.28, 3.05, -1.08], radius: 1.12 },
      { pts: [[-0.02, 2.25, 0.02], [-0.45, 2.88, -0.45], [-0.78, 3.35, -0.72]], cluster: [-0.62, 3.42, -0.58], radius: 1.05 },
      { pts: [[0.04, 2.35, 0.04], [0.12, 3.05, 0.22], [0.18, 3.58, 0.32]], cluster: [0.12, 3.68, 0.22], radius: 1.24 },
    ];

    const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
    const toWorld = (lx: number, ly: number, lz: number) =>
      new Vector3(tx + (lx * cosY + lz * sinY) * scale, ly * scale, tz + (-lx * sinY + lz * cosY) * scale);

    for (const b of boughs) {
      const bm = new Mesh(buildTaperedBranch(b.pts, 0.14, 0.045, 10), barkMat);
      bm.castShadow = true;
      tree.add(bm);

      // Soft inner blossom core (casts dappled shadow & prevents gaps when viewing straight through)
      const innerCore = new Mesh(
        new SphereGeometry(b.radius * 0.46, 10, 8),
        new MeshStandardMaterial({ color: '#d97f9a', roughness: 0.92 }),
      );
      innerCore.position.set(...b.cluster);
      innerCore.castShadow = true;
      tree.add(innerCore);

      // Populate 58 instanced alpha-cutout flower cards per sub-cluster!
      const centerW = toWorld(...b.cluster);
      const cardsPerCluster = 58;
      for (let i = 0; i < cardsPerCluster; i++) {
        const u = rand(), v = rand();
        const th = u * Math.PI * 2;
        const ph = Math.acos(2 * v - 1);
        const rad = b.radius * (0.48 + 0.56 * Math.cbrt(rand()));
        const ox = rad * Math.sin(ph) * Math.cos(th);
        const oy = rad * Math.cos(ph) * 0.78;
        const oz = rad * Math.sin(ph) * Math.sin(th);
        const posW = toWorld(b.cluster[0] + ox, b.cluster[1] + oy, b.cluster[2] + oz);
        cardTransforms.push({
          pos: posW,
          rot: [(rand() - 0.5) * 1.1, rand() * Math.PI * 2, (rand() - 0.5) * 0.9],
          scale: (0.72 + rand() * 0.48) * scale,
          center: centerW,
          mix: rand(),
        });
      }
    }

    addCollider(tx - 0.65 * scale, tx + 0.65 * scale, tz - 0.65 * scale, tz + 0.65 * scale);
  }

  addPeachTree(6.8, -1.8, 1.12, 0.4);
  addPeachTree(-4.9, -5.2, 0.98, 2.1);
  addPeachTree(7.4, 4.9, 0.92, 1.2);
  // Distant far-bank peach tree framing the canal vista
  addPeachTree(-11.4, -2.5, 1.18, 0.9);

  // Build single GPU InstancedMesh for ALL ~1,160 peach blossom cluster cards!
  const cardGeo = new PlaneGeometry(0.92, 0.92);
  const centersArr = new Float32Array(cardTransforms.length * 3);
  const mixArr = new Float32Array(cardTransforms.length);
  const blossomInst = new InstancedMesh(cardGeo, canopyMat, cardTransforms.length);
  const dummy = new Object3D();
  for (let i = 0; i < cardTransforms.length; i++) {
    const c = cardTransforms[i];
    dummy.position.copy(c.pos);
    dummy.rotation.set(...c.rot);
    dummy.scale.setScalar(c.scale);
    dummy.updateMatrix();
    blossomInst.setMatrixAt(i, dummy.matrix);
    centersArr[i * 3] = c.center.x;
    centersArr[i * 3 + 1] = c.center.y;
    centersArr[i * 3 + 2] = c.center.z;
    mixArr[i] = c.mix;
  }
  cardGeo.setAttribute('aClusterCenter', new InstancedBufferAttribute(centersArr, 3));
  cardGeo.setAttribute('aColorMix', new InstancedBufferAttribute(mixArr, 1));
  blossomInst.instanceMatrix.needsUpdate = true;
  group.add(blossomInst);

  // 3. Authentic Jiangnan Weeping Willow (垂柳) leaning gracefully over the canal!
  const willowTex = createWillowFrondTexture(track);
  const willowMat = new ShaderMaterial({
    vertexShader: WILLOW_VS,
    fragmentShader: WILLOW_FS,
    side: DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uMap: { value: willowTex },
      uTint: { value: new Color('#f6ecd6') },
      uFogColor: { value: new Color('#eccba2') },
      uFogDensity: { value: 0.012 },
    },
  });

  function addWeepingWillow(wx: number, wz: number, leanX: number) {
    const wTree = new Group();
    wTree.position.set(wx, 0, wz);
    group.add(wTree);

    const wTrunk = new Mesh(
      buildTaperedBranch(
        [[0, -0.05, 0], [leanX * 0.35, 1.35, 0.08], [leanX * 0.85, 2.75, 0.14], [leanX * 1.25, 3.65, 0.08]],
        0.34, 0.14, 16,
      ),
      barkMat,
    );
    wTrunk.castShadow = true;
    wTree.add(wTrunk);

    const boughTips: [number, number, number][] = [
      [leanX * 1.65, 3.85, -0.85],
      [leanX * 1.95, 3.65, 0.15],
      [leanX * 1.55, 3.78, 1.05],
      [leanX * 0.95, 4.15, -0.15],
      [leanX * 0.55, 3.85, 0.85],
    ];
    for (const tip of boughTips) {
      const b = new Mesh(
        buildTaperedBranch([[leanX * 0.9, 2.85, 0.1], [(leanX * 0.9 + tip[0]) * 0.5, tip[1] + 0.25, tip[2] * 0.5], tip], 0.12, 0.04, 10),
        barkMat,
      );
      b.castShadow = true;
      wTree.add(b);

      // Crown puff + 4 cascading weeping willow vine curtains hanging down toward the water!
      for (let k = 0; k < 4; k++) {
        const a = (k / 4) * Math.PI * 2 + 0.4;
        const curtainGeo = new PlaneGeometry(1.15, 2.45, 2, 6);
        const curtain = new Mesh(curtainGeo, willowMat);
        curtain.position.set(tip[0] + Math.cos(a) * 0.42, tip[1] - 1.12, tip[2] + Math.sin(a) * 0.42);
        curtain.rotation.y = a + 0.5;
        wTree.add(curtain);
      }
    }
  }

  // Leaning willow on far west bank overlooking bridge + one near north canal bend
  addWeepingWillow(-10.5, 2.2, 1.15);
  addWeepingWillow(-10.4, 7.6, 0.95);

  // 4. Instanced Wild Meadow Grass Tufts & Waterside Reeds (grounds rocks, walls, bridge & roots!)
  const bladeGeo = new PlaneGeometry(0.11, 0.52, 1, 3);
  bladeGeo.translate(0, 0.26, 0);
  // Slight natural curve & tip taper on each grass blade
  const bPos = bladeGeo.getAttribute('position');
  for (let i = 0; i < bPos.count; i++) {
    const y = bPos.getY(i);
    const t = y / 0.52;
    bPos.setX(i, bPos.getX(i) * (1 - t * 0.88));
    bPos.setZ(i, t * t * 0.12);
  }
  bladeGeo.computeVertexNormals();

  const grassBladeMat = new MeshStandardMaterial({ color: '#709e4e', roughness: 0.88, side: DoubleSide });
  const grassCount = 340;
  const grassInst = new InstancedMesh(bladeGeo, grassBladeMat, grassCount);
  const grassCoords: [number, number, number][] = [];
  for (let i = 0; i < grassCount; i++) {
    // Cluster grass organically along canal banks, around tree trunks, and meadow edges (never inside stone plaza!)
    let gx = 0, gz = 0, sc = 0.85;
    if (i < 130) {
      // Waterside reeds & rushes along east & west canal banks!
      gx = i % 2 === 0 ? -5.85 + rand() * 0.55 : -10.15 - rand() * 0.65;
      gz = -8.5 + rand() * 17.5;
      if (gz > 3.2 && gz < 6.6) gz += 3.6;
      sc = 1.05 + rand() * 0.75;
    } else if (i < 220) {
      // Around peach tree roots & wooden garden fence
      const anchors: [number, number][] = [[6.8, -1.8], [-4.9, -5.2], [7.4, 4.9], [8.3, 0.8], [2.4, 5.4]];
      const [ax, az] = anchors[i % anchors.length];
      const ang = rand() * Math.PI * 2;
      const d = 0.45 + rand() * 1.1;
      gx = ax + Math.cos(ang) * d;
      gz = az + Math.sin(ang) * d;
      sc = 0.75 + rand() * 0.55;
    } else {
      // Outer sunlit meadow perimeter
      const ang = rand() * Math.PI * 2;
      const rad = 7.45 + rand() * 2.8;
      gx = 0.6 + Math.cos(ang) * rad;
      gz = 1.4 + Math.sin(ang) * rad;
      if (gx < -5.8) gx = 7.6 + rand() * 1.6;
      sc = 0.72 + rand() * 0.5;
    }
    grassCoords.push([gx, gz, sc]);
    dummy.position.set(gx, 0.04, gz);
    dummy.rotation.set(0, rand() * Math.PI * 2, (rand() - 0.5) * 0.18);
    dummy.scale.set(sc, sc, sc);
    dummy.updateMatrix();
    grassInst.setMatrixAt(i, dummy.matrix);
  }
  grassInst.instanceMatrix.needsUpdate = true;
  group.add(grassInst);

  // 5. Drifting Pink Peach Petals & Warm Evening Fireflies!
  const petals: { mesh: Mesh; speed: number; phase: number; baseX: number; baseZ: number }[] = [];
  const petalMat = new MeshStandardMaterial({ color: '#ffd4e3', roughness: 0.72 });
  for (let i = 0; i < 30; i++) {
    const p = new Mesh(new SphereGeometry(0.06, 6, 6), petalMat);
    p.scale.set(1.4, 0.2, 0.95);
    const bx = -4.5 + ((i * 3.7) % 13.5);
    const bz = -4.5 + ((i * 2.9) % 11.5);
    p.position.set(bx, 1 + (i % 4), bz);
    group.add(p);
    petals.push({ mesh: p, speed: 0.38 + (i % 4) * 0.11, phase: i * 0.7, baseX: bx, baseZ: bz });
  }

  const fireflies: { mesh: Mesh; baseX: number; baseY: number; baseZ: number; phase: number }[] = [];
  const fireflyMat = new MeshStandardMaterial({
    color: '#ffe98a', emissive: '#ffcf48', emissiveIntensity: 2.2, roughness: 0.2,
  });
  for (let i = 0; i < 16; i++) {
    const f = new Mesh(new SphereGeometry(0.045, 6, 6), fireflyMat);
    const bx = -8.5 + (i % 5) * 3.8 + (i % 3) * 0.5;
    const by = 0.8 + (i % 3) * 0.75;
    const bz = -3.0 + Math.floor(i / 4) * 2.8;
    f.position.set(bx, by, bz);
    f.visible = false;
    group.add(f);
    fireflies.push({ mesh: f, baseX: bx, baseY: by, baseZ: bz, phase: i * 1.15 });
  }

  function setMood(mood: 'morning' | 'sunset' | 'evening', fogColor: Color, fogDensity: number) {
    canopyMat.uniforms.uFogColor.value.copy(fogColor);
    canopyMat.uniforms.uFogDensity.value = fogDensity;
    willowMat.uniforms.uFogColor.value.copy(fogColor);
    willowMat.uniforms.uFogDensity.value = fogDensity;

    if (mood === 'morning') {
      canopyMat.uniforms.uSunDir.value.set(11, 18, 10).normalize();
      canopyMat.uniforms.uLightTint.value.set('#fffaf2');
      canopyMat.uniforms.uShadowTint.value.set('#966e84');
      canopyMat.uniforms.uBacklightColor.value.set('#ffe4e8');
      willowMat.uniforms.uTint.value.set('#f5f7e8');
      grassBladeMat.color.set('#73a450');
    } else if (mood === 'sunset') {
      canopyMat.uniforms.uSunDir.value.set(15, 9, 8).normalize();
      canopyMat.uniforms.uLightTint.value.set('#ffe6c6');
      canopyMat.uniforms.uShadowTint.value.set('#804c66');
      canopyMat.uniforms.uBacklightColor.value.set('#ffb884');
      willowMat.uniforms.uTint.value.set('#f7dcb4');
      grassBladeMat.color.set('#6d9646');
    } else {
      canopyMat.uniforms.uSunDir.value.set(-8, 15, 9).normalize();
      canopyMat.uniforms.uLightTint.value.set('#8aa0d4');
      canopyMat.uniforms.uShadowTint.value.set('#313454');
      canopyMat.uniforms.uBacklightColor.value.set('#ffb064');
      willowMat.uniforms.uTint.value.set('#667ea6');
      grassBladeMat.color.set('#385242');
    }
    fireflies.forEach(f => { f.mesh.visible = mood === 'evening'; });
  }

  function animate(time: number) {
    canopyMat.uniforms.uTime.value = time;
    willowMat.uniforms.uTime.value = time;

    for (const p of petals) {
      const fall = (time * p.speed + p.phase) % 5.4;
      p.mesh.position.y = 5.4 - fall;
      p.mesh.position.x = p.baseX + Math.sin(time * 0.85 + p.phase) * 0.95 - fall * 0.24;
      p.mesh.position.z = p.baseZ + Math.cos(time * 0.75 + p.phase) * 0.65;
      p.mesh.rotation.set(time * 1.4, time * 1.1, p.phase);
    }

    for (const f of fireflies) {
      if (!f.mesh.visible) continue;
      f.mesh.position.x = f.baseX + Math.sin(time * 0.8 + f.phase) * 0.75;
      f.mesh.position.y = f.baseY + Math.sin(time * 1.4 + f.phase * 1.3) * 0.35;
      f.mesh.position.z = f.baseZ + Math.cos(time * 0.7 + f.phase) * 0.75;
      const blink = 0.55 + 0.45 * Math.sin(time * 3.6 + f.phase);
      f.mesh.scale.setScalar(blink);
    }
  }

  return { group, setMood, animate };
}
