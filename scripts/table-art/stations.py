"""The crafting stations and the tempering chamber's trials, carved to go with the open cauldron (cauldron.py): bronze, lacquer,
black iron, fine gold. What is liquid in them (broth, molten metal, ink, a bath) is poured live into the mouths left dark.
  python stations.py kitchen forge scribe bathsand firering ice skystone drum needle bath study dummy    renders out/<name>.png, says where the mouths lie
  python stations.py to=<repo> [names]                                             writes src/art/play
DRAFT=.5 SPP=24 for a quick look. The places go in src/components/ui/Brew.tsx."""
import sys
from lib import *;from inkwash import paint,halves
from lib2 import finish,jade
import cauldron as Q
from cauldron import tube,smooth,kit,embers,worn,grain
D=float(os.environ.get('DRAFT','1'));SPP=int(float(os.environ.get('SPP','110')));AL=np.linspace(0,2*np.pi,241)
class V:pass
def view(w,h,scale,tilt,tg):
    reset(int(w*D),int(h*D),SPP);cam(scale,tilt,target=tg);V.a=(w,h,scale,tilt,tg)
def at(x,y,z):
    w,h,sc,tilt,tg=V.a;a=math.radians(tilt);return .5+(x-tg[0])/sc,.5-((y-tg[1])*math.cos(a)+(z-tg[2])*math.sin(a))/sc*w/h
def mouth(name,r,z,c=(0,0)):
    (mx,my),(ex,_),(_,t),(_,b)=at(*c,z),at(c[0]+r,c[1],z),at(c[0],c[1]+r,z),at(c[0],c[1]-r,z);print('MOUTH',name,dict(x=round(mx,4),y=round(my,4),w=round(2*(ex-mx),4),h=round(b-t,4)))
def place(name,a,b):print('PLACE',name,[round(q,3) for q in (*at(*a),*at(*b))])
def circle(r,z,w,m,c=(0,0),off=0):return tube([(c[0]+(r+off)*math.cos(t),c[1]+(r+off)*math.sin(t),z) for t in AL],w,m,5)
def turned(prof,m,c=(0,0),seg=300):
    o=lathe([tuple(q) for q in prof],m,seg);o.location=(c[0],c[1],0);return o
def light(tg,k=1,fire=None):
    lights(.5*k);x,y,z=tg;area((x-3,y-4,z+4.2),2.4,400*k,(1,.95,.86),tg);area((x+4,y-2,z+2.2),2,170*k,(.75,.88,1),tg);area((x,y+5,z+3),3,420*k,(1,.86,.62),tg)
def point(loc,e,col=(1,.45,.14),r=.12):
    l=bpy.data.lights.new('p','POINT');l.energy=e;l.color=col;l.shadow_soft_size=r;o=bpy.data.objects.new('p',l);bpy.context.collection.objects.link(o);o.location=loc
def mouthed(prof,m,c,z0,z1,w,K,coals=True,frame=.022):
    """a turned body with an arched door to its fire, facing us"""
    P=np.array(prof,float);s=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];q=np.linspace(0,s[-1],420);r=np.interp(q,s,P[:,0]);z=np.interp(q,s,P[:,1]);th=np.linspace(-np.pi*1.5,np.pi*.5,901);zc=z1-(z1-z0)*.52
    X=c[0]+r[:,None]*np.cos(th);Y=c[1]+r[:,None]*np.sin(th);Vv,F=grid(np.stack([X,Y,np.repeat(z[:,None],901,1)],-1));F=F[:,::-1]
    hw=lambda zz:np.where((zz>z0)&(zz<zc),w,np.where((zz>=zc)&(zz<z1),w*np.sqrt(np.clip(1-((zz-zc)/(z1-zc))**2,0,1)),0))
    t2=np.repeat(th[None],420,0).reshape(-1);z2=np.repeat(z,901);keep=~((np.abs(t2[F].mean(1)+np.pi/2)<hw(z2[F].mean(1)))&(z2[F].mean(1)<z1));mesh('b',Vv,F[keep],m)
    k=np.argmax(P[:,0]*(P[:,1]<=z1));up=P[:,1];R=lambda zz:float(np.interp(zz,np.maximum.accumulate(z[:np.argmax(z>=z1)+1]),r[:np.argmax(z>=z1)+1]))
    out=[(-w,zz) for zz in np.linspace(z0,zc,14)]+[(-w*math.cos(a),zc+(z1-zc)*math.sin(a)) for a in np.linspace(.05,math.pi-.05,40)]+[(w,zz) for zz in np.linspace(zc,z0,14)]+[(u,z0) for u in np.linspace(w,-w,20)]
    for off,g in((0,frame),(.075,.008)):
        tube([(c[0]+(R(zz)+.008)*math.cos(-np.pi/2+a*(1+off/w*1.0)),c[1]+(R(zz)+.008)*math.sin(-np.pi/2+a*(1+off/w)),zz+(off*1.0 if zz>zc else 0)*((zz-zc)/(z1-zc))-(off if zz<=z0+1e-6 else 0)*.0) for a,zz in out],g,K['gold'],5)
    rr=R((z0+z1)/2)*.93;lathe([(rr,z0-.02),(.001,z0-.02)],K['inside'],120).location=(c[0],c[1],0);lathe([(rr*.96,z1+.1),(.001,z1+.1)],K['inside'],120).location=(c[0],c[1],0)
    if coals:embers(rr*.93,z0+.03,260,5,c,(.035,.07),2.6);point((c[0],c[1]-rr*.35,z0+.3),9);point((c[0],c[1]-rr*1.35,z0+.1),2.2)
