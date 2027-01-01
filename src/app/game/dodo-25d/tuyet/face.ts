import { CanvasTexture, Mesh, MeshStandardMaterial, SphereGeometry, SRGBColorSpace, type Group } from 'three';

// Hand-painted collectible-figurine chibi face projected cleanly onto the sculpted front of the head.
function paintFace(closed: boolean, hairlineColor: string) {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 512;
  const c = canvas.getContext('2d')!;
  c.translate(256, 256);
  c.lineCap = c.lineJoin = 'round';

  function glow(x: number, y: number, radius: number, color: string) {
    const gradient = c.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, color);
    gradient.addColorStop(1, color.slice(0, 7) + '00');
    c.fillStyle = gradient;
    c.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }

  // Warm porcelain-matte chibi skin base
  c.fillStyle = '#fde0c8';
  c.fillRect(-256, -256, 512, 512);
  glow(0, 18, 215, '#fff6e878');
  glow(0, -180, 165, '#dfb08f3d');
  // Shade the temples and the underside of the sculpted fringe.
  for (const s of [-1, 1]) glow(s * 194, -100, 128, '#9a442b38');
  glow(0, 190, 118, '#ea9e8034');

  // Subtle center-part hairline backing on the upper crown (blends cleanly under 3D sculpted hair)
  c.fillStyle = hairlineColor;
  c.beginPath();
  c.moveTo(-256, -256);
  c.lineTo(256, -256);
  c.lineTo(256, -68);
  c.quadraticCurveTo(188, -162, 106, -170);
  c.quadraticCurveTo(26, -174, 0, -206);
  c.quadraticCurveTo(-26, -174, -106, -170);
  c.quadraticCurveTo(-188, -162, -256, -68);
  c.closePath();
  c.fill();

  for (const side of [-1, 1]) {
    c.save();
    c.scale(side, 1);

    // Warm peach-coral rosy cheek blush
    glow(142, 101, 67, '#f48d7866');
    glow(167, 94, 48, '#f7a28842');

    // Delicate arched dark-brown eyebrow
    c.strokeStyle = '#3b2419';
    c.lineWidth = 14;
    c.beginPath();
    c.moveTo(65, -59);
    c.quadraticCurveTo(105, -79, 147, -52);
    c.stroke();

    // Big glossy expressive dark-brown chibi eyes
    c.translate(99, 35);
    c.scale(1.36, 1.29);
    if (closed) {
      c.strokeStyle = '#361c14';
      c.lineWidth = 7.2;
      c.beginPath();
      c.moveTo(-34, 4);
      c.quadraticCurveTo(0, 23, 36, 2);
      c.stroke();
    } else {
      c.beginPath();
      c.ellipse(0, 2, 36, 39, 0, 0, Math.PI * 2);
      c.fillStyle = '#fffdf8';
      c.fill();

      c.save();
      c.clip();
      const iris = c.createLinearGradient(0, -34, 0, 36);
      iris.addColorStop(0, '#1e100b');
      iris.addColorStop(0.56, '#4b2b1a');
      iris.addColorStop(1, '#8c5833');
      c.fillStyle = iris;
      c.beginPath();
      c.ellipse(-2, 4, 30.5, 34.5, 0, 0, Math.PI * 2);
      c.fill();

      c.fillStyle = '#1b0d09';
      c.beginPath();
      c.ellipse(-2, 1, 18.5, 22.5, 0, 0, Math.PI * 2);
      c.fill();

      // Lively specular white catchlights
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.ellipse(-side * 12, -13, 7.2, 7.2, 0, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#fff5df';
      c.beginPath();
      c.ellipse(side * 11, 15, 2.6, 2.6, 0, 0, Math.PI * 2);
      c.fill();
      c.restore();

      // Curved upper lash + dainty outer wing
      c.strokeStyle = '#23130d';
      c.lineWidth = 7.6;
      c.beginPath();
      c.arc(0, 5, 36, Math.PI * 1.07, Math.PI * 1.94);
      c.stroke();
      c.lineWidth = 5.4;
      c.beginPath();
      c.moveTo(31, -12);
      c.quadraticCurveTo(41, -15, 46, -22);
      c.stroke();
      c.beginPath();
      c.moveTo(35, -3);
      c.lineTo(43, -7);
      c.stroke();
    }
    c.restore();
  }

  // Soft tiny nose warm shadow & gentle sweet smile
  glow(0, 91, 25, '#e89b7c98');
  c.strokeStyle = '#8b4634';
  c.lineWidth = 5.8;
  c.beginPath();
  c.moveTo(-44, 134);
  c.quadraticCurveTo(0, 164, 44, 134);
  c.stroke();
  c.strokeStyle = 'rgba(232, 140, 114, 0.35)';
  c.lineWidth = 3.5;
  c.beginPath();
  c.moveTo(-10, 159);
  c.quadraticCurveTo(0, 163, 10, 159);
  c.stroke();

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function sculptFace(head: Group, sleeping: boolean, hairlineColor = '#221c1a') {
  const mesh = new SphereGeometry(1, 64, 48);
  const { position, uv } = mesh.attributes;
  const G = (x: number, y: number) => Math.exp(-x * x - y * y);
  const rx = 0.775, ry = 0.807, rz = 0.73;

  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), y = position.getY(i), z = position.getZ(i);
    const jaw = Math.max(0, -y);
    const px = rx * x * (1 - 0.145 * jaw * jaw + 0.017 * G(0, (y + 0.36) / 0.27));
    const py = ry * y;
    let pz = rz * z + 0.02;
    if (z > 0) {
      // Dainty soft nose bump, chubby cheeks, gentle eye contour
      pz += 0.069 * G(px / 0.082, (py + 0.281) / 0.079);
      pz += 0.046 * G((Math.abs(px) - 0.355) / 0.22, (py + 0.220) / 0.19);
      pz -= 0.022 * G((Math.abs(px) - 0.306) / 0.175, (py + 0.108) / 0.12);
    }
    position.setXYZ(i, px, py, pz);
    if (z > -0.04) {
      const fu = Math.max(0.02, Math.min(0.98, 0.5 + px / 1.58));
      const fv = Math.max(0.02, Math.min(0.98, 0.5 + py / 1.58));
      uv.setXY(i, fu, fv);
    } else {
      // Back vertices sample pure skin margin so face never mirrors onto back of head
      uv.setXY(i, 0.03, 0.03);
    }
  }
  mesh.computeVertexNormals();

  const open = sleeping ? null : paintFace(false, hairlineColor);
  const closed = paintFace(true, hairlineColor);
  const material = new MeshStandardMaterial({
    color: closed ? '#ffffff' : '#fde0c8',
    map: sleeping ? closed : open,
    roughness: 0.78,
    metalness: 0,
  });
  head.add(new Mesh(mesh, material));

  return {
    blink: (time: number) => {
      material.map = sleeping || Math.abs((time % 4.3) - 3.7) < 0.085 ? closed : open;
    },
    dispose: () => {
      open?.dispose();
      closed?.dispose();
      material.dispose();
      mesh.dispose();
    },
  };
}
