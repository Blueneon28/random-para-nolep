"""Original L01 print art. Run with skia-python, Noto fonts and avifenc."""
import math
import random
import subprocess
import tempfile
from pathlib import Path
import skia

OUT = Path(__file__).resolve().parents[1] / 'src/assets/library'
OUT.mkdir(exist_ok=True)
FONTS = [skia.Typeface.MakeFromFile('/usr/share/fonts/noto/'+name+'.ttf')
         for name in ('NotoSans-Black','NotoSerif-Bold','NotoSansMono-Bold')]
assert all(FONTS)
rng = random.Random(17)
rand = rng.randrange
pick = rng.choice

def begin(w,h,scale=1):
    global surface,g,aa
    surface=skia.Surface(w*scale,h*scale)
    g=surface.getCanvas()
    g.clear(0)
    g.scale(scale,scale)
    aa=scale>1

def save(name):
    with tempfile.TemporaryDirectory() as tmp:
        source=Path(tmp)/'print.png'
        surface.makeImageSnapshot().save(str(source))
        subprocess.run(['avifenc','-q','84','-s','6','-y','444',str(source),str(OUT/(name+'.avif'))],
                       check=True,stdout=subprocess.DEVNULL)

def color(c):
    return int(('ff' if len(c)==6 else '')+c,16)

def paint(c,stroke=0):
    p=skia.Paint(Color=color(c),AntiAlias=aa)
    if stroke:
        p.setStyle(skia.Paint.kStroke_Style)
        p.setStrokeWidth(stroke)
    return p

def box(x,y,w,h,c):
    g.drawRect(skia.Rect.MakeXYWH(x,y,w,h),paint(c))

def oval(x,y,w,h,c,s=0):
    g.drawOval(skia.Rect.MakeXYWH(x-w,y-h,w*2,h*2),paint(c,s))

def line(x,y,u,v,c,s=1):
    g.drawLine(x,y,u,v,paint(c,s))

def poly(c,*points):
    path=skia.Path()
    path.addPoly(points,True)
    g.drawPath(path,paint(c))

def word(text,x,y,w,size,c,font=0):
    f=skia.Font(FONTS[font],size)
    f.setScaleX(w/f.measureText(text))
    g.drawString(text,x,y,f,paint(c))

def star(x,y,r,c):
    poly(c,(x-r,y),(x-r/5,y-r/5),(x,y-r*1.45),(x+r/5,y-r/5),
         (x+r,y),(x+r/5,y+r/5),(x,y+r*1.45),(x-r/5,y+r/5))

def glow(x,y,r,c):
    p=skia.Paint()
    p.setShader(skia.GradientShader.MakeRadial((x,y),r,[color(c),color('00'+c[-6:])]))
    g.drawCircle(x,y,r,p)

def cat(awake):
    ink='251d43'
    # ears, cheeks, whiskers and paws in local coordinates
    for x in (-1,1):
        poly(ink,(x*17,-6),(x*16,-22),(x*4,-12))
        poly('fff1cf',(x*15,-4),(x*15,-19),(x*4,-10))
        poly('ef8886',(x*13,-6),(x*13,-16),(x*6,-10))
    oval(0,0,18,13,ink)
    oval(0,0,17,12,'fff1cf')
    oval(0,5,16,6,'fff9ec')
    for x in (-1,1):
        oval(11*x,4,3,1.5,'ffab96')
        if awake:
            oval(x*7,0,3,5,ink)
            oval(x*7-1,-2,1,1,'ffffff')
        else:
            line(4*x,0,7*x,2,ink,1.5)
            line(7*x,2,10*x,0,ink,1.5)
        for y in (3,6):
            line(x*14,y,x*21,y+(y-4),ink)
    poly('b45362',(-2,3),(2,3),(0,5))
    for x in (-2,2):
        oval(x,5,2,1.5,ink,0.8)
        box(x-2.5,3.6,5,1.5,'fff9ec')

paper='fff3d1'
gold='ffcb62'
navy='131432'
cyan='59ffe0'