def kitchen():
    view(900,820,2.72,62,(0,0,.56));K=kit();clay=worn(mat('clay',srgb('#4a2c1f'),.8,0,noise=(srgb('#7a4f38'),2.6,(1,1,1),1.5),bump=.5),(.66,.88),srgb('#a87c5c'),srgb('#1d120d'),.25,.5,.6,stains=[(0,-.98,.80,.30,srgb('#0c0807')),(-.12,-.98,.93,.2,srgb('#0c0807'))])
    B=smooth([(.001,0),(.9,0),(1.0,.015),(1.03,.05),(1.0,.1),(.945,.15),(.955,.3),(.985,.55),(1.0,.76),(1.02,.84),(1.06,.9),(1.06,.95),(1.0,.97),(.95,.965)],10)
    mouthed(B,clay,(0,0),.2,.68,.36,K)
    for r,z,w in((1.033,.05,.010),(.951,.165,.007),(1.006,.80,.007),(1.064,.925,.012)):circle(r,z,w,K['gold'])
    # clouds of gold wire either side of the door
    for s in(-1,1):
        for a0,z0,k in((.78,.44,1),(1.16,.5,.8),(1.5,.42,.9)):
            pts=[]
            for t in np.linspace(0,1,40):
                u=t*3.1*math.pi;q=.115*k*(1-t*.82);pts.append((a0+(q*math.cos(u)-.06)*1.0,z0+q*math.sin(u)))
            pts=[(a0+.28*k,z0-.02),(a0+.18*k,z0-.01)]+pts;tube([(.992*math.cos(-math.pi/2+s*a),.992*math.sin(-math.pi/2+s*a),z) for a,z in pts],.009,K['gold'],4)
    W=smooth([(.5,.86),(.78,.95),(.95,1.06),(1.05,1.17),(1.075,1.19),(1.07,1.205),(1.05,1.205),(1.03,1.19),(.95,1.10),(.8,1.0),(.5,.9),(.001,.86)],10);turned(W,worn(mat('wok',srgb('#121315'),.62,.7,noise=(srgb('#2a2c31'),2.2,(1,1,1),1),bump=.2),(.55,.8),srgb('#484b51'),srgb('#1a120d'),.35,.3,hammer=.3));circle(1.068,1.207,.010,K['gold'])
    for s in(-1,1):
        tube([(s*(1.05+.15*math.sin(t)),-.16*math.cos(t),1.17+.10*math.sin(t)) for t in np.linspace(0,math.pi,30)],.028,K['iron']);tube([(s*(1.05+.178*math.sin(t)),-.16*math.cos(t),1.178+.118*math.sin(t)) for t in np.linspace(.3,math.pi-.3,30)],.006,K['gold'],4)
    light((0,0,.6));mouth('kitchen',.985,1.145);place('kitchen fire',(-.33,-.97,.2),(.33,-.97,.68));render('out/kitchen.png')
