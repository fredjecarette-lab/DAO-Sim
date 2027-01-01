"""The Herb Terraces' beds (components/sect/GardenField.tsx, minigames/GardenGame.tsx), seen all from one place so they lie over one another:
the curb by the soil's level (0 field stones, 1 cut stone, 2 stone bound in bronze, 3 jade and gold), the soil dry and watered, and the
terrace's retaining wall. Worn and mossy, like everything else that is worked on.
  python garden.py bed0 bed1 bed2 bed3 dry wet wall       renders out/<name>.png
  python garden.py to=<repo> [names]                      writes src/art/garden/<name>.webp"""
import sys
from lib import *
from lib2 import finish,jade
from cauldron import kit,worn,smooth,tube
from stations import box,light,view
A,B,N=1.28,.60,3.2
def rim(t,g=0,e=N):
    """a rounded oblong: its edge at angle t, g further out"""
    c,s=np.cos(t),np.sin(t);return (A+g)*np.sign(c)*np.abs(c)**(2/e),(B+g)*np.sign(s)*np.abs(s)**(2/e)
def band(prof,m,name='band',seg=900,wob=None):
    """a profile of (how far out, how high) carried round the bed"""
    t=np.linspace(0,2*np.pi,seg+1);P=[]
    for k,(g,z) in enumerate(prof):
        x,y=rim(t,g);P.append(np.stack([x,y,np.full_like(x,z)+(wob(t,k) if wob else 0)],-1))
    v,f=grid(np.array(P));return mesh(name,v,f[:,::-1],m)
def stone(a='#4a4842',c='#7d796e',edge='#a9a494'):return worn(mat('stone',srgb(a),.85,0,noise=(srgb(c),2.6,(1,1,1),1.2),bump=.7),(.72,.92),srgb(edge),srgb('#1d2019'),.3,.6)
def moss():return mat('moss',srgb('#232c19'),.95,0,noise=(srgb('#4c5a33'),16,(1,1,1),1.5),bump=.9)
def tufts(pts,seed=5,k=26,r=(.018,.05)):
    rg=np.random.default_rng(seed);m=moss()
    for x,y,z,s in pts:
        for _ in range(k):
            q=rg.uniform(*r)*s;d=rg.normal(0,.055*s,2);bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2,radius=q,location=(x+d[0]*1.6,y+d[1],z+rg.uniform(-.01,.02)*s));o=bpy.context.object;o.scale=(1,1,rg.uniform(.45,.8));o.data.materials.append(m);bpy.ops.object.shade_smooth()
def rock(x,y,z,s,m,rg,flat=.7):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3,radius=1,location=(x,y,z));o=bpy.context.object;ph=rg.uniform(0,9,6)
    for v in o.data.vertices:
        p=v.co;n=1+.13*math.sin(2.3*p.x+ph[0])*math.cos(2.1*p.y+ph[1])+.09*math.sin(4.1*p.z+ph[2]+2*p.x)+.05*math.sin(7*p.y+ph[3]);p*=n;p.z=max(min(p.z,.72),-.8)
    o.scale=(s*rg.uniform(1,1.25),s*rg.uniform(.85,1),s*flat);o.rotation_euler=(rg.uniform(-.15,.15),rg.uniform(-.15,.15),rg.uniform(0,6));o.data.materials.append(m);bpy.ops.object.shade_smooth()
SIGHT=lambda:view(1000,620,3.3,56,(0,0,.06))
def lit():light((0,0,.2),.85)
def hollow():
    """nothing of the far inner side shows through the soil"""
    band([(.02,.16),(-.02,.02)],mat('in',srgb('#0c0907'),.9))
def bed0():
    SIGHT();rg=np.random.default_rng(8);ms=[stone(),stone('#3c3b38','#68645c'),stone('#57523f','#8a836d')];hollow()
    t=0
    L=np.linspace(0,2*np.pi,4001);x,y=rim(L,.10);d=np.r_[0,np.cumsum(np.hypot(np.diff(x),np.diff(y)))]
    q=0
    while q<d[-1]-.1:
        s=rg.uniform(.12,.17);q+=s;i=np.searchsorted(d,min(q,d[-1]-1e-6));rock(x[i],y[i]+rg.uniform(-.02,.02),.07+rg.uniform(-.01,.02),s,ms[rg.integers(3)],rg);q+=s*.92
    tufts([(-1.2,-.52,.16,1.1),(.5,-.72,.14,.9),(1.32,.1,.17,1),(-.3,.72,.17,.9)]);lit();render('out/bed0.png')
