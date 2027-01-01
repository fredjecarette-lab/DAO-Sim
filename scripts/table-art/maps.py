"""The maps' bronze, jade and lacquer (src/art/maps): the rings round the halls by what they have grown to, the name plates,
the small stones a mark lies on; and the maps' night versions, gold ink on indigo silk (src/art/maps/night_*).
python maps.py ring0 ring1 ring2 ring3 ring4 plate plate_here plate_locked   then   python maps.py to=<repo>"""
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import glob
from lib import *;from lib2 import finish,jade,attr
D=float(os.environ.get('DRAFT','1'))
gold=lambda r=.2:mat('gold',(.88,.58,.2),r,1)
def torus(R,r,z,m,seg=240,twist=0,amp=0):
    """a ring; twisted, it is a rope of gold"""
    a=np.linspace(0,2*np.pi,seg*(3 if twist else 1)+1)[:,None];b=np.linspace(0,2*np.pi,25)[None];q=r*(1+amp*np.cos(3*b+a*twist)) if twist else r
    X=(R+q*np.cos(b))*np.cos(a);return mesh('t',*grid(np.stack([X,(R+q*np.cos(b))*np.sin(a),np.broadcast_to(z+q*np.sin(b),X.shape)],-1)),m)
def ball(x,y,z,r,m,sq=.7):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,location=(x,y,z),scale=(1,1,sq),segments=48,ring_count=24);bpy.context.object.data.materials.append(m);bpy.ops.object.shade_smooth()
def band(r0,r1,h,m,relief=None):
    t=np.linspace(0,np.pi,24);return lathe([((r0+r1)/2-(r1-r0)/2*math.cos(k),h*math.sin(k)**.6) for k in t],m,720,relief)
def ring(k):
    reset(int(560*D),int(560*D),int(96*max(.3,D)));cam(2.5);lights(.9);area((3,6,3),2,160,(1,.95,.85))
    bronze=mat('bronze',srgb('#3a2c1c'),.34,.9,noise=(srgb('#7a5c34'),2.2,(1,1,1),1),bump=.2);jd=jade('ring',srgb('#0f4a39'),srgb('#2f8a68'),srgb('#8fdcb6'),scale=2.2,glow=.6);cin=mat('cin',srgb('#8f1f18'),.16,0,.3,coat=1)
    if k==0:
        st=mat('stone',srgb('#5f5d58'),.85,noise=(srgb('#8f8b82'),3.5,(1,1,1),1.5),bump=.9);rg=np.random.default_rng(4);ph=rg.uniform(0,6.28,6)
        band(.84,1.02,.1,st,lambda X,Y:sum(.012*np.sin((3+2*i)*np.arctan2(Y,X)+p) for i,p in enumerate(ph)));return
    if k==1:band(.86,1.02,.09,bronze);torus(.865,.018,.05,gold(.28));torus(1.015,.012,.02,gold(.3));return
    if k==2:band(.86,1.03,.1,bronze);torus(.865,.024,.06,gold());torus(1.03,.034,.03,gold(),twist=42,amp=.28);[ball(.945*math.cos(a),.945*math.sin(a),.1,.036,gold()) for a in np.arange(8)*math.pi/4+math.pi/8];return
    o=band(.87,1.05,.13,jd)
    for q in 'pdg':attr(o,q,lambda x,y,z:x*0)
    torus(.868,.026,.07,gold());torus(1.06,.034,.03,gold(),twist=44,amp=.28)
    n=4 if k==3 else 8
    for i in range(n):
        a=i*2*math.pi/n+math.pi/4;x,y=.962*math.cos(a),.962*math.sin(a);ball(x,y,.1,.075,gold(),.6)
        ball(x,y,.15,.05,cin if k==4 else jd,.7)
    if k==4:
        # the crest: a flame of gold over the crown of the ring
        for s,h,dx,rot in((.1,.2,0,0),(.06,.15,.12,-.5),(.06,.15,-.12,.5)):
            t=np.linspace(0,1,30)[:,None];u=np.linspace(0,2*np.pi,25)[None];w=s*np.sin(np.pi*t**.7)*(1-t*.25);X=w*np.cos(u);Z=.1+w*.5*np.sin(u);Y=np.broadcast_to(h*t,X.shape);c,q=math.cos(rot),math.sin(rot)
            mesh('fl',*grid(np.stack([dx+X*c-Y*q,1.05+X*q+Y*c,Z],-1)),gold(.16))
        ball(0,1.12,.2,.05,cin)
