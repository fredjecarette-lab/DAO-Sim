"""The breakthrough's lotus and broken ring, and the small things the game shows all day: the layer plate, its beads, the
Spirit Stone, the Samsara wheel. The app's icon is here too.
    python crown.py bloom plate core bead stone wheel icon    renders into out/ (the broken ring is cut from wait.py's)
    python crown.py to=<repo>                                 writes src/art/play, and the icons in public/ and android/"""
import sys
from lib2 import *
import gates
DRAFT=float(os.environ.get('DRAFT',1))                        # DRAFT=.4 for a quick look
_reset=reset
def reset(w,h,n):return _reset(int(w*DRAFT),int(h*DRAFT),int(n*(1 if DRAFT==1 else .35)))
gates.reset=reset
GOLD=gates.GOLD;air=gates.air;field=gates.field
N=1100;yy,xx=np.mgrid[0:N,0:N]/(N-1)*2-1;yy=-yy;R=np.hypot(xx,yy);T=np.arctan2(yy,xx)
dome=lambda d,w:np.sqrt(np.clip(1-(d/w)**2,0,1))
def bloom():
    # heaven's lotus: pale jade that turns to gold at the heart; the realm's emblem lies in it
    for i in range(2):gates.lotus(i,((('#03573a','#158f5e'),('#8a5206','#dc9a2c')),'#7fe0ae' if i==0 else '#ffe9a6'),'c_bloom',.55,(.9,1,.94) if i==0 else (1,.92,.78))
def plate():
    # a lacquer dish: nine sockets round a groove the Qi fills, threads of gold (LayerRing.tsx holds the same numbers, out of 60)
    reset(480,480,80);h=.05*dome(R-.955,.035);g=(np.abs(R-.955)<.033)*1.;h-=.05*np.clip(1-((R-.633)/.066)**4,0,1)*(np.abs(R-.633)<.066)
    for r in (.560,.706):h+=.016*dome(R-r,.008);g=np.maximum(g,(np.abs(R-r)<.008)*1.)
    for i in range(9):
        a=np.pi/2-i*2*np.pi/9;d=np.hypot(xx-.805*np.cos(a),yy-.805*np.sin(a));h=np.where(d<.082,-.05*dome(d,.082),h)+.022*dome(d-.088,.012);g=np.maximum(g*(d>.076),(np.abs(d-.088)<.012)*1.)
    m=inlaid('pl',srgb('#120d0c'),srgb('#2b1c18'),gold=GOLD,rough=.3,grough=.24,coat=.35,n=(2,(1,1,1),1));field(ND.gaussian_filter(h,1),-1,1,-1,1,m,keep=R<.99,g=g,d=g*0)
    cam(2.0);air(.4);area((-2.6,3.2,4),2,260,(1,.95,.88));area((3,-2,3),3,70,(.8,.9,1));render('out/c_plate.png')
def core():
    for n,c in (('jade',('#023d26','#0c7048','#3fb884')),('gold',('#8a5206','#d8962a','#ffe08a'))):
        reset(260,260,80);h=.42*dome(R,.97)**1.1;cl=np.abs(R-.87)<.012
        field(h+.018*ND.gaussian_filter(cl*1.,3),-1,1,-1,1,jade('k'+n,*map(srgb,c),scale=1.7,glow=.7),keep=R<.965,p=ND.gaussian_filter(cl*1.,2)*.7,d=np.clip((R-.86)/.1,0,1)*.5)
        cam(2.0);air(.45);area((-2.4,3,4),1.5,230,(1,.97,.9));area((3,-2,3),3,80,(.8,1,.95));render(f'out/c_core_{n}.png')
