import {
  BoxGeometry, Color, CylinderGeometry, DirectionalLight, FogExp2, Group, HemisphereLight,
  Mesh, MeshStandardMaterial, PlaneGeometry, PMREMGenerator, Scene, TorusGeometry,
  WebGLRenderer, type Texture,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildJiangnanArchitecture } from './architecture';
import { buildCatNpc, buildDodoNpc, buildGrandmaLinNpc } from './characters';
import { buildFoliageSystem } from './foliage';
import { createCourtyardStoneSet, createGrassSet } from './textures';
import { buildCanalWater } from './water';

export type TimeOfDay = 'morning' | 'sunset' | 'evening';
export type RectCollider = { minX: number; maxX: number; minZ: number; maxZ: number };

export function buildDioramaWorld(scene: Scene, renderer: WebGLRenderer) {
  const world = new Group();
  scene.add(world);
  const colliders: RectCollider[] = [];
  const textures: Texture[] = [];
  const track = (t: Texture) => { textures.push(t); };
  const addCollider = (minX: number, maxX: number, minZ: number, maxZ: number) => {
    colliders.push({ minX, maxX, minZ, maxZ });
  };

  // Real Physically-Based Studio/Sky IBL via PMREMGenerator so porcelain, wet stone & timber shine subtly!
  const pmrem = new PMREMGenerator(renderer);
  const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envTarget.texture;
  scene.environmentIntensity = 0.34;
  pmrem.dispose();

  // 1. Hand-painted Meadow Ground & Jiangnan Courtyard Stone Plaza
  const grassSet = createGrassSet(track);
  const courtyardSet = createCourtyardStoneSet(track);

  const grassMat = new MeshStandardMaterial({ map: grassSet.map, bumpMap: grassSet.bumpMap, bumpScale: 0.05, roughness: 0.94 });
  const courtyardMat = new MeshStandardMaterial({ map: courtyardSet.map, bumpMap: courtyardSet.bumpMap, bumpScale: 0.07, roughness: 0.88 });

  // East meadow (courtyard side, stopping cleanly at the east canal quay x = -5.78)
  const eastGround = new Mesh(new PlaneGeometry(26, 36), grassMat);
  eastGround.rotation.x = -Math.PI / 2;
  eastGround.position.set(7.2, 0, 0);
  eastGround.receiveShadow = true;
  world.add(eastGround);

  // West meadow (far bank beyond canal, x <= -10.08)
  const westGround = new Mesh(new PlaneGeometry(18, 36), grassMat);
  westGround.rotation.x = -Math.PI / 2;
  westGround.position.set(-19.05, 0, 0);
  westGround.receiveShadow = true;
  world.add(westGround);

  // Invisible unified raycast plane for smooth click-to-walk everywhere
  const clickPlane = new Mesh(
    new PlaneGeometry(40, 36),
    new MeshStandardMaterial({ visible: false }),
  );
  clickPlane.rotation.x = -Math.PI / 2;
  clickPlane.position.y = 0.09;
  world.add(clickPlane);

  // Courtyard stone plaza & winding path leading to the arched bluestone bridge
  const plaza = new Mesh(new CylinderGeometry(6.8, 7.1, 0.10, 44), courtyardMat);
  plaza.position.set(1.1, 0.04, 1.4);
  plaza.receiveShadow = true;
  world.add(plaza);

  const bridgeApproach = new Mesh(new BoxGeometry(5.6, 0.09, 2.35), courtyardMat);
  bridgeApproach.position.set(-3.4, 0.045, 4.9);
  bridgeApproach.rotation.y = -0.10;
  bridgeApproach.receiveShadow = true;
  world.add(bridgeApproach);

  // 2. Custom GLSL Canal Water (Voronoi caustics, depth gradient, lapping foam, Fresnel, lily pads, swimming koi!)
  const water = buildCanalWater(world, track);
  addCollider(-10.2, -5.85, -14, 3.45);
  addCollider(-10.2, -5.85, 6.35, 14);

  // 3. Authentic Jiangnan Teahouse, Arched Bluestone Bridge, Quays, Matouqiang & Far-Bank Horizon Houses
  const arch = buildJiangnanArchitecture(world, track, addCollider);

  // 4. Real Ghibli-Style Peach Trees (Instanced alpha-cutout cards + spherical normals!), Weeping Willows & Grass Tufts!
  const foliage = buildFoliageSystem(world, track, addCollider);

  // 5. Textured Chibi 3D NPCs with grounded contact AO
  const dodo = buildDodoNpc(track);
  dodo.root.position.set(-4.2, 0.06, 2.3);
  dodo.root.rotation.y = 0.55;
  world.add(dodo.root);
  arch.addAO(world, -4.2, 0.095, 2.3, 1.25, 1.25);
  addCollider(-4.7, -3.7, 1.8, 2.8);

  const lin = buildGrandmaLinNpc(track);
  lin.root.position.set(5.65, 0.06, 1.5);
  lin.root.rotation.y = -Math.PI / 2;
  world.add(lin.root);

  const cat = buildCatNpc(track);
  cat.root.position.set(-3.2, 0.40, -2.0);
  cat.root.rotation.y = 0.45;
  world.add(cat.root);
  arch.addAO(world, -3.2, 0.405, -2.0, 0.85, 0.85);

  // Click-to-walk target ripple ring
  const walkMarker = new Mesh(
    new TorusGeometry(0.42, 0.055, 8, 28),
    new MeshStandardMaterial({
      color: '#ffe07d', emissive: '#ffbe3d', emissiveIntensity: 0.7, transparent: true, opacity: 0.85,
    }),
  );
  walkMarker.rotation.x = Math.PI / 2;
  walkMarker.position.y = 0.14;
  walkMarker.visible = false;
  world.add(walkMarker);

  // 6. Warm Studio-meets-Jiangnan Three-Point Lighting + Atmospheric Fog
  const hemi = new HemisphereLight('#fff8eb', '#c6a078', 1.18);
  const sun = new DirectionalLight('#fff2da', 1.72);
  sun.position.set(11, 17, 10);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 2;
  sun.shadow.camera.far = 52;
  sun.shadow.camera.left = -16;
  sun.shadow.camera.right = 16;
  sun.shadow.camera.top = 16;
  sun.shadow.camera.bottom = -16;
  sun.shadow.bias = -0.00045;
  sun.shadow.normalBias = 0.03;

  const rim = new DirectionalLight('#ffd8a2', 0.62);
  rim.position.set(-12, 10, -10);
  scene.add(hemi, sun, rim);

  function setMood(mood: TimeOfDay) {
    let fogColor: Color;
    let fogDensity: number;
    if (mood === 'morning') {
      fogColor = new Color('#dcead8');
      fogDensity = 0.011;
      scene.environmentIntensity = 0.42;
      hemi.color.set('#fffbf2');
      hemi.groundColor.set('#c4a47c');
      hemi.intensity = 1.24;
      sun.color.set('#fff5e2');
      sun.intensity = 1.75;
      sun.position.set(11, 18, 10);
      rim.intensity = 0.52;
    } else if (mood === 'sunset') {
      fogColor = new Color('#ecc89f');
      fogDensity = 0.0125;
      scene.environmentIntensity = 0.34;
      hemi.color.set('#ffe4be');
      hemi.groundColor.set('#a66c4a');
      hemi.intensity = 1.05;
      sun.color.set('#ffbb6e');
      sun.intensity = 1.92;
      sun.position.set(15, 9, 8);
      rim.intensity = 0.74;
    } else {
      fogColor = new Color('#1a233b');
      fogDensity = 0.0155;
      scene.environmentIntensity = 0.16;
      hemi.color.set('#647ab0');
      hemi.groundColor.set('#282030');
      hemi.intensity = 0.65;
      sun.color.set('#9cb6ec');
      sun.intensity = 0.62;
      sun.position.set(-8, 15, 9);
      rim.intensity = 0.42;
    }
    scene.background = fogColor;
    scene.fog = new FogExp2(fogColor.getHex(), fogDensity);
    arch.setMood(mood);
    water.setMood(mood, fogColor, fogDensity);
    foliage.setMood(mood, fogColor, fogDensity);
  }
  setMood('sunset');

  function floorHeightAt(x: number, z: number) {
    // Tea house raised oak deck
    if (x >= -4.7 && x <= 4.7 && z >= -6.9 && z <= -1.65) return 0.40;
    // Bluestone front entrance steps
    if (x >= -1.6 && x <= 1.6 && z > -1.65 && z <= -1.05) return 0.22;
    // Arched bluestone footbridge curve!
    if (x >= -10.2 && x <= -5.6 && z >= 3.6 && z <= 6.2) {
      const t = (x - -7.9) / 2.3; // -1..+1 across span
      const u = Math.max(0, 1 - t * t);
      return 0.18 + u * 0.54;
    }
    return 0.09;
  }

  function resolveMove(x: number, z: number, r = 0.48): [number, number] {
    let cx = Math.max(-10.8, Math.min(8.2, x));
    let cz = Math.max(-6.4, Math.min(7.8, z));
    for (const boxCol of colliders) {
      const closestX = Math.max(boxCol.minX, Math.min(cx, boxCol.maxX));
      const closestZ = Math.max(boxCol.minZ, Math.min(cz, boxCol.maxZ));
      const dx = cx - closestX, dz = cz - closestZ;
      const distSq = dx * dx + dz * dz;
      if (distSq < r * r) {
        const dist = Math.sqrt(distSq) || 0.001;
        cx = closestX + (dx / dist) * r;
        cz = closestZ + (dz / dist) * r;
      }
    }
    return [cx, cz];
  }

  function animate(time: number, linHappy: boolean) {
    dodo.animate(time);
    lin.animate(time, linHappy);
    cat.animate(time);
    water.animate(time);
    arch.animate(time);
    foliage.animate(time);

    if (walkMarker.visible) {
      const s = 0.85 + Math.sin(time * 6) * 0.16;
      walkMarker.scale.set(s, s, 1);
    }
  }

  return {
    world,
    ground: clickPlane,
    walkMarker,
    servedGroup: arch.servedGroup,
    setMood,
    floorHeightAt,
    resolveMove,
    animate,
    dispose() {
      envTarget.dispose();
      textures.forEach(t => t.dispose());
      world.traverse(obj => {
        if (obj instanceof Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose());
          else obj.material.dispose();
        }
      });
    },
  };
}
