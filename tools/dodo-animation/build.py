"""Blender 4.3+. Dựng xương, chuyển động và xuất từng khung.
blender -b --factory-startup -P build.py -- THU_MUC_LOP FILE.blend"""
import json, math, sys, traceback
from pathlib import Path
import bpy
import numpy as np

here = Path(__file__).resolve().parent
work, blend = (Path(p) for p in sys.argv[sys.argv.index('--') + 1:][:2])
rig = json.loads((here / 'rig.json').read_text(encoding='utf8'))
TAU = math.tau
rad = math.radians
def smooth(a, b, v):
    t = np.clip((v - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)

def material(name):
    img = bpy.data.images.load(str(work / f'{name}.png'))
    img.pack()
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.surface_render_method = 'BLENDED'
    mat.use_backface_culling = False
    t = mat.node_tree
    t.nodes.clear()
    tex, clear, light, mix, end = (t.nodes.new('ShaderNode' + n) for n in
        ('TexImage', 'BsdfTransparent', 'Emission', 'MixShader', 'OutputMaterial'))
    for i, n in enumerate((tex, clear, light, mix, end)):
        n.location = (i * 220, 0)
    tex.image = img
    tex.extension = 'CLIP'
    t.links.new(tex.outputs['Color'], light.inputs['Color'])
    t.links.new(tex.outputs['Alpha'], mix.inputs['Fac'])
    t.links.new(clear.outputs[0], mix.inputs[1])
    t.links.new(light.outputs[0], mix.inputs[2])
    t.links.new(mix.outputs[0], end.inputs['Surface'])
    px = np.empty(len(img.pixels), 'f')
    img.pixels.foreach_get(px)
    w, h = img.size
    return mat, px.reshape(h, w, 4)[::-1, :, 3]

def stage(name, w, h, scale, frames):
    s = bpy.data.scenes.new(name)
    cam = bpy.data.cameras.new(name)
    cam.type, cam.ortho_scale = 'ORTHO', max(w, h)
    ob = bpy.data.objects.new('Camera ' + name, cam)
    ob.location = (w / 2, -h / 2, 100)
    s.collection.objects.link(ob)
    s.camera = ob
    r = s.render
    r.engine = 'BLENDER_EEVEE_NEXT'
    s.eevee.taa_render_samples = 16
    r.resolution_x, r.resolution_y = round(w * scale), round(h * scale)
    r.resolution_percentage = 100
    r.film_transparent = True
    r.filter_size = 1
    r.dither_intensity = 0
    r.image_settings.file_format = 'PNG'
    r.image_settings.color_mode = 'RGBA'
    s.view_settings.view_transform = 'Standard'
    r.fps = 12
    s.frame_start, s.frame_end = 1, frames * 2
    for label, at in (('Đứng thở', 1), ('Bước đi', frames + 1)):
        s.timeline_markers.new(label, frame=at)
    return s

def armature(scene, group, name, ox, oy, joints):
    """Every bone points up, so local X/Y/Z equal the drawing's axes."""
    data = bpy.data.armatures.new(name)
    ob = bpy.data.objects.new(name, data)
    ob.location = (ox, -oy, 0)
    ob.show_in_front = True
    group.objects.link(ob)
    bpy.context.window.scene = scene
    bpy.context.view_layer.objects.active = ob
    bpy.ops.object.mode_set(mode='EDIT')
    for key, (parent, x, y) in joints.items():
        b = data.edit_bones.new(key)
        b.head, b.tail = (x, -y, 0), (x, -y + 12, 0)
        if parent:
            b.parent = data.edit_bones[parent]
    bpy.ops.object.mode_set(mode='OBJECT')
    for b in ob.pose.bones:
        b.rotation_mode = 'XYZ'
    return ob

def piece(group, arm, name, mat, alpha, ox, oy, size, step, z, weights):
    """A textured grid that covers only the opaque part of a drawing."""
    H, W = alpha.shape
    n = math.ceil(size / step)
    pts, faces, ids = [], [], {}
    def vert(i, j):
        if (i, j) not in ids:
            ids[i, j] = len(pts)
            pts.append((min(i * step, size), min(j * step, size)))
        return ids[i, j]
    for j in range(n):
        for i in range(n):
            y, x = oy + j * step, ox + i * step
            y2, x2 = min(y + step, oy + size), min(x + step, ox + size)
            if alpha[max(y - 1, oy):y2 + 1, max(x - 1, ox):x2 + 1].max() > 0:
                faces.append([vert(i, j + 1), vert(i + 1, j + 1), vert(i + 1, j), vert(i, j)])
    if not pts:
        return None
    me = bpy.data.meshes.new(name)
    me.from_pydata([(x, -y, 0) for x, y in pts], [], faces)
    uv = me.uv_layers.new()
    for loop in me.loops:
        x, y = pts[loop.vertex_index]
        uv.data[loop.index].uv = ((ox + x) / W, 1 - (oy + y) / H)
    me.materials.append(mat)
    ob = bpy.data.objects.new(name, me)
    group.objects.link(ob)
    ob.parent = arm
    ob.location.z = z
    p = np.array(pts, float)
    for bone, w in weights(p[:, 0], p[:, 1]).items():
        g = ob.vertex_groups.new(name=bone)
        w = np.broadcast_to(w, len(p))
        for i, v in enumerate(w):
            if v > .001:
                g.add([i], float(v), 'REPLACE')
    ob.modifiers.new('Xương', 'ARMATURE').object = arm
    return ob

def pose(arm, frame, **bones):
    """bone=(dx, dy, degrees, scale x, scale y); dy is up."""
    for b in arm.pose.bones:
        x, y, a, sx, sy = bones.get(b.name, (0, 0, 0, 1, 1))
        b.location, b.rotation_euler, b.scale = (x, y, 0), (0, 0, rad(a)), (sx, sy, 1)
        for path in ('location', 'rotation_euler', 'scale'):
            b.keyframe_insert(path, frame=frame)

def stride(phase, length, A, flex, side, lean=0):
    """Two-bone legs. The hips drop so the lower foot stays on the ground."""
    legs, reach = {}, []
    half = length / 2
    for name, at in (('A', phase), ('B', phase + math.pi)):
        # A drawing with a wide stance already has its rear leg turned back.
        hip = A * math.cos(at)
        turn = lean if name == 'B' else 0
        knee = 5 + flex * max(0, -math.sin(at)) ** .8
        low = hip - knee
        reach.append(half * (math.cos(rad(hip)) + math.cos(rad(low))))
        legs['thigh' + name] = (0, 0, side * (hip + turn), 1, 1)
        legs['shin' + name] = (0, 0, -side * knee, 1, 1)
        legs['foot' + name] = (0, 0, -side * low * .65, 1, 1)
    return max(reach) - length, legs

def leg_weights(name, hip, ground):
    knee = (hip + ground) / 2
    reach = (ground - hip) * .16
    ankle = ground - 13 * (ground - hip) / 52 - 3
    def f(x, y):
        k = smooth(knee - reach, knee + reach, y)
        a = smooth(ankle - 2, ankle + 2, y)
        return {'thigh' + name: 1 - k, 'shin' + name: k * (1 - a), 'foot' + name: k * a}
    return f

def people():
    N = 8
    s = stage('Cư dân', 1280, 960, 1, N)
    mats = {k: material('people-' + k) for k in ('body', 'legA', 'legB')}
    for key, p in rig['people'].items():
        tile = int(key)
        row, col = divmod(tile, 8)
        ox, oy = col * 160, row * 160
        side = 1 if tile in rig['right'] else -1
        body = mats['body'][1][oy:oy + 160, ox:ox + 160]
        ys, xs = np.nonzero(body > .5)
        top, hem = int(ys.min()), p['hem']
        neck = top + .41 * (154 - top)
        waist = neck + .38 * (154 - neck)
        cx = float(np.median(xs))
        group = bpy.data.collections.new(f'Cư dân {tile:02}')
        s.collection.children.link(group)
        joints = {'root': (None, cx, hem), 'chest': ('root', cx, waist + 8), 'head': ('chest', cx, neck),
                  'skirt': ('root', cx, waist)}
        wave = p.get('wave')
        if wave:
            joints['hand'] = ('chest', wave[3], wave[4])
        hip = hem - 2
        if 'split' in p:
            line = p['split'][0]
            for name in 'AB':
                leg = mats['leg' + name][1][oy + hem:oy + 160, ox:ox + 160]
                lx = float(np.median(np.nonzero(leg[:12] > .5)[1]))
                joints['thigh' + name] = ('root', lx, hip)
                joints['shin' + name] = ('thigh' + name, lx, (hip + 152) / 2)
                joints['foot' + name] = ('shin' + name, lx, 147)
        arm = armature(s, group, f'Xương {tile:02}', ox, oy, joints)

        def weights(x, y):
            head = 1 - smooth(neck - 5, neck + 5, y)
            skirt = smooth(waist, max(hem, waist + 12), y)
            low = smooth(waist - 6, waist + 12, y)
            chest = (1 - head) * (1 - low)
            w = {'head': head, 'chest': chest, 'skirt': skirt * (1 - head)}
            w['root'] = np.clip(1 - sum(w.values()), 0, 1)
            if wave:
                d = np.hypot(x - wave[0], y - wave[1])
                h = 1 - smooth(wave[2], wave[2] + 7, d)
                w = {k: v * (1 - h) for k, v in w.items()}
                w['hand'] = h
            total = sum(w.values())
            return {k: v / total for k, v in w.items()}
        make = lambda k, z, f: piece(group, arm, f'{tile:02} {k}', *mats[k], ox, oy, 160, 5, z, f)
        make('body', 3, weights)
        if 'split' in p:
            for name, z in (('A', 1), ('B', 2)):
                make('leg' + name, z, leg_weights(name, hip, 152))
        length = 152 - hip
        A = min(36, max(21, 21 + (50 - length) * .5))
        for i in range(N):
            t = TAU * i / N
            # The head follows the chest with a small delay.
            breath, late = math.sin(t), math.sin(t - .7)
            pose(arm, i + 1,
                 chest=(0, .5 * breath, .5 * math.sin(t - .4), 1 + .008 * breath, 1 + .026 * breath),
                 head=(0, .8 * late, 1.7 * math.sin(t - .9), 1, 1),
                 skirt=(0, 0, .5 * math.sin(t - 1.2), 1, 1),
                 **({'hand': (0, 0, wave[5] * math.sin(2 * t), 1, 1)} if wave else {}))
            lean = p.get('lean', 0)
            drop, legs = stride(t, length, A - lean * .6, 44 if length > 30 else 34, side, lean) if 'split' in p else (0, {})
            hop = max(0, 2.2 + drop * .3) * abs(math.sin(t)) if length < 34 else 0
            sway = 6 if 'split' not in p else 2.4 if hem > 114 else 0
            pose(arm, N + i + 1,
                 root=(0, (drop if legs else 2.4 * abs(math.sin(t)) - 1) + hop * .5, 0, 1, 1),
                 chest=(0, 0, -side * 2.5 + 1.6 * math.cos(t), 1, 1 + .012 * math.cos(2 * t)),
                 head=(0, .7 * math.cos(2 * t - .8), side * 1.5 - 1.8 * math.cos(t - .4), 1, 1),
                 skirt=(0, 0, sway * math.cos(t), 1, 1),
                 **({'hand': (0, 0, .6 * wave[5] * math.sin(t), 1, 1)} if wave else {}), **legs)
    return s

def heroine():
    N, S = 12, 362
    s = stage('Tiểu Tuyết', S * 3, S, 300 / S, N)
    mats = {k: material('hero-' + k) for k in ('body', 'legA', 'legB', 'armA', 'armB', 'blink')}
    for view, title in enumerate(('Sau lưng', 'Ngang', 'Chính diện')):
        ox, flat = view * S, view != 1
        group = bpy.data.collections.new('Tiểu Tuyết • ' + title)
        s.collection.children.link(group)
        cx = (181, 182, 183)[view]
        hip, ground, neck = 214, 328, 126
        tail = ((181, 118), (158, 124), (150, 122))[view]
        shoulder = {'A': (146, 165), 'B': (219, 165)} if flat else {'A': (174, 156), 'B': (174, 156)}
        thigh = {'A': 165, 'B': 199} if flat else {'A': 172, 'B': 172}
        joints = {'root': (None, cx, hip), 'chest': ('root', cx, 200), 'head': ('chest', cx, neck), 'tail': ('head', *tail)}
        for k in 'AB':
            joints['arm' + k] = ('chest', *shoulder[k])
            joints['thigh' + k] = ('root', thigh[k], hip)
            joints['shin' + k] = ('thigh' + k, thigh[k], (hip + ground) / 2)
            joints['foot' + k] = ('shin' + k, thigh[k], 304)
        arm = armature(s, group, 'Xương ' + title, ox, 0, joints)
        def weights(x, y):
            head = 1 - smooth(neck - 7, neck + 7, y)
            low = smooth(180, 212, y)
            if view == 0:
                hair = smooth(118, 172, y) * (1 - smooth(24, 34, np.abs(x - 181))) * (1 - smooth(182, 194, y))
            elif view == 1:
                hair = smooth(120, 160, y) * (1 - smooth(150, 166, x))
            else:
                hair = smooth(118, 150, y) * (1 - smooth(141, 153, x)) * (1 - smooth(161, 170, y))
            return {'tail': hair, 'head': head * (1 - hair), 'root': low * (1 - head) * (1 - hair),
                    'chest': (1 - head) * (1 - low) * (1 - hair)}
        make = lambda k, z, f: piece(group, arm, f'{title} {k}', *mats[k], ox, 0, S, 7, z, f)
        make('body', 5, weights)
        for k, z in (('A', 3 if view else 2), ('B', 1 if view == 1 else 2.5)):
            make('leg' + k, z, leg_weights(k, hip, ground))
        for k, z in (('A', 6), ('B', .5 if view == 1 else 6.5)):
            make('arm' + k, z, lambda x, y, k=k: {'arm' + k: np.ones(len(x))})
        lid = make('blink', 7, lambda x, y: {'head': np.ones(len(x))})
        for f in range(1, N * 2 + 1):
            if lid:
                lid.hide_render = lid.hide_viewport = f != 9
                lid.keyframe_insert('hide_render', frame=f)
                lid.keyframe_insert('hide_viewport', frame=f)
        for i in range(N):
            t = TAU * i / N
            breath, late = math.sin(t), math.sin(t - .7)
            still = dict(
                chest=(0, 1.2 * breath, 0, 1 + .008 * breath, 1 + .022 * breath),
                head=(0, 1.5 * late, 1.3 * math.sin(t - .9), 1, 1),
                tail=(0, 0, 4 * math.sin(t - 1.6), 1, 1),
                armA=(0, 0, -1.5 * breath, 1, 1), armB=(0, 0, 1.5 * breath, 1, 1))
            if not flat:
                still['thighB'] = (10, 0, 0, 1, 1)
                still['armA'] = (0, 0, 2 * breath, 1, 1)
                still['armB'] = (21, -4, -2 * breath, 1, 1)
            pose(arm, i + 1, **still)
            bob = math.cos(2 * t)
            if flat:
                # Toward or away from the camera, limbs shorten instead of swinging.
                move = {}
                for k, at, m in (('A', t, 1), ('B', t + math.pi, -1)):
                    lift, ahead = max(0, -math.sin(at)), math.cos(at)
                    near = ahead if view == 2 else -ahead
                    move['thigh' + k] = (m * 2.5, 0, m * 1.5, 1, 1 - .2 * lift + .03 * near)
                    move['shin' + k] = (0, 0, -m * 2 * lift, 1 + .03 * near, 1 - .3 * lift + .05 * near)
                    move['foot' + k] = (0, 0, 0, 1 + .06 * near, 1 + .3 * lift)
                    arm_near = -near
                    move['arm' + k] = (0, 0, -m * (2 + 5 * max(0, arm_near)), 1 + .05 * arm_near, 1 - .2 * max(0, arm_near) - .05 * max(0, -arm_near))
                move.update(root=(2 * math.sin(t), 2.5 - 2.5 * bob, 1.2 * math.sin(t), 1, 1),
                            chest=(0, 0, -1.8 * math.sin(t), 1, 1 - .01 * bob),
                            head=(0, -1.2 * math.cos(2 * t - .7), 1.8 * math.sin(t - .4), 1, 1),
                            tail=(0, 0, 9 * math.sin(t - .9), 1, 1))
            else:
                drop, move = stride(t, ground - hip, 25, 52, 1)
                move['thighB'] = (3,) + move['thighB'][1:]
                move.update(root=(0, drop, 0, 1, 1), chest=(0, 0, -2.5, 1, 1),
                            head=(0, -1.2 * math.cos(2 * t - .7), 2 + 1.2 * math.cos(2 * t - .5), 1, 1),
                            tail=(0, 0, -7 + 8 * math.sin(2 * t - .6), 1, 1),
                            armA=(0, 0, 4 - 27 * math.cos(t), 1, 1), armB=(8, 0, 4 + 27 * math.cos(t), 1, 1))
            pose(arm, N + i + 1, **move)
    return s

try:
    for s in (people(), heroine()):
        bpy.context.window.scene = s
        tag = 'hero' if s.name == 'Tiểu Tuyết' else 'people'
        for f in range(s.frame_start, s.frame_end + 1):
            s.frame_set(f)
            s.render.filepath = str(work / f'{tag}-{f:02}.png')
            bpy.ops.render.render(write_still=True, scene=s.name)
        s.frame_set(1)
    for s in [x for x in bpy.data.scenes if x.name == 'Scene']:
        bpy.data.scenes.remove(s)
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=str(blend), compress=True)
    status = 'ok'
except Exception:
    status = traceback.format_exc()
(work / 'result.txt').write_text(status, encoding='utf8')