def curb(m,joints=0,h=.20):
    wob=(lambda t,k:-.012*np.clip((np.abs(((t*joints/(2*np.pi))%1)-.5)*2-.965)/.035,0,1)*(k in(2,3,4,5))) if joints else None
    return band(smooth([(.20,-.02),(.215,h*.5),(.205,h-.03),(.17,h),(.05,h),(.02,h-.03),(.01,h*.4)],5),m,wob=wob)
def bed1():
    SIGHT();hollow();curb(stone(),26);tufts([(-1.28,-.55,.18,1),(1.1,-.72,.17,.8),(1.0,.66,.19,.8)]);lit();render('out/bed1.png')
def bed2():
    SIGHT();K=kit();hollow();curb(stone('#33363a','#5d6268','#9aa0a4'));band([(.222,.05),(.232,.06),(.232,.12),(.222,.13)],K['bronze'])
    for g,z in((.19,.19),(.035,.19)):wire(g,z,.008,K['gold'])
    for an in(.62,2.52,3.76,5.66):
        x,y=rim(np.array([an]),.11);bpy.ops.mesh.primitive_uv_sphere_add(radius=.075,location=(x[0],y[0],.205));o=bpy.context.object;o.scale=(1.25,1,.55);o.data.materials.append(K['bronze']);bpy.ops.object.shade_smooth()
    tufts([(-1.34,-.5,.17,.8),(.9,-.76,.1,.8)]);lit();render('out/bed2.png')
def wire(g,z,r,m):
    t=np.linspace(0,2*np.pi,500);x,y=rim(t,g);tube(list(zip(x,y,np.full_like(x,z))),r,m,5)
def bed3():
    SIGHT();K=kit();hollow();J=jade('jade',srgb('#0d3529'),srgb('#235c47'),srgb('#6fae93'),scale=1.3,glow=.12);b=next(n for n in J.node_tree.nodes if n.type=='BSDF_PRINCIPLED');b.inputs['Roughness'].default_value=.45;b.inputs['Coat Weight'].default_value=.1
    curb(J);band([(.225,-.02),(.245,0),(.24,.045),(.222,.06)],K['bronze'])
    for g,z in((.19,.196),(.035,.196)):wire(g,z,.009,K['gold'])
    # carved cloud scrolls along the near side
    for x0 in(-.78,-.26,.26,.78):
        for s in(-1,1):tube([(x0+s*(.05+.055*k*math.cos(k*5.2)),-B-.225,.115+.05*k*math.sin(k*5.2)) for k in np.linspace(.15,1,26)],.0075,K['gold'],4)
    lit();render('out/bed3.png')
def soil(name,a,c,wet=0):
    SIGHT();m=mat('soil',srgb(a),.95 if not wet else .5,0,noise=(srgb(c),13,(1,1,1),1.5),bump=1.2);rr=np.linspace(0,1,150)**.8;th=np.linspace(0,2*np.pi,900);X,Y=rim(th,.055);R=rr[:,None]
    x=X[None]*R;y=Y[None]*R;rg=np.random.default_rng(2);Z=.165+.045*np.sin(y*21+.5*np.sin(x*3.1)+.3*np.sin(x*9))*np.clip((1-R)*7,0,1)+.03*(1-R**2)
    for _ in range(40):
        kx,ky=rg.normal(0,13,2);Z=Z+.0022*np.sin(kx*x+ky*y+rg.uniform(0,6))
    v,f=grid(np.stack([x,y,Z],-1));mesh('soil',v,f,m)
    clod=mat('clod',srgb(a),.95 if not wet else .55,0,noise=(srgb(c),9,(1,1,1),1.2),bump=1)
    for _ in range(150):
        an,q=rg.uniform(0,2*np.pi),rg.uniform(0,.95)**.6;px,py=rim(np.array([an]));s=rg.uniform(.008,.032);bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=s,location=(px[0]*q,py[0]*q,.19+.03*math.sin(py[0]*q*21)+s*.3));bpy.context.object.data.materials.append(clod)
    lit();render('out/%s.png'%name)
