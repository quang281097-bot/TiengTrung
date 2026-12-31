"""Generate the boutique and the mix-and-match wardrobe with Blender 4.3+ in background mode."""
import bpy, math, sys
from pathlib import Path
from mathutils import Vector, Euler
from math import sin, cos, pi, radians as rad

root=Path(__file__).resolve().parents[1]
out=root/'public/game/boutique'
out.mkdir(parents=True,exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
scene.render.engine='CYCLES'
scene.cycles.samples=6
scene.cycles.use_denoising=True
scene.cycles.max_bounces=3
scene.render.threads_mode='FIXED'
scene.render.threads=6
scene.render.resolution_percentage=100
scene.render.image_settings.file_format='WEBP'
scene.render.image_settings.quality=95
scene.render.image_settings.color_mode='RGBA'
scene.render.film_transparent=True
scene.view_settings.view_transform='Standard'
scene.world=bpy.data.worlds.new('Daylight')
scene.world.color=(.53,.49,.46)
bpy.ops.object.camera_add()
cam=scene.camera=bpy.context.object
cam.data.type='ORTHO'
cam.data.clip_end=500
mats={}
ink='382335'; cream='fff1d6'; gold='e1a355'; mint='236457'; rose='c55562'; blue='497896'
skin='ffc496'; hair='58342e'; white='fffaf1'; wood='995539'; dark='5a3030'; honey='c17b49'
tops=['fff9e9','60a9dc','fa9fb2','c93647','279081','b78bd7','e2ad41','733958']
bottoms=['353047','426695','e19780','3d866e','8b364d']
boots=['442e39','fff4da','b45238','c84153']
offset=(0,0,0)
angle=0
def material(code):
    if code not in mats:
        m=bpy.data.materials.new(code)
        m.diffuse_color=tuple((int(code[i:i+2],16)/255)**2.2 for i in (0,2,4))+(1,)
        mats[code]=m
    return mats[code]
def mesh(name,verts,faces,p,color,rot=(0,0,0),smooth=False,bevel=0):
    data=bpy.data.meshes.new(name)
    data.from_pydata(verts,[],faces)
    obj=bpy.data.objects.new(name,data)
    scene.collection.objects.link(obj)
    obj.location=(offset[0]+p[0]*cos(angle)-p[1]*sin(angle),offset[1]+p[1]*cos(angle)+p[0]*sin(angle),offset[2]+p[2])
    obj.rotation_euler=(Euler((0,0,angle)).to_matrix()@Euler(tuple(rad(x) for x in rot)).to_matrix()).to_euler()
    data.materials.append(material(color))
    if smooth:
        for f in data.polygons:f.use_smooth=True
    if bevel:
        mod=obj.modifiers.new('Hand finished edges','BEVEL')
        mod.width=bevel
        mod.segments=3
        obj.modifiers.new('Normals','WEIGHTED_NORMAL')
    return obj
def box(x,y,z,w,d,h,c,b=.035,r=(0,0,0)):
    return mesh('Block',[(i*w/2,j*d/2,k*h/2) for k in (-1,1) for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]],
        [(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],(x,y,z),c,r,False,b)
def ring(x,y,z,rows,c,r=(0,0,0),n=24,smooth=True):
    vs=[(w*cos(2*pi*i/n),d*sin(2*pi*i/n),h) for h,w,d in rows for i in range(n)]
    faces=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(rows)-1) for i in range(n)]
    faces.extend([tuple(reversed(range(n))),tuple(range(len(vs)-n,len(vs)))])
    return mesh('Tailored',vs,faces,(x,y,z),c,r,smooth)
def oval(x,y,z,w,d,h,c,r=(0,0,0)):
    return ring(x,y,z,[(h*sin(a),max(.0001,w*cos(a)),max(.0001,d*cos(a))) for a in [pi*(i/14-.5) for i in range(15)]],c,r)
def tube(x,y,z,w,h,c,r=(0,0,0),top=None):
    t=w if top==None else top
    return ring(x,y,z,[(-h/2,w,w),(h/2,t,t)],c,r,20,False)
def sun(power,rot):
    bpy.ops.object.light_add(type='SUN')
    ob=bpy.context.object
    ob.data.energy=power
    ob.data.angle=.35
    ob.rotation_euler=tuple(rad(x) for x in rot)
