import {
  CanvasTexture, Color, CylinderGeometry, Group, Mesh, MeshStandardMaterial,
  PlaneGeometry, ShaderMaterial, SphereGeometry, Vector3, type Texture,
} from 'three';
import { createRiverbedTexture } from './textures';

export type WaterMood = 'morning' | 'sunset' | 'evening';

const WATER_VS = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying float vWave;

  void main() {
    vUv = uv;
    vec3 pos = position;
    vec4 wp = modelMatrix * vec4(pos, 1.0);
    // Gentle organic canal surface undulation
    float w1 = sin(wp.z * 1.45 - uTime * 1.65 + wp.x * 0.8) * 0.022;
    float w2 = cos(wp.x * 2.15 + wp.z * 0.9 + uTime * 1.25) * 0.014;
    pos.y += w1 + w2;
    vWave = w1 + w2;
    vec4 finalWorld = modelMatrix * vec4(pos, 1.0);
    vWorldPos = finalWorld.xyz;
    gl_Position = projectionMatrix * viewMatrix * finalWorld;
  }
`;

const WATER_FS = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec3 uShallowColor;
  uniform vec3 uDeepColor;
  uniform vec3 uSkyReflect;
  uniform vec3 uSunColor;
  uniform vec3 uSunDir;
  uniform vec3 uFoamColor;
  uniform float uLanternGlow;
  uniform vec3 uFogColor;
  uniform float uFogDensity;

  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying float vWave;

  vec2 hash2(vec2 p) {
    return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453);
  }

  // Smooth procedural Voronoi cellular caustics
  float voronoi(vec2 x, float speed) {
    vec2 n = floor(x);
    vec2 f = fract(x);
    float md = 8.0;
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 g = vec2(float(i), float(j));
        vec2 o = hash2(n + g);
        o = 0.5 + 0.45 * sin(uTime * speed + 6.2831 * o);
        vec2 r = g + o - f;
        float d = dot(r, r);
        md = min(md, d);
      }
    }
    return sqrt(md);
  }

  // Analytical water ripple normal perturbation
  vec3 waterNormal(vec2 p) {
    float t = uTime;
    float e = 0.06;
    float h0 = sin(p.y * 2.3 - t * 1.8 + p.x * 1.2) * 0.045
             + cos(p.x * 3.1 + p.y * 1.6 + t * 1.4) * 0.032
             + sin((p.x - p.y) * 4.2 + t * 2.3) * 0.016;
    float hx = sin(p.y * 2.3 - t * 1.8 + (p.x + e) * 1.2) * 0.045
             + cos((p.x + e) * 3.1 + p.y * 1.6 + t * 1.4) * 0.032
             + sin(((p.x + e) - p.y) * 4.2 + t * 2.3) * 0.016;
    float hz = sin((p.y + e) * 2.3 - t * 1.8 + p.x * 1.2) * 0.045
             + cos(p.x * 3.1 + (p.y + e) * 1.6 + t * 1.4) * 0.032
             + sin((p.x - (p.y + e)) * 4.2 + t * 2.3) * 0.016;
    return normalize(vec3((h0 - hx) / e, 1.0, (h0 - hz) / e));
  }

  void main() {
    // Canal runs along X in [-10.0, -5.8] with stone banks on east (x = -5.85) & west (x = -9.95)
    float distEast = max(0.0, -5.85 - vWorldPos.x);
    float distWest = max(0.0, vWorldPos.x - (-9.95));
    float bankDist = min(distEast, distWest);

    // Distance to bridge abutments at z = 4.9, x = -5.9 & -9.8
    float bridgeSpan = smoothstep(1.9, 0.9, abs(vWorldPos.z - 4.9));
    // Distance to bluestone canal steps at z = 0.4, x = -5.95
    float stepDist = length((vWorldPos.xz - vec2(-6.1, 0.4)) * vec2(1.0, 0.55));
    float edgeProx = min(bankDist, stepDist * 0.65);

    // 1. Depth-based water absorption (translucent warm jade near quay -> rich emerald deep center)
    float depthT = smoothstep(0.05, 1.65, bankDist);
    vec3 col = mix(uShallowColor, uDeepColor, depthT);

    // Bridge arch casts subtle cool shadow on the water beneath it
    col *= mix(1.0, 0.72, bridgeSpan * 0.75);

    // 2. Dual-layer Voronoi caustics dancing across shallow canal water
    vec2 flowUv = vWorldPos.xz * vec2(0.85, 0.72) + vec2(0.0, -uTime * 0.22);
    float c1 = voronoi(flowUv * 1.35, 1.15);
    float c2 = voronoi(flowUv * 2.25 - vec2(uTime * 0.09, uTime * 0.14), 1.45);
    float caustic = pow(clamp(1.0 - min(c1, c2), 0.0, 1.0), 3.4);
    float shallowMask = 1.0 - smoothstep(0.15, 1.8, bankDist);
    col += uSunColor * caustic * (0.16 + 0.24 * shallowMask);

    // 3. Lapping stylized shoreline foam hugging the bluestone quay & steps!
    float rippleLine = sin(vWorldPos.z * 2.4 - uTime * 2.1 + c1 * 3.8) * 0.07;
    float foamMain = 1.0 - smoothstep(0.03, 0.26 + rippleLine, edgeProx);
    float foamRing = smoothstep(0.28, 0.34, edgeProx + rippleLine) * (1.0 - smoothstep(0.36, 0.44, edgeProx + rippleLine));
    float foam = clamp(foamMain * 0.85 + foamRing * 0.32, 0.0, 1.0);
    col = mix(col, uFoamColor, foam * 0.72);

    // 4. Fresnel sky reflection + crisp sunlit sparkle glints
    vec3 N = waterNormal(vWorldPos.xz);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float ndv = max(dot(N, V), 0.0);
    float fresnel = pow(1.0 - ndv, 3.2);
    col = mix(col, uSkyReflect, clamp(fresnel * 0.62, 0.0, 0.65));

    vec3 H = normalize(normalize(uSunDir) + V);
    float spec = pow(max(dot(N, H), 0.0), 96.0);
    col += uSunColor * spec * 0.72;

    // 5. Shimmering warm lantern reflection pools on water at sunset & evening!
    if (uLanternGlow > 0.01) {
      float ref1 = exp(-pow((vWorldPos.x + 6.4) * 1.1, 2.0) - pow((vWorldPos.z + 2.0) * 0.42, 2.0));
      float ref2 = exp(-pow((vWorldPos.x + 6.8) * 0.95, 2.0) - pow((vWorldPos.z - 4.9) * 0.55, 2.0));
      float shimmer = 0.65 + 0.35 * sin(vWorldPos.z * 9.0 - uTime * 4.5 + N.x * 12.0);
      col += vec3(1.0, 0.62, 0.24) * (ref1 + ref2 * 0.75) * shimmer * uLanternGlow;
    }

    // 6. Match scene exponential atmospheric fog seamlessly
    float camDist = length(cameraPosition - vWorldPos);
    float fogFactor = 1.0 - exp(-pow(camDist * uFogDensity, 2.0));
    col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

    // Shallow water is softly translucent so pebbled riverbed & swimming koi show through!
    float alpha = mix(0.70, 0.91, depthT) + foam * 0.14 + fresnel * 0.08;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.98));
  }
`;