def dry():soil('dry','#3b2a1c','#7a5d40')
def wet():soil('wet','#170f0a','#3a281b',1)
def wall():
    """the terrace's edge: laid field stones, their heads mossed over, running on to either side"""
    view(1500,300,7.4,72,(0,0,-.1));rg=np.random.default_rng(21);ms=[stone(),stone('#3c3b38','#68645c'),stone('#57523f','#8a836d'),stone('#353a38','#646b64')]
    for row,(z,s0) in enumerate(((-.66,.30),(-.27,.27),(.08,.24))):
        x=-4.1+row*.13
        while x<4.1:
            s=rg.uniform(.8,1.25)*s0;rock(x+s,-.3+.1*row+rg.uniform(-.03,.03),z+rg.uniform(-.03,.03),s,ms[rg.integers(4)],rg,.98);x+=2*s*.93
    box((0,.62,.16),(9,1.3,.30),mat('earth',srgb('#1d1710'),.95,0,noise=(srgb('#40331f'),6,(1,1,1),1.3),bump=.8),.02)
    tufts([(x,-.06+rg.uniform(-.08,.05),.30,rg.uniform(1.2,2.3)) for x in np.arange(-3.8,3.9,.42)],9,24);light((0,0,0),1.1);render('out/wall.png')
def ink(src,dst):
    """from a carving to a painting: the light laid on in a few washes, the colour held back, the forms drawn round with a brush that presses and lifts"""
    import scipy.ndimage as ND
    im=Image.open(src).convert('RGBA');a=np.asarray(im).astype(float);al=a[...,3]/255;c=a[...,:3];w=ND.gaussian_filter(al,2)+1e-3
    flat=np.dstack([ND.median_filter(c[...,i],7) for i in range(3)]);flat=np.dstack([ND.gaussian_filter(flat[...,i]*al,1.2)/(ND.gaussian_filter(al,1.2)+1e-3) for i in range(3)])
    L=flat@[.3,.59,.11];q=L/255;steps=np.array([.05,.16,.30,.46,.64,.82]);soft=sum(1/(1+np.exp(-(q-t)*34)) for t in (steps[1:]+steps[:-1])/2)/5;wash=.06+.70*(.55*soft+.45*q)
    hue=flat/np.maximum(L,8)[...,None];hue=1+(hue-1)*.78;tone=np.array([1.0,.985,.94]);o=wash[...,None]*255*hue*tone
    # the paper's tooth, and the brush's pressure
    rg=np.random.default_rng(1);tooth=ND.gaussian_filter(rg.normal(0,1,L.shape),1.1);tooth/=tooth.std();press=ND.gaussian_filter(rg.normal(0,1,L.shape),26);press=.5+.5*np.clip(press/press.std()*.5+.5,0,1)
    o*=(1+.035*tooth)[...,None];g=ND.gaussian_filter(L*al+(1-al)*0,1.5);d=np.hypot(ND.sobel(g,0),ND.sobel(g,1));line=np.clip((d-55)/190,0,1)**.8*press
    edge=np.clip(ND.grey_dilation(al,footprint=np.ones((5,5)))-ND.grey_erosion(al,footprint=np.ones((5,5))),0,1);line=np.maximum(line*.72,edge*press*.95)[...,None]
    o=o*(1-line)+np.array([22,19,17.])*line;A=np.clip(al+edge*press*.9*(al<.5),0,1);Image.fromarray(np.dstack([o,A*255]).clip(0,255).astype(np.uint8),'RGBA').save(dst)
SIZE=dict(bed0=460,bed1=460,bed2=460,bed3=460,dry=460,wet=460,wall=1080)
if __name__=='__main__':
    os.makedirs('out',exist_ok=True);a=sys.argv[1:]
    if a and a[0].startswith('to='):
        for n in a[1:] or SIZE:ink('out/%s.png'%n,'out/%s_ink.png'%n)
        for n in a[1:] or SIZE:print(n,finish('out/%s_ink.png'%n,a[0][3:]+'/src/art/garden/%s.webp'%n,SIZE[n],ink=0,q=86,sharp=40))
    else:
        for n in a:globals()[n]()