def bead():
    for n,c in (('jade',('#036b42','#1fa870','#8ff0c2')),('gold',('#9a6614','#eab94e','#fff3c4'))):
        reset(120,120,64);bpy.ops.mesh.primitive_uv_sphere_add(radius=1,segments=96,ring_count=48);o=bpy.context.object;o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons))
        o.data.materials.append(jade('b'+n,*map(srgb,c),scale=1.1,glow=.8));[attr(o,k,lambda x,y,z:x*0) for k in 'gdp'];cam(2.1);air(.6);area((-3,3.4,5),2,360,(1,.97,.9));area((4,-2,3),3,110,(.85,1,.95));render(f'out/c_bead_{n}.png')
def stone():
    # a Spirit Stone: a cut gem of pale jade, the same shape as the old ink mark so it reads at 14 px
    reset(260,260,110);top,mid,n=.66,.36,8;V=[];F=[]
    def ring(r,y,o=0):
        b=len(V);V.extend([(r*np.cos(2*np.pi*(i+o)/n),y,r*np.sin(2*np.pi*(i+o)/n)) for i in range(n)]);return b
    a=ring(.52,top,.5);b=ring(.98,mid-.02,0);c=ring(.50,-.28,.5);V.append((0,-.96,0));p=len(V)-1;F.append([a+i for i in range(n)])
    for i in range(n):
        j=(i+1)%n;F+= [[a+i,b+i,b+j],[a+i,b+j,a+j],[b+i,c+i,b+j],[b+j,c+i,c+j],[c+i,p,c+j]]
    # each facet its own corners and its own shade, as a cut stone throws the light about
    tri=[t for f in F for t in ([f] if len(f)==3 else [[f[0],f[q],f[q+1]] for q in range(1,len(f)-1)])];first=len(F[0])-2;W=np.array(V)[np.array(tri).reshape(-1)];tone=np.array([.45]*first+[[.95,.5,.08,.62,.0][q%5] for q in range(len(tri)-first)])
    o=mesh('s',W,np.arange(len(W)).reshape(-1,3),None,smooth=False);m=jade('st',srgb('#067a55'),srgb('#22b585'),srgb('#8ff2cb'),scale=.8,glow=.12,vein=.1);B=next(q for q in m.node_tree.nodes if q.type=='BSDF_PRINCIPLED');B.inputs['Emission Color'].default_value=(.25,1,.7,1);B.inputs['Emission Strength'].default_value=.05;o.data.materials.append(m);[attr(o,k,lambda x,y,z:np.repeat({'g':tone*0,'p':np.clip(tone-.3,0,1),'d':np.clip(.25-tone,0,1)*2}[k],3)) for k in 'gdp']
    bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o;bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.normals_make_consistent(inside=False);bpy.ops.object.mode_set(mode='OBJECT')
    o.rotation_euler=(math.radians(14),math.radians(9),0);cam(2.16);air(.35,(.8,1,.95));area((-3,3.4,1.6),1.0,420,(1,1,.95));area((3.4,1.2,1.2),1.0,90,(.7,1,.9));area((-.6,-3.4,2.0),1.2,120,(.6,1,.9));render('out/c_stone.png')
def wheel():
    # the Wheel of Samsara: eight spokes of gilt bronze on jade, a lotus hub
    reset(420,420,80);k=2*np.pi/8;a=np.abs((T+k/2)%k-k/2);x=R*np.cos(a);y=R*np.sin(a);h=np.zeros((N,N));g=np.zeros((N,N))
    def up(d,w,ht,au=1.):
        nonlocal h,g
        h=np.maximum(h,ht*dome(d,w));g=np.where(np.abs(d)<w,au,g)
    rim=np.clip(1-((R-.765)/.095)**4,0,1);h=np.maximum(h,.085*rim);keep=rim>0
    sp=(x>.16)&(x<.72);w=.030+.022*np.exp(-((x-.44)/.06)**2);h=np.where(sp&(y<w),np.maximum(h,.085*np.sqrt(np.clip(1-(y/w)**2,0,1))),h);g=np.where(sp&(y<w)&~keep,1,g);keep|=sp&(y<w)
    for r,wd in ((.682,.020),(.848,.020)):up(R-r,wd,.115)
    c2=np.hypot(x-.765,y);up(c2,.034,.135);hub=R<.215;keep|=hub;h=np.where(hub,.10*dome(R,.24),h);g=np.where(hub,0,g);pet=np.abs(R-(.135+.045*np.cos(4*T)**2))<.009;h=np.where(pet,h+.014,h);g=np.where(pet,1,g);up(R-.205,.016,.11);h=np.where(R<.055,.15*dome(R,.06),h);g=np.where(R<.055,1,g)
    m=jade('wh',srgb('#04603a'),srgb('#1f9a68'),srgb('#93e2ba'),gold=GOLD,scale=2.4);field(ND.gaussian_filter(h,1),-1,1,-1,1,m,keep=keep,g=g,d=(1-np.clip(h*9,0,1))*.4)
    cam(1.78);air(.45);area((-2.8,3.4,4),1.6,250,(1,.95,.86));area((3,-2,3),3,80,(.85,.95,1));render('out/c_wheel.png')
