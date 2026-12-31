from lib2 import *
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..')+'/src/art/table/';tot=0
# the straight-on stones stand behind the screen, in its shade: lift them a little
from PIL import ImageEnhance as IE
def lift(f):
    im=Image.open(f'out/{f}.png').convert('RGBA');r=IE.Color(IE.Brightness(im.convert('RGB')).enhance(1.16)).enhance(1.2);r.putalpha(im.getchannel('A'));r.save(f'out/{f}_lit.png');return f+'_lit'
W='you yunxi chilian fengzhi xuanji lengshuang fengling yemo huaqing xinglan chiyue'.split()
def f(a,b,size,**k):
    global tot;n=finish(f'out/{a}.png',D+b+'.webp',size,**k);tot+=n;return n
for w in W:
    for k,s in (('man',160),('king',160),('face',148)):f(lift(f'{k}_{w}') if k=='face' else f'{k}_{w}',f'{k}_{w}',s,crop=True,q=86)
# companions with stones of their own: men and faces, and crowned ones for those who play draughts
FOUR='waner luchen huaqian xiuyin qinshuang yanming'.split();DRAUGHTS='shenlian ruoxi hanfeng baizhan duguxue tieshan moqing'.split()
for w in FOUR+DRAUGHTS:
    for k,s in (('man',160),('face',148))+((('king',160),) if w in DRAUGHTS else ()):f(lift(f'{k}_{w}') if k=='face' else f'{k}_{w}',f'{k}_{w}',s,crop=True,q=86)
print('discs',tot)
for s in (1,2):
    for k in 'K G S B R P E J pS pB pR pP'.split():f(f'k{s}_{k}',f'koma{s}_{k}',190,crop=True,q=84)
print('koma',tot)
f('qin','qin',940,ink=0,q=80)  # the guqin of the duet (qin.py)
f('four','four',940,ink=.6,q=82);f('draughts','draughts',940,ink=0,q=82);f('shogi3','shogi_little',760,ink=0,q=82);f('shogi5','shogi_court',900,ink=0,q=82);print('boards',tot)
f('table','table',620,ink=0,q=78,sharp=0);f('edge','edge',400,ink=0,q=86);f('frame','frame',660,ink=0,q=82);f('floor','floor',900,ink=0,q=82);print('table',tot)
f('pagoda','pagoda',252,ow=1.6,q=84);f('lanterns','lanterns',200,ow=1.4,q=84)
f('vase','vase',620,ow=1.3,q=86)
# the front of the neck and ears, to stand before the arrows in it
v=Image.open(D+'vase.webp').convert('RGBA');w,h=v.size;u=h/44;a=np.asarray(v).copy();yy,xx=np.mgrid[0:h,0:w];cy=(1-.9151)*h
keep=np.zeros((h,w),bool)
for cx,rx,ry in ((w/2,5.55*u,1.55*u),(w/2-10.7*u,2.65*u,.75*u),(w/2+10.7*u,2.65*u,.75*u)):
    t=np.clip(1-((xx-cx)/rx)**2,0,None)**.5;keep|=(np.abs(xx-cx)<rx+.5*u)&(yy>cy+ry*t-1)&(yy<cy+12.5*u)
a[...,3]=a[...,3]*keep;Image.fromarray(a[:int(cy+12.5*u)]).save(D+'vase_front.webp',quality=86,method=6)
# tiles: made square to the eye, the sides kept to the right and below
for n in ('tile','tiledear'):
    im=Image.open(f'out/{n}.png').convert('RGBA');w,h=im.size;TL,BL=.125,.0413;k=(TL-BL)*w/((.8964-.1661)*h)  # px of x per px of y
    y0=(1-.8964)*h;im2=im.transform((w,h),Image.AFFINE,(1,-k,k*y0,0,1,0),Image.BICUBIC);im2.save(f'out/{n}_sq.png');print(n,'box',im2.getbbox(),'face',TL*w,y0,.9045*w,(1-.1661)*h)
    bb=im2.getbbox();im2.crop(bb).save(f'out/{n}_c.png');f(n+'_c',n,180,ow=1,q=86);print('face in crop',(TL*w-bb[0])/(bb[2]-bb[0]),(y0-bb[1])/(bb[3]-bb[1]),(.9045*w-bb[0])/(bb[2]-bb[0]),((1-.1661)*h-bb[1])/(bb[3]-bb[1]))
# arrows: the feathers dyed
C={'you':'#3fbf8c','yunxi':'#8fd3e6','chilian':'#e0503c','fengzhi':'#f0a83c','xuanji':'#a583e0','lengshuang':'#b9d4f7','fengling':'#d9713f','yemo':'#7d63bf','huaqing':'#f08fb4','xinglan':'#5f8fe6','chiyue':'#cf3f6c','other':'#d9493f'}
im=Image.open('out/arrow.png').convert('RGBA');A=np.asarray(im).astype(float);H_,W_=A.shape[:2];fx=np.mgrid[0:H_,0:W_][1]/W_*9;mx=A[...,:3].max(-1);mn=A[...,:3].min(-1);fe=(fx<2.62)&((mx-mn)<38)&(mx>90)
for n,c in C.items():
    b=A.copy();col=np.array([int(c[i:i+2],16) for i in (1,3,5)]);b[fe,:3]=b[fe,:3]/235*col;Image.fromarray(b.clip(0,255).astype(np.uint8)).save(f'out/ar_{n}.png');f('ar_'+n,'arrow_'+n,420,ow=1.2,q=84)
print('all',sum(os.path.getsize(D+x) for x in os.listdir(D)),len(os.listdir(D)))