def shoot(name,w,h,scale,eye,target):
    cam.location=eye
    cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.ortho_scale=scale
    scene.render.resolution_x=w; scene.render.resolution_y=h
    scene.render.filepath=str(out/(name+'.webp'))
    bpy.ops.render.render(write_still=True)
    (root/'art').mkdir(exist_ok=True)
    bpy.context.preferences.filepaths.save_version=0
    filename='boutique' if name=='atelier' else name
    bpy.ops.wm.save_as_mainfile(filepath=str(root/('art/dodo-'+filename+'.blend')),compress=True)

sun(2.05,(30,-25,-20))
sun(.64,(-24,28,0))
def head(style,mood):
    hc=[hair,'292235','8b422a','412938'][style]
    oval(0,.09,3.36,.864,.714,.908,hc)
    oval(0,-.12,3.26,.793,.7,.78,skin)
    for s in [-1,1]:
        oval(.775*s,-.066,3.17,.111,.125,.15,skin)
        oval(.775*s,-.18,3.10,.052,.056,.064,gold)
        oval(.418*s,-.734,3.05,.117,.026,.055,'f09079')
        if mood==1:
            for j in range(9):oval(.29*s+(j-4)*.019,-.78,3.22+.062*sin(j*pi/8),.026,.028,.026,ink)
        else:
            oval(.292*s,-.766,3.235,.077,.058,.118,ink)
            oval(.292*s-.024,-.819,3.278,.025,.018,.029,white)
        oval(.30*s,-.715,3.49,.106,.032,.024,hc,(0,s*(24 if mood==2 else -5),0))
    for j in range(11):
        oval((j-5)*.021,-.761,2.977+(.052 if mood==2 else -.065 if mood==1 else -.033)*sin(j*pi/10),.019,.025,.02,'983d46')
    oval(.235,-.555,3.883,.61,.26,.303,hc,(0,24,0))
    oval(-.442,-.535,3.78,.411,.235,.236,hc,(0,-39,0))
    for s in [-1,1]: oval(.729*s,-.294,3.52,.119,.184,.36,hc,(0,-s*14,0))
    if style in (0,3):
        oval(0,.56,3.99,.45,.45,.41,hc)
        tube(0,.48,3.835,.37,.10,rose)
        oval(.673,-.77,3.805,.123,.076,.139,rose)
        oval(.468,-.812,3.824,.124,.077,.125,rose)
        oval(.566,-.86,3.813,.075,.044,.078,gold)
    elif style==1:
        for s in [-1,1]:oval(s*.733,.15,3.1,.195,.4,.51,hc)
    else:
        oval(-.48,.48,3.94,.377,.397,.32,hc)
        oval(.48,.48,3.94,.377,.397,.32,hc)
    tube(0,0,2.493,.186,.225,skin)
def top(i):
    c=tops[i]
    ring(0,0,0,[(1.42,.435,.317),(1.52,.47,.34),(2.18,.477,.338),(2.31,.425,.309),(2.42,.216,.19)],c)
    for s in [-1,1]:
        oval(s*.546,0,1.936,.182,.21,.451,c,(0,-s*18,0))
        oval(s*.697,-.01,1.47,.139,.17,.18,skin)
        tube(.658*s,0,1.627,.155,.092,cream if i!=0 else blue,(0,-s*18,0))
        if i in (0,1,4,6):box(s*.131,-.31,2.28,.232,.062,.18,cream if i!=0 else '9cc4d3',.03,(0,-s*26,0))
    if i in (0,1,3,4,6,7):
        for j in range(4):oval(.0 if i!=3 else .138,-.342,2.122-j*.165,.035,.022,.035,gold if i else ink)
    if i in (2,5,7):
        for j in range(5):
            a=j*2*pi/5
            oval(.196+.067*cos(a),-.324,2.091+.067*sin(a),.052,.032,.05,cream)
        oval(.196,-.35,2.091,.049,.027,.049,gold)
    if i in (3,7):
        tube(0,0,2.397,.256,.12,c)
        box(0,-.33,2.249,.333,.04,.044,gold,.01,(0,26,0))
    if i==5:
        for j in range(3):ring(0,0,0,[(1.54+j*.18,.48,.348),(1.61+j*.18,.48,.348)],cream)
