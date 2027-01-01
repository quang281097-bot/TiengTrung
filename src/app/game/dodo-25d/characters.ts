import {
  BoxGeometry, CylinderGeometry, Group, Mesh, MeshStandardMaterial, SphereGeometry,
  TorusGeometry, type Texture,
} from 'three';
import { createBrocadeTexture, createFeatherTexture, createTabbyTexture } from './textures';

function matte(color: string, roughness = 0.82, map: Texture | null = null) {
  return new MeshStandardMaterial({ color, map, roughness, metalness: 0 });
}

function addPart(
  parent: Group,
  geo: SphereGeometry | CylinderGeometry | BoxGeometry | TorusGeometry,
  mat: MeshStandardMaterial,
  pos: [number, number, number],
  scale: [number, number, number] = [1, 1, 1],
  rot: [number, number, number] = [0, 0, 0],
  castShadow = true,
) {
  const m = new Mesh(geo, mat);
  m.position.set(...pos);
  m.scale.set(...scale);
  m.rotation.set(...rot);
  m.castShadow = castShadow;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

// Adorable textured 3D Chibi Owl Dodo perched on a wooden post with graduation cap & red book
export function buildDodoNpc(track: (t: Texture) => void) {
  const root = new Group();
  const featherTex = createFeatherTexture(track);
  const bodyMat = matte('#6d4c3d', 0.84);
  const bellyMat = matte('#ffffff', 0.86, featherTex);
  const wingMat = matte('#533629', 0.84);
  const beakMat = matte('#e89f3c', 0.52);
  const capMat = matte('#243248', 0.72);
  const goldMat = matte('#f0c04a', 0.38);
  const bookMat = matte('#ba352b', 0.72);
  const whiteMat = matte('#fffdf8', 0.28);
  const eyeMat = matte('#1f1510', 0.14);
  const postMat = matte('#8c5a34', 0.82);

  addPart(root, new CylinderGeometry(0.32, 0.38, 0.9, 16), postMat, [0, 0.45, 0]);
  addPart(root, new CylinderGeometry(0.42, 0.42, 0.12, 18), matte('#a87344', 0.78), [0, 0.92, 0]);

  const owl = new Group();
  owl.position.set(0, 1.0, 0);
  root.add(owl);

  addPart(owl, new SphereGeometry(0.46, 22, 18), bodyMat, [0, 0.48, 0], [1.0, 1.08, 0.95]);
  addPart(owl, new SphereGeometry(0.37, 20, 16), bellyMat, [0, 0.42, 0.16], [0.95, 0.98, 0.78]);

  // Cute ear tufts
  for (const s of [-1, 1]) {
    addPart(owl, new CylinderGeometry(0.01, 0.10, 0.22, 6), wingMat, [s * 0.26, 0.92, 0.04], [1, 1, 0.7], [0, 0, -s * 0.35]);
  }

  const wingL = addPart(owl, new SphereGeometry(0.18, 14, 12), wingMat, [-0.42, 0.46, 0.02], [0.65, 1.4, 0.95], [0, 0, 0.22]);
  const wingR = addPart(owl, new SphereGeometry(0.18, 14, 12), wingMat, [0.42, 0.46, 0.02], [0.65, 1.4, 0.95], [0, 0, -0.22]);

  for (const s of [-1, 1]) {
    addPart(owl, new SphereGeometry(0.165, 14, 12), whiteMat, [s * 0.17, 0.68, 0.36], [1, 1, 0.48], [0, 0, 0], false);
    addPart(owl, new SphereGeometry(0.098, 12, 10), eyeMat, [s * 0.17, 0.68, 0.42], [1, 1, 0.48], [0, 0, 0], false);
    addPart(owl, new SphereGeometry(0.035, 8, 8), whiteMat, [s * 0.14, 0.72, 0.46], [1, 1, 1], [0, 0, 0], false);
  }
  addPart(owl, new SphereGeometry(0.08, 10, 8), beakMat, [0, 0.56, 0.46], [1.1, 0.85, 1.35]);

  addPart(owl, new CylinderGeometry(0.24, 0.28, 0.14, 16), capMat, [0, 0.95, 0]);
  addPart(owl, new BoxGeometry(0.68, 0.05, 0.68), capMat, [0, 1.03, 0], [1, 1, 1], [0.06, 0.35, -0.05]);
  addPart(owl, new SphereGeometry(0.045, 10, 8), goldMat, [0, 1.07, 0]);
  addPart(owl, new CylinderGeometry(0.02, 0.045, 0.28, 8), goldMat, [0.28, 0.89, 0.14], [1, 1, 1], [0, 0, -0.2]);

  addPart(owl, new BoxGeometry(0.28, 0.36, 0.08), bookMat, [0.34, 0.38, 0.30], [1, 1, 1], [0.15, -0.35, 0.12]);
  addPart(owl, new BoxGeometry(0.20, 0.06, 0.09), goldMat, [0.34, 0.45, 0.305], [1, 1, 1], [0.15, -0.35, 0.12]);

  for (const s of [-1, 1]) {
    addPart(owl, new SphereGeometry(0.08, 10, 8), beakMat, [s * 0.16, 0.04, 0.12], [1.1, 0.55, 1.4]);
  }

  return {
    root,
    animate(time: number) {
      owl.position.y = 1.0 + Math.sin(time * 2.4) * 0.035;
      owl.rotation.y = Math.sin(time * 1.1) * 0.18;
      wingL.rotation.z = 0.22 + Math.sin(time * 2.4) * 0.06;
      wingR.rotation.z = -0.22 - Math.sin(time * 2.4) * 0.06;
    },
  };
}

// Warm chibi Grandmother Lin (Bà Lâm) in textured sage-green brocade robe
export function buildGrandmaLinNpc(track: (t: Texture) => void) {
  const root = new Group();
  const brocadeTex = createBrocadeTexture(track);
  const skinMat = matte('#f9d6bc', 0.78);
  const hairMat = matte('#8e8986', 0.74);
  const robeMat = matte('#ffffff', 0.86, brocadeTex);
  const sashMat = matte('#d9a95b', 0.76);
  const collarMat = matte('#f6ecd9', 0.84);
  const blushMat = matte('#f09d8b', 0.85);
  const eyeMat = matte('#2b1c15', 0.16);
  const whiteMat = matte('#ffffff', 0.18);
  const pinMat = matte('#f4cc6c', 0.38);

  addPart(root, new CylinderGeometry(0.28, 0.44, 0.72, 22), robeMat, [0, 0.86, 0]);
  addPart(root, new TorusGeometry(0.24, 0.06, 10, 22), collarMat, [0, 1.18, 0.04], [1, 1, 1], [Math.PI / 2 + 0.22, 0, 0]);
  addPart(root, new TorusGeometry(0.35, 0.045, 10, 24), sashMat, [0, 0.76, 0], [1, 1, 1], [Math.PI / 2, 0, 0]);
  addPart(root, new SphereGeometry(0.42, 18, 14), matte('#476244', 0.88), [0, 0.56, 0.18], [1.05, 0.55, 1.1]);

  for (const s of [-1, 1]) {
    addPart(root, new CylinderGeometry(0.11, 0.13, 0.44, 14), robeMat, [s * 0.36, 0.96, 0.16], [1, 1, 1], [0.78, 0, -s * 0.28]);
    addPart(root, new SphereGeometry(0.10, 12, 10), skinMat, [s * 0.26, 0.84, 0.38]);
  }

  const head = new Group();
  head.position.set(0, 1.62, 0.02);
  root.add(head);

  addPart(head, new SphereGeometry(0.42, 24, 18), skinMat, [0, 0, 0], [1.04, 0.98, 0.96]);
  addPart(head, new SphereGeometry(0.44, 22, 16), hairMat, [0, 0.08, -0.06], [1.03, 0.96, 0.98]);
  addPart(head, new SphereGeometry(0.19, 16, 12), hairMat, [0, 0.04, -0.44]);
  // Delicate golden flower hairpin
  addPart(head, new SphereGeometry(0.065, 10, 8), pinMat, [0.14, 0.11, -0.36]);
  addPart(head, new SphereGeometry(0.045, 8, 8), matte('#f6a6b8', 0.7), [0.18, 0.14, -0.33]);

  for (const s of [-1, 1]) {
    addPart(head, new SphereGeometry(0.085, 12, 10), skinMat, [s * 0.41, -0.04, 0]);
    addPart(head, new SphereGeometry(0.062, 12, 10), eyeMat, [s * 0.15, 0.02, 0.37], [1, 1.05, 0.5], [0, 0, 0], false);
    addPart(head, new SphereGeometry(0.022, 8, 8), whiteMat, [s * 0.13, 0.05, 0.40], [1, 1, 1], [0, 0, 0], false);
    addPart(head, new SphereGeometry(0.075, 10, 8), blushMat, [s * 0.24, -0.10, 0.32], [1, 0.6, 0.3], [0, 0, 0], false);
  }
  addPart(head, new TorusGeometry(0.055, 0.014, 8, 14, Math.PI), matte('#9e4e3d', 0.7), [0, -0.13, 0.37], [1, 1, 1], [0, 0, Math.PI], false);

  return {
    root,
    animate(time: number, happy: boolean) {
      head.rotation.y = Math.sin(time * 0.9) * 0.12;
      head.rotation.x = Math.sin(time * 1.8) * (happy ? 0.10 : 0.03);
      root.position.y = happy ? Math.abs(Math.sin(time * 5.0)) * 0.06 : 0;
    },
  };
}

// Cute 3D Ginger Tabby Cat (Mướp) with hand-painted fur stripes
export function buildCatNpc(track: (t: Texture) => void) {
  const root = new Group();
  const tabbyTex = createTabbyTexture(track);
  const furMat = matte('#ffffff', 0.86, tabbyTex);
  const creamMat = matte('#fdf2dc', 0.88);
  const collarMat = matte('#cc3a2b', 0.7);
  const bellMat = matte('#f6cd54', 0.34);
  const eyeMat = matte('#251812', 0.14);
  const whiteMat = matte('#ffffff', 0.16);

  addPart(root, new SphereGeometry(0.28, 18, 14), furMat, [0, 0.26, 0], [0.95, 1.05, 1.15]);
  addPart(root, new SphereGeometry(0.20, 14, 12), creamMat, [0, 0.23, 0.16], [0.9, 0.92, 0.72]);
  addPart(root, new TorusGeometry(0.18, 0.035, 8, 20), collarMat, [0, 0.44, 0.08], [1, 1, 1], [Math.PI / 2 + 0.18, 0, 0]);
  addPart(root, new SphereGeometry(0.045, 10, 8), bellMat, [0, 0.39, 0.26]);

  const head = new Group();
  head.position.set(0, 0.60, 0.12);
  root.add(head);
  addPart(head, new SphereGeometry(0.24, 18, 14), furMat, [0, 0, 0], [1.1, 0.96, 0.98]);
  for (const s of [-1, 1]) {
    addPart(head, new CylinderGeometry(0.01, 0.08, 0.16, 4), furMat, [s * 0.14, 0.21, -0.02], [1, 1, 0.7], [0, 0, -s * 0.25]);
    addPart(head, new SphereGeometry(0.040, 10, 8), eyeMat, [s * 0.09, 0.02, 0.21], [1, 1.1, 0.6], [0, 0, 0], false);
    addPart(head, new SphereGeometry(0.014, 6, 6), whiteMat, [s * 0.08, 0.04, 0.23], [1, 1, 1], [0, 0, 0], false);
  }
  addPart(head, new SphereGeometry(0.026, 8, 8), matte('#e57a72', 0.6), [0, -0.04, 0.23]);

  const tail = new Group();
  tail.position.set(0, 0.18, -0.26);
  root.add(tail);
  addPart(tail, new CylinderGeometry(0.042, 0.052, 0.44, 10), furMat, [0, 0.16, -0.14], [1, 1, 1], [-0.75, 0, 0]);
  addPart(tail, new SphereGeometry(0.046, 10, 8), creamMat, [0, 0.32, -0.28]);

  return {
    root,
    animate(time: number) {
      tail.rotation.y = Math.sin(time * 3.2) * 0.38;
      head.rotation.z = Math.sin(time * 1.4) * 0.08;
    },
  };
}