def icon():
    # the dark lotus of the old icon, carved: night-violet jade edged with gold, its heart lit
    reset(820,820,80);J=jade('il',srgb('#150a34'),srgb('#3a2488'),srgb('#9482ec'),gold=(1,.68,.24),scale=1.3,glow=.35,vein=.10)
    def petal(a,ln,wd,el,r0,z0,curl):
        u=np.linspace(0,1,130)[:,None];v=np.linspace(-1,1,71)[None];w=wd*np.sin(np.pi*u**.80)**.70;w=np.where(u>.995,0,w);e=el+curl*u;dr=np.cos(e);dz=np.sin(e);s=ln/129;X=r0+np.cumsum(dr,0)*s;Z=z0+np.cumsum(dz,0)*s;Y=v*w;cup=.34*wd*v**2*np.sin(np.pi*np.clip(u,0,1)**.7)
        Xr=X-cup*np.sin(e);Zr=Z+cup*np.cos(e);c,sn=np.cos(a),np.sin(a);V,F=grid(np.stack([Xr*c-Y*sn,Xr*sn+Y*c,Zr+0*Y],-1));o=mesh('p',V,F,J);edge=np.clip((np.abs(v)-.86)/.06,0,1)*(u>.04);vein=np.exp(-(v/.05)**2)*(u>.1)*(u<.86)*.35
        for q,b in (('g',edge),('d',(1-u)**2*.55+0*Y),('p',np.clip((u-.55)/.45,0,1)**1.5*.55+vein)):
            t=o.data.attributes.new(q,'FLOAT','POINT');t.data.foreach_set('value',np.asarray(b+0*Y,np.float32).reshape(-1))
    f=-np.pi/2
    for n,ln,wd,el,r0,z0,cu,off in ((9,.98,.30,.06,.16,.00,.62,.5),(8,.86,.29,.48,.14,.05,.62,0),(6,.66,.24,.86,.11,.08,.55,.5)):
        for k in range(n):petal(f+2*np.pi*(k+off)/n,ln,wd,el,r0,z0,cu)
    G=mat('ig',(1,.62,.16),.28,.6,emit=.18);bpy.ops.mesh.primitive_cone_add(vertices=96,radius1=.10,radius2=.20,depth=.26,location=(0,0,.30));o=bpy.context.object;o.data.materials.append(G)
    S=mat('is',(1,.80,.36),.3,0,emit=.42)
    for q in range(19):
        a=q*2.39996;r=.165*np.sqrt((q+.5)/19);bpy.ops.mesh.primitive_uv_sphere_add(radius=.025,location=(r*np.cos(a),r*np.sin(a),.435),segments=16,ring_count=8);bpy.context.object.data.materials.append(S)
    for q in range(30):
        a=2*np.pi*q/30;r=.27+.03*(q%2);bpy.ops.mesh.primitive_uv_sphere_add(radius=.021,location=(r*np.cos(a),r*np.sin(a),.40+.03*(q%3)),segments=14,ring_count=7);bpy.context.object.data.materials.append(S)
    l=bpy.data.lights.new('h','POINT');l.energy=5;l.color=(1,.7,.35);l.shadow_soft_size=.15;o=bpy.data.objects.new('h',l);bpy.context.collection.objects.link(o);o.location=(0,0,.75)
    cam(2.36,43,target=(0,0,.16));air(.34,(.8,.78,1));area((-3,-1.5,5),2,330,(1,.95,.9));area((3.5,-3,2.5),2,150,(.8,.75,1));area((0,4,3),3,260,(1,.8,.5));render('out/c_icon.png')