def forge():
    view(1050,812,3.74,64,(0,0,.62));K=kit();c=(-.78,.3)
    B=smooth([(.001,0),(.8,0),(.93,.02),(.95,.06),(.9,.12),(.85,.18),(.9,.42),(.9,.72),(.83,1.0),(.7,1.2),(.64,1.3),(.66,1.38),(.72,1.44),(.735,1.475),(.71,1.5),(.66,1.505),(.62,1.49),(.60,1.44)],9)
    mouthed(B,K['bronze'],c,.24,.82,.42,K);turned([(.60,1.45),(.585,1.3),(.5,1.15),(.001,1.08)],K['inside'],c)
    for r,z,w in((.953,.06,.011),(.853,.195,.007),(.80,1.06,.010),(.755,1.13,.006),(.727,1.49,.012),(.628,1.5,.009)):circle(r,z,w,K['gold'],c)
    for i in range(12):
        a=i*math.pi/6+.26;bpy.ops.mesh.primitive_uv_sphere_add(radius=.02,location=(c[0]+.885*math.cos(a),c[1]+.885*math.sin(a),.9));bpy.context.object.data.materials.append(K['gold']);bpy.ops.object.shade_smooth()
    # the anvil on its block
    e=bpy.data.objects.new('e',None);bpy.context.collection.objects.link(e);had=set(bpy.data.objects);A=(0,0);k=1.24
    turned(smooth([(.001,0),(.44,0),(.47,.02),(.465,.06),(.43,.1),(.41,.3),(.42,.47),(.44,.5),(.44,.53),(.42,.545),(.001,.545)],8),K['lacquer'],A)
    for r,z,w in((.468,.045,.009),(.421,.12,.006),(.425,.44,.006),(.443,.515,.009)):circle(r,z,w,K['gold'],A)
    O=[(-.80,.955),(-.62,.985),(-.42,1.0),(.52,1.0),(.53,.99),(.53,.86),(.5,.845),(.28,.82),(.19,.74),(.18,.68),(.25,.61),(.33,.585),(.34,.545),(-.34,.545),(-.33,.585),(-.25,.61),(-.18,.68),(-.19,.74),(-.28,.83),(-.44,.87),(-.62,.9)]
    cu=bpy.data.curves.new('an','CURVE');cu.dimensions='2D';cu.fill_mode='BOTH';cu.extrude=.15;cu.bevel_depth=.022;cu.bevel_resolution=4;s=cu.splines.new('POLY');s.points.add(len(O)-1);s.use_cyclic_u=True
    for p,(x,z) in zip(s.points,O):p.co=(x,z,0,1)
    o=bpy.data.objects.new('an',cu);bpy.context.collection.objects.link(o);o.location=(*A,0);o.rotation_euler=(math.pi/2,0,0);cu.materials.append(K['iron'])
    y=A[1]-.168;tube([(A[0]-.42,y,1.012),(A[0]+.52,y,1.012)],.007,K['gold'],4);tube([(A[0]-.30,y-.004,.585),(A[0]+.30,y-.004,.585)],.007,K['gold'],4)
    hot=mat('hot',srgb('#7a1606'),.6,noise=(srgb('#ff7a1e'),3.2,(1,1,1),1.6),emit=1.15);bpy.ops.mesh.primitive_cube_add(size=1,location=(A[0]+.08,A[1],1.075),scale=(.46,.19,.105));o=bpy.context.object;b=o.modifiers.new('b','BEVEL');b.width=.035;b.segments=4;o.data.materials.append(hot)
    for o in set(bpy.data.objects)-had:o.parent=e
    e.scale=(k,k,k);e.location=(.92,-.40,0);point((1.02,-.5,1.75),5,(1,.55,.2))
    light((0,0,.7));mouth('forge',.598,1.455,c);place('forge fire',(c[0]-.37,c[1]-.88,.24),(c[0]+.37,c[1]-.88,.82));place('ingot',(.92-.15*k,-.4,1.02*k),(.92+.31*k,-.4,1.13*k));render('out/forge.png')
