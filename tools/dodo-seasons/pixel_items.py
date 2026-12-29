"""Blender 4.3.2, background mode. Build a flat, unfiltered 4 x 5 pixel atlas.
Each icon occupies a 20 px cell. Coordinates are local, measured from top left.
"""
import bpy
from pathlib import Path
bpy.ops.wm.read_factory_settings(use_empty=True)
out=Path(__file__).resolve().parents[2]/'public/game/seasons'
out.mkdir(exist_ok=True,parents=True)
palette=dict(k='3a2334',w='fff7db',s='eab77f',r='e84342',d='a42a43',p='ff93a2',
             o='fc812c',y='ffd349',b='4aafe2',u='3566a5',i='b4f3ff',n='79412f',
             t='bd7035',g='6bc051',h='23694f',l='ace85d',v='9a66cd',a='644698')
def channel(v):
    x=v/255
    return x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4
def rgba(hexcode):
    return [channel(v) for v in bytes.fromhex(hexcode)]+[1.]
colors={name:rgba(val) for name,val in palette.items()}
image=bpy.data.images.new('DoDo 2D items',80,100,alpha=True,float_buffer=True)
pixels=[0.]*(80*100*4)
def box(x,y,w,h,col):
    for i in range(x,x+w):
        for j in range(y,y+h):grid[i,j]=col
def stamp(x,y,rows):
    for j,row in enumerate(rows.split('/')):
        for i,char in enumerate(row):
            if char!='.':grid[i+x,j+y]=char
def dot(x,y,r,col):
    for i in range(-r,r+1):
        for j in range(-r,r+1):
            if i*i+j*j<=r*r+r//2:grid[x+i,y+j]=col
def leaves(x,y):stamp(x,y,'llg....ggl/.glg..ggg./..hggggh../....h.....')
def patch(k):
    # 0 coffee, 1 tea, 2 milk, 3 ice
    if k==0:
        for x,y in [(7,9),(12,12)]:
            stamp(x-4,y-5,'...ttnn../..tssnnn./.tsnknnn./.ttnknnn./ttnnnknn./tnnnnknn./tnnnknnn./nnnknnn../.nknnn.../..nnn....')
    if k==1:
        stamp(2,3,'...........ggll/..gg.....gglllg/..llgg..glglglg/..gllgg.gggghgg/..ggllghggghgg./..gghlgghhhgg../...ghhhghhgg.../....hhghggg..../......hhgg...../.....hgg..gggg./....hggggggllg./....hhgggllll../...hh.hhhhgg.../..hh...........')
    if k==2:
        box(7,3,6,5,'w');box(6,2,8,2,'r');box(6,4,8,1,'d')
        box(5,7,10,10,'w');box(6,6,8,12,'w');box(12,7,2,10,'i')
        box(5,10,10,5,'b');stamp(8,10,'..w./.www/.www/..i.')
    if k==3:
        for x,y in [(2,9),(10,9),(6,3)]:
            stamp(x,y,'.wwwww./wwiiiii/wibbbbi/wiibbbi/wbbbbbi/ibbbbbu/.uuuuu.')
    # 4 apple, 5 bread, 6 egg, 7 carrot
    if k==4:
        dot(7,10,5,'r');dot(12,10,5,'d');dot(11,10,5,'r')
        box(6,13,8,4,'d');box(6,13,7,3,'r');box(5,8,2,3,'p');box(6,7,2,2,'w')
        stamp(9,2,'t..gggl/ntgggl./.nggh../.n.....')
    if k==5:
        box(4,9,12,8,'n');box(4,7,11,9,'o');box(5,7,9,8,'w')
        for x in [6,10,14]:dot(x,8,3,'o');dot(x-1,7,2,'y')
        box(8,11,2,1,'s');box(11,13,1,1,'s')
    if k==6:
        dot(10,11,6,'s');dot(9,11,6,'w');dot(10,7,4,'w');dot(9,12,3,'o');dot(9,11,3,'y');box(7,10,2,1,'w')
    if k==7:
        leaves(5,2)
        for i in range(6):box(5+i//1,6+i*2,11-2*i,2,'o')
        box(6,7,3,2,'y');box(8,10,2,1,'y');box(12,11,3,1,'t');box(9,14,2,1,'t')
    if 8<=k<12:
        col,shade=[('p','d'),('b','u'),('y','o'),('v','a')][k-8]
        stamp(2,3,'...XX......XX.../..XXXDwwwwDXXX../.XXXXXDDDDXXXXX./XXXXwXXXXXXXXXXX/XXwwXXXXXXXXXXXX/DXXXDXXXXXXXDXXD/.DDDXXXXXXXXDDD./....XXXXwwXX..../....XXXXwwXX..../....XXXXXXXX..../....XXXXXXXD..../....XXXXXXXD..../....XXXXXXXD..../....DDDDDDDD....'.replace('X',col).replace('D',shade))
    if 12<=k<16:
        col,shade=[('b','u'),('o','r'),('g','h'),('p','v')][k-12]
        stamp(2,4,'.....XXX......../....DXXXX.....XX/...XXXXXXX...XXD./..XwwXwwXXX.XXD./.XXwkXwXXXXXDD../XXXwkXwXXXXXXX../.XXwwXXXXXXXDD../..wwwwwDDXX.XXD./...wwwwwww...XXD/.....DDXX.....XX/.......DD.......'.replace('X',col).replace('D',shade))
    if k==16:
        box(5,6,10,8,'d');box(4,7,12,5,'r');box(7,5,6,10,'r');box(8,6,2,7,'p');box(6,4,8,2,'y');box(6,14,8,1,'y');box(9,15,2,3,'o');box(9,2,2,2,'n')
    if k==17:
        box(9,7,2,7,'h');leaves(5,8)
        for x,y in [(7,6),(10,3),(13,6),(10,8)]:dot(x,y,2,'r')
        dot(10,6,2,'y');box(5,12,10,2,'s');box(6,14,8,4,'t');box(6,14,2,3,'o')
    if k==18:
        box(4,4,12,10,'h');box(5,3,10,8,'g');box(6,4,8,4,'l')
        box(4,11,12,4,'h');box(5,10,10,3,'l')
        for x in [2,15]:box(x,8,3,6,'g');box(x,8,3,1,'l');box(x+1,14,2,3,'n')
    if k==19:
        for x in [5,14]:dot(x,13,3,'k');dot(x,13,2,'w');dot(x,13,1,'b')
        stamp(4,4,'.........kk../.kk.......k../...r.....r.../...rrrrrrr.../..r.r..r.r.../..r..rr..r.../.r...r....r../.rrrrr....r..')
for idx in range(20):
    grid={}
    patch(idx)
    for x,y in list(grid):
        for u,v in [(x-1,y),(x+1,y),(x,y-1),(x,y+1)]:grid.setdefault((u,v),'k')
    for (x,y),color in grid.items():
        assert 0<=x<20 and 0<=y<20
        offset=4*((99-(idx//4*20+y))*80+idx%4*20+x)
        pixels[offset:offset+4]=colors[color]
image.pixels.foreach_set(pixels)
image.update()
image.filepath_raw=str(out/'items.png')
image.file_format='PNG'
image.save()
print('Saved 20 pixel items to',image.filepath_raw)