def cover(i):
    begin(240,360,2)
    base=['1038aa','2d174e','ffb521','075243','ec542f','121c42'][i]
    box(0,0,240,360,base)
    ink=navy if i in (2,4) else paper
    word('RPN',16,22,30,13,ink)
    word(['ILMU','ILMU','KOMIK','KOMIK','NOVEL','NOVEL'][i]+'   /   0'+str(i+1),151,22,73,10,ink,2)
    line(15,29,225,29,ink)
    if i==0:
        word('Bagaimana',15,66,158,32,paper)
        word('Internet',12,119,214,64,cyan)
        word('Bekerja?',15,155,144,36,paper)
        g.save()
        g.translate(119,262)
        g.rotate(-22)
        oval(0,0,81,81,navy)
        for j in range(1,7):
            oval(0,0,j*13.5,81,cyan,1)
        for j in range(-4,5):
            y=17*j
            oval(0,y,math.sqrt(81**2-y**2),12-abs(j)*2,cyan,1)
        oval(0,0,120,31,paper,2)
        for x,y in ((-97,18),(80,-23),(40,29),(-65,-26)):
            oval(x,y,7,7,'ff6036')
            oval(x,y,3,3,paper)
        g.restore()
        star(197,151,14,paper)
        star(24,206,6,cyan)
    elif i==1:
        for _ in range(160):
            box(rand(240),rand(153,360),1,1,paper)
        for j in range(6):
            oval(50,366,99+j*26,99+j*26,'996da8',0.7)
        oval(50,366,110,110,'ba5e93')
        oval(50,370,110,110,'824981')
        oval(50,393,109,110,'592e6a')
        oval(155,210,44,44,'ecb8a8')
        oval(163,205,39,39,paper)
        for x,y,r in [(140,196,7),(158,188,3),(174,220,11),(149,232,5)]:
            oval(x,y,r,r,'eed6ac')
        star(50,203,11,gold)
        star(195,304,16,gold)
        word('Mengapa',17,64,144,27,paper,1)
        word('Bulan',12,119,201,67,gold,1)
        word('Tidak Jatuh?',17,149,203,28,paper,1)
    elif i==2:
        for j in range(18):
            a=j*math.pi/9
            poly('ff802e',(120,228),*((120+207*math.sin(t),228+185*math.cos(t)) for t in [a,a+.15]))
        box(0,0,240,32,base)
        word('RPN',16,22,30,13,ink)
        word('KOMIK   /   03',151,22,73,10,ink,2)
        line(15,29,225,29,ink)
        g.save()
        g.rotate(-7,120,93)
        word('MOCI',20,111,205,90,navy)
        word('MOCI',16,105,205,90,paper)
        word('di Dunia Digital',22,138,194,23,navy)
        g.restore()
        g.save()
        g.translate(121,241)
        g.scale(4,4)
        cat(True)
        for x in [-19,16]:
            box(x,-5,4,11,navy)
            box(x+1,-4,2,8,cyan)
        g.restore()
        poly(navy,(49,274),(191,274),(181,338),(60,338))
        word('>_',99,314,40,27,cyan,2)
        box(39,336,162,6,navy)
    elif i==3:
        for j in range(0,241,12):
            line(j,131,j,359,'226858')
        for j in range(138,360,12):
            line(0,j,240,j,'226858')
        word('DETEKTIF',15,72,210,46,gold)
        word('ALGORITMA',15,117,210,47,paper)
        line(138,258,221,349,navy,30)
        line(139,255,221,346,'c25433',16)
        oval(98,214,77,77,navy)
        oval(98,214,71,71,gold)
        oval(98,214,62,62,'95edb8')
        oval(96,217,38,36,navy)
        poly(navy,(60,208),(61,173),(83,190),(108,191),(134,173),(130,210))
        for x in [82,111]:
            oval(x,217,8,9,gold)
            oval(x,217,2,8,navy)
        for a in [0,1]:
            word('01 10 0110',11,321+19*a,124,12,cyan,2)
        star(152,161,14,paper)
    elif i==4:
        oval(151,224,71,71,'ffcb73')
        for j in range(12):
            box(0,206+j*8,240,j*.6,base)
        for depth,col in enumerate(['962d45','50203c',navy]):
            for x in range(-5,245,13):
                y=rand(222,282)+depth*31
                box(x,y,14,158,col)
                for k in range(7):
                    box(x+rand(1,11),y+rand(4,65),2,3,paper)
        for x in (56,114):
            line(86,166,x,346,navy,4)
        for j in range(7):
            line(86-j*4,166+j*24,86+(j+1)*4,190+j*24,navy,2)
            line(86+j*4,166+j*24,86-(j+1)*4,190+j*24,navy,2)
        oval(86,166,5,5,paper)
        word('KOTA',14,84,99,62,navy)
        word('TANPA',118,84,107,62,navy)
        word('SINYAL',13,141,212,62,paper)
    else:
        for j in range(5):
            x=23+j*13
            oval(120,223,120-x,120-x,gold,1)
            box(x,223,2,117,gold)
            box(238-x,223,2,117,gold)
        for j in range(8):
            box(83-j*9,285+j*9,74+j*18,2,gold)
        glow(120,240,90,'aaed8731')
        star(120,207,15,gold)
        for j in range(14):
            star(rand(89,150),rand(225,253),rand(1,4),paper)
        for x in [-1,1]:
            poly(paper,(120,257),(120+30*x,248),(120+30*x,265),(120,273))
            line(120,257,120,274,navy,1)
        word('Perpustakaan',12,69,215,32,paper,1)
        word('Terakhir',19,115,202,48,gold,1)
    # Speckled two-colour print stock
    for _ in range(4300):
        box(rand(240),rand(360),1,1,pick(['19ffffff','19000000']))
    save(str(i))