def box(loc,size,m,bev=.012,rot=0):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc,scale=size,rotation=(0,0,rot));o=bpy.context.object;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=4;o.data.materials.append(m);return o
def rect(x0,y0,x1,y1,z,w,m):return tube([(x0,y0,z),(x1,y0,z),(x1,y1,z),(x0,y1,z),(x0,y0,z)],w,m,4)
def scribe():
    view(1000,820,3.1,52,(0,-.06,.44));K=kit();Z=.70;G=K['gold'];J=jade('jd',srgb('#1c6a50'),srgb('#4fae8a'),srgb('#cdeedd'),scale=2.5);ink=srgb('#050405');top=grain('top','#2a140d','#5c3320','#8a5a3a',stains=[(-.47,-.14,Z,.19,ink),(-.98,-.30,Z,.15,ink),(.44,.36,Z,.11,ink),(.52,-.38,Z,.09,ink),(-.36,-.42,Z,.05,ink)])
    box((0,0,Z-.035),(2.5,1.34,.07),top,.02)
    for s in(-1,1):
        # the scrolled ends, the legs drawn in and turned out
        tube([(s*(1.245+.07*math.sin(min(t,1)*math.pi/2)),y,Z-.01+.085*t) for t in(0,) for y in(-.66,.66)],.045,K['lacquer']);tube([(s*1.262,-.675,Z+.03),(s*1.262,.675,Z+.03)],.009,G,4)
        for y in(-.56,.56):
            t=np.linspace(0,1,24);tube([(s*(1.05-.07*math.sin(k*math.pi)+.10*k**3),y*(1+.05*k**3),Z-.06-k*.64,1.35-.5*k+.5*max(0,k-.86)/.14) for k in t],.072,K['lacquer'])
        tube([(s*1.0,-.64,Z-.10),(s*.9,-.645,Z-.16),(s*.62,-.645,Z-.13)],.010,G,4)
    box((0,-.60,Z-.11),(2.0,.03,.10),K['lacquer'],.01);tube([(-1.24,-.674,Z-.035),(1.24,-.674,Z-.035)],.009,G,4);rect(-1.16,-.59,1.16,.59,Z+.002,.006,G)
    # the sheet, its border in cinnabar, a jade weight at each end
    pap=mat('pap',srgb('#ecd190'),.85,0,sss=.1,noise=(srgb('#d9b469'),3,(1,1,1),1));cin=mat('cin',srgb('#a8271a'),.5)
    X=.12;n=30;yy=np.linspace(-.5,.5,n);P=np.stack([np.stack([np.full(n,x),yy,Z+.012+.05*np.abs(yy*2)**6],-1) for x in(X-.33,X+.33)]);a,f=grid(P);mesh('p',a,f,pap)
    for k,w in((.285,.006),(.255,.003)):rect(X-k,-.5+.33-k,X+k,.5-.33+k,Z+.02,w,cin)
    for y in(-.47,.47):box((X,y,Z+.055),(.78,.06,.05),J,.02)
    # inkstone, seal, brushes on their rest
    c=(-.74,.06);turned(smooth([(.001,Z),(.26,Z),(.275,Z+.02),(.275,Z+.07),(.262,Z+.088),(.235,Z+.09),(.215,Z+.075),(.2,Z+.045),(.001,Z+.04)],6),K['black'],c);circle(.25,Z+.092,.007,G,c)
    box((-.74,-.42,Z+.04),(.3,.09,.07),K['black'],.015);rect(-.86,-.45,-.62,-.39,Z+.088,.004,G)
    box((-.30,.38,Z+.07),(.15,.15,.13),cin,.02);box((-.30,.38,Z+.15),(.13,.13,.05),J,.02)
    for y in(-.20,.14):tube([(.86+u,y,Z+.03+.06*max(0,1-abs(u)/.09)) for u in np.linspace(-.17,.17,25)],.02,K['bronze'],5)
    for x in(.78,.94):
        tube([(x,-.46,Z+.115),(x,.2,Z+.115)],.022,K['wood']);tube([(x,-.47,Z+.115),(x,-.44,Z+.115)],.025,G);tube([(x,.20,Z+.115),(x,.23,Z+.115)],.024,G);tube([(x,.23,Z+.115,1),(x,.30,Z+.113,1.15),(x,.36,Z+.11,.7),(x,.41,Z+.106,.08)],.022,mat('hair',srgb('#17110f'),.7))
    light((0,0,.5),.62);mouth('scribe',.198,Z+.06,c);place('sheet',(X-.33,.5,Z),(X+.33,-.5,Z));render('out/scribe.png')
def firering():
    view(1000,330,2.28,78.5,(0,0,.02));K=kit();turned(smooth([(.84,0),(.86,-.05),(.92,-.07),(1.0,-.07),(1.06,-.05),(1.085,0),(1.08,.045),(1.06,.055),(1.04,.045),(1.02,0),(.9,0),(.885,.045),(.865,.055),(.845,.045),(.84,0)],6),K['bronze'])
    for r in(1.062,.863):circle(r,.058,.008,K['gold'])
    circle(1.087,-.005,.006,K['gold']);embers(1,.02,420,7,k0=(.022,.042),power=2.2,ring=(.905,1.015))
    light((0,0,0),.9);mouth('firering',.96,.05);open('out/firering.cut','w').write(repr((at(0,0,.02)[1],.5,1,0,0)));render('out/firering.png')
def crystal(x,y,h,r,lean,m,z=0):
    a=np.arange(7)*math.pi/3+x*3;k=[(r,0),(r*.92,h*.72),(0.0005,h)];V=np.array([[(x+lean[0]*zz+rr*math.cos(t),y+lean[1]*zz+rr*math.sin(t),z+zz) for t in a] for rr,zz in k]);v,f=grid(V);return mesh('c',v,f,m,False)