def bottom(i,step=0):
    c=bottoms[i]
    for s in [-1,1]:
        y=step*s*.21
        tube(.218*s,y,.728,.162,.92,skin)
        if i<2:
            box(.223*s,y,.993,.427,.519,1.13,c,.104)
            box(.223*s,y,.51,.44,.53,.132,c if i==0 else '729ab9')
    if i>=2:
        ring(0,0,0,[(.765,.652,.474),(1.419,.431,.335),(1.522,.428,.332)],c,n=14,smooth=False)
        ring(0,0,0,[(.815,.656,.477),(.875,.641,.466)],gold if i==4 else cream,n=14,smooth=False)
    ring(0,0,0,[(1.413,.456,.341),(1.526,.455,.339)],dark if i<2 else c)
    box(0,-.348,1.472,.167,.053,.095,gold,.018)
def shoe(i,step=0):
    for s in [-1,1]:
        y=s*step*.21
        box(s*.222,y-.085,.152,.405,.662,.121,ink,.054)
        box(s*.222,y-.086,.275,.407,.648,.262,boots[i],.12)
        if i==2:tube(s*.222,y,.453,.199,.383,boots[i])
        if i==1 or i==3:box(s*.222,y-.222,.397,.254,.053,.037,gold if i==3 else rose,.012)
def acc(i):
    if i==0:
        for s in [-1,1]:
            for j in range(24):
                a=j*pi/12
                oval(.294*s+.244*cos(a),-.83,3.235+.201*sin(a),.024,.032,.028,ink)
            box(.61*s,-.481,3.266,.034,.79,.046,ink)
        box(0,-.84,3.24,.144,.04,.041,gold)
    if i==1:
        oval(0,0,4.063,.963,.837,.176,'d69948',(0,7,0))
        oval(0,0,4.212,.702,.642,.269,'f2c075',(0,7,0))
        tube(0,0,4.134,.703,.105,rose,(0,7,0))
    if i==2:
        oval(0,-.12,2.401,.45,.389,.15,rose)
        box(.138,-.388,2.118,.19,.13,.497,rose,.04,(0,-13,0))
        box(.183,-.455,1.978,.196,.024,.055,cream,.01,(0,-13,0))
    if i==3:
        box(.015,-.38,1.846,.056,.05,1.37,dark,.015,(0,-46,0))
        box(.489,-.39,1.357,.585,.258,.47,'c8753e',.102)
        box(.489,-.52,1.473,.55,.051,.186,honey)
        box(.489,-.56,1.38,.097,.033,.108,gold)
def pet():
    oval(0,0,1.12,.757,.532,.953,'f4a450')
    oval(0,-.343,1,.551,.239,.69,cream)
    oval(0,0,2.185,1.042,.702,.844,'f0a352')
    for s in (-1,1):
        tube(.688*s,0,2.93,.42,.905,'f0a352',top=.018)
        tube(.688*s,-.152,2.976,.282,.595,'f2988b',top=.012)
        oval(.399*s,-.689,2.209,.083,.056,.12,ink)
        oval(.187*s,-.67,1.924,.255,.087,.185,white)
        oval(.393*s,-.321,.282,.271,.289,.16,cream)
    oval(0,-.751,2,.086,.069,.066,ink)
    oval(.858,.15,1.007,.162,.207,.779,'d78e43',(0,29,0))
