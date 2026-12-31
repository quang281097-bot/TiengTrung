"""Blender 4.5, run with --background --factory-startup --python scripts/dodo-counter-art.py."""
import bpy
from pathlib import Path
from mathutils import Vector
from math import radians

root = Path(__file__).resolve().parents[1]
out = root / "public/game/seasons"
out.mkdir(exist_ok=True, parents=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.samples = 12
scene.cycles.use_denoising = True
scene.render.film_transparent = True
scene.render.resolution_x = scene.render.resolution_y = 192
scene.render.resolution_percentage = 100
scene.render.image_settings.color_mode = 'RGBA'
scene.view_settings.view_transform = 'Standard'
scene.render.threads_mode = 'FIXED'
scene.render.threads = 6
scene.world = bpy.data.worlds.new('Warm studio')
scene.world.color = (.42,.39,.37)
scene.render.image_settings.file_format = 'PNG'

def aim(obj):
    obj.rotation_euler = (-obj.location).to_track_quat('-Z', 'Y').to_euler()

bpy.ops.object.camera_add(location=(2.7,-9,3.3))
cam = scene.camera = bpy.context.object
aim(cam)
cam.data.type = 'ORTHO'
cam.data.ortho_scale = 4.2
for pos, energy, size in [((-4,-5,7),690,5),((4,2,5),480,4),((2,-4,2),140,3)]:
    bpy.ops.object.light_add(type='AREA', location=pos)
    lamp = bpy.context.object
    lamp.data.energy = energy
    lamp.data.shape = 'DISK'
    lamp.data.size = size
    aim(lamp)

def material(name, rgb):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*rgb,1)
    return mat

ink = material('Cacao',(.085,.032,.026))
brass = material('Honey',(.97,.46,.055))
cream = material('Porcelain',(.98,.82,.54))
coral = material('Vermilion',(.77,.056,.023))
pine = material('Teal',(.018,.28,.23))
dark = material('Slate',(.02,.065,.085))
lime = material('LED',(.28,1,.31))
linen = material('Linen',(.96,.94,.85))
oak = material('Oak',(.43,.165,.052))

def group(name):
    global collection
    collection = bpy.data.collections.new(name)
    scene.collection.children.link(collection)

def finish(obj, mat, bevel, angle):
    for parent in list(obj.users_collection):
        parent.objects.unlink(obj)
    collection.objects.link(obj)
    obj.data.materials.append(mat)
    if bevel:
        mod = obj.modifiers.new('Rolled edge','BEVEL')
        mod.width = bevel
        mod.segments = 3
        obj.modifiers.new('Weighted normals','WEIGHTED_NORMAL')
    obj.rotation_euler = tuple(radians(a) for a in angle)
    return obj