def ice():
    view(1000,420,2.75,76,(0,0,.16));m=jade('ice',srgb('#1d4f74'),srgb('#5c9fc4'),srgb('#cfeaf6'),scale=1.1,glow=.7,clear=.8);q=2*np.pi/8
    for z0,z1,r0,r1 in((0,.13,1.24,1.22),(.13,.155,1.22,1.17)):
        a=np.arange(9)*q+q/2;V=np.array([[(r*math.cos(t),r*math.sin(t),z) for t in a] for r,z in((r0,z0),(r1,z1),(.0005,z1+.001))]);v,f=grid(V);mesh('s',v,f[:,::-1],m,False)
    rg=np.random.default_rng(4)
    for s in(-1,1):
        for i in range(8):
            h=rg.uniform(.16,.62)*(1 if i<4 else .6);crystal(s*rg.uniform(.82,1.12),rg.uniform(-.32,.3),h,rg.uniform(.035,.075),(s*rg.uniform(.0,.3),rg.uniform(-.1,.1)),m,.12)
    light((0,0,.2),.42);area((0,-4,.3),3,60,(.7,.9,1),(0,0,.2));place('ice top',(-1.17,0,.155),(1.17,0,.155));render('out/ice.png')
def skystone():
    view(500,420,2.5,74,(0,0,0));K=kit();m=jade('sky',srgb('#120c22'),srgb('#3a2a62'),srgb('#9a84d0'),scale=1.4,vein=.5);b=next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED');b.inputs['Roughness'].default_value=.5;b.inputs['Coat Weight'].default_value=0;bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2,radius=1);o=bpy.context.object;rg=np.random.default_rng(11)
    for v in o.data.vertices:v.co*=rg.uniform(.82,1.08)
    o.scale=(1.08,.8,.72);o.rotation_euler=(.9,.5,1.3);o.data.materials.append(m);light((0,0,0),.6);render('out/skystone.png')
def drum():
    view(900,860,3.05,84,(0,0,1.28));K=kit();G=K['gold'];skin=mat('skin',srgb('#d9c6a0'),.6,sss=.15,noise=(srgb('#b89c6c'),1.6,(1,1,1),1.5));cin=mat('cin',srgb('#8f2418'),.55);e=bpy.data.objects.new('e',None);bpy.context.collection.objects.link(e);objs=set(bpy.data.objects)
    lathe([tuple(q) for q in smooth([(.9,-.5),(.98,-.44),(1.08,-.2),(1.1,0),(1.08,.2),(.99,.43),(.985,.47),(.97,.5),(.93,.5)],10)],K['lacquer'],300);lathe([(.935,.492),(.6,.512),(.001,.515)],skin,240)
    circle(.945,.505,.014,G);circle(1.03,.34,.008,G);circle(1.078,.2,.006,G)
    for i in range(36):
        a=i*math.pi/18;bpy.ops.mesh.primitive_uv_sphere_add(radius=.024,location=(1.008*math.cos(a),1.008*math.sin(a),.415));bpy.context.object.data.materials.append(G);bpy.ops.object.shade_smooth()
    for r,w in((.44,.010),(.40,.005)):circle(r,.522,w,cin)
    S=[(0,.40)]+[(.2*math.sin(t)*1,.2+.2*math.cos(t)) for t in np.linspace(0,math.pi,24)]+[(-.2*math.sin(t),-.2+.2*math.cos(t)) for t in np.linspace(0,math.pi,24)];tube([(x,y,.522) for x,y in S],.010,cin,4)
    for y in(.2,-.2):circle(.045,.522,.009,cin,(0,y))
    for o in set(bpy.data.objects)-objs:
        if o is not e:o.parent=e
    e.rotation_euler=(math.pi/2-.06,0,-.26);e.location=(0,0,1.5)
    for s in(-1,1):
        t=np.linspace(0,1,30);x=lambda k:s*(1.2+.10*math.sin(k*math.pi)-.16*k**2);tube([(x(k),.0,.06+1.5*k,1-.25*k) for k in t],.06,K['black']);tube([(x(k),-.062+.012*k,.06+1.5*k) for k in t],.008,G,4)
        tube([(s*1.06,0,1.53),(s*1.17,0,1.53)],.035,K['bronze']);tube([(s*1.2,-.5,.03,1.2),(s*1.2,-.2,.06),(s*1.2,0,.10),(s*1.2,.2,.06),(s*1.2,.5,.03,1.2)],.05,K['black'])
    tube([(-1.22,0,.18),(1.22,0,.18)],.045,K['black']);tube([(-1.16,-.05,.19),(1.16,-.05,.19)],.008,G,4);light((0,0,1.4),.9);render('out/drum.png')
def needle():
    view(90,640,2.45,90,(0,0,0));K=kit();sil=mat('sil',srgb('#e6ebf3'),.35,.6);J=jade('jd',srgb('#1c6a50'),srgb('#4fae8a'),srgb('#cdeedd'),scale=6);tube([(0,0,-1.17,.2),(0,0,-.95,.75),(0,0,.5,1)],.045,sil)
    tube([(.058*math.cos(t),.058*math.sin(t),.42+.5*t/(26*math.pi)) for t in np.linspace(0,26*math.pi,520)],.014,K['gold'],3);bpy.ops.mesh.primitive_uv_sphere_add(radius=.1,location=(0,0,1.03));bpy.context.object.data.materials.append(J);bpy.ops.object.shade_smooth();circle(.06,.935,.015,K['gold']);light((0,0,0));render('out/needle.png')
