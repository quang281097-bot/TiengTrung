import { Group } from 'three';
import { joint, sculpt, type Sculpt } from './sculpt';
import { portrait, skin } from './portrait';

import type { Costume, Pose } from '../model';
const jackets: Record<string, string> = {
  rose: '#b54975', coat: '#319580', indigo: '#445b9c', honey: '#e29b30',
};
const trousers = '#42394b', leather = '#663a26', linen = '#ffe6bb', sash = '#b53b22';

function servingTray(parent: Group, { lathe, oval, curve }: Sculpt) {
  const tray = joint(parent, 0, .651, .684);
  tray.name = 'tray';
  lathe(tray, '#8e4222', [0, 0, 0], [[0, 0], [0, .469], [.072, .502], [.09, .496], [.069, .44], [.054, 0]]);
  lathe(tray, '#efac58', [0, 0, 0], [[.057, .499], [.077, .504]]);
  lathe(tray, '#fff4d9', [-.18, .058, 0], [[0, 0], [0, .095], [.043, .101], [.103, .141],
    [.226, .152], [.231, .139], [.188, .131], [.18, 0]]);
  lathe(tray, '#45201a', [-.18, .259, 0], [[0, .135], [.001, 0]]);
  lathe(tray, '#355d79', [-.18, .058, 0], [[.151, .149], [.173, .152]]);
  curve(tray, '#fff4d9', .026, [[-.32, .237, 0], [-.401, .218, 0], [-.396, .136, 0], [-.298, .113, 0]]);
  oval(tray, linen, [.188, .078, 0], [.207, .032, .205]);
  oval(tray, '#ea9a42', [.188, .157, 0], [.162, .092, .146]);
  for (const x of [.125, .19, .255]) oval(tray, '#ffdd9d', [x, .228, 0], [.018, .017, .081], .3);
}

