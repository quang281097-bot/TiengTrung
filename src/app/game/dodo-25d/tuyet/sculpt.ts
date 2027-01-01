import {
  BufferAttribute, BufferGeometry, CatmullRomCurve3, Color, DoubleSide, Euler, Group,
  LatheGeometry, Material, Matrix4, Mesh, MeshStandardMaterial, Quaternion, SphereGeometry,
  Texture, TorusGeometry, TubeGeometry, Vector2, Vector3,
} from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export type XYZ = [number, number, number];
export type Section = [number, number]; // [y, radius]

export function joint(parent: Group, x = 0, y = 0, z = 0) {
  const node = new Group();
  node.position.set(x, y, z);
  parent.add(node);
  return node;
}

export type MatOpts = {
  color?: string;
  map?: Texture | null;
  roughness?: number;
  doubleSide?: boolean;
};

// Batches geometries sharing the same parent joint & material bucket into single draw calls.
export function createSculpt() {
  const buckets = new Map<Group, Map<string, { opts: MatOpts; geos: BufferGeometry[] }>>();
  const texs: Texture[] = [];

  function trackTexture<T extends Texture | null>(tex: T): T {
    if (tex) texs.push(tex);
    return tex;
  }

  function addGeo(
    parent: Group,
    raw: BufferGeometry,
    opts: MatOpts,
    center: XYZ = [0, 0, 0],
    scale: XYZ = [1, 1, 1],
    rot: XYZ = [0, 0, 0],
  ) {
    const geo = raw.index ? raw.toNonIndexed() : raw.clone();
    if (raw !== geo) raw.dispose();

    const mat4 = new Matrix4().compose(
      new Vector3(...center),
      new Quaternion().setFromEuler(new Euler(...rot)),
      new Vector3(...scale),
    );
    geo.applyMatrix4(mat4);

    // Ensure consistent attributes (position, normal, uv, color) so mergeGeometries never fails
    if (!geo.getAttribute('normal')) geo.computeVertexNormals();
    const count = geo.getAttribute('position').count;
    if (!geo.getAttribute('uv')) {
      geo.setAttribute('uv', new BufferAttribute(new Float32Array(count * 2), 2));
    }

    const rgb = new Color(opts.color ?? '#ffffff');
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) rgb.toArray(colors, i * 3);
    geo.setAttribute('color', new BufferAttribute(colors, 3));

    // Bucket key groups all plain vertex-colored parts on a joint together; textured parts group by texture
    const roughBucket = Math.round((opts.roughness ?? 0.84) * 4) / 4;
    const key = opts.map
      ? `tex:${opts.map.uuid}:${opts.doubleSide ? 1 : 0}`
      : `plain:${roughBucket > 0.7 ? 'matte' : 'satin'}:${opts.doubleSide ? 1 : 0}`;

    let groupMap = buckets.get(parent);
    if (!groupMap) {
      groupMap = new Map();
      buckets.set(parent, groupMap);
    }
    let entry = groupMap.get(key);
    if (!entry) {
      entry = {
        opts: {
          map: opts.map ?? null,
          roughness: opts.map ? (opts.roughness ?? 0.84) : roughBucket > 0.7 ? 0.84 : 0.56,
          doubleSide: opts.doubleSide,
        },
        geos: [],
      };
      groupMap.set(key, entry);
    }
    entry.geos.push(geo);
    return geo;
  }

  function oval(parent: Group, opts: MatOpts, center: XYZ, size: XYZ, rot: XYZ = [0, 0, 0], segU = 20, segV = 14) {
    addGeo(parent, new SphereGeometry(1, segU, segV), opts, center, size, rot);
  }

  function torus(parent: Group, opts: MatOpts, radius: number, tube: number, center: XYZ, rot: XYZ = [0, 0, 0], segR = 14, segT = 40) {
    const geo = new TorusGeometry(radius, tube, segR, segT);
    geo.rotateX(Math.PI / 2);
    addGeo(parent, geo, opts, center, [1, 1, 1], rot);
  }

  function lathe(
    parent: Group,
    opts: MatOpts,
    center: XYZ,
    profile: Section[],
    {
      depth = 1,
      rot = [0, 0, 0] as XYZ,
      segments = 36,
      pleats = 0,
      pleatDepth = 0,
      polarMax = 0,
      seated = false,
    } = {},
  ) {
    const rings = profile.map(([y, r]) => new Vector2(Math.max(0.0005, r), y));
    const geo = new LatheGeometry(rings, segments, -Math.PI, Math.PI * 2);
    const pos = geo.getAttribute('position');
    const uv = geo.getAttribute('uv');
    const ringLen = profile.length;

    if (pleats > 0 || polarMax > 0) {
      for (let i = 0; i < pos.count; i++) {
        let x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
        const u = uv.getX(i);
        if (pleats > 0) {
          const ri = i % ringLen;
          const fade = ri === 0 || ri === ringLen - 1 ? 0 : 1 - (ri / (ringLen - 1)) * 0.45;
          const rCur = Math.hypot(x, z);
          if (rCur > 0.01) {
            const delta = Math.cos(u * Math.PI * 2 * pleats) * pleatDepth * fade;
            const factor = (rCur + delta) / rCur;
            x *= factor;
            z *= factor;
            pos.setXYZ(i, x, y, z);
          }
        }
        // Drape over the knees before normals and per-joint batches are built.
        if (seated) pos.setZ(i, z + .51 * Math.sin(Math.max(0, -y) * Math.PI * .61));
        if (polarMax > 0) {
          uv.setXY(i, 0.5 + x / (2 * polarMax), 0.5 + z / (2 * polarMax));
        }
      }
      if (pleats > 0) geo.computeVertexNormals();
    }
    addGeo(parent, geo, opts, center, [1, 1, depth], rot);
  }

  function curve(parent: Group, opts: MatOpts, radius: number, points: XYZ[], taper = false, tubularSegments?: number) {
    const path = new CatmullRomCurve3(points.map(p => new Vector3(...p)));
    const steps = tubularSegments ?? Math.max(16, points.length * 6);
    const radial = 10;
    const geo = new TubeGeometry(path, steps, radius, radial, false);
    if (taper) {
      const v = geo.getAttribute('position');
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const center = path.getPointAt(t);
        const factor = Math.pow(Math.sin(t * Math.PI), 0.48) * (1.12 - t * 0.34);
        for (let j = i * (radial + 1); j <= i * (radial + 1) + radial; j++) {
          const p = new Vector3().fromBufferAttribute(v, j).sub(center).multiplyScalar(factor).add(center);
          v.setXYZ(j, p.x, p.y, p.z);
        }
      }
      geo.computeVertexNormals();
    }
    addGeo(parent, geo, opts);
  }

  function finish(extraDispose?: () => void) {
    const mergedGeos: BufferGeometry[] = [];
    const mats: Material[] = [];
    const matCache = new Map<string, MeshStandardMaterial>();

    for (const [parent, groupMap] of buckets) {
      for (const [key, { opts, geos }] of groupMap) {
        const merged = mergeGeometries(geos, false);
        geos.forEach(g => g.dispose());
        if (!merged) continue;
        mergedGeos.push(merged);

        let material = matCache.get(key);
        if (!material) {
          const params: ConstructorParameters<typeof MeshStandardMaterial>[0] = {
            color: '#ffffff',
            map: opts.map ?? null,
            vertexColors: true,
            roughness: opts.roughness ?? 0.84,
            metalness: 0,
          };
          if (opts.doubleSide) params.side = DoubleSide;
          material = new MeshStandardMaterial(params);
          matCache.set(key, material);
          mats.push(material);
        }
        parent.add(new Mesh(merged, material));
      }
    }
    buckets.clear();

    return () => {
      mergedGeos.forEach(g => g.dispose());
      mats.forEach(m => m.dispose());
      texs.forEach(t => t.dispose());
      extraDispose?.();
    };
  }

  return { trackTexture, place: addGeo, oval, torus, lathe, curve, finish };
}

export type Sculpt = ReturnType<typeof createSculpt>;
