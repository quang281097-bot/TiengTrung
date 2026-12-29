"""Blender background script. Three native-size 120 x 144 house sprites, RGBA."""
from pathlib import Path
from math import cos, sin, pi, sqrt
import bpy

bpy.ops.wm.read_factory_settings(use_empty=True)
out = Path(__file__).resolve().parents[2] / "public/game/seasons"
out.mkdir(parents=True, exist_ok=True)
W, H = 120, 144
image = bpy.data.images.new("DoDo house furnishings", 3*W, H, alpha=True, float_buffer=True)
pixels = [0.] * (3*W*H*4)
ink, dark, wood, honey, gold, ivory = "432124", "733622", "ac5223", "e38a37", "ffc95b", "fff3ad"
colors = {}
def linear(v):
    x = v / 255.
    return x / 12.92 if x <= .04045 else ((x+.055)/1.055)**2.4

def pixel(x, y, color):
    x, y = round(x), round(y)
    assert 0 <= x < W and 0 <= y < H, (slot,x,y)
    if color not in colors:
        raw = bytes.fromhex(color)
        colors[color] = [linear(v) for v in raw[:3]] + [raw[3]/255 if len(raw)>3 else 1.]
    pos = 4*((H-1-y)*3*W+slot*W+x)
    pixels[pos:pos+4] = colors[color]

def box(x, y, w, h, c):
    for j in range(y,y+h):
        for i in range(x,x+w):
            pixel(i,j,c)

def oval(x,y,rx,ry,c):
    for dy in range(-ry,ry+1):
        half = round(rx*sqrt(max(0,1-(dy/(ry+.25))**2)))
        for dx in range(-half,half+1):
            pixel(x+dx,y+dy,c)

def line(x,y,u,v,c,r=0):
    n=max(1,abs(u-x),abs(v-y))
    for i in range(n+1):
        a,b=round(x+(u-x)*i/n),round(y+(v-y)*i/n)
        box(a-r,b-r,1+2*r,1+2*r,c)

def panel(x,y,w,h,r,c):
    box(x+r,y,w-2*r,h,c)
    box(x,y+r,w,h-2*r,c)
    for a in (x+r,x+w-1-r):
        for b in (y+r,y+h-1-r):
            oval(a,b,r,r,c)