def rd(n,size):
    im=Image.open(f'out/{n}.png').convert('RGBA');a=np.asarray(im).astype(np.float32);a[...,:3]*=a[...,3:]/255
    im=Image.fromarray(a.clip(0,255).astype(np.uint8),'RGBA').resize((size,size),Image.LANCZOS);a=np.asarray(im).astype(np.float32);a[...,:3]/=np.maximum(a[...,3:]/255,1e-3);return Image.fromarray(a.clip(0,255).astype(np.uint8),'RGBA')
def icons(to):
    S=1024;y,x=np.mgrid[0:S,0:S]/(S-1)*2-1;r=np.hypot(x,y)
    def bg(f=1):
        # night lacquer, with the glow of the heart's gold in the middle
        q=np.exp(-((r*f)/.50)**2)[...,None];c=np.array([20,15,16.])+(np.array([206,128,46.])-np.array([20,15,16.]))*q**1.25+np.random.RandomState(3).rand(S,S,1)*1.5;return Image.fromarray(c.clip(0,255).astype(np.uint8)).convert('RGBA')
    def fg(w):
        """the lotus before its ring of jade, the ring w wide (0..1 of the square)"""
        o=Image.new('RGBA',(S,S));n=int(S*w);ring=rd('wait_ring',n);li=Image.open(f'{to}/public/boot/light.webp').convert('RGBA').resize((n,n),Image.LANCZOS);ring.alpha_composite(li);o.alpha_composite(ring,((S-n)//2,)*2)
        k=int(n*.93);l=rd('c_icon',k);v=np.asarray(l).astype(float);hot=np.clip((v[...,1]-150)/70,0,1)*np.clip((v[...,0]-v[...,2]-18)/30,0,1);v[...,:3]*=1-hot[...,None]*np.array([.02,.20,.52]);l=Image.fromarray(v.clip(0,255).astype(np.uint8),'RGBA');b=l.getbbox();cx,cy=(b[0]+b[2])/2,(b[1]+b[3])/2;at=(int(S/2-cx),int(S/2-cy+n*.015))
        a=Image.new('L',(S,S));a.paste(l.split()[3],at);sh=a.filter(ImageFilter.GaussianBlur(n*.022)).point(lambda v:int(v*.75));o.alpha_composite(Image.merge('RGBA',(*[Image.new('L',(S,S),v) for v in (10,6,10)],sh)));o.alpha_composite(l,at);return o
    def full(w,shape):
        im=bg();im.alpha_composite(fg(w));m=Image.new('L',(S*2,S*2));d=ImageDraw.Draw(m)
        if shape:(d.rounded_rectangle((0,0,S*2-1,S*2-1),S*.44,fill=255) if shape=='soft' else d.ellipse((0,0,S*2-1,S*2-1),fill=255));im.putalpha(m.resize((S,S),Image.LANCZOS))
        return im
    P=f'{to}/public/icons';soft=full(.86,'soft');soft.resize((512,512),Image.LANCZOS).save(f'{P}/icon-512.png',optimize=True);soft.resize((192,192),Image.LANCZOS).save(f'{P}/icon-192.png',optimize=True)
    full(.66,None).convert('RGB').resize((512,512),Image.LANCZOS).save(f'{P}/icon-maskable-512.png',optimize=True);full(.84,None).convert('RGB').resize((180,180),Image.LANCZOS).save(f'{P}/apple-touch-icon.png',optimize=True)
    rnd=full(.84,'round');f=fg(.60);b=bg(1.5);a=np.asarray(f).astype(float);gold=np.clip((a[...,0]-a[...,2]-10)/40,0,1);al=a[...,3]/255*(1-gold*.9);mono=Image.fromarray(np.dstack([np.full((S,S,3),255.),al*255]).astype(np.uint8),'RGBA')
    for d,k in (('mdpi',1),('hdpi',1.5),('xhdpi',2),('xxhdpi',3),('xxxhdpi',4)):
        D=f'{to}/android/app/src/main/res/mipmap-{d}';sv=lambda im,n,w:im.resize((int(w*k),)*2,Image.LANCZOS).save(f'{D}/{n}.png',optimize=True)
        sv(soft,'ic_launcher',48);sv(rnd,'ic_launcher_round',48);sv(f,'ic_launcher_foreground',108);sv(b.convert('RGB'),'ic_launcher_background',108);sv(mono,'ic_launcher_monochrome',108)
def put(to):
    P=f'{to}/src/art/play'
    def save(im,n,q=88):
        p=f'{P}/{n}.webp';im.save(p,quality=q,method=6,alpha_quality=92);print(n,os.path.getsize(p))
    for i in range(2):save(rd(f'c_bloom{i}',600),f'bloom{i}')
    for n,w in (('plate',330),('core_jade',176),('core_gold',176),('bead_jade',48),('bead_gold',48),('stone',88),('wheel',288)):save(rd('c_'+n,w),n)
    halo=rd('wait_ring',560);save(halo,'halo')
    # the same ring broken in three, the breaks ragged
    a=np.asarray(halo).astype(np.float32);S=560;y,x=np.mgrid[0:S,0:S]/(S-1)*2-1;r=np.hypot(x,y);t=np.arctan2(-y,x);rs=np.random.RandomState(5)
    jag=lambda k:np.interp(r,np.linspace(.70,1.0,9),rs.randn(9)*.035)+.05*(r-.86)*k
    c=[1.15,3.05,5.25];J=[q+jag(k) for q,k in zip(c,(3,-4,5))];tt=t%(2*np.pi)
    for i in range(3):
        lo,hi=J[i],J[(i+1)%3]+(2*np.pi if i==2 else 0);u=np.where((i==2)&(tt<2),tt+2*np.pi,tt);d=np.minimum(u-lo,hi-u)*r;m=np.clip(d/.004,0,1);b=a.copy();edge=np.exp(-(np.clip(d,0,1)/.012)**2)[...,None];g=b[...,:3].mean(-1,keepdims=True);b[...,:3]=(b[...,:3]*.55+g*.28)*(1-edge*.45);b[...,3]*=m;save(Image.fromarray(b.clip(0,255).astype(np.uint8),'RGBA'),f'broken{i}')
    # light behind the lotus: soft rays of uneven length
    S=640;y,x=np.mgrid[0:S,0:S]/(S-1)*2-1;r=np.hypot(x,y);t=np.arctan2(y,x);f=sum(w*np.cos(n*t+p) for n,w,p in ((11,.5,.3),(17,.42,1.9),(29,.30,4.0),(7,.3,2.2)));k=np.clip(.42+.5*f,0,1)**1.4*np.exp(-(r/.50)**2)*.62+.55*np.exp(-(r/.30)**2);k*=np.clip((1-r)/.25,0,1)
    save(Image.fromarray(np.dstack([np.full_like(r,255),226-30*r,150-70*r,k*255]).clip(0,255).astype(np.uint8),'RGBA'),'rays',82)
    icons(to)
if __name__=='__main__':
    a=sys.argv[1:]
    if a and a[0].startswith('to='):put(a[0][3:])
    elif a and a[0].startswith('icons='):icons(a[0][6:])
    else:[globals()[n]() for n in a]
