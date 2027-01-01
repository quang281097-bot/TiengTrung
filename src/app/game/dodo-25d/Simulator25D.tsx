'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ACESFilmicToneMapping, Mesh, PCFSoftShadowMap, PerspectiveCamera, Raycaster,
  Scene, SRGBColorSpace, Vector2, Vector3, WebGLRenderer,
} from 'three';
import Icon from '../../../components/ui/Icon';
import { MusicControl } from '../MusicControl';
import { useGameSound } from '../useGameSound';
import { buildTuyet } from './tuyet/model';
import { selectTuyet, useTuyetVariant } from './useTuyetVariant';
import {
  MENU_ITEMS, ORDERS, WORLD_SPOTS, type OrderItem, type SpotId, type WorldSpot,
} from './gameplay';
import { buildDioramaWorld, type TimeOfDay } from './world';
import s from './Simulator25D.module.css';

type QuestPhase = 'talk_dodo' | 'brew' | 'serve' | 'done';
type CamPreset = 'close' | 'standard' | 'wide';
type ProjectedLabel = { id: SpotId; x: number; y: number; visible: boolean };

const CAM_SCALE: Record<CamPreset, number> = { close: 0.76, standard: 1.0, wide: 1.32 };

export default function Simulator25D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const variant = useTuyetVariant();
  const { muted, chime, say, toggleSound, prepareAudio } = useGameSound(true);

  const [mood, setMood] = useState<TimeOfDay>('sunset');
  const [camPreset, setCamPreset] = useState<CamPreset>('standard');
  const [showHud, setShowHud] = useState(true);
  const [orderIdx, setOrderIdx] = useState(0);
  const [phase, setPhase] = useState<QuestPhase>('talk_dodo');
  const [xp, setXp] = useState(0);
  const [yuan, setYuan] = useState(20);
  const [discovered, setDiscovered] = useState<SpotId[]>([]);
  const [nearSpot, setNearSpot] = useState<WorldSpot | null>(null);
  const [activeModal, setActiveModal] = useState<SpotId | null>(null);
  const [picked, setPicked] = useState<OrderItem['id'][]>([]);
  const [feedback, setFeedback] = useState('');
  const [toast, setToast] = useState('');
  const [labels, setLabels] = useState<ProjectedLabel[]>([]);
  const [joyKnob, setJoyKnob] = useState({ x: 0, y: 0 });

  const order = ORDERS[orderIdx % ORDERS.length];
  const carrying = phase === 'serve';

  // Mutable simulation refs shared with the 60fps Three.js loop
  const simRef = useRef({
    px: -1.4,
    pz: 2.8,
    turn: 0.35,
    stride: 0,
    phase: 0,
    walkTarget: null as { x: number; z: number; openSpot?: SpotId } | null,
    keys: new Set<string>(),
    joy: { x: 0, y: 0 },
    mood: 'sunset' as TimeOfDay,
    camScale: 1.0,
    carrying: false,
    variant: 2 as 1 | 2,
    served: false,
    modalOpen: false,
    nearId: null as SpotId | null,
    rebuildRig: null as (() => void) | null,
    applyMood: null as ((m: TimeOfDay) => void) | null,
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const m = params.get('mood');
    if (m === 'morning' || m === 'sunset' || m === 'evening') {
      setMood(m);
      simRef.current.mood = m;
      simRef.current.applyMood?.(m);
    }
    const c = params.get('cam');
    if (c === 'close' || c === 'standard' || c === 'wide') {
      setCamPreset(c);
      simRef.current.camScale = CAM_SCALE[c];
    }
    if (params.get('hud') === '0') setShowHud(false);
    const qx = Number(params.get('x'));
    const qz = Number(params.get('z'));
    if (Number.isFinite(qx) && params.has('x')) simRef.current.px = qx;
    if (Number.isFinite(qz) && params.has('z')) simRef.current.pz = qz;
  }, []);

  useEffect(() => { simRef.current.modalOpen = activeModal !== null; }, [activeModal]);
  useEffect(() => {
    simRef.current.mood = mood;
    simRef.current.applyMood?.(mood);
  }, [mood]);
  useEffect(() => { simRef.current.camScale = CAM_SCALE[camPreset]; }, [camPreset]);
  useEffect(() => {
    simRef.current.carrying = carrying;
    simRef.current.served = phase === 'done';
    simRef.current.rebuildRig?.();
  }, [carrying, phase]);
  useEffect(() => {
    simRef.current.variant = variant;
    simRef.current.rebuildRig?.();
  }, [variant]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(cur => (cur === msg ? '' : cur)), 2600);
  }, []);

  const openSpot = useCallback((id: SpotId) => {
    prepareAudio();
    setFeedback('');
    setPicked([]);
    setActiveModal(id);
    const spot = WORLD_SPOTS.find(w => w.id === id);
    if (spot) {
      if (spot.kind === 'prop') {
        say(spot.phrase);
        setDiscovered(prev => {
          if (prev.includes(id)) return prev;
          chime('reward');
          setXp(v => v + 10);
          showToast(`+10 XP · Mở khóa từ “${spot.phrase.text}”`);
          return [...prev, id];
        });
      } else if (id === 'dodo' && phase === 'talk_dodo') {
        say(order.request);
      } else if (id === 'lin' && phase === 'done') {
        say(order.thanks);
      } else {
        say(spot.phrase);
      }
    }
  }, [chime, order.request, order.thanks, phase, prepareAudio, say, showToast]);

  const openSpotRef = useRef(openSpot);
  openSpotRef.current = openSpot;

  const walkToSpot = useCallback((spot: WorldSpot) => {
    prepareAudio();
    const dx = simRef.current.px - spot.x;
    const dz = simRef.current.pz - spot.z;
    if (Math.hypot(dx, dz) <= spot.radius) {
      openSpot(spot.id);
      return;
    }
    const targetX = spot.id === 'peach' ? 5.3 : spot.id === 'bridge' ? -6.2 : spot.x;
    const targetZ =
      spot.id === 'counter' ? -3.1 :
      spot.id === 'lin' ? 3.15 :
      spot.id === 'peach' ? -0.45 :
      spot.id === 'lantern' ? -2.9 :
      spot.id === 'bridge' ? 4.9 :
      spot.z + 1.15;
    simRef.current.walkTarget = { x: targetX, z: targetZ, openSpot: spot.id };
  }, [openSpot, prepareAudio]);

  // Keyboard movement + E / Escape interaction
  useEffect(() => {
    const onDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === 'escape' && activeModal) {
        setActiveModal(null);
        return;
      }
      if (k === 'e' && !activeModal && simRef.current.nearId) {
        openSpot(simRef.current.nearId);
        return;
      }
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
        simRef.current.keys.add(k);
        simRef.current.walkTarget = null;
      }
    };
    const onUp = (e: KeyboardEvent) => {
      simRef.current.keys.delete(e.key.toLowerCase());
    };
    const onBlur = () => simRef.current.keys.clear();
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
      window.removeEventListener('blur', onBlur);
    };
  }, [activeModal, openSpot]);

  // Main 2.5D Three.js WebGL2 Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const stInit = simRef.current;
    const params = new URLSearchParams(window.location.search);
    const m = params.get('mood');
    if (m === 'morning' || m === 'sunset' || m === 'evening') stInit.mood = m;
    const c = params.get('cam');
    if (c === 'close' || c === 'standard' || c === 'wide') stInit.camScale = CAM_SCALE[c];
    const qx = Number(params.get('x'));
    const qz = Number(params.get('z'));
    if (Number.isFinite(qx) && params.has('x')) stInit.px = qx;
    if (Number.isFinite(qz) && params.has('z')) stInit.pz = qz;

    const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = PCFSoftShadowMap;

    const scene = new Scene();
    const camera = new PerspectiveCamera(26, 1, 0.5, 140);
    const diorama = buildDioramaWorld(scene, renderer);
    diorama.setMood(simRef.current.mood);
    simRef.current.applyMood = diorama.setMood;

    // Mount our real sculpted 3D Tiểu Tuyết inside the 2.5D world!
    let rig: ReturnType<typeof buildTuyet> | null = null;
    const mountPlayer = () => {
      if (rig) {
        scene.remove(rig.root);
        rig.dispose();
      }
      const pose = simRef.current.carrying ? 'tray' : 'home';
      const created = buildTuyet({ variant: simRef.current.variant, style: 0, color: 0, worn: [] }, pose);
      created.root.scale.multiplyScalar(0.42);
      created.root.traverse(node => {
        if (node instanceof Mesh) {
          node.castShadow = true;
          node.receiveShadow = true;
        }
      });
      scene.add(created.root);
      rig = created;
      return created;
    };
    const firstRig = mountPlayer();
    simRef.current.rebuildRig = mountPlayer;

    // Raycaster for click-to-walk on the 2.5D ground
    const raycaster = new Raycaster();
    const pointer = new Vector2();
    const onPointerDown = (e: PointerEvent) => {
      if (simRef.current.modalOpen || e.button !== 0) return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObject(diorama.ground, false);
      if (hits.length > 0) {
        const pt = hits[0].point;
        const [tx, tz] = diorama.resolveMove(pt.x, pt.z, 0.5);
        simRef.current.walkTarget = { x: tx, z: tz };
        diorama.walkMarker.position.set(tx, diorama.floorHeightAt(tx, tz) + 0.06, tz);
        diorama.walkMarker.visible = true;
      }
    };
    canvas.addEventListener('pointerdown', onPointerDown);

    const resize = () => {
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener('resize', resize);

    const initFloorY = diorama.floorHeightAt(stInit.px, stInit.pz);
    const camLook = new Vector3(stInit.px * 0.72, initFloorY + 1.15, stInit.pz * 0.72 - 0.5);
    const camPos = new Vector3(
      camLook.x + 1.4 * stInit.camScale,
      14.2 * stInit.camScale,
      camLook.z + 17.6 * stInit.camScale,
    );
    camera.position.copy(camPos);
    camera.lookAt(camLook);
    firstRig.root.position.set(stInit.px, initFloorY, stInit.pz);
    firstRig.animate(1.2, 0, 0, stInit.turn);
    diorama.animate(1.2, stInit.served);
    renderer.render(scene, camera);

    const projVec = new Vector3();

    let frame = 0;
    let last = performance.now();
    let elapsed = 0;
    let labelTick = 0;

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      elapsed += dt;

      const st = simRef.current;
      let ix = st.joy.x;
      let iz = st.joy.y;
      if (!st.modalOpen) {
        if (st.keys.has('w') || st.keys.has('arrowup')) iz -= 1;
        if (st.keys.has('s') || st.keys.has('arrowdown')) iz += 1;
        if (st.keys.has('a') || st.keys.has('arrowleft')) ix -= 1;
        if (st.keys.has('d') || st.keys.has('arrowright')) ix += 1;
      }

      if (Math.hypot(ix, iz) < 0.08 && st.walkTarget && !st.modalOpen) {
        const dx = st.walkTarget.x - st.px;
        const dz = st.walkTarget.z - st.pz;
        const dist = Math.hypot(dx, dz);
        if (dist < 0.35) {
          const arrivalSpot = st.walkTarget.openSpot;
          st.walkTarget = null;
          diorama.walkMarker.visible = false;
          if (arrivalSpot) openSpotRef.current(arrivalSpot);
        } else {
          ix = dx / dist;
          iz = dz / dist;
        }
      }

      const mag = Math.hypot(ix, iz);
      const moving = mag > 0.08 && !st.modalOpen;
      if (moving) {
        const nx = ix / Math.max(1, mag);
        const nz = iz / Math.max(1, mag);
        const speed = st.carrying ? 3.5 : 4.35;
        const [rx, rz] = diorama.resolveMove(st.px + nx * speed * dt, st.pz + nz * speed * dt, 0.48);
        st.px = rx;
        st.pz = rz;
        const desiredTurn = Math.atan2(nx, nz);
        const diff = Math.atan2(Math.sin(desiredTurn - st.turn), Math.cos(desiredTurn - st.turn));
        st.turn += diff * Math.min(1, dt * 13);
      }

      st.stride += (Number(moving) - st.stride) * Math.min(1, dt * 11);
      st.phase += dt * (st.carrying ? 10.2 : 9.0) * Math.min(1, st.stride * 2.4);

      const floorY = diorama.floorHeightAt(st.px, st.pz);
      if (rig) {
        rig.root.position.set(st.px, floorY, st.pz);
        rig.animate(elapsed, st.phase, st.stride, st.turn);
      }

      // Sync served tea & baozi visibility on Bà Lâm's table
      diorama.servedGroup.visible = st.served;
      diorama.animate(elapsed, st.served);

      // Smooth 2.5D follow camera
      const targetLookX = st.px * 0.72;
      const targetLookZ = st.pz * 0.72 - 0.5;
      camLook.x += (targetLookX - camLook.x) * Math.min(1, dt * 5.5);
      camLook.y += (floorY + 1.15 - camLook.y) * Math.min(1, dt * 5.5);
      camLook.z += (targetLookZ - camLook.z) * Math.min(1, dt * 5.5);

      const distScale = st.camScale;
      const desiredCamX = camLook.x + 1.4 * distScale;
      const desiredCamY = 14.2 * distScale;
      const desiredCamZ = camLook.z + 17.6 * distScale;
      camPos.x += (desiredCamX - camPos.x) * Math.min(1, dt * 5.5);
      camPos.y += (desiredCamY - camPos.y) * Math.min(1, dt * 5.5);
      camPos.z += (desiredCamZ - camPos.z) * Math.min(1, dt * 5.5);
      camera.position.copy(camPos);
      camera.lookAt(camLook);

      renderer.render(scene, camera);

      // Check closest interactive spot & project floating labels ~20fps for crisp low-overhead React sync
      labelTick += dt;
      if (labelTick >= 0.05) {
        labelTick = 0;
        let best: WorldSpot | null = null;
        let bestD = Infinity;
        const projected: ProjectedLabel[] = [];
        for (const sp of WORLD_SPOTS) {
          const d = Math.hypot(st.px - sp.x, st.pz - sp.z);
          if (d <= sp.radius && d < bestD) {
            bestD = d;
            best = sp;
          }
          projVec.set(sp.x, sp.labelY, sp.z).project(camera);
          projected.push({
            id: sp.id,
            x: (projVec.x * 0.5 + 0.5) * 100,
            y: (-projVec.y * 0.5 + 0.5) * 100,
            visible: projVec.z < 1 && projVec.x > -1.05 && projVec.x < 1.05 && projVec.y > -1.05 && projVec.y < 1.05,
          });
        }
        setLabels(projected);
        if (st.nearId !== (best?.id ?? null)) {
          st.nearId = best?.id ?? null;
          setNearSpot(best);
        }
      }
    };

    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      stInit.rebuildRig = null;
      stInit.applyMood = null;
      if (rig) {
        scene.remove(rig.root);
        rig.dispose();
      }
      diorama.dispose();
      renderer.dispose();
    };
  }, []);

  // Virtual joystick touch/mouse handler
  const joyBaseRef = useRef<HTMLDivElement>(null);
  const joyActiveRef = useRef(false);
  const updateJoystick = (clientX: number, clientY: number) => {
    const el = joyBaseRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = clientX - (rect.left + rect.width / 2);
    const dy = clientY - (rect.top + rect.height / 2);
    const maxR = rect.width * 0.36;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(dist, maxR);
    const ang = Math.atan2(dy, dx);
    const nx = dist > 4 ? (Math.cos(ang) * clamped) / maxR : 0;
    const ny = dist > 4 ? (Math.sin(ang) * clamped) / maxR : 0;
    simRef.current.joy = { x: nx, y: ny };
    simRef.current.walkTarget = null;
    setJoyKnob({ x: nx * maxR, y: ny * maxR });
  };

  // Current quest step metadata
  const goalSpot: SpotId | null =
    phase === 'talk_dodo' ? 'dodo' : phase === 'brew' ? 'counter' : phase === 'serve' ? 'lin' : 'dodo';
  const questTitle =
    phase === 'talk_dodo' ? 'Bước 1/3 · Gặp Cú Dodo nhận đơn'
      : phase === 'brew' ? 'Bước 2/3 · Lên Quầy trà pha đúng 2 món'
        : phase === 'serve' ? 'Bước 3/3 · Bưng khay ra phục vụ Bà Lâm'
          : 'Hoàn thành! Chạm Cú Dodo nhận đơn mới';

  function togglePick(item: OrderItem) {
    say(item.phrase);
    setFeedback('');
    setPicked(prev => prev.includes(item.id) ? prev.filter(k => k !== item.id) : [...prev, item.id]);
  }

  function confirmBrew() {
    const needed = [...order.items].sort().join(',');
    const chosen = [...picked].sort().join(',');
    if (chosen !== needed) {
      setFeedback('Chưa đúng món Bà Lâm gọi rồi! Hãy bấm nghe lại yêu cầu và chọn đúng 2 món nhé.');
      return;
    }
    chime('reward');
    setPhase('serve');
    setActiveModal(null);
    showToast('Đã pha xong! Tiểu Tuyết đang bưng khay trà ra sân.');
  }

  function chooseServeLine(choice: (typeof order.serveChoices)[number]) {
    say(choice.phrase);
    if (!choice.correct) {
      setFeedback(choice.feedback);
      return;
    }
    chime('reward');
    setPhase('done');
    setXp(v => v + order.xp);
    setYuan(v => v + order.yuan);
    setFeedback('');
    showToast(`+${order.xp} XP · +¥${order.yuan} · Bà Lâm rất hài lòng!`);
    window.setTimeout(() => say(order.thanks), 750);
  }

  function startNextOrder() {
    setOrderIdx(i => i + 1);
    setPhase('talk_dodo');
    setFeedback('');
    setActiveModal(null);
    showToast('Có đơn mới từ Cú Dodo!');
  }

  const modalSpot = activeModal ? WORLD_SPOTS.find(w => w.id === activeModal) : null;

  return (
    <main className={s.stage} aria-label="Bản thử nghiệm Thành phố DoDo 2.5D Chibi Simulator">
      <canvas ref={canvasRef} className={s.canvas} />

      {/* 3D-Projected Floating World Labels */}
      {showHud && <div className={s.labels}>
        {labels.map(lbl => {
          if (!lbl.visible) return null;
          const sp = WORLD_SPOTS.find(w => w.id === lbl.id)!;
          const isGoal = goalSpot === sp.id;
          const isNear = nearSpot?.id === sp.id;
          const isDiscovered = discovered.includes(sp.id);
          return (
            <button
              key={sp.id}
              type="button"
              className={s.spotTag}
              data-goal={isGoal}
              data-near={isNear}
              style={{ left: `${lbl.x}%`, top: `${lbl.y}%` }}
              onClick={() => walkToSpot(sp)}
            >
              {isGoal && <span className={s.badge}>!</span>}
              {sp.kind === 'prop' && isDiscovered && <span className={`${s.badge} ${s.badgeDone}`}>✓</span>}
              <b lang="zh-CN">{sp.phrase.text}</b>
              <span>{sp.phrase.vi.split(' · ')[0]}</span>
            </button>
          );
        })}
      </div>}

      {/* Top Left HUD */}
      {showHud && <section className={s.topLeft}>
        <div className={s.hudRow}>
          <Link href="/game/thanh-pho-dodo" className={s.backLink}>
            <Icon name="arrow-left" size={16} /> Bản gốc
          </Link>
          <span className={s.statChip}>✦ {xp} XP</span>
          <span className={s.statChip}>¥{yuan}</span>
          <span className={s.statChip}>📖 {discovered.length}/4 từ sân</span>
        </div>
        <div className={s.questCard}>
          <div className={s.questHeader}>
            <span>DoDo 2.5D Chibi Simulator</span>
            <span>{order.title}</span>
          </div>
          <strong>{questTitle}</strong>
          <span>
            {phase === 'brew'
              ? `Yêu cầu: ${order.request.vi}`
              : phase === 'serve'
                ? 'Đi đến bàn gỗ dưới tán hoa đào bên phải và bấm E.'
                : 'Chạm nền đất để đi, hoặc dùng WASD / cần điều khiển.'}
          </span>
        </div>
      </section>}

      {/* Top Right Quick Controls */}
      {showHud && <div className={s.topRight}>
        <div className={s.seg} role="group" aria-label="Đổi nhân vật 3D">
          <button type="button" aria-pressed={variant === 2} onClick={() => selectTuyet(2)}>Áo bán tí</button>
          <button type="button" aria-pressed={variant === 1} onClick={() => selectTuyet(1)}>Tiệm trà</button>
        </div>
        <div className={s.seg} role="group" aria-label="Thời gian trong ngày">
          <button type="button" aria-pressed={mood === 'morning'} onClick={() => setMood('morning')}>☀ Sáng</button>
          <button type="button" aria-pressed={mood === 'sunset'} onClick={() => setMood('sunset')}>🌇 Chiều</button>
          <button type="button" aria-pressed={mood === 'evening'} onClick={() => setMood('evening')}>🏮 Tối</button>
        </div>
        <div className={s.seg} role="group" aria-label="Góc máy 2.5D">
          <button type="button" aria-pressed={camPreset === 'close'} onClick={() => setCamPreset('close')}>Gần</button>
          <button type="button" aria-pressed={camPreset === 'standard'} onClick={() => setCamPreset('standard')}>2.5D</button>
          <button type="button" aria-pressed={camPreset === 'wide'} onClick={() => setCamPreset('wide')}>Rộng</button>
        </div>
        <MusicControl className={s.pill} />
        <button type="button" className={s.pill} onClick={() => toggleSound()} aria-label={muted ? 'Bật tiếng' : 'Tắt tiếng'}>
          <Icon name={muted ? 'muted' : 'volume'} size={17} />
        </button>
      </div>}

      {/* Virtual Joystick */}
      {showHud && <div
        ref={joyBaseRef}
        className={s.joyWrap}
        aria-label="Cần di chuyển 2.5D"
        onPointerDown={e => {
          joyActiveRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          updateJoystick(e.clientX, e.clientY);
        }}
        onPointerMove={e => { if (joyActiveRef.current) updateJoystick(e.clientX, e.clientY); }}
        onPointerUp={e => {
          joyActiveRef.current = false;
          e.currentTarget.releasePointerCapture(e.pointerId);
          simRef.current.joy = { x: 0, y: 0 };
          setJoyKnob({ x: 0, y: 0 });
        }}
      >
        <div className={s.joyKnob} style={{ transform: `translate(${joyKnob.x}px, ${joyKnob.y}px)` }} />
      </div>}

      {/* Bottom Interact Prompt */}
      {showHud && <div className={s.bottomPrompt}>
        {nearSpot && !activeModal && (
          <button type="button" className={s.actionBtn} onClick={() => openSpot(nearSpot.id)}>
            <span lang="zh-CN">{nearSpot.phrase.text}</span> · {nearSpot.phrase.vi.split(' · ')[0]}
            <kbd>E</kbd>
          </button>
        )}
        <div className={s.hintBar}>
          WASD / Mũi tên / Chạm đất để đi · Chạm bảng chữ Hán hoặc nhấn E để tương tác
        </div>
      </div>}

      {toast && <div className={s.toast} role="status">{toast}</div>}

      {/* Interactive Chinese Learning Modal */}
      {modalSpot && (
        <div className={s.modalBackdrop} onClick={() => setActiveModal(null)}>
          <section className={s.dialog} onClick={e => e.stopPropagation()} aria-label={modalSpot.phrase.vi}>
            <div className={s.dialogHead}>
              <h2>{modalSpot.phrase.vi}</h2>
              <button type="button" className={s.closeBtn} onClick={() => setActiveModal(null)} aria-label="Đóng">
                <Icon name="x" size={18} />
              </button>
            </div>

            {/* CÚ DODO */}
            {modalSpot.id === 'dodo' && (
              <>
                <div className={s.phraseBox}>
                  <button type="button" className={s.speakBtn} onClick={() => say(order.request)} aria-label="Nghe tiếng Trung">
                    <Icon name="volume" size={20} />
                  </button>
                  <div>
                    <span className={s.zh} lang="zh-CN">{order.request.text}</span>
                    <span className={s.pinyin}>{order.request.pinyin}</span>
                    <span className={s.vi}>{order.request.vi}</span>
                  </div>
                </div>
                {phase === 'talk_dodo' && (
                  <button type="button" className={s.primaryBtn} onClick={() => { setPhase('brew'); setActiveModal(null); showToast('Lên quầy trà gỗ (茶台) để pha món nhé!'); }}>
                    Nhận đơn & Đi tới Quầy trà (茶台)
                  </button>
                )}
                {phase === 'brew' && <p className={s.vi}>Bạn đang nhận đơn này — hãy đi tới Quầy trà (茶台) ở giữa tiệm để chọn món nhé!</p>}
                {phase === 'serve' && <p className={s.vi}>Khay trà nóng đã sẵn sàng — mang ra bàn cho Bà Lâm (林奶奶) bên phải nào!</p>}
                {phase === 'done' && (
                  <button type="button" className={s.primaryBtn} onClick={startNextOrder}>
                    Nhận đơn khách tiếp theo ↻
                  </button>
                )}
              </>
            )}

            {/* QUẦY PHA TRÀ */}
            {modalSpot.id === 'counter' && (
              <>
                <div className={s.phraseBox}>
                  <button type="button" className={s.speakBtn} onClick={() => say(order.request)} aria-label="Nghe lại đơn">
                    <Icon name="volume" size={20} />
                  </button>
                  <div>
                    <span className={s.zh} lang="zh-CN">{phase === 'brew' ? order.request.text : modalSpot.phrase.text}</span>
                    <span className={s.pinyin}>{phase === 'brew' ? order.request.pinyin : modalSpot.phrase.pinyin}</span>
                    <span className={s.vi}>{phase === 'brew' ? 'Chọn đúng 2 món Bà Lâm gọi:' : modalSpot.note}</span>
                  </div>
                </div>
                {phase === 'brew' ? (
                  <>
                    <div className={s.menuGrid}>
                      {MENU_ITEMS.map(item => (
                        <button
                          key={item.id}
                          type="button"
                          className={s.menuCard}
                          aria-pressed={picked.includes(item.id)}
                          onClick={() => togglePick(item)}
                        >
                          <span className={s.menuIcon}>{item.icon}</span>
                          <div>
                            <strong lang="zh-CN">{item.phrase.text}</strong>
                            <span className={s.pinyin}>{item.phrase.pinyin}</span>
                            <span className={s.vi}>{item.phrase.vi}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                    {feedback && <p className={s.feedback}>{feedback}</p>}
                    <button type="button" className={s.primaryBtn} disabled={picked.length === 0} onClick={confirmBrew}>
                      Đặt lên khay gỗ & Bưng ra bàn ({picked.length}/2)
                    </button>
                  </>
                ) : (
                  <p className={s.vi}>
                    {phase === 'talk_dodo' ? 'Gặp Cú Dodo (多多) bên trái trước để nghe xem Bà Lâm gọi món gì nhé!' : 'Khay trà đã được chuẩn bị xong.'}
                  </p>
                )}
              </>
            )}

            {/* BÀ LÂM */}
            {modalSpot.id === 'lin' && (
              <>
                {phase === 'serve' ? (
                  <>
                    <p className={s.vi}>Tiểu Tuyết đang bưng khay nóng đến bàn Bà Lâm — chọn câu tiếng Trung lịch sự nhất để mời bà:</p>
                    {order.serveChoices.map((ch, idx) => (
                      <button key={idx} type="button" className={s.choiceBtn} onClick={() => chooseServeLine(ch)}>
                        <span className={s.zh} lang="zh-CN">{ch.phrase.text}</span>
                        <span className={s.pinyin}>{ch.phrase.pinyin}</span>
                        <span className={s.vi}>{ch.phrase.vi}</span>
                      </button>
                    ))}
                    {feedback && <p className={s.feedback}>{feedback}</p>}
                  </>
                ) : phase === 'done' ? (
                  <>
                    <div className={s.phraseBox}>
                      <button type="button" className={s.speakBtn} onClick={() => say(order.thanks)} aria-label="Nghe lời cảm ơn">
                        <Icon name="volume" size={20} />
                      </button>
                      <div>
                        <span className={s.zh} lang="zh-CN">{order.thanks.text}</span>
                        <span className={s.pinyin}>{order.thanks.pinyin}</span>
                        <span className={s.vi}>{order.thanks.vi}</span>
                      </div>
                    </div>
                    <button type="button" className={s.primaryBtn} onClick={startNextOrder}>
                      Quay lại Cú Dodo nhận đơn mới ↻
                    </button>
                  </>
                ) : (
                  <div className={s.phraseBox}>
                    <button type="button" className={s.speakBtn} onClick={() => say(order.request)} aria-label="Nghe Bà Lâm">
                      <Icon name="volume" size={20} />
                    </button>
                    <div>
                      <span className={s.zh} lang="zh-CN">{order.request.text}</span>
                      <span className={s.pinyin}>{order.request.pinyin}</span>
                      <span className={s.vi}>
                        {phase === 'talk_dodo' ? 'Gặp Cú Dodo hoặc lên thẳng Quầy trà để chuẩn bị món cho bà nhé!' : 'Lên Quầy trà (茶台) lấy món mang ra cho bà nào!'}
                      </span>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* KHÁM PHÁ TỪ VỰNG SÂN VƯỜN */}
            {modalSpot.kind === 'prop' && (
              <>
                <div className={s.phraseBox}>
                  <button type="button" className={s.speakBtn} onClick={() => say(modalSpot.phrase)} aria-label="Nghe từ vựng">
                    <Icon name="volume" size={20} />
                  </button>
                  <div>
                    <span className={s.zh} lang="zh-CN">{modalSpot.phrase.text}</span>
                    <span className={s.pinyin}>{modalSpot.phrase.pinyin}</span>
                    <span className={s.vi}>{modalSpot.phrase.vi}</span>
                  </div>
                </div>
                <p className={s.vi}>{modalSpot.note}</p>
                <button type="button" className={s.primaryBtn} onClick={() => setActiveModal(null)}>
                  Tiếp tục dạo sân 2.5D
                </button>
              </>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
