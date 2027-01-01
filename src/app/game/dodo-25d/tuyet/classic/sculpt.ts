import {
  BufferAttribute, BufferGeometry, CatmullRomCurve3, Color, Group, LatheGeometry,
  Matrix4, Mesh, MeshPhongMaterial, Quaternion, SphereGeometry, TubeGeometry, Vector2, Vector3,
} from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

type XYZ = [number, number, number];
type Section = [number, number]; // height, radius

export function joint(parent: Group, x = 0, y = 0, z = 0) {
  const node = new Group();
  node.position.set(x, y, z);
  parent.add(node);
  return node;
}

// Bake the painted pieces belonging to one rigid joint into a single draw call.
export function sculpt() {
  const parts = new Map<Group, BufferGeometry[]>();
  const material = new MeshPhongMaterial({ vertexColors: true, shininess: 15, specular: 0x16100d });

  function piece(parent: Group, geo: BufferGeometry, color: string, center: XYZ, size: XYZ, tilt = 0) {
    const rotation = new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), tilt);
    geo.applyMatrix4(new Matrix4().compose(new Vector3(...center), rotation, new Vector3(...size)));
    const rgb = new Color(color);
    const vertices = geo.getAttribute('position').count;
    const colors = new Float32Array(vertices * 3);
    for (let i = 0; i < vertices; i++) rgb.toArray(colors, i * 3);
    geo.setAttribute('color', new BufferAttribute(colors, 3));
    geo.deleteAttribute('uv');
    if (!parts.has(parent)) parts.set(parent, []);
    parts.get(parent)!.push(geo);
  }
  function oval(parent: Group, color: string, center: XYZ, size: XYZ, tilt = 0) {
    piece(parent, new SphereGeometry(1, 20, 14), color, center, size, tilt);
  }
  function lathe(parent: Group, color: string, center: XYZ, profile: Section[], depth = 1, tilt = 0) {
    const rings = profile.map(([y, r]) => new Vector2(r, y));
    piece(parent, new LatheGeometry(rings, 28), color, center, [1, 1, depth], tilt);
  }
  // Curved, tapered locks of hair and raised garment seams.
  function curve(parent: Group, color: string, radius: number, points: XYZ[], taper = false) {
    const path = new CatmullRomCurve3(points.map(p => new Vector3(...p)));
    const steps = points.length * 4;
    const geo = new TubeGeometry(path, steps, radius, 8);
    if (taper) {
      const v = geo.getAttribute('position');
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const center = path.getPointAt(t);
        const factor = Math.pow(Math.sin(t * Math.PI), .48) * (1.14 - t * .35);
        for (let j = i * 9; j < i * 9 + 9; j++) {
          const p = new Vector3().fromBufferAttribute(v, j).sub(center).multiplyScalar(factor).add(center);
          v.setXYZ(j, p.x, p.y, p.z);
        }
      }
      geo.computeVertexNormals();
    }
    piece(parent, geo, color, [0, 0, 0], [1, 1, 1]);
  }
  function finish() {
    const meshes = [...parts].map(([parent, pieces]) => {
      const geometry = mergeGeometries(pieces);
      parent.add(new Mesh(geometry, material));
      return geometry;
    });
    parts.clear();
    return () => {
      meshes.forEach(mesh => mesh.dispose());
      material.dispose();
    };
  }
  return { oval, lathe, curve, finish };
}
export type Sculpt = ReturnType<typeof sculpt>;