for number in range(6):
    cover(number)

# The view through the window. Pixel coordinates match all three room planes.
begin(480,140)
box(0,0,480,140,'141744')
for y in range(0,112,4):
    box(185,y,248,4,'%02x%02x%02x'%(30+y,27+y//4,90+y))
for _ in range(140):
    box(rand(195,403),rand(0,75),1,1,pick(['b8c6ff','6674d1',paper]))
glow(327,25,29,'77ffd18d')
oval(327,25,11,11,paper)
oval(323,21,10,10,'352379')
for x,y in [(295,19),(358,14),(265,38),(336,40)]:
    star(x,y,2,paper)
for depth,c in enumerate(['46318b','22235d','15183a']):
    for x in range(203,410,10+depth*3):
        y=rand(43,85)+depth*12
        w=rand(9,18)
        box(x,y,w,100,c)
        box(x+2,y-3,w-5,4,c)
        line(x+3,y,x+3,y-rand(3,14),c)
        box(x,y,1,40,'8452ae')
        for u in range(x+2,x+w-2,3):
            for v in range(y+3,118,4):
                if rand(3):
                    box(u,v,1,2,pick(['7955bb','ff99ac','517bd6','9c97ed',cyan]))
save('kota')

begin(480,140)
dark='130f27'
def shelf(x,w):
    box(x,0,w,140,dark)
    for y in (2,39,76,113):
        box(x,y,w,5,'371e36')
        box(x,y,w,1,'ba624a')
        u=x+2
        while u<x+w-4:
            b=min(rand(4,10),x+w-u-1)
            h=rand(20,33)
            tone=pick(['662e40','1e3658','492c51','752f3a','3e3b72','2c4a50','874037'])
            box(u,y-h,b,h,tone)
            box(u,y-h,1,h,'34ffb354')
            box(u+b-1,y-h,1,h,'6007071f')
            box(u+1,y-h+3,b-2,1,'9ede9253')
            box(u+1,y-4,b-2,1,'9ede9253')
            box(u+2,y-h+6,b-4,rand(2,9),'64ff997d')
            u+=b
        box(x,y+6,w,13,'5505061f')
    for u in (x,x+w-4):
        box(u,0,4,140,'49253a')
        box(u,0,1,140,'a35a40')
for i in range(4):
    shelf(i*58,58)
shelf(390,58)
shelf(448,58)
for x in (232,278,350,385):
    box(x,0,5,122,dark)
    box(x,0,1,122,'815176')
    box(x+4,0,1,122,'603c63')
box(232,48,156,4,dark)
box(232,48,156,1,'8b547d')
box(225,107,173,8,'441e3b')
box(225,107,173,1,'cd7773')
for i in range(188):
    box(i,0,1,140,'%02x080921'%min(242,236-int((i/185)**6*110)))
box(188,0,42,140,'55080921')
# Trailing plants, brass fairy lights
for x in (216,229,241,379,392,411,458):
    u=x
    for y in range(0,rand(16,66),4):
        u+=rand(-2,3)
        line(u,y,u,y+6,'213b35',2)
        sign=pick([-1,1])
        poly('275043',(u,y),(u+sign*5,y+1),(u+sign*6,y+6),(u,y+4))
        line(u,y,u+sign*4,y+3,'51805b')
for x in range(185,432):
    y=round(5+10*math.sin((x-182)*.033))
    box(x,y,1,1,dark)
    if x%17==0:
        glow(x,y+3,9,'aaff8b22')
        box(x-1,y+1,2,3,gold)
        box(x-1,y+2,1,2,paper)
save('rak')

begin(480,140)
poly('6e3038',(201,111),(480,111),(480,140),(133,140))
for i in range(140):
    x=rand(150,480)
    y=rand(112,140)
    if x>203-2*(y-111):
        box(x,y,rand(4,36),1,pick(['44213a','96433b','cf6740','542036']))
box(202,111,278,1,'eca058')
box(134,137,346,3,dark)
# Reading lamp
glow(367,83,79,'aaff8121')
poly('43ffae36',(352,50),(383,50),(414,123),(309,123))
oval(376,121,20,4,dark)
oval(376,119,19,4,'a8532b')
oval(376,118,16,2,gold)
box(374,48,5,69,'6f2821')
box(374,48,2,69,'ffc04f')
box(378,48,1,69,'f28b24')
oval(368,32,3,4,gold)
poly('ac4721',(354,34),(381,34),(392,60),(342,60))
poly('ff9e26',(357,35),(376,35),(384,60),(344,60))
poly('ffd454',(361,35),(366,35),(362,60),(351,60))
box(352,33,30,2,'f5a036')
box(341,59,52,3,'863121')
box(343,60,48,2,gold)
oval(367,62,8,4,paper)
glow(366,63,37,'baffc038')
# Stack of books and cup
for x,y,w,c in [(265,114,83,'281d49'),(272,104,79,'a43838'),(420,107,55,'672245'),(425,96,57,'25274a'),(415,86,60,'96432c')]:
    box(x,y,w,11,dark)
    box(x,y,w,9,c)
    box(x,y,w,1,'e69859')
    box(x+5,y+2,w-6,6,'cb8557')
    box(x+6,y+3,w-7,2,'f6c47d')
    box(x+15,y+2,4,12,'c32d37')
oval(241,120,16,3,dark)
oval(230,109,6,6,'c07962',3)
box(231,99,21,17,'ac6862')
box(234,100,18,17,'e5a376')
box(240,100,12,16,'ffcf93')
box(233,116,17,3,'b97361')
box(231,99,21,2,paper)
box(233,99,17,1,'68292c')
star(242,109,4,'913d2a')
for _ in range(35):
    x,y=rand(254,439),rand(48,122)
    glow(x,y,3,'aaff851c')
    box(x,y,1,1,gold)
save('meja')

begin(88,52)
oval(52,30,32,20,'241533')
oval(52,30,30,19,'e0ac99')
oval(55,26,26,15,'ffe1ad')
oval(55,22,22,10,'fff3cc')
oval(54,42,26,6,'c99791')
oval(56,40,25,6,'ffdfb2')
g.save()
g.translate(24,32)
cat(False)
g.restore()
for x in [15,33]:
    oval(x,44,7,4,'c38e88')
    oval(x,43,7,3,'fff3cf')
save('moci')