export function buildTuyet({ style, color, worn }: Costume, pose: Pose) {
  const parts = sculpt();
  const { lathe, oval, curve } = parts;
  const root = new Group();
  const hips = joint(root, 0, 1.96);
  const body = joint(hips);
  const head = joint(body, 0, 1.942, .02);
  const { eyes, tail } = portrait(head, parts, style, color);
  if (pose === 'sleep') {
    // Only the head and folded arms are visible above the duvet.
    hips.position.y = 0;
    oval(root, '#fff4df', [-.18, .784, -.117], [1.069, .349, .63], -.13);
    oval(root, '#e58d76', [.56, .889, .005], [.627, .473, .515], -.416);
    oval(root, skin, [-.209, .816, .56], [.31, .099, .146], -.219);
    oval(root, '#f29e87', [.408, .702, .589], [.452, .181, .241], -.084);
    curve(root, '#fff1ce', .027, [[.369, .831, .766], [.414, .73, .813], [.383, .594, .788]]);
    curve(root, '#ffbe9d', .048, [[.338, 1.27, .341], [.45, 1.135, .46], [.649, .996, .478]]);
    oval(root, skin, [-.069, .953, .607], [.204, .088, .123], -.433);
    oval(root, '#f29e87', [.33, .839, .601], [.328, .128, .178], -.26);
    head.position.set(-.185, 1.396, .125);
    head.rotation.set(-.194, .212, .683);
    eyes.forEach(eye => { eye.scale.y = .065; });
    const dispose = parts.finish();
    return { root, dispose, animate(time: number) { body.position.y = .012 * Math.sin(time * 1.77); } };
  }
  const seated = pose === 'seated', carrying = pose === 'tray';
  const jacket = jackets[worn.find(id => Object.hasOwn(jackets, id)) ?? ''] ?? '#bf602b';

  oval(body, skin, [0, 1.264, 0], [.169, .237, .161]);
  oval(hips, trousers, [0, .025, 0], [.419, .272, .312]);
  lathe(body, jacket, [0, 0, 0], [[-.105, 0], [-.105, .453], [-.043, .47], [.272, .428],
    [.515, .408], [.904, .476], [1.067, .441], [1.14, .319], [1.199, .172], [1.18, 0]], .728);
  oval(body, '#ffeacb', [0, .709, .19], [.255, .491, .187]);
  for (const s of [-1, 1]) {
    oval(body, jacket, [s * .265, .813, .175], [.158, .347, .161], -s * .14);
    curve(body, jacket, .073, [[s * .104, -.067, .341], [s * .127, .308, .303],
      [s * .155, .814, .335], [s * .192, 1.073, .197], [s * .135, 1.119, .026]]);
    curve(body, '#ffc48b', .012, [[s * .072, -.049, .404], [s * .084, .295, .363],
      [s * .112, .799, .394], [s * .136, 1.031, .293]], true);
  }
  curve(body, '#dc996c', .012, [[-.147, 1.078, .29], [0, .99, .342], [.147, 1.078, .29]]);
  oval(body, '#ecae54', [0, .96, .371], [.038, .047, .015]);
  for (const y of [.16, .42, .68, .91]) oval(body, '#f6aa58', [.156, y, y > .9 ? .328 : .381], [.039, .043, .024]);
  lathe(body, trousers, [0, 0, .231], [[-.115, 0], [-.115, .195], [.354, .182], [.36, 0]], .721);
  if (carrying || pose === 'counter') {
    lathe(body, sash, [0, 0, 0], [[.308, .445], [.345, .45], [.455, .443], [.463, .408]], .944);
    lathe(body, linen, [0, 0, .135], [[-.56, 0], [-.56, .529], [-.522, .531], [-.01, .501], [.317, .427], [.35, 0]], .777);
    curve(body, '#d0955b', .012, [[-.18, .081, .483], [-.17, -.179, .501],
      [0, -.212, .527], [.17, -.179, .501], [.18, .081, .483]]);
    for (const s of [-1, 1]) oval(body, sash, [s * .134, .34, -.371], [.2, .096, .055], s * .45);
    curve(body, sash, .06, [[0, .362, -.344], [.112, .163, -.384], [.207, -.21, -.386]], true);
  }
  if (carrying) servingTray(body, parts);
  if (worn.includes('satchel')) {
    curve(body, '#6b3a21', .04, [[-.278, 1.117, -.016], [-.25, 1.081, .308],
      [-.036, .773, .438], [.326, .295, .361], [.471, .128, .237]]);
    oval(body, '#884321', [.433, .046, .185], [.215, .23, .138]);
    oval(body, '#da8639', [.433, .124, .236], [.217, .127, .119]);
    oval(body, '#ffd978', [.444, .063, .354], [.043, .054, .013]);
  }
  if (worn.includes('scarf')) {
    oval(body, '#bc2724', [0, 1.182, 0], [.326, .152, .329]);
    curve(body, '#de392a', .088, [[.123, 1.192, .26], [.171, 1.02, .408], [.278, .656, .351]]);
  }
  const limbs = [-1, 1].map(s => {
    const thigh = joint(hips, s * .217, -.033, 0);
    const knee = joint(thigh, 0, -.825, 0);
    const shoe = joint(knee, 0, -.862, 0);
    lathe(thigh, trousers, [0, 0, 0], [[-1, 0], [-.911, .165], [-.784, .195],
      [-.26, .217], [-.042, .228], [.113, .188], [.149, 0]], 1.16);
    lathe(knee, trousers, [0, 0, 0], [[-.664, 0], [-.664, .203], [-.565, .203],
      [-.112, .192], [.025, .194], [.121, .106], [.159, 0]], 1.09);
    oval(knee, skin, [0, -.77, 0], [.116, .209, .121]);
    oval(shoe, '#38212a', [0, -.178, .082], [.171, .063, .313]);
    oval(shoe, leather, [0, -.096, .081], [.171, .128, .305]);
    oval(shoe, '#935934', [0, -.016, .143], [.165, .048, .062]);
    const arm = joint(body, s * .46, .988, 0);
    const elbow = joint(arm, 0, -.48, 0);
    lathe(arm, jacket, [0, 0, 0], [[-.578, 0], [-.512, .129], [-.398, .163],
      [-.037, .181], [.071, .144], [.12, .08], [.134, 0]], 1.035);
    for (const y of [-.446, -.419, -.391])
      lathe(elbow, jacket, [0, y, 0], [[0, .127], [.012, .144], [.026, .131]]);
    lathe(elbow, jacket, [0, 0, 0], [[-.456, 0], [-.456, .119], [-.363, .137], [-.324, .155],
      [-.11, .158], [.046, .15], [.127, .086], [.143, 0]]);
    oval(elbow, skin, [0, -.549, .014], [.109, .151, .116]);
    oval(elbow, skin, [-s * .067, -.521, .082], [.063, .076, .066]);
    if (carrying) {
      arm.rotation.x = -.46;
      arm.rotation.z = s * .054;
      elbow.rotation.x = -1.20;
      elbow.rotation.z = -s * .225;
    } else {
      arm.rotation.z = s * .129;
      elbow.rotation.x = -.19;
    }
    return { s, thigh, knee, shoe, arm, elbow };
  });
  const dispose = parts.finish();

  // Angles in radians. +Z faces the player. Each foot swings forward
  // on its own knee while the opposite arm moves to balance the stride.
  function animate(time: number, phase: number, stride: number, turn: number) {
    const swing = Math.sin(phase) * stride;
    const breath = .014 * Math.sin(time * 2.4);
    root.rotation.y = turn;
    // Lower the hips as the legs separate to keep the stance foot on the floor.
    const step = swing * .417;
    hips.position.y = seated ? 1.174 : 1.96 - 1.687 * (1 - Math.cos(step));
    hips.rotation.z = carrying ? 0 : swing * .035;
    body.position.y = breath;
    body.rotation.y = swing * (carrying ? .016 : .096);
    head.rotation.set(-.126 + breath, -body.rotation.y * .77, -.022 + breath - swing * .036);
    tail.rotation.set(-.136 - .161 * stride * Math.sin(phase * 2), 0, .17 + swing * .25 + breath * 2);
    const blink = Math.min(1, Math.abs(time % 4.4 - 3.6) * 13);
    for (const eye of eyes) eye.scale.y = .08 + .92 * blink;
    for (const { s, thigh, knee, shoe, arm, elbow } of limbs) {
      const bend = Math.max(0, s * Math.cos(phase)) * stride;
      thigh.rotation.x = seated ? -1.525 : -s * step - .315 * bend;
      knee.rotation.x = seated ? 1.532 : .65 * bend;
      shoe.rotation.x = seated ? 0 : -.68 * (knee.rotation.x + thigh.rotation.x);
      if (!carrying) {
        arm.rotation.x = seated ? -.51 : pose === 'counter' ? -.436 : .058 + s * swing * .38 + breath;
        elbow.rotation.x = seated || pose === 'counter' ? -.946 : -.194 - .12 * stride;
      }
    }
  }
  return { root, animate, dispose };
}