export function buildCanalWater(parent: Group, track: (t: Texture) => void) {
  const group = new Group();
  parent.add(group);

  // 1. Submerged pebbled riverbed (visible through shallow jade canal edges!)
  const bedTex: CanvasTexture = createRiverbedTexture(track);
  const bedMat = new MeshStandardMaterial({ map: bedTex, roughness: 0.95 });
  const bed = new Mesh(new PlaneGeometry(4.6, 36), bedMat);
  bed.rotation.x = -Math.PI / 2;
  bed.position.set(-7.9, -0.34, 0);
  bed.receiveShadow = true;
  group.add(bed);

  // 2. Tiny swimming 3D Koi Fish (锦鲤) gliding peacefully beneath the clear water!
  const koiGroup = new Group();
  group.add(koiGroup);
  const koiData: { body: Group; tail: Mesh; baseX: number; baseZ: number; speed: number; phase: number; amp: number }[] = [];
  const koiColors = ['#f0682c', '#f7f2e8', '#e64d29', '#f2a438'];
  for (let i = 0; i < 4; i++) {
    const fish = new Group();
    const mat = new MeshStandardMaterial({ color: koiColors[i], roughness: 0.32 });
    const body = new Mesh(new SphereGeometry(0.11, 10, 8), mat);
    body.scale.set(0.55, 0.55, 1.85);
    fish.add(body);
    const tail = new Mesh(new CylinderGeometry(0.01, 0.09, 0.16, 4), mat);
    tail.position.set(0, 0, -0.22);
    tail.rotation.x = Math.PI / 2;
    tail.scale.set(0.35, 1, 1);
    fish.add(tail);
    koiGroup.add(fish);
    koiData.push({
      body: fish,
      tail,
      baseX: -7.5 + (i % 2 === 0 ? -0.55 : 0.48),
      baseZ: -2.2 + i * 2.6,
      speed: 0.42 + i * 0.08,
      phase: i * 1.9,
      amp: 1.6 + (i % 2) * 0.7,
    });
  }

  // 3. Custom GLSL Canal Water Surface
  const waterMat = new ShaderMaterial({
    vertexShader: WATER_VS,
    fragmentShader: WATER_FS,
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uShallowColor: { value: new Color('#64b2a8') },
      uDeepColor: { value: new Color('#1f5666') },
      uSkyReflect: { value: new Color('#f6d7b0') },
      uSunColor: { value: new Color('#ffe0a8') },
      uSunDir: { value: new Vector3(14, 10, 8).normalize() },
      uFoamColor: { value: new Color('#fff9ec') },
      uLanternGlow: { value: 0.42 },
      uFogColor: { value: new Color('#eccba2') },
      uFogDensity: { value: 0.012 },
    },
  });

  const surface = new Mesh(new PlaneGeometry(4.3, 36, 28, 96), waterMat);
  surface.rotation.x = -Math.PI / 2;
  surface.position.set(-7.9, -0.02, 0);
  surface.renderOrder = 2;
  group.add(surface);

  // 4. Floating Lotus / Lily Pads & Blossoms gently bobbing on the water
  const lilyMat = new MeshStandardMaterial({ color: '#558c48', roughness: 0.70 });
  const lilyDarkMat = new MeshStandardMaterial({ color: '#45763b', roughness: 0.74 });
  const lotusMat = new MeshStandardMaterial({ color: '#ffbfd2', roughness: 0.65 });
  const stamenMat = new MeshStandardMaterial({ color: '#f8cc58', roughness: 0.6 });
  const pads: { mesh: Group; baseY: number; phase: number }[] = [];

  const padSpecs: [number, number, number, boolean][] = [
    [-7.1, 1.85, 0.34, true],
    [-6.65, 2.35, 0.24, false],
    [-8.55, 0.55, 0.36, false],
    [-7.35, -2.15, 0.38, true],
    [-8.25, -2.75, 0.26, false],
    [-7.85, 7.25, 0.34, true],
    [-8.6, 6.75, 0.25, false],
  ];
  for (let i = 0; i < padSpecs.length; i++) {
    const [lx, lz, r, flower] = padSpecs[i];
    const g = new Group();
    g.position.set(lx, 0.015, lz);
    const disc = new Mesh(
      new CylinderGeometry(r, r, 0.028, 16, 1, false, 0.18, Math.PI * 1.86),
      i % 2 === 0 ? lilyMat : lilyDarkMat,
    );
    disc.rotation.y = i * 1.3;
    disc.receiveShadow = true;
    g.add(disc);
    if (flower) {
      for (let p = 0; p < 6; p++) {
        const a = (p / 6) * Math.PI * 2;
        const pet = new Mesh(new SphereGeometry(0.068, 8, 6), lotusMat);
        pet.position.set(Math.cos(a) * 0.055, 0.055, Math.sin(a) * 0.055);
        pet.scale.set(1.25, 0.62, 0.72);
        pet.rotation.y = -a;
        g.add(pet);
      }
      const center = new Mesh(new SphereGeometry(0.042, 8, 6), stamenMat);
      center.position.y = 0.075;
      g.add(center);
    }
    group.add(g);
    pads.push({ mesh: g, baseY: 0.015, phase: i * 1.1 });
  }

  function setMood(mood: WaterMood, fogColor: Color, fogDensity: number) {
    waterMat.uniforms.uFogColor.value.copy(fogColor);
    waterMat.uniforms.uFogDensity.value = fogDensity;
    if (mood === 'morning') {
      waterMat.uniforms.uShallowColor.value.set('#6cbcb2');
      waterMat.uniforms.uDeepColor.value.set('#226073');
      waterMat.uniforms.uSkyReflect.value.set('#d9efe5');
      waterMat.uniforms.uSunColor.value.set('#fff5dc');
      waterMat.uniforms.uSunDir.value.set(11, 18, 10).normalize();
      waterMat.uniforms.uFoamColor.value.set('#ffffff');
      waterMat.uniforms.uLanternGlow.value = 0.08;
    } else if (mood === 'sunset') {
      waterMat.uniforms.uShallowColor.value.set('#62a89d');
      waterMat.uniforms.uDeepColor.value.set('#1f4f60');
      waterMat.uniforms.uSkyReflect.value.set('#f5c997');
      waterMat.uniforms.uSunColor.value.set('#ffc57a');
      waterMat.uniforms.uSunDir.value.set(15, 9, 8).normalize();
      waterMat.uniforms.uFoamColor.value.set('#fff3db');
      waterMat.uniforms.uLanternGlow.value = 0.48;
    } else {
      waterMat.uniforms.uShallowColor.value.set('#27505c');
      waterMat.uniforms.uDeepColor.value.set('#112338');
      waterMat.uniforms.uSkyReflect.value.set('#31446b');
      waterMat.uniforms.uSunColor.value.set('#9ab8f0');
      waterMat.uniforms.uSunDir.value.set(-8, 15, 9).normalize();
      waterMat.uniforms.uFoamColor.value.set('#b8cbe6');
      waterMat.uniforms.uLanternGlow.value = 1.15;
    }
  }

  function animate(time: number) {
    waterMat.uniforms.uTime.value = time;
    for (const p of pads) {
      p.mesh.position.y = p.baseY + Math.sin(time * 1.9 + p.phase) * 0.015;
      p.mesh.rotation.z = Math.sin(time * 1.4 + p.phase) * 0.035;
      p.mesh.rotation.x = Math.cos(time * 1.2 + p.phase) * 0.03;
    }
    for (const k of koiData) {
      const ang = time * k.speed + k.phase;
      const nx = k.baseX + Math.sin(ang) * 0.42;
      const nz = k.baseZ + Math.cos(ang * 0.75) * k.amp;
      const vx = Math.cos(ang) * 0.42 * k.speed;
      const vz = -Math.sin(ang * 0.75) * k.amp * 0.75 * k.speed;
      k.body.position.set(nx, -0.17, nz);
      k.body.rotation.y = Math.atan2(vx, vz);
      k.tail.rotation.y = Math.sin(time * 7.5 + k.phase) * 0.42;
    }
  }

  return { group, setMood, animate };
}