def bath():
    """wide and low, so you sit in it facing us, sunk to the chest"""
    view(1200,600,3.56,70,(0,0,.36));K=kit();N=52;H=.66;n=50;zz=np.linspace(0,H,n);th=np.linspace(0,2*np.pi,2401);f=zz/H;R=1.42+.13*f+.03*np.sin(f*np.pi);g=np.abs(((th*N/(2*np.pi))%1)-.5)*2;cut=.022*np.clip((g-.9)/.1,0,1)
    a,F=grid(np.stack([(R[:,None]-cut)*np.cos(th),(R[:,None]-cut)*np.sin(th),np.repeat(zz[:,None],2401,1)],-1));mesh('st',a,F[:,::-1],grain('stave','#24110b','#55301f','#87593a',along=(5,5,.35)))
    rz=lambda q:float(np.interp(q,zz,R))
    for z,h in((.13,.05),(.49,.05)):
        turned([(rz(z-h)+.004,z-h),(rz(z-h)+.028,z-h+.012),(rz(z+h)+.028,z+h-.012),(rz(z+h)+.004,z+h)],K['bronze'],seg=400)
        for q in(z-h+.006,z+h-.006):circle(rz(q)+.026,q,.007,K['gold'])
    turned(smooth([(1.47,H-.03),(1.55,H-.015),(1.575,H+.02),(1.56,H+.055),(1.49,H+.065),(1.42,H+.055),(1.395,H+.02)],6),K['bronze'],seg=400);circle(1.553,H+.06,.008,K['gold']);circle(1.425,H+.062,.007,K['gold']);turned([(1.395,H+.03),(1.36,.4),(1.3,.12),(.001,.1)],K['inside'])
    # a beast's ring to lift it by on either side, and one before us
    for an in(-math.pi/2,-math.pi/2-.95,-math.pi/2+.95):
        r=rz(.33)+.03;P=lambda d,z,o=0:((r+o)*math.cos(an)+d*math.sin(an),(r+o)*math.sin(an)-d*math.cos(an),z)
        bpy.ops.mesh.primitive_uv_sphere_add(radius=.07,location=P(0,.365));o=bpy.context.object;o.scale=(1,1,.85);o.data.materials.append(K['bronze']);bpy.ops.object.shade_smooth()
        tube([P(.085*math.sin(t),.295+.085*math.cos(t),.05) for t in np.linspace(0,2*np.pi,60)],.014,K['gold'],5)
    for an in np.linspace(0,2*np.pi,7)[:-1]+.52:tube([((1.36+.06*k)*math.cos(an),(1.36+.06*k)*math.sin(an),-.10+.12*k) for k in(0,.5,1)],.08,K['bronze'])
    light((0,0,.5),.95);mouth('bath',1.395,H+.03);mouth('bath water',1.37,H-.05);cx,cy=at(0,0,H+.03);open('out/bath.cut','w').write(repr((cy,cx,at(1.395,0,H+.03)[0]-cx,at(0,-1.395,H+.03)[1]-cy,0)));render('out/bath.png')
def bathsand():
    """iron sand heaped in the bath where he sits: the bath's own view, so it lies over it"""
    view(1200,600,3.56,70,(0,0,.36));m=mat('sand',srgb('#17181c'),.7,.35,noise=(srgb('#4c505a'),30,(1,1,1),1),bump=.9);rr=np.linspace(0,1.385,120);th=np.linspace(0,2*np.pi,481);R,T=np.meshgrid(rr,th,indexing='ij')
    Z=.60+.13*np.exp(-(R/.62)**2)+.012*np.sin(R*30+1.6*np.sin(T*3)+.8*np.sin(T*7))*np.clip(R*2,0,1);v,f=grid(np.stack([R*np.cos(T),R*np.sin(T),Z],-1));mesh('s',v,f,m);light((0,0,.5),.6);open('out/bathsand.cut','w').write(repr((at(0,0,.62)[1],.5,1,0,0)));render('out/bathsand.png')
