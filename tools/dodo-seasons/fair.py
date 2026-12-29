"""Draw a 4 x 3 sheet of transparent 20px sprites with Blender's image API."""
from pathlib import Path
import bpy

bpy.ops.wm.read_factory_settings(use_empty=True)
out = Path(__file__).resolve().parents[2] / 'public/game/seasons'
out.mkdir(parents=True, exist_ok=True)
palette = dict(k='472b3d', w='fff9de', y='ffd04a', o='ea7529', r='c53342', p='ff8bae',
               b='49b7e8', u='3563ad', v='ac75da', g='8bc642', h='1f775a', n='925535',
               i='bff4ff', t='e8a454', a='6c4497', d='92325b')
def linear(x):
    x /= 255
    return x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4

colors = {k:[linear(x) for x in bytes.fromhex(v)]+[1.] for k,v in palette.items()}
sheet = bpy.data.images.new('DoDo seasonal fairs', 80, 60, alpha=True, float_buffer=True)
pixels = [0.] * (80*60*4)
def box(x,y,w,h,c):
    for xx in range(x,x+w):
        for yy in range(y,y+h):
            grid[xx,yy]=c
def disc(x,y,r,c):
    for dx in range(-r,r+1):
        for dy in range(-r,r+1):
            if dx*dx+dy*dy <= r*r+r//2:
                grid[x+dx,y+dy]=c
def bloom(x,y,r,col,shade):
    for dx,dy in [(0,-r),(r,0),(0,r),(-r,0)]:
        disc(x+dx,y+dy,r,shade)
        disc(x+dx,y+dy-1,r-1,col)
    disc(x,y,r-1,'o')
    disc(x,y-1,r-1,'y')
    grid[x-1,y-2]='w'
def draw(n):
    if n==0:
        bloom(10,10,4,'p','d')
    elif n==1:  # koi windsock
        for i in range(5):
            box(2+i,5+i,2,1,'r')
            box(2+i,14-i,2,1,'r')
        disc(11,10,5,'o')
        box(8,6,6,2,'y')
        box(9,10,7,3,'w')
        box(12,7,4,6,'r')
        box(13,7,3,3,'w')
        box(14,8,2,2,'k')
        box(9,12,3,3,'o')
    elif n==2:  # harvest moon
        disc(10,10,8,'o')
        disc(10,9,7,'y')
        disc(9,8,5,'w')
        for x,y in [(4,14),(8,13),(13,15)]:
            disc(x,y,2,'t')
            box(x-1,y-1,4,2,'w')
    elif n==3:
        box(3,12,14,5,'n')
        box(3,13,14,2,'t')
        for x in [4,13]:box(x,13,3,3,'y')
        disc(10,10,5,'r')
        box(8,4,5,7,'o')
        box(10,2,2,5,'r')
        box(6,7,2,4,'o')
        disc(10,11,3,'y')
        box(9,8,2,5,'w')
    elif n==4:
        box(3,12,14,4,'n')
        for x in [4,9,13]:
            box(x,14,2,3,'t')
            bloom(x+1,9-(x==9)*3,2,'p','d')
        box(4,12,12,1,'g')
    elif n==5:  # watermelon
        for r,c in [(8,'h'),(7,'g'),(6,'w'),(5,'r')]:
            disc(10,8,r,c)
        for pt in list(grid):
            if pt[1]<8:del grid[pt]
        for x,y in [(7,10),(12,10),(10,12)]:grid[x,y]='k'
    elif n==6:
        box(9,2,2,16,'n')
        disc(10,9,6,'r')
        box(6,5,8,8,'o')
        box(7,6,2,6,'y')
        box(10,5,1,8,'r')
        for y in [3,14]:box(6,y,8,2,'y')
    elif n==7:
        disc(10,13,5,'i')
        disc(10,7,4,'w')
        box(6,10,9,2,'r')
        box(5,3,10,2,'b')
        box(7,1,6,2,'u')
        for x in [8,12]:grid[x,6]='k'
        box(9,8,3,1,'o')
        for y in [13,15]:grid[10,y]='u'
    else:
        box(9,9,2,9,'h')
        box(5,13,4,2,'g')
        box(11,14,4,2,'g')
        bloom(10,8,3,*[('p','d'),('b','u'),('y','o'),('v','a')][n-8])

for n in range(12):
    grid={}
    draw(n)
    for x,y in list(grid):
        for dx,dy in [(-1,0),(1,0),(0,-1),(0,1)]:
            grid.setdefault((x+dx,y+dy),'k')
    for (x,y),c in grid.items():
        assert 0<=x<20 and 0<=y<20, (n,x,y)
        offset=4*((59-(n//4*20+y))*80+n%4*20+x)
        pixels[offset:offset+4]=colors[c]
sheet.pixels.foreach_set(pixels)
sheet.update()
sheet.filepath_raw=str(out/'fair.png')
sheet.file_format='PNG'
sheet.save()
print('Saved',sheet.filepath_raw)