def doll(row):
    if row<12:head(row//3,row%3)
    elif row<20:top(row-12)
    elif row<35:bottom((row-20)%5,[0,-1,1][(row-20)//5])
    elif row<47:shoe((row-35)%4,[0,-1,1][(row-35)//4])
    elif row<51:acc(row-47)
    elif row==51:pet()
    else:
        oval(0,-.19,1.641,.76,.548,.155,rose if row==52 else mint)
        if row==52:
            for s in [-1,1]:oval(.18*s,-.71,1.61,.21,.075,.163,rose)
        oval(0,-.719,1.541,.119,.076,.125,gold)
def clear():
    bpy.data.batch_remove([obj for obj in scene.objects if obj.type=='MESH'])
if not ('room' in sys.argv or 'runway' in sys.argv):
    # Aligned transparent parts, 4 directions and 3 genuine foot poses.
    # Three blocks of 18 layers keep the texture below 4096 px.
    for row in range(54):
        for col,deg in enumerate([0,65,180,-65]):
            offset=((col+4*(row//18))*3.6,0,-(row%18)*4.8)
            angle=rad(deg)
            doll(row)
    shoot('looks',12*156,18*208,18*4.8,(19.8,-90,-38.4),(19.8,0,-38.4))
    clear()
    offset=(0,0,0);angle=0
if 'looks' in sys.argv:sys.exit(0)
if 'room' not in sys.argv:
    # Brass proscenium with ribbed velvet curtains and a lit catwalk.
    scene.cycles.samples=12
    box(0,0,-.38,15,19,.49,'352335')
    box(0,4.5,3,15,.4,11,'174739')
    for s in [-1,1]:
        for j in range(16):
            x=s*(2.2+.348*j)
            tube(x,3.87,3,.274,9,'ab3654' if j%2 else '862a46')
        for j in range(3):
            box(s*(2.03+j*.15),3.436,2.6,.108,.27,7,gold if j!=1 else cream)
        for j in range(10):
            oval(s*(2.52+j*.4),3.3,4.91+.479*cos(.65*j),.49,.45,.72,'dd5264')
        for j in range(6):
            box(s*(3.083+(j%3)*.89),3.166,1.51+(j//3)*1.717,.436,.164,.436,cream,.04,(0,45,0))
    box(0,0,.01,4.2,17,.31,gold,.06)
    box(0,0,.16,3.89,17,.12,cream,.04)
    box(0,0,.257,3.37,17,.102,'c55052',.05)
    for s in [-1,1]:
        for i in range(14):
            y=3.1-i*.855
            tube(s*2.219,y,.086,.185,.314,mint)
            oval(s*2.219,y,.253,.14,.14,.129,'ffda84')
        for row in range(2):
            for i in range(7):
                x=s*(3.531+row*1.65);y=2.84-1.614*i+.62*row
                tube(x,y,.39,.542,.864,tops[(i+row)%8],top=.348)
                oval(x,y,1.151,.513,.506,.541,skin)
                oval(x+s*.151,y,1.292,.485,.516,.503,[ink,hair,'ae623c'][(i+row)%3])
                oval(x-s*.443,y-.212,1.179,.057,.056,.072,ink)
                oval(x-s*.458,y-.218,1.04,.063,.049,.048,rose)
    shoot('runway',960,640,12,(0,-21,10),(0,0,2.114))
    if 'runway' in sys.argv:sys.exit(0)
    clear()
# An open-front salon, an oval rug and two aisles, all in world coordinates.
box(0,0,-.22,12.34,8.18,.42,dark,.11)
for i in range(16):
    for j in range(4):
        x=-4.5+j*3
        box(x,-3.75+i*.5,-.04,2.985,.487,.09,['e1a570','eab781','efc696','eab37f'][(j+i*3)%4],.012)
box(0,4,2,12.24,.22,4.35,'f9d6b4')
for x in [-6,6]:
    box(x,0,1.04,.19,8.03,2.19,'efb8a4')
    box(x,0,2.18,.23,8.03,.1,honey)
    for y in range(-4,5):
        box(x,y,1,.23,.099,2.28,honey)
for z,h,c in [(0,.36,dark),(3.99,.18,wood),(4.14,.12,gold)]:
    box(0,3.83,z,12,.32,h,c)
for x in range(-6,7):
    box(x,3.835,2,.055,.061,3.84,'e5ad95')
for w,d,z,c in [(3.28,2.08,.024,mint),(3.13,1.95,.03,gold),(3.056,1.89,.039,'368275'),(2.81,1.65,.043,'2f7569')]:
    ring(0,-.69,z,[(0,w,d),(.006,w,d)],c,n=64)
for j in range(20):
    a=j*pi/10
    oval(2.928*cos(a),-.69+1.766*sin(a),.052,.046,.046,.008,cream)
# Hanging rails
def rack(x,y):
    box(x,y,.14,3.2,.93,.23,honey)
    for side in (-1,1):tube(x+side*1.49,y,1.58,.055,2.84,gold)
    box(x,y,2.96,3.2,.96,.13,wood)
    tube(x,y,2.65,.055,3.03,gold,(0,90,0))
    for j,c in enumerate([rose,'ec916d',cream,'e1ad50','7cb695',mint,blue,'a47ba5']):
        a=x-1.21+j*.339
        tube(a,y,2.51,.025,.29,gold)
        box(a,y,2.295,.073,.8,.11,wood,.031)
        h=1.29+.093*(j%4)
        box(a,y,2.29-h/2,.237,.724,h,c,.101)
        box(a,y-.36,1.87,.22,.26,.74,c,.073,(12,0,0))
        box(a,y-.424,1.568,.219,.245,.085,cream)
    for j in range(4):
        box(x-1.05+.7*j,y,3.224,.605,.58,.381,[mint,rose,'e09962',cream][j])
        box(x-1.05+.7*j,y,3.388,.659,.624,.096,gold)
rack(-4.03,3.12)
# Changing booth, curtain folds, golden mirror
box(4.353,3.105,.212,2.59,1.37,.41,dark)
for i in range(16):
    tube(3.238+i*.15,2.63+.08*(i%2),1.971,.115,3.1,['b44459','e68685'][i%2])
box(4.354,2.63,3.55,2.63,.648,.29,rose,.107)
box(4.354,2.29,3.48,2.56,.055,.088,gold)
for s in [-1,1]:box(4.354+s*1.22,2.525,1.916,.11,.166,3.4,gold)
for w,h,y,c in [(1.44,3.12,2.717,wood),(1.308,2.968,2.65,gold),(1.19,2.82,2.596,'a0c7c8')]:
    box(2.079,y,1.715,w,.17,h,c,.078)
for z in (1.6,1.88):box(2.089,2.5,z,1.21,.038,.083,cream,.015,(0,-39,0))
# Backboard & counter
box(-.568,3.635,2.927,3.19,.18,1.445,gold,.118)
box(-.568,3.516,2.927,3.044,.18,1.317,mint,.114)
bpy.ops.object.text_add(location=(-.57,3.39,2.931),rotation=(rad(90),0,0))
text=bpy.context.object
text.data.body='DoDo'
text.data.align_x='CENTER'; text.data.align_y='CENTER'
text.data.size=.898; text.data.extrude=.029; text.data.bevel_depth=.009
text.data.materials.append(material(cream))
for x in [-1.84,.71]:
    box(x,3.37,2.937,.168,.055,.168,gold,.024,(0,45,0))
box(-.557,2.04,.654,3.18,.897,1.292,mint,.08)
for j in range(18):box(-2.021+j*.172,1.58,.634,.068,.054,1.184,'36796a')
box(-.557,2.04,1.321,3.372,1.14,.161,'ffdfb4',.053)
box(-.557,2.04,.14,3.27,1.051,.108,gold)
box(-1.256,2.07,1.526,.784,.58,.237,ink)
box(-1.256,2.229,1.82,.842,.184,.56,ink,.056,(-10,0,0))
box(-1.256,2.119,1.82,.711,.058,.431,'99d7b4',.023,(-10,0,0))
for i in [0,1]:
    x=.289+i*.492
    box(x,2.031,1.651,.432,.346,.548,[rose,honey][i])
    for d in [-1,1]:tube(x+d*.091,2,1.986,.022,.192,wood)
    box(x,2,2.081,.219,.041,.045,wood)
# Sewing bench
box(-4.489,-1.972,.58,2.4,1.424,1.14,wood)
box(-4.489,-1.972,1.185,2.55,1.53,.17,'ffce90')
for i in range(2):
    box(-4.489,-2.696,.42+i*.447,2.23,.061,.386,honey)
    oval(-4.489,-2.748,.42+i*.447,.066,.078,.065,gold)
box(-4.79,-2,1.36,1.31,.708,.168,mint)
box(-4.397,-2,1.75,.401,.52,.866,mint,.126)
box(-4.81,-2,2.08,1.287,.521,.4,mint,.116)
box(-5.292,-2,1.918,.261,.44,.42,mint)
tube(-5.292,-2,1.577,.022,.34,gold)
tube(-4.267,-2.32,1.78,.203,.138,gold,(90,0,0))
for j in range(4):box(-3.713,-1.952,1.34+j*.139,.607,.79,.136,[blue,cream,rose,gold][j])
# Window display
box(4.562,-2,.31,2.35,1.71,.604,honey,.122)
box(4.562,-2,.655,2.44,1.836,.11,cream)
# The live display model is composited here from the player's latest design.
tube(4.562,-2,.734,.421,.08,gold)
for x in [-5.449,5.476]:
    tube(x,.223,.454,.355,.819,cream,top=.486)
    for i in range(9):
        a=2*pi*i/9
        oval(x+.296*cos(a),.223+.275*sin(a),1.286,.219,.163,.72,['31836a','609950'][i%2],(0,30,i*40))
scene.cycles.samples=16
scene.world.color=(.65,.55,.51)
shoot('atelier',1152,768,12.68,(0,-21,13.55),(0,0,1.81))