def study():
    """a low desk, a book of bamboo slips unrolled on it, scrolls and a lamp"""
    view(1200,560,3.3,64,(0,0,.38));K=kit();G=K['gold'];Z=.52;top=grain('top','#2a140d','#5c3320','#8a5a3a');bam=mat('bam',srgb('#b98f4e'),.6,0,sss=.05,noise=(srgb('#e0bd7c'),4,(9,1,1),1.3),bump=.3);ink=mat('ink',srgb('#120c0a'),.7);cord=mat('cord',srgb('#7c1f18'),.8);J=jade('jd',srgb('#1c6a50'),srgb('#4fae8a'),srgb('#cdeedd'),scale=2.5)
    box((0,0,Z-.035),(2.9,1.1,.07),top,.02);tube([(-1.45,-.555,Z-.035),(1.45,-.555,Z-.035)],.009,G,4);rect(-1.38,-.48,1.38,.48,Z+.002,.005,G);box((0,-.5,Z-.11),(2.5,.03,.09),K['lacquer'],.01)
    for s in(-1,1):
        tube([(s*1.46,-.565,Z+.03),(s*1.46,.565,Z+.03)],.05,K['lacquer']);tube([(s*1.47,-.58,Z+.08),(s*1.47,.58,Z+.08)],.008,G,4)
        for y in(-.46,.46):
            t=np.linspace(0,1,24);tube([(s*(1.24-.07*math.sin(k*math.pi)+.10*k**3),y*(1+.05*k**3),Z-.06-k*.46,1.35-.5*k+.5*max(0,k-.86)/.14) for k in t],.07,K['lacquer'])
    rg=np.random.default_rng(3);n=25;w=.062
    for i in range(n):
        x=(i-(n-1)/2)*w;u=abs(x)/(n/2*w);zc=Z+.018+.05*max(0,u-.82)/.18
        box((x,-.03+rg.uniform(-.004,.004),zc),(w*.9,.70,.022),bam,.006)
        y=.27
        while y>-.30:
            for q in range(3):
                dx,dy=rg.uniform(-.014,.014),rg.uniform(-.012,.012);b=rg.uniform(0,1)>.45;l=.013
                tube([(x+dx-(l if b else 0),y+dy-(0 if b else l),zc+.0125),(x+dx+(l if b else 0),y+dy+(0 if b else l),zc+.0125)],.0032,ink,3)
            y-=.052
    for y in(.22,-.20):tube([((i-(n-1)/2)*w/2,y+.006*math.sin(i*1.6),Z+.033+.05*max(0,abs((i-(n-1)/2)*.5)/(n/2)-.82*1)/.18) for i in range(-n//2+1,n+n//2)],.006,cord,4)
    for s in(-1,1):
        for k in range(3):
            r=.075+.018*k;c=(s*(.79+.06),Z+.085);tube([(c[0]+r*math.cos(t)*.9,-.03+yy,c[1]+r*math.sin(t)*.9) for yy in(0,) for t in np.linspace(0,2*np.pi,9)],.02,bam,3)
        bpy.ops.mesh.primitive_cylinder_add(radius=.095,depth=.70,vertices=18,location=(s*.85,-.03,Z+.095),rotation=(math.pi/2,0,0));bpy.context.object.data.materials.append(bam)
    # scrolls rolled on the left, tied in gold, with jade ends
    for x,y,z,an in((-1.17,-.1,.07,.1),(-1.16,.16,.07,-.06),(-1.165,.03,.19,.03)):
        d=(math.sin(an),math.cos(an));E=lambda k:(x+d[0]*k,y+d[1]*k-.0,Z+z);m=mat('pp%g'%z,srgb('#d9c08a'),.8,0,noise=(srgb('#b9985c'),3,(1,1,1),1))
        tube([E(-.30),E(.30)],.062,m);tube([E(-.37),E(-.31)],.03,J);tube([E(.31),E(.37)],.03,J);tube([(E(0)[0]+.066*math.cos(t),E(0)[1],E(0)[2]+.066*math.sin(t)) for t in np.linspace(0,2*np.pi,30)],.009,G,4)
    # the lamp: a bronze dish on a stem, its flame lit by the scene
    c=(1.17,.08);turned(smooth([(.001,Z),(.15,Z),(.16,Z+.02),(.13,Z+.04),(.04,Z+.07),(.03,Z+.2),(.045,Z+.26),(.03,Z+.30),(.05,Z+.34),(.15,Z+.37),(.165,Z+.40),(.15,Z+.405),(.12,Z+.385),(.001,Z+.38)],6),K['bronze'],c);circle(.155,Z+.402,.006,G,c);circle(.15,Z+.02,.006,G,c);turned([(.118,Z+.388),(.001,Z+.388)],mat('wax',srgb('#e6c784'),.5,sss=.3),c);tube([(c[0],c[1],Z+.38),(c[0],c[1],Z+.43)],.008,ink)
    point((c[0],c[1]-.02,Z+.5),7,(1,.62,.28),.06);light((0,0,.5),.6);place('study flame',(c[0]-.07,c[1],Z+.62),(c[0]+.07,c[1],Z+.40));place('study book',(-.75,.32,Z),(.75,-.38,Z));render('out/study.png')
def dummy():
    """the training post of the Parry (minigames/SparGame.tsx, whose POINTS these are) and of the drills: 16 by 10, so an arm's end at x%, y% lies there"""
    sc=4.0;view(1280,800,sc,90,(0,0,0));K=kit();G=K['gold'];q=lambda x,y:((x/100-.5)*sc,(.5-y/100)*sc*800/1280);wood=grain('dw','#2b160d','#6a3d23','#a06f45',along=(5,5,.35));arm=grain('da','#3a2112','#7d4f2d','#b88553',along=(.35,5,5));rope=mat('rope',srgb('#8d7148'),.9,0,noise=(srgb('#5d4729'),14,(1,1,1),1),bump=.6)
    turned(smooth([(.001,-1.02),(.235,-1.02),(.24,-.9),(.235,.7),(.25,.86),(.24,.95),(.2,1.0),(.001,1.01)],8),wood);turned(smooth([(.2,-1.20),(.62,-1.20),(.66,-1.16),(.64,-1.10),(.5,-1.06),(.42,-.98),(.32,-.95),(.2,-.95)],8),worn(mat('st',srgb('#55534e'),.85,0,noise=(srgb('#8a867c'),3,(1,1,1),1.2),bump=.6),(.7,.9),srgb('#a7a294'),srgb('#22201d'),.3,.6))
    for z in(.90,-.93):turned([(.235,z-.04),(.262,z-.03),(.262,z+.03),(.235,z+.04)],K['bronze']);circle(.262,z-.03,.006,G);circle(.262,z+.03,.006,G)
    for z0 in(.20,-.62):
        for i in range(6):circle(.25,z0+i*.034,.018,rope)
    for i,(x,y) in enumerate(((33,30),(69,47),(31,66))):
        X,z=q(x,y);s=1 if X>0 else -1;tube([(s*.10,-.06,z,1.1),(X*.55,-.10,z,1.0),(X,-.14,z,.86)],.088,arm)
        tube([(s*.245,-.075,z),(s*.285,-.08,z)],.115,K['bronze']);tube([(X-s*.13,-.13,z),(X+s*.02,-.14,z)],.088,K['bronze']);tube([(X-s*.13,-.13,z),(X-s*.115,-.13,z)],.096,G);
        bpy.ops.mesh.primitive_uv_sphere_add(radius=.086,location=(X+s*.02,-.14,z));o=bpy.context.object;o.scale=(.55,1,1);o.data.materials.append(K['bronze']);bpy.ops.object.shade_smooth()
        bpy.ops.mesh.primitive_cylinder_add(radius=.075,depth=.03,vertices=48,location=(X,-.232,z),rotation=(math.pi/2,0,0));bpy.context.object.data.materials.append(G)
    light((0,0,0),.9);render('out/dummy.png')
SIZE=dict(kitchen=640,forge=760,scribe=720,bathsand=900,firering=720,ice=720,skystone=200,drum=560,needle=200,bath=900,study=860,dummy=960)
COLD=dict(ice=dict(calm=1.35,paper=(.93,1,1.04),line=.8),skystone=dict(calm=1.1,paper=(1,1,1)))   # ice and crystal keep their own light
def split(src,cy,cx,rx,ry,dy):
    """what stands before you and what behind: cut along the near edge of the opening"""
    im=Image.open(src).convert('RGBA');w,h=im.size;x=(np.arange(w)+.5)/w;e=cy*h+dy*h+ry*h*np.sqrt(np.clip(1-((x-cx)/rx)**2,0,1));y=np.arange(h)[:,None]+.5;k=np.clip(y-e[None]+.5,0,1);a=np.asarray(im).astype(float);f=a.copy();f[...,3]*=k;b=a.copy();b[...,3]*=1-k*.999
    Image.fromarray(f.astype(np.uint8)).save(src[:-4]+'_front.png');Image.fromarray(a.astype(np.uint8)).save(src[:-4]+'_back.png')
if __name__=='__main__':
    os.makedirs('out',exist_ok=True);a=sys.argv[1:]
    if a and a[0].startswith('to='):
        for n in a[1:] or SIZE:
            p='out/%s.png'%n;d=a[0][3:]+'/src/art/play/'
            if n in('bath','bathsand','firering'):
                sys.path.insert(0,'.');M=eval(open('out/%s.cut'%n).read());split(p,*M)
                finish('out/%s_front.png'%n,d+n+'_front.webp',SIZE[n],ink=0);halves(paint(p,None,SIZE[n]),d+n+'_front.webp',d+n+'_back.webp');print(n)
            elif n=='needle':
                Image.open(p).rotate(90,expand=True).save('out/needle_h.png');paint('out/needle_h.png',d+n+'.webp',200);print(n)
            else:paint(p,d+n+'.webp',SIZE[n],**COLD.get(n,{}));print(n)
    else:
        for n in a:globals()[n]()