def flower(x,y,r,shade,base,light):
    for n in range(5):
        t=n*2*pi/5-pi/2
        u,v=x+round(r*cos(t)),y+round(r*sin(t))
        oval(u,v,r,r,shade)
        oval(u,v-1,r-1,r-1,base)
        oval(u-1,v-2,max(1,r//2),max(1,r//3),light)
    oval(x,y,r-1,r-1,honey)
    oval(x,y-1,max(1,r-2),max(1,r-2),gold)
    pixel(x-1,y-2,ivory)

def brass(y):
    panel(45,y,31,8,2,ink)
    box(47,y+1,27,5,wood)
    box(48,y+1,25,3,gold)
    box(51,y+1,7,2,ivory)
    for x in range(48,74,5):
        box(x,y+4,2,2,honey)

# Red silk lantern with a double cord, folded ribs and a knotted tassel.
slot=0
box(58,0,5,29,ink)
box(59,0,2,29,honey)
line(9,18,31,3,ink,2)
line(9,16,31,2,wood,1)
panel(4,0,65,7,2,ink)
box(6,1,60,4,wood)
box(7,1,57,1,honey)
box(6,3,10,2,gold)
box(61,2,5,3,gold)
for y in [11,18]:
    oval(60,y,4,4,ink)
    oval(60,y,3,3,"bd3621")
    oval(59,y-1,2,1,gold)
for rx,ry,c in [(25,29,ink),(23,27,"9f2030"),(21,26,"cf3022"),(18,26,"922331"),
                (16,26,"f45822"),(10,26,"ad2922"),(8,26,"ff812c")]:
    oval(60,54,rx,ry,c)
for dx in [-20,-13,-4,4,13,20]:
    line(60+dx,46,60+dx,57,"ffba4a")
for i in range(11):
    line(60-10+i,54+i,60+i,44+i,"93201c")
for dy in range(-9,10):
    d=9-abs(dy)
    box(60-d,54+dy,2*d+1,1,gold)
for dy in range(-7,8):
    d=7-abs(dy)
    box(60-d,54+dy,2*d+1,1,"bc3120")
flower(60,54,3,honey,gold,ivory)
brass(22)
brass(78)
box(59,86,3,9,ink)
oval(60,91,4,5,ink)
oval(60,90,3,3,gold)
for x in range(54,67,2):
    line(60,94,x,111-abs(60-x)//2,"7b2320",1)
    line(60,94,x,109-abs(60-x)//2,"ee4421")
box(56,97,9,2,gold)

# Cobalt porcelain and coral camellias.
slot=1
oval(60,133,34,6,"4e241c44")
oval(60,132,25,4,"40232277")
for x,y in [(34,64),(71,44),(88,70),(44,46),(54,56),(69,75)]:
    line(60,107,x,y,"503416",2)
    line(60,107,x,y,"959832")
for dx,dy,rx,ry,c in [(0,113,21,22,ink),(0,113,19,20,"486487"),(-1,111,18,19,"91abb8"),(-3,109,15,18,"e4e5c9"),(-7,108,9,14,"fff4d4")]:
    oval(60+dx,dy,rx,ry,c)
for x in [47,55,63,71]:
    line(x,114,x+3,119,"416b95")
    line(x+3,119,x+7,114,"416b95")
    oval(x+3,113,2,2,"254c79")
for y in [124,127]:
    line(47,y,73,y,"406495")
panel(46,129,29,5,2,"2e4358")
box(48,130,23,2,"90abc2")
panel(37,91,47,11,4,ink)
box(39,94,43,5,"456895")
box(41,95,37,2,"c6d8d0")
oval(60,93,20,4,dark)
# Offset rows of leaves keep all the edges drawn on the pixel grid.
for x,y,side in [(49,58,-1),(54,74,-1),(70,72,1),(68,50,1),(47,79,-1),
                 (54,89,-1),(63,88,1),(72,89,1),(52,69,1),(68,61,1),(42,68,-1),(76,82,1)]:
    for i in range(19):
        width=round(6*sin(pi*i/18))
        u,v=x+side*i,y-i//2
        box(u,v-width-1,1,2*width+3,"29391c")
        box(u,v-width,1,width+1,"799834")
        box(u,v,1,width+1,"356034")
        pixel(u,v-1,"bdc452")
for x,y,r in [(37,61,5),(69,44,6),(86,68,5),(48,44,4),(56,62,7),(72,77,5),(43,82,5)]:
    flower(x,y,r,"8c3031","e5473c","ff9781")

# Jade armchair, wood frame, stitched cushions and a small brocade pillow.
slot=2
oval(60,130,55,10,"40190d42")
oval(60,126,49,8,"38131070")
for x in [13,91]:
    panel(x,111,15,25,3,ink)
    box(x+2,114,10,19,dark)
    box(x+3,116,5,15,wood)
    box(x+4,122,3,8,honey)
    box(x+2,130,10,2,gold)
for i,c in enumerate([ink,ink,dark,wood,honey,gold,wood,ink]):
    panel(12+i,6+i,96-2*i,97-2*i,19-i,c)
for i,c in enumerate(["244338","346750","629467","94b579","aec780"]):
    panel(20+i,14+i,80-2*i,70-2*i,13-i,c)
panel(26,21,68,58,9,"70a16c")
box(34,22,49,2,"91b56d")
for y in [34,57]:
    for x in [37,60,83]:
        line(x-4,y-4,x+4,y+4,"57865e")
        line(x+4,y-4,x-4,y+4,"57865e")
        oval(x,y,3,3,"39624a")
        oval(x,y-1,2,2,"b1bc6b")
        pixel(x-1,y-2,ivory)
panel(13,92,94,33,8,ink)
panel(15,94,90,28,6,dark)
panel(17,98,86,20,5,wood)
box(21,114,78,2,honey)
panel(15,68,90,44,10,"203d31")
panel(17,70,86,39,9,"3a7457")
panel(18,73,84,31,8,"87af73")
panel(21,74,78,22,7,"a8bf77")
box(23,98,74,2,"c2d88b")
box(24,103,72,2,"608d5c")
for x in [5,91]:
    for i,c in enumerate([ink,ink,dark,wood,honey]):
        panel(x+i,56+i,24-2*i,62-2*i,9-i,c)
    panel(x+4,60,16,36,6,"345842")
    panel(x+5,61,14,32,5,"679867")
    panel(x+7,62,9,29,4,"9fbe79")
    box(x+8,66,2,20,"d2dd90")
    oval(x+12,105,8,8,dark)
    oval(x+12,105,6,6,honey)
    oval(x+12,105,4,4,wood)
    oval(x+11,104,2,2,gold)
panel(38,51,43,36,6,"345737")
for i,c in enumerate([dark,"c75b21",gold,honey,"f6aa38"]):
    panel(39+i,48+i,41-2*i,36-2*i,7-i,c)
box(45,52,27,2,ivory)
flower(60,66,6,"b94d24",gold,ivory)
image.pixels.foreach_set(pixels)
image.update()
image.filepath_raw=str(out/"furnishings.png")
image.file_format="PNG"
image.save()
print("Saved",image.filepath_raw)