def box(p,d,m,b=.045,r=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(size=1,location=p)
    obj=bpy.context.object
    obj.dimensions=d
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    return finish(obj,m,b,r)

def tube(p,rad,h,m,top=None,r=(0,0,0)):
    bpy.ops.mesh.primitive_cone_add(vertices=32,radius1=rad,radius2=top if top is not None else rad,depth=h,location=p)
    return finish(bpy.context.object,m,.022,r)

def snap(name):
    scene.render.filepath=str(out / (name+'.png'))
    bpy.ops.render.render(write_still=True)

group('Post box')
box((0,0,-1.65),(1.5,1.1,.26),ink,.1)
box((0,0,-1.45),(1.14,.88,.2),brass)
box((0,0,-1),(.46,.45,1),pine)
box((0,0,.31),(2.42,1.6,2.04),coral,.24)
box((0,0,-.54),(2.57,1.73,.21),ink,.09)
box((0,0,1.32),(2.66,1.82,.28),coral,.13)
box((0,-.81,.78),(1.84,.19,.38),brass,.065)
box((0,-.92,.78),(1.64,.05,.19),ink)
box((0,-.838,-.012),(1.4,.09,.77),linen)
for side in (-1,1):
    box((.31*side,-.90,.14),(.8,.04,.07),oak,.015,(0,-side*30,0))
tube((0,-.96,-.02),.145,.07,coral,r=(90,0,0))
box((1.28,0,.8),(.16,.16,1.8),ink)
box((1.53,0,1.52),(.68,.13,.5),brass)
tube((1.38,0,.08),.24,.1,brass,r=(0,90,0))
snap('mail')
collection.hide_render=True
group('Checkout')
box((0,0,-1.25),(2.85,2.05,.57),pine,.15)
box((0,0,-.93),(2.86,2.02,.17),dark,.08)
box((0,.47,.05),(.28,.33,2),dark)
box((0,.38,.88),(2.58,.52,1.49),pine,.18)
box((0,.09,.91),(2.28,.11,1.18),dark,.09)
for i,h in enumerate([.43,.61,.49,.48,.6,.55,.59,.42,.51,.51,.59,.52,.4]):
    box((i*.133-.8,.01,.94),(.042 if i%3 else .09,.04,h),lime,.008)
box((0,-.04,.93),(2.05,.04,.075),coral,.015)
box((-.75,-.45,-.79),(1.1,.85,.13),linen)
for i in range(3):
    for j in range(3):
        box((-.99+.26*i,-.7+.235*j,-.66),(.2,.18,.15),brass if i==2 else dark,.03)
box((.61,-.41,-.72),(1.23,.83,.18),pine)
box((.61,-.43,-.57),(1.03,.7,.18),dark)
box((.61,-.47,-.46),(.87,.072,.05),coral)
box((0,-1.033,-1.26),(1.92,.1,.15),dark)
box((0,-1.13,-1.26),(.68,.19,.13),brass)
snap('scanner')
collection.hide_render=True
cam.location=(1.85,-10,1.65)
aim(cam)
cam.data.ortho_scale=4.05
cloth=material('Garment',(.8,.12,.07))
palette={'pink':(.98,.25,.42),'blue':(.03,.22,.81),'yellow':(.98,.57,.028),'purple':(.35,.068,.64),
         'white':(.94,.94,.90),'red':(.76,.033,.028),'black':(.032,.025,.049),'green':(.03,.41,.16)}
for kind in ['shirt','skirt','pants']:
    group(kind.title())
    tube((0,0,-1.74),.71,.15,ink)
    tube((0,0,-1.62),.47,.1,brass)
    tube((0,0,-.09),.078,3.12,oak)
    tube((0,0,1.49),.21,.23,brass,.15)
    tube((0,0,1.68),.105,.18,oak)
    top = cloth if kind=='shirt' else cream
    tube((0,0,.84),.51,1.14,top,.67)
    tube((0,0,1.38),.68,.145,top,.31)
    tube((0,0,1.47),.33,.08,linen)
    for side in [-1,1]:
        box((side*.765,0,.98),(.47,.77,.76),top,.112,(0,-26*side,0))
        box((side*.915,0,.68),(.475,.75,.097),linen,.043,(0,-26*side,0))
    for i in range(3):
        tube((0,-.65+.037*i,1.21-.23*i),.055,.056,brass,r=(90,0,0))
    bottom=dark if kind=='shirt' else cloth
    if kind=='skirt':
        tube((0,0,-.42),1.06,1.35,bottom,.5)
        tube((0,0,-1.01),1.056,.065,linen,1.03)
    else:
        for side in [-1,1]:
            box((side*.315,0,-.47),(.58,.79,1.49),bottom,.099,(0,-4*side,0))
            box((side*.365,0,-1.17),(.6,.8,.128),bottom,.046,(0,-4*side,0))
    tube((0,0,.27),.593,.145,ink)
    box((0,-.60,.27),(.27,.087,.174),brass)
    for name,color in palette.items():
        cloth.diffuse_color=(*color,1)
        snap(kind+'-'+name)
    collection.hide_render=True
# Keep each model in its own collection for editing.
for c, offset in zip(scene.collection.children,[-7,-3.5,0,3.5,7]):
    c.hide_render=False
    for obj in c.objects:
        obj.location.x+=offset
cam.data.ortho_scale=19
scene.render.resolution_x,scene.render.resolution_y=1600,440
scene.render.filepath='//counter-preview.png'
bpy.context.preferences.filepaths.save_version=0
(root / 'art').mkdir(exist_ok=True)
bpy.ops.wm.save_as_mainfile(filepath=str(root / 'art/dodo-counters.blend'),compress=True)