def plate(kind):
    """a lacquer name plate; drawn stretched from its corners (border-image), so its middle is plain"""
    w,h=3.,1.2;reset(int(600*D),int(240*D),int(96*max(.3,D)));cam(w+.16);lights(.8)
    body={'plate':('#050508','#0f0e14'),'plate_here':('#5e120c','#7d1e14'),'plate_locked':('#2f2d29','#45423c')}[kind];rim=gold(.24) if kind!='plate_locked' else mat('rim',srgb('#8d8470'),.5,.7)
    m=mat('lac',srgb(body[0]),.5 if kind=='plate_locked' else .2,0,0,coat=.1 if kind=='plate_locked' else .35,noise=(srgb(body[1]),1.2,(1,1,1),1))
    def outline(x,y,c,n=14):
        """a rectangle with its corners scooped in"""
        P=[]
        for sx,sy,a0 in((1,1,math.pi*1.5),(-1,1,0),(-1,-1,math.pi*.5),(1,-1,math.pi)):
            for t in np.linspace(0,1,n):a=a0-t*math.pi/2;P.append((sx*x+c*math.cos(a),sy*y+c*math.sin(a)))
        return np.array(P+[P[0]])
    x,y=w/2-.06,h/2-.06;c=.17
    def loft(st,mt):mesh('p',*grid(np.array([np.c_[outline(x-i,y-i,c),np.full(4*14+1,z)] for i,z in st])[:,:,:]),mt)
    f=outline(x-.1,y-.1,c);bpy.ops.mesh.primitive_plane_add(size=1);bpy.context.object.scale=(0,0,0)
    v=np.r_[[[0,0,.07]],np.c_[f[:-1],np.full(len(f)-1,.07)]];n=len(f)-1;mesh('face',v,[(0,i+1,(i+1)%n+1) for i in range(n)],m,False)
    t=np.linspace(0,np.pi,14);loft([(.036-.036*math.cos(k),.09*math.sin(k)) for k in t],rim)
def night(im):
    """ink on paper as gold on indigo silk: dark strokes come out light, paper goes deep, colours keep their own"""
    a=np.asarray(im.convert('RGB')).astype(float)/255;L=a@np.array([.3,.59,.11]);ch=a-L[...,None];sat=a.max(-1)-a.min(-1)
    st=[(0,'#0c1626'),(.15,'#111f33'),(.4,'#2c4258'),(.7,'#8d9a98'),(1,'#f0dfb0')];I=1-L;c=np.array([srgb0(q) for _,q in st]);o=np.stack([np.interp(I,[q for q,_ in st],c[:,k]) for k in range(3)],-1)+ch*.55*(.4+.6*L)[...,None]
    # what was white cloud keeps a breath of light; lanterns, the eclipse and gold roofs glow in their own colours
    cloud=np.clip((ND.gaussian_filter(L,2)-.93)*9,0,1)*np.clip(1-sat*6,0,1);o+=cloud[...,None]*np.array([.03,.05,.08])
    warm=ND.gaussian_filter(np.clip((a[...,0]-np.maximum(a[...,1]*1.06,a[...,2])-.13)*11,0,1),1)[...,None];own=np.clip(a*1.35+ch*.6,0,1);o=o*(1-warm)+own*warm;o+=ND.gaussian_filter(warm,(9,9,0))*np.array([.3,.1,.05])*(1-warm)
    return Image.fromarray((o.clip(0,1)*255).astype(np.uint8))
srgb0=lambda h:[int(h[i:i+2],16)/255 for i in(1,3,5)]
def put(to):
    d=to+'/src/art/maps';os.makedirs(d,exist_ok=True)
    for i in range(5):print(finish('out/map_ring%d.png'%i,d+'/ring%d.webp'%i,300,ink=.5))
    for n in('plate','plate_here','plate_locked'):print(finish('out/map_%s.png'%n,d+'/%s.webp'%n,300,ink=.5))
def nights(to):
    d=to+'/src/art/maps';os.makedirs(d,exist_ok=True)
    for p in sorted(glob.glob(to+'/src/art/gemini/maps/*.webp')):
        o=d+'/night_'+os.path.basename(p);night(Image.open(p)).save(o,quality=84,method=6);print(o,os.path.getsize(o))
if __name__=='__main__':
    os.makedirs('out',exist_ok=True)
    for w in sys.argv[1:]:
        if w.startswith('to='):put(w[3:])
        elif w.startswith('nights='):nights(w[7:])
        else:
            ring(int(w[4:])) if w.startswith('ring') else plate(w);render('out/map_%s.png'%w)
