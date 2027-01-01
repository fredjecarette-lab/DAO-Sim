"""The things you touch in the minigames (src/art/play): the jade button, the bronze dial, trunk and axe, float, timber, Qi vessel, planter, star, rail."""
import sys
from pieces import *
def shade(o,**at):
    for k,a in at.items():
        x=o.data.attributes.new(k,'FLOAT','POINT');x.data.foreach_set('value',np.asarray(a,np.float32).reshape(-1))
def surf(X,Y,Z,m,flip=False,**at):
    V,F=grid(np.stack([X,Y,Z],-1));o=mesh('s',V,F[:,::-1] if flip else F,m);shade(o,**at);return o
def strip(n,H=120,wd=9):
    """n running keys, side by side"""
    im=Image.new('L',(n*H,H),0);d=ImageDraw.Draw(im)
    for i in range(n):key(d,i*H,0,H*.96,True,wd)
    return ND.gaussian_filter(np.asarray(im)/255.,1.5)
def round_key(R,T,r0,r1,n):
    s=strip(n);H,W=s.shape;t=(R-r0)/(r1-r0);v=ND.map_coordinates(s,[np.clip(1-t,0,1)*(H-1),((-T/(2*np.pi))%1)*(W-1)],order=1);return v*((t>0)&(t<1))
def soft(k=1,z=0):
    area((-3.2,3.6,5.5),2.4,430*k,(1,.96,.9));area((5,-1,4),4,150*k,(.8,.9,1));area((0,-6,1.4),3,170*k,(1,.95,.85))
N=1200;yy,xx=np.mgrid[0:N,0:N]/(N-1)*2-1;R=np.hypot(xx,yy);T=np.arctan2(-yy,xx)
band=lambda r,w:np.clip(1-((R-r)/w)**2,0,1)**.5
BRONZE=lambda:inlaid('br',srgb('#2c1a0c'),srgb('#54391b'),gold=(.86,.56,.18),grough=.2,rough=.32,coat=.5,n=(2.5,(1,1,1),1.2))
LACQ=lambda:inlaid('lq',srgb('#2a0a08'),srgb('#5a1712'),rough=.2,coat=.9,n=(1.2,(1,5,1),.8))
FACET=lambda:mat('fc',(.92,.56,.16),.28,.3,coat=.7)
def orb():
    # a jade cushion in a gold-keyed bronze rim
    reset(420,420,64);k=round_key(R,T,.845,.955,36);h=.05*bevel(k,3)+.05*band(.815,.02)+.06*band(.975,.025);g=np.maximum(k,((band(.815,.02)>0)|(band(.975,.025)>0))*1.)
    prof=[(.79,.0),(.795,.16)]+[(r,.2) for r in np.linspace(.8,.96,160)]+[(.985,.17),(1,.1),(1,0)];f=[sampler(q,1) for q in (h,g)]
    o=lathe(prof,BRONZE(),512,lambda X,Y:f[0](X,Y)*(np.hypot(X,Y)<.985));attr(o,'g',lambda x,y,z:np.maximum(f[1](x,y),(np.hypot(x,y)>.975)*1.)*(np.hypot(x,y)>.798));attr(o,'d',lambda x,y,z:(np.hypot(x,y)<.96)*(1-f[1](x,y))*.75)
    n=16;q=np.pi*2/n;a=(T%q)/q-.5;t=np.clip((R-.56)/.18,0,1);pm=(np.abs(a)<.47*np.sin(np.pi*np.clip(t*.86+.14,0,1))**.55)&(R>.565)&(R<.735);pet=bevel(pm.astype(float),20)
    hj=.045*ND.gaussian_filter(pet,1.5)+.03*band(.53,.02);d=np.clip((R>.555)&(R<.745)&~pm,0,1)*.6;p=.25*pm;s=[sampler(x,1) for x in (hj,d,p)]
    m=jade('orb',srgb('#0c7a4b'),srgb('#35ad77'),srgb('#b4efcd'),scale=1.7)
    pj=[(r,.16+.26*np.sqrt(max(0,1-(r/.79)**2))) for r in np.linspace(0,.788,300)];o=lathe(pj,m,512,lambda X,Y:s[0](X,Y));attr(o,'d',lambda x,y,z:s[1](x,y));attr(o,'p',lambda x,y,z:s[2](x,y));attr(o,'g',lambda x,y,z:x*0)
    cam(2.06,0);soft();area((-.5,1.4,6),1.2,90);render('out/orb.png')
def dial():
    # the eight trigrams in open wire, li at the top, heaven's order: three fine rings, the trigrams between them, a bead on every half hour
    reset(1000,1000,48);M=GOLD();tg=[(1,0,1),(0,0,0),(1,1,0),(1,1,1),(0,1,0),(1,0,0),(0,0,1),(0,1,1)]
    def wire(r,w):bpy.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=w,major_segments=360,minor_segments=16);bpy.context.object.data.materials.append(M);bpy.ops.object.shade_smooth()
    def bar(x0,y0,x1,y1,w):
        c=bpy.data.curves.new('b','CURVE');c.dimensions='3D';c.bevel_depth=w;c.bevel_resolution=3;c.use_fill_caps=True;q=c.splines.new('POLY');q.points.add(1);q.points[0].co=(x0,y0,0,1);q.points[1].co=(x1,y1,0,1);o=bpy.data.objects.new('b',c);bpy.context.collection.objects.link(o);c.materials.append(M)
    def bead(r,a,w):bpy.ops.mesh.primitive_uv_sphere_add(radius=w,location=(r*math.cos(a),r*math.sin(a),0));bpy.context.object.data.materials.append(M);bpy.ops.object.shade_smooth()
    wire(.99,.0052);wire(.965,.0026);wire(.855,.0038)
    for i,bars in enumerate(tg):
        a=math.pi/2-i*math.pi/4;c,q=math.cos(a),math.sin(a)
        for j,b in enumerate(bars):
            r=.888+j*.022
            for u0,u1 in(((-.05,.05),) if b else ((-.05,-.011),(.011,.05))):bar(r*c+u0*q,r*q-u0*c,r*c+u1*q,r*q-u1*c,.0046)
    for i in range(48):
        if i%6:bead(.91,i*math.pi/24+math.pi/2,.0115 if i%6==3 else .0045)
    cam(2.03,0);soft(1.1);area((0,0,8),7,90,(1,.9,.7));area((-3,4,4),2,200,(1,.95,.85));render('out/dial.png')
def sight():
    # a hunter's ring: slim bronze with four arrowheads pointing in
    reset(520,520,48);G=GOLD();torus(0,0,.80,.026,G);torus(0,0,.72,.010,G)
    o=lathe([(.725,0),(.73,.03),(.79,.03),(.795,0)],BRONZE(),400);attr(o,'g',lambda x,y,z:((np.arctan2(y,x)*24/np.pi)%2<.35)*1.);attr(o,'d',lambda x,y,z:x*0)
    J=jade('s',srgb('#0c7a4b'),srgb('#35ad77'),srgb('#b4efcd'),scale=4)
    for i in range(4):
        a=i*np.pi/2;c,s=math.cos(a),math.sin(a);P=np.array([(.50,0,.0),(.70,.055,0),(.92,0,0),(.70,-.055,0),(.70,0,.2)]);V=np.stack([P[:,0]*c-P[:,1]*s,P[:,0]*s+P[:,1]*c,P[:,2]+.03],-1);mesh('a',V,np.array([(0,4,1),(1,4,2),(2,4,3),(3,4,0)])[:,::-1],FACET(),False)
        bpy.ops.mesh.primitive_uv_sphere_add(radius=.045,location=(.80*math.cos(a+np.pi/4),.80*math.sin(a+np.pi/4),.02),segments=32,ring_count=16);bpy.context.object.data.materials.append(J);bpy.context.object.data.polygons.foreach_set('use_smooth',[True]*len(bpy.context.object.data.polygons))
    cam(1.92,0);soft(1.1);render('out/sight.png')
def trunk():
    # an old trunk with its roots; the same trunk with three axe cuts, bitten in from the right and a little from the front
    rs=np.random.RandomState(5);n,mm=1300,900;y=5.2*(1-np.linspace(0,1,n)[:,None]);u=np.linspace(-np.pi*.5,np.pi*.5,mm)[None]
    big=ND.gaussian_filter(rs.randn(n,mm),(70,9),mode='wrap');big/=big.std();fine=ND.gaussian_filter(rs.randn(n,mm),(16,3));fine/=fine.std();wob=ND.gaussian_filter(rs.randn(n,mm),(110,60));wob/=wob.std()
    ph=u*13+wob*1.5+np.sin(y*2.1+u*3)*.35;ridge=np.abs(np.sin(ph))**.45;cr=np.abs(np.sin(y*3.1+wob*1.8+np.floor(ph/np.pi)*2.3))**.18;b=ridge*(.62+.38*cr)+.10*fine+.12*big
    base=.92+.05*np.sin(y*1.1)+.55*np.exp(-y/.42)+.10*np.exp(-(5.2-y)/.5);r=base*(1+.42*np.exp(-y/.38)*np.cos(u*5+.6))+.105*(b-.6);X=r*np.sin(u);Y=np.repeat(y,mm,1);Z=r*np.cos(u);f=math.radians(64)
    for cut in (0,1):
        reset(620,1040,56);z=Z.copy();c=np.zeros((n,mm));gone=np.zeros((n,mm),bool)
        for yc in (4.06,2.91,1.77) if cut else ():
            dp=(y-yc)/.40;lim=base*(.12+np.abs(dp)*.88);pl=(lim-X*math.cos(f))/math.sin(f)+.012*fine;k=(np.abs(dp)<1)&(pl<z);z=np.where(k,pl,z);c=np.maximum(c,k*1.);gone|=k&(pl<-np.sqrt(np.clip(base**2-X**2,0,9)))
        m=inlaid('bk',srgb('#3f2d20'),srgb('#7c5f45'),gold=srgb('#f0c88a'),grough=.55,rough=.78,coat=.04,n=(1.6,(1,.35,1),1.4),bump=.25)
        nt=m.node_tree;B=next(q for q in nt.nodes if q.type=='BSDF_PRINCIPLED');[nt.links.remove(l) for l in list(B.inputs['Metallic'].links)]
        ring=.5+.5*np.sin(np.hypot(X,z)*42+wob*1.2);V,F=grid(np.stack([X,Y,z],-1));K=~gone.reshape(-1);F=F[K[F].all(1)];o=mesh('t',V,F[:,::-1],m);shade(o,g=c*(.62+.38*ring),d=np.clip(1.15-b*1.05,0,1)*(1-c)*.95)
        cam(5.2,0,target=(0,2.6,0));area((-6,6,7),4,1500,(1,.93,.82),(0,2.6,0));area((7,1,4),4,620,(.7,.88,1),(0,2.6,0));area((0,-3,6),4,200,(1,.8,.6),(0,1,0));render('out/trunk%s.png'%('_cut' if cut else ''))
def axe():
    reset(560,560,64);w=mat('h',srgb('#7a4a24'),.35,coat=.5,noise=(srgb('#c08a4e'),2.2,(.4,6,6),1));G=GOLD();st=inlaid('st',srgb('#5b6672'),srgb('#c9d3da'),rough=.26,grough=.2,n=(3,(1,1,1),1.5));B=next(q for q in st.node_tree.nodes if q.type=='BSDF_PRINCIPLED')
    # the haft, gently bent; the head: a bearded blade
    t=np.linspace(0,1,200)[:,None];a=np.linspace(0,2*np.pi,49)[None];cx=.10*np.sin(t*np.pi*1.4);cy=-1.7+3.25*t;rr=.085+.02*np.cos(t*np.pi*2)+.03*(t<.04);surf(cx+rr*np.cos(a),cy+0*a,rr*.8*np.sin(a),w)
    M=700;Y2,X2=np.mgrid[0:M,0:M]/(M-1.);X=X2*1.5-1.25;Y=1.72-Y2*1.35
    s=np.clip((X+.02)/-1.0,0,1);top=1.34+.20*s**1.6;bot=1.02-.62*s**2.1;edge=-1.0-.13*np.cos(np.clip((Y-.95)/.62,-1,1)*np.pi/2)*1.0;ins=(X<.22)&(X>edge)&(Y<np.where(X>0,1.36,top))&(Y>np.where(X>0,1.0,bot))
    dd=ND.distance_transform_edt(ins)/M*1.5;hz=np.clip(dd/.05,0,1)**.5*.15*(1-.55*s);bl=np.clip((X-edge)/.24,0,1);hz=hz*(.35+.65*bl**.7);gl=ins&(np.abs((X-edge)-.29)<.014);sp=glyph('雲',M,.20,.60,.42)*ins
    for z,sg in ((0,1),):surf(X,Y,hz+.03+.02*gl+.02*ND.gaussian_filter(sp,1),st,False,g=np.maximum(gl*1.,sp),d=np.clip(1-bl,0,1)*0) if False else None
    V,F=grid(np.stack([X,Y,hz+.04+.02*gl+.018*ND.gaussian_filter(sp,1)],-1));K=ins.reshape(-1);F=F[K[F].all(1)];o=mesh('hd',V,F[:,::-1],st);shade(o,g=np.maximum(gl*1.,sp),d=(1-np.clip(dd/.012,0,1))*.8)
    for yb in (.98,1.38):bpy.ops.mesh.primitive_cylinder_add(radius=.115,depth=.06,location=(.10*math.sin((yb+1.7)/3.25*np.pi*1.4),yb,0),rotation=(math.pi/2,0,0));bpy.context.object.data.materials.append(G)
    cam(3.6,0,target=(-.3,0,0));soft(1.5);render('out/axe.png')
def side(scale,z,w,h,s=64,tilt=80):
    reset(w,h,s);o=cam(scale,0);a=math.radians(tilt);o.rotation_euler=(a,0,0);o.location=Vector((0,-30*math.sin(a),z+30*math.cos(a)));bpy.data.cameras[0].clip_end=300
def slight(k,z,s=1):
    area((-5*s,-6*s,z+5*s),4*s,900*k,(1,.94,.85),(0,0,z));area((6*s,-4*s,z),4*s,330*k,(.75,.88,1),(0,0,z));area((0,5*s,z+5*s),4*s,320*k,(1,.88,.7),(0,0,z))
def turned(prof,m,gold=lambda z,t:z*0,dark=lambda z,t:z*0,rel=None,seg=361,q=420):
    from scipy.interpolate import PchipInterpolator as PI
    p=np.array(prof,float);s=np.concatenate([[0],np.cumsum(np.hypot(*np.diff(p,axis=0).T)+1e-6)]);qq=np.linspace(0,s[-1],q);r=PI(s,p[:,0])(qq);z=PI(s,p[:,1])(qq);t,_=np.meshgrid(np.linspace(0,2*np.pi,seg),qq);RR=np.repeat(r[:,None],seg,1);ZZ=np.repeat(z[:,None],seg,1)
    if rel:RR=RR+rel(ZZ,t)
    return surf(RR*np.cos(t),RR*np.sin(t),ZZ,m,False,g=gold(ZZ,t),d=dark(ZZ,t),p=ZZ*0)
def flt():
    side(3.3,0,240,760);J=jade('fl',srgb('#0c7a4b'),srgb('#35ad77'),srgb('#b4efcd'),scale=1.6);rl=inlaid('rl',srgb('#8d120c'),srgb('#cf2f1d'),rough=.12,coat=1,n=(2,(1,1,1),1));bpy.context.scene.camera.data.ortho_scale=3.4
    turned([(0,1.62),(.035,1.6),(.04,1.0),(.05,.72)],rl,lambda z,t:((z>1.45)|((z>1.1)&(z<1.16)))*1.)
    turned([(.05,.72),(.10,.70),(.16,.55),(.27,.25),(.30,.02),(.29,-.02)],rl,lambda z,t:((np.abs(z-.66)<.03)|(np.abs(z-.05)<.05))*1.)
    turned([(.29,-.02),(.28,-.10),(.21,-.42),(.12,-.72),(.06,-.86),(.04,-.9)],J,lambda z,t:(z<-.8)*1.);turned([(.02,-.9),(.022,-1.45),(.055,-1.5),(.05,-1.6),(0,-1.64)],GOLD());slight(.42,0,.6);render('out/float.png')
def pad():
    reset(640,460,48);n=400;r=np.linspace(0.001,1,n)[:,None];t=np.linspace(.13,2*np.pi-.13,900)[None];w=1+.02*np.sin(t*9)+.012*np.sin(t*23);X=r*w*np.cos(t);Y=r*w*np.sin(t);V_=np.abs(((t*11/np.pi)%1)-.5);vein=np.exp(-((V_-.0)*r/.02)**2)*(r<.96);fork=np.exp(-((np.abs(V_-.28*np.clip((r-.55)/.45,0,1)))*r/.016)**2)*(r>.55)
    ve=np.maximum(vein,fork);Z=.05*r**2+.10*np.clip((r-.9)/.1,0,1)**1.5+.03*np.sin(t*5)*r**2-.02*ve
    m=inlaid('pd',srgb('#24603f'),srgb('#6fae72'),gold=srgb('#cfe6a4'),grough=.4,rough=.34,coat=.6,sss=.25,n=(1.6,(1,1,1),1.2));nt=m.node_tree;B=next(q for q in nt.nodes if q.type=='BSDF_PRINCIPLED');[nt.links.remove(l) for l in list(B.inputs['Metallic'].links)]
    surf(X,Y,Z,m,False,g=ve*.55+np.clip((r-.975)/.025,0,1)*(1+0*t)*.6,d=.35*np.exp(-(r/.12)**2)*(1+0*t));bpy.context.scene.world.node_tree.nodes['Background'].inputs[1].default_value=.7
    for x,y_,s in ((.35,.2,.05),(-.4,-.3,.035),(-.1,.5,.03)):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=s,location=(x,y_,.05),segments=32,ring_count=16);o=bpy.context.object;o.scale.z=.6;o.data.materials.append(mat('dr',(.8,.95,1),.03,trans=.6,coat=1));o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons))
    cam(2.12,48);soft(.8);render('out/pad.png')
def box(x0,x1,y0,y1,z,m,bev=.03):
    bpy.ops.mesh.primitive_cube_add(location=((x0+x1)/2,(y0+y1)/2,z/2));o=bpy.context.object;o.scale=((x1-x0)/2,(y1-y0)/2,z/2);bpy.ops.object.transform_apply(scale=True);b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=4;o.data.materials.append(m);return o
def beam():
    # red lacquer, a gold key at both ends, a painted cloud panel between (units: 1 = the beam's height)
    c=110;L=17.4;W=int(L*c);H=c;y2,x2=np.mgrid[0:H,0:W].astype(float);X=x2/c;Y=y2/c;ex=np.minimum(X,L-X)
    im=Image.new('L',(W,H),0);d=ImageDraw.Draw(im);U=int(.62*c)
    for i in range(3):key(d,int(.28*c)+i*U,int(.19*c),U*.97,True,7);key(d,W-int(.28*c)-(i+1)*U,int(.19*c),U*.97,True,7)
    k=np.asarray(im)/255.;ln=((np.abs(Y-.09)<.025)|(np.abs(Y-.91)<.025)|(np.abs(ex-.12)<.03)|(np.abs(ex-2.32)<.035))*1.
    s=ex-2.55;cl=np.zeros((H,W))
    for a,b_,r in ((.45,.5,.27),(.95,.56,.2),(1.32,.6,.14)):
        rr=np.hypot(s-a,Y-b_);cl=np.maximum(cl,(np.abs(rr-r)<.022)*1.);cl=np.maximum(cl,((np.abs(rr-r*.45)<.02))*1.)
    e=np.minimum.reduce([X,L-X,Y,1-Y]);prof=.24*np.sqrt(np.clip(1-((Y-.5)/.5)**4,0,1));g=np.clip(k+ln+cl,0,1);reset(1392,96,48)
    field(prof+.03*bevel(g,2.5),0,L,0,1,inlaid('bm',srgb('#6d150d'),srgb('#a92a1a'),rough=.18,coat=.9,n=(1.2,(.25,3,1),.8)),g,np.zeros((H,W))+.4*(ex<2.3)*(1-g))
    cam(L*1.004,0,target=(L/2,.5,0));area((-2,9,6),7,2300,(1,.93,.82),(6,.5,0));area((20,4,8),7,1800,(1,.93,.86),(12,.5,0));area((9,-7,4),6,500,(.75,.86,1),(9,.5,0));render('out/beam.png')
def post():
    # a red column on a stone drum, a blue-green bracket set on its head (one bracket arm wide: 44 units of the scene)
    reset(420,1140,48);red=inlaid('rd',srgb('#6d150d'),srgb('#a92a1a'),rough=.18,coat=.9,n=(.08,(3,.25,1),.8));G=GOLD();blue=inlaid('bl',srgb('#0d4a48'),srgb('#1d6f63'),rough=.3,coat=.6,n=(.03,(1,1,1),1));stone=mat('sn',srgb('#77746c'),.7,noise=(srgb('#a39d90'),.12,(1,1,1),1.5),bump=.35)
    for x0,x1,y0,y1,z,m in ((-22,22,112.5,118.5,8,blue),(-13,13,104,112.5,10,blue),(-16.5,-10.5,107,112.5,7,blue),(10.5,16.5,107,112.5,7,blue)):box(x0,x1,y0,y1,z*2,m,1.2)
    for x0,x1,y0,y1,z in ((-22.4,22.4,117.4,118.9,17),(-22.4,22.4,112.0,113.2,17),(-13.4,13.4,103.4,104.8,21),(-8.4,8.4,99,100.6,18.5),(-8.4,8.4,94.4,95.8,18.5)):box(x0,x1,y0,y1,z,G,.5)
    for x in (-15,0,15):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=1.7,location=(x,115.4,16),segments=24,ring_count=12);bpy.context.object.data.materials.append(G)
    y=np.linspace(9,104,300)[:,None];a=np.linspace(-np.pi/2,np.pi/2,160)[None];r=7.8*(1+0*y)
    def col(y,r,m,g,d):surf(r*np.sin(a),y+0*a,r*np.cos(a),m,True,g=g,d=d)
    q=a*7.8;ph=(q%3.9)/3.9-.5;yy_=y+0*a;pt=((np.abs(yy_-97.3)<1.1)&(np.abs(ph)<.18))*1.;col(y,r,red,pt,(yy_>95.8)*(yy_<99)*.6*(1-pt))
    y=np.linspace(0,10.5,120)[:,None];r=11+4*np.sin(np.clip(y/10.5,0,1)*np.pi)**.8;surf(r*np.sin(a),y+0*a,r*np.cos(a),stone,True,g=0*(y+a),d=0*(y+a))
    cam(119.4,0,dist=200,target=(0,59.5,0));bpy.data.cameras[0].clip_end=500;area((-90,120,120),70,900000,(1,.93,.82),(0,60,0));area((110,20,90),70,360000,(.75,.88,1),(0,60,0));area((0,-60,90),60,120000,(1,.8,.6),(0,20,0));render('out/post.png')
def mallet():
    reset(420,480,56);w=mat('h',srgb('#7a4a24'),.35,coat=.5,noise=(srgb('#c08a4e'),2.2,(6,.4,6),1));w2=mat('h2',srgb('#5a2a18'),.3,coat=.7,noise=(srgb('#94502c'),2.2,(.4,5,5),1.2),bump=.1);G=GOLD()
    def cyl(r,p,q,m,ax):
        bpy.ops.mesh.primitive_cylinder_add(vertices=64,radius=r,depth=q-p,location=((p+q)/2,0,0) if ax=='x' else (0,(p+q)/2,0),rotation=(0,math.pi/2,0) if ax=='x' else (math.pi/2,0,0));o=bpy.context.object;b=o.modifiers.new('b','BEVEL');b.width=.03;b.segments=4;o.data.materials.append(m);o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons))
    cyl(.10,0,2.0,w,'y');cyl(.36,-.78,.78,w2,'x')
    for x in (-.70,-.5,.5,.70):cyl(.38,x-.045,x+.045,G,'x')
    cyl(.125,1.9,2.02,G,'y');cyl(.125,.36,.46,G,'y');cam(2.6,0,target=(0,.8,0));soft(1.2);render('out/mallet.png')
def peg():
    reset(120,120,48);o=lathe([(0,.3)]+[(r,.3-.1*(r/.7)**4) for r in np.linspace(.05,.7,60)]+[(.72,.1),(.75,.12),(.95,.1),(1,.02)],GOLD(),160);o2=lathe([(0,.36),(.2,.36),(.26,.3)],jade('pg',srgb('#0c7a4b'),srgb('#35ad77'),srgb('#b4efcd'),scale=3),100);[attr(o2,k,lambda x,y,z:x*0) for k in 'pdg'];cam(2.1,0);soft();render('out/peg.png')
def vessel():
    # a bronze stand and lotus lid with four slim ribs: the glass between is left open for the light
    side(13.6,.25,440,1100,56,84);G=GOLD();br=BRONZE()
    ky=strip(26);kh,kw=ky.shape
    def kb(z0,z1):return lambda z,t:np.maximum(ND.map_coordinates(ky,[np.clip((z1-z)/(z1-z0),0,1)*(kh-1),(t/(2*np.pi)%1)*(kw-1)],order=1)*((z>z0)&(z<z1)),((np.abs(z-z0+.05)<.05)|(np.abs(z-z1-.05)<.05))*1.)
    def pet(n,z0,z1):
        def f(z,t):
            k=2*np.pi/n;a=(t%k)/k-.5;q=np.clip((z-z0)/(z1-z0),0,1);w=.5*(1-q**2.6)**.6;return np.where((z>z0)&(z<z1)&(np.abs(a)<w),np.clip((w-np.abs(a))/.1,0,1)**.5*.12-.05*np.exp(-(a/.05)**2),0)
        return f
    turned([(1.52,4.35),(1.72,4.35),(1.78,4.45),(1.78,4.95),(1.72,5.02),(1.5,5.1),(1.1,5.3),(.6,5.42),(0,5.45)],br,kb(4.47,4.93),lambda z,t:(z<4.96)*.5)
    pk=jade('ls',srgb('#c4567a'),srgb('#f0a3b8'),srgb('#fff0f2'),scale=1.2)
    for ring,n,tl,ln in ((0,8,1.15,1.25),(1,8,.72,1.3),(2,5,.3,1.2)):
        for i in range(n):
            a=2*np.pi*(i+.5*(ring%2))/n;s=np.linspace(0,1,40)[:,None];w=np.linspace(-1,1,25)[None];wd=.42*np.sin(np.pi*np.clip(s*.88+.1,0,1))**.8;X=wd*w;cur=tl*(1-.45*s);Rr=.28+ln*s*np.sin(cur)*1.0+.10*(1-w**2)*0;Zz=5.35+ln*s*np.cos(cur)+.14*(w**2)*np.sin(np.pi*s);R2=Rr-.16*(w**2)*np.sin(np.pi*s)
            surf(R2*np.cos(a)-X*np.sin(a),R2*np.sin(a)+X*np.cos(a),Zz,pk,False,g=0*X*s,d=0*X*s,p=np.clip(1-s*1.3,0,1)*.6+0*X)
    turned([(1.52,-4.0),(1.72,-4.0),(1.8,-4.1),(1.8,-4.6),(1.9,-4.7),(2.2,-4.95),(2.25,-5.2),(2.0,-5.45),(1.2,-5.6),(0,-5.6)],br,lambda z,t:np.maximum(kb(-4.58,-4.12)(z,t),(pet(12,-5.35,-4.72)(z,t)>.075)*1.),lambda z,t:.45+0*z,pet(12,-5.35,-4.72))
    for i in range(3):
        a=-np.pi/2+i*2*np.pi/3+np.pi/3*0+.52;s=np.linspace(0,1,40)[:,None];th=np.linspace(0,2*np.pi,25)[None];r=.24*(1-.45*s)+.10*(s>.92);cx=1.7+.42*np.sin(s*np.pi*.9);cz=-5.35-.95*s;surf((cx+r*np.cos(th))*np.cos(a)-r*np.sin(th)*np.sin(a),(cx+r*np.cos(th))*np.sin(a)+r*np.sin(th)*np.cos(a),cz+0*th,G)
    for a in (-np.pi*.13,-np.pi*.87,np.pi*.13,np.pi*.87):
        bpy.ops.mesh.primitive_cylinder_add(radius=.085,depth=8.4,location=(1.66*math.cos(a),1.66*math.sin(a),.18));bpy.context.object.data.materials.append(G)
    slight(1.5,0,2);render('out/vessel.png')
def planter():
    side(4.6,0,460,400,56,58);cel=inlaid('ce',srgb('#4f9c88'),srgb('#a9dcc6'),rough=.1,coat=1,sss=.2,n=(.8,(1,1,1),1.2));bpy.context.scene.camera.data.ortho_scale=4.5
    def pt(z,t):
        k=2*np.pi/14;a=(t%k)/k-.5;q=np.clip((z+1.25)/1.15,0,1);w=.49*(1-q**3)**.6;return np.where((z>-1.25)&(z<-.1)&(np.abs(a)<w),.07*np.clip((w-np.abs(a))/.1,0,1)**.5-.03*np.exp(-(a/.05)**2),0)
    turned([(1.72,.02),(1.8,.12),(1.95,.14),(2.02,.05),(1.98,-.08),(1.9,-.2),(1.72,-.7),(1.3,-1.2),(1.0,-1.35),(1.05,-1.5),(0,-1.5)],cel,lambda z,t:((z>.03)|((z<-1.36)&(z>-1.49)))*1.,lambda z,t:(z>-1.25)*(z<-.1)*(pt(z,t)<.005)*.45,pt)
    rs=np.random.RandomState(2);r=np.linspace(0.001,1.78,200)[:,None];t=np.linspace(0,2*np.pi,361)[None];X=r*np.cos(t);Y=r*np.sin(t);nz=ND.gaussian_filter(rs.randn(300,300),2.2);nz/=nz.std();nz2=ND.gaussian_filter(rs.randn(300,300),9);nz2/=nz2.std();sm=lambda q:ND.map_coordinates(q,[(Y+1.8)/3.6*299,(X+1.8)/3.6*299],order=1)
    soil=mat('so',srgb('#2c1a10'),.95,noise=(srgb('#5b3a22'),4,(1,1,1),1.5),bump=.6);surf(X,Y,-.06+.30*(1-(r/1.78)**2)+.035*sm(nz)+.03*sm(nz2),soil)
    slight(.75,0,1);render('out/planter.png')
def star():
    reset(220,220,48);P=[];F=[]
    for i in range(16):
        a=np.pi/2+i*np.pi/8;r=(1 if i%4==0 else .62 if i%2==0 else .26);P.append((r*math.cos(a),r*math.sin(a),0))
    P.append((0,0,.4));F=[(i,(i+1)%16,16) for i in range(16)];mesh('st',np.array(P),np.array(F),FACET(),False);o=lathe([(r,.2+.26*np.sqrt(max(0,1-(r/.24)**2))) for r in np.linspace(0,.24,40)],jade('sj',srgb('#0c7a4b'),srgb('#35ad77'),srgb('#b4efcd'),scale=3),100);[attr(o,k,lambda x,y,z:x*0) for k in 'pdg'];cam(2.12,0);soft(1.1);render('out/star.png')
def rail():
    # a lacquer groove with gold ends; stretched between its ends (nine-slice)
    c=100;L=8;W=int(L*c);H=c;y2,x2=np.mgrid[0:H,0:W].astype(float);X=x2/c;Y=y2/c;ex=np.minimum(X,L-X);cap=np.clip((.5-ex)/.5,0,1);e=.5-np.hypot(np.where(ex<.5,.5-ex,0),Y-.5);ins=e>0;gr=np.clip((e-.2)/.05,0,1)*(ex>.62);r=np.hypot(ex-.42,Y-.5);t=np.arctan2(Y-.5,ex-.42);ro=(r<.23*np.abs(np.cos(3*t))**.35)*1.;ln=((np.abs(e-.045)<.022)|((np.abs(e-.2)<.014)&(ex>.62))|((np.abs(ex-.62)<.014)&(e>.2)))*1.
    h=.10*np.clip(e/.07,0,1)**.5-.11*gr+.035*bevel(ro,7)+.02*ln;g=np.clip(ro+ln,0,1);reset(960,120,48);field(h,0,L,0,1,LACQ(),g,gr*.85,~ins);cam(L*1.0,0,target=(L/2,.5,0));area((-1,5,5),4,900,(1,.93,.82),(3,.5,0));area((9,3,5),4,600,(1,.95,.9),(5,.5,0));render('out/rail.png')
def bead():
    reset(160,160,48);G=GOLD();o=lathe([(r,.1+.62*np.sqrt(max(0,1-(r/.72)**2))) for r in np.linspace(0,.72,90)],jade('bd',srgb('#0c7a4b'),srgb('#35ad77'),srgb('#d2f8e0'),scale=1.8),200);[attr(o,k,lambda x,y,z:x*0) for k in 'pdg'];torus(0,0,.82,.13,G);cam(2.02,0);soft();area((-.5,1,5),.8,60);render('out/bead.png')
def paw():
    # a print pressed into soft earth, lit from above: no renderer needed
    M=360;y,x=np.mgrid[0:M,0:M]/(M-1.)*2-1;m=np.zeros((M,M))
    def ell(cx,cy,a,b,r):
        c,s=math.cos(r),math.sin(r);u=(x-cx)*c+(y-cy)*s;v=-(x-cx)*s+(y-cy)*c;return np.clip(1-(u/a)**2-(v/b)**2,0,1)**.5
    for q in ((0,.32,.36,.27,0),(-.2,.42,.2,.2,.5),(.2,.42,.2,.2,-.5),(-.5,-.05,.13,.2,-.45),(-.19,-.36,.14,.22,-.12),(.19,-.36,.14,.22,.12),(.5,-.05,.13,.2,.45)):m=np.maximum(m,ell(*q))
    for q in ((-.6,-.33,.03,.09,-.5),(-.23,-.67,.03,.1,-.12),(.23,-.67,.03,.1,.12),(.6,-.33,.03,.09,.5)):m=np.maximum(m,.7*ell(*q))
    rs=np.random.RandomState(1);nz=ND.gaussian_filter(rs.randn(M,M),1.6);nz/=nz.std();rim=ND.gaussian_filter((m>0)*1.,9)*(m<=0);h=-ND.gaussian_filter(m,2)*30+rim*11+nz*.8;gy,gx=np.gradient(h);l=np.clip(.5+(-gy*.55-gx*.35)*.32,0,1);sh=np.clip(m*1.1,0,1)
    col=np.stack([l*c for c in (196,158,112)],-1)*(1-.62*sh[...,None]);a=np.clip(ND.gaussian_filter((m>0)*1.,12)*1.9,0,1);Image.fromarray(np.dstack([col,a*255]).clip(0,255).astype(np.uint8),'RGBA').save('out/paw.png')
def save_mask(a,name,rgb=(255,255,255)):
    M=a.shape;Image.fromarray(np.dstack([np.full(M,c,np.uint8) for c in rgb]+[(np.clip(a,0,1)*255).astype(np.uint8)]),'RGBA').save(f'out/{name}.png')
def strokes():
    """the hunt's strikes (world/StrikeFx.tsx): white masks the scene tints, no renderer needed"""
    M=360;y,x=np.mgrid[0:M,0:M]/(M-1.)*64;rs=np.random.RandomState(11)
    # a crescent cut from the lower left to the upper right: bristles split it towards its end
    cx,cy=69,69;r=np.hypot(x-cx,y-cy);th=np.degrees(np.arctan2(cy-y,cx-x))
    def cres(R0,w0,seed,dry,t0=4,t1=86,p=.8):
        q=np.random.RandomState(seed);t=np.clip((th-t0)/(t1-t0),0,1);ok=(th>t0)&(th<t1);w=w0*np.sin(np.pi*t**p)**.8;u=(R0-r)/np.maximum(w,.01)
        N1=ND.gaussian_filter(q.randn(400,60),(1.1,9));N1/=N1.std();br=ND.map_coordinates(N1,[np.clip((R0-r)/w0,0,1)*399,t*59],order=1)
        edge=np.clip(u/.05,0,1)*np.clip((1-u)/.45,0,1);keep=1/(1+np.exp(-(br*1.1+2.6-dry*(np.abs(t-.35)*2.2+np.clip(u,0,1)*2.3))*2.4));return edge*keep*ok
    ink=cres(61,15,3,1.35);col=np.maximum(cres(62,11,8,1.05),0);hot=np.exp(-((r-60.6)/.75)**2)*np.clip(np.sin(np.pi*np.clip((th-6)/76,0,1)),0,1)**.6+.5*np.exp(-((r-59.6)/2.6)**2)*np.clip(np.sin(np.pi*np.clip((th-10)/68,0,1)),0,1)
    for k in range(26):
        a=np.radians(rs.uniform(50,88));R_=rs.uniform(56,69);px,py=cx-np.cos(a)*R_,cy-np.sin(a)*R_;s=rs.uniform(.25,1.15);b=np.hypot((x-px)*np.cos(a)+(y-py)*np.sin(a),((x-px)*np.sin(a)-(y-py)*np.cos(a))*.55);col=np.maximum(col,np.clip((s-b)/.35,0,1)*.9)
    save_mask(ND.gaussian_filter(ink,.8)*.92,'slash_ink',(16,15,20));save_mask(ND.gaussian_filter(col,.5),'slash');save_mask(ND.gaussian_filter(hot,.6),'slash_edge',(255,253,244))
    # a seal of Qi: two rings, the eight trigrams, brushed rays thrown out from it
    X,Y=(x-32)/32,(32-y)/32;R_=np.hypot(X,Y);A=np.arctan2(Y,X);g=lambda r0,w:np.exp(-((R_-r0)/w)**2);o=.9*g(.62,.018)+.75*g(.44,.012)+.35*g(.62,.06)+.3*g(.44,.05)
    tg=[(1,0,1),(0,0,0),(1,1,0),(1,1,1),(0,1,0),(1,0,0),(0,0,1),(0,1,1)]
    for i,bars in enumerate(tg):
        a=np.pi/2-i*np.pi/4;u=X*np.sin(a)-Y*np.cos(a);v=X*np.cos(a)+Y*np.sin(a)
        for j,b in enumerate(bars):
            m=np.clip((.010-np.abs(v-(.495+j*.034)))/.006,0,1)*np.clip((.075-np.abs(u))/.01,0,1)
            o=np.maximum(o,m*(1 if b else np.clip((np.abs(u)-.014)/.006,0,1)))
    for k in range(22):
        a=k/22*2*np.pi+rs.uniform(-.1,.1);L=rs.uniform(.74,1.0);d=(A-a+np.pi)%(2*np.pi)-np.pi;t=np.clip((R_-.62)/(L-.62),0,1);o=np.maximum(o,np.clip((.030*(1-t)**.8*(1 if k%2 else .6)-np.abs(d)*R_)/.007,0,1)*(R_>.62)*(R_<L)*.95)
    save_mask(ND.gaussian_filter(o,.6),'spell')
    # the tail of sword-light: bristles that thin out behind
    W=440;H=150;y,x=np.mgrid[0:H,0:W].astype(float);t=x/(W-1);v=(y/(H-1)-.5)*2;n=ND.gaussian_filter(rs.randn(H,60),(1.3,6));n/=n.std();br=ND.map_coordinates(n,[y,t*59],order=1);w=.05+.62*t**1.6;b=np.clip((w-np.abs(v))/.12,0,1)*np.clip(1/(1+np.exp(-(br+3.6*t-1.2)*2.2)),0,1)*np.clip(t/.15,0,1)*np.clip((1-t)/.06,0,1);save_mask(np.maximum(b*.85,np.exp(-(v/.10)**2)*t**1.2*np.clip((1-t)/.05,0,1)),'sword_tail')
def sword():
    # a jade-hilted flying sword, point to the right
    reset(900,160,64);st=mat('st',srgb('#dfe8ee'),.16,1);G=GOLD();J=jade('hj',srgb('#0c7a4b'),srgb('#35ad77'),srgb('#b4efcd'),scale=2)
    t=np.linspace(0,1,120);X=1.9+t*6.6;w=.30*(1-.25*t)*np.clip((1-t)/.09,0,1)**.7;h=.13*(1-.4*t)*np.clip((1-t)/.05,0,1)
    V=[];F=[]
    for i in range(120):V+=[(X[i],w[i],0),(X[i],w[i]*.32,h[i]*.55),(X[i],w[i]*.10,h[i]*.42),(X[i],-w[i]*.10,h[i]*.42),(X[i],-w[i]*.32,h[i]*.55),(X[i],-w[i],0)]
    for i in range(119):F+=[(i*6+j,i*6+j+1,(i+1)*6+j+1,(i+1)*6+j) for j in range(5)]
    mesh('bl',np.array(V),np.array(F),st,False)
    def cyl(r,x0,x1,m,r2=None):
        bpy.ops.mesh.primitive_cone_add(vertices=48,radius1=r,radius2=r if r2 is None else r2,depth=x1-x0,location=((x0+x1)/2,0,0),rotation=(0,math.pi/2,0));o=bpy.context.object;o.data.materials.append(m);o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons));return o
    cyl(.17,.35,1.62,J)
    for x in (.35,.75,1.18,1.55):cyl(.21,x-.05,x+.05,G)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.27,location=(.12,0,0));o=bpy.context.object;o.data.materials.append(G);o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons))
    a=np.linspace(-1,1,60)[:,None];q=np.linspace(0,2*np.pi,33)[None];cx=1.78+.26*a**2;r=.13*(1-.35*np.abs(a))+.05*(np.abs(a)>.9);surf(cx+r*np.cos(q),a*.62+0*q,r*np.sin(q),G)
    cam(8.9,0,target=(4.25,0,0));area((2,5,5),4,900,(1,.95,.88),(4,0,0));area((7,-4,4),4,420,(.75,.88,1),(5,0,0));area((4,0,8),7,300,(1,1,1),(4,0,0));render('out/sword.png')
PAINTED=('trunk','trunk_cut','axe','float','pad','beam','post','mallet','peg','vessel')   # what stands in a scene is painted (inkwash.py); what you press, and light, stays carved
MATTE=dict(float=.5,pad=.12,post=.22,mallet=.2,peg=.3)
def export(dst,only=None):
    S={'orb':300,'dial':720,'sight':360,'trunk':420,'trunk_cut':420,'axe':300,'float':96,'pad':300,'beam':1000,'post':200,'mallet':170,'peg':64,'vessel':300,'planter':260,'star':120,'rail':640,'bead':96,'paw':150,'slash':230,'slash_ink':230,'slash_edge':230,'spell':260,'sword_tail':260,'sword':260};t=0
    for k,s in S.items():
        if k in PAINTED and (not only or k in only) and os.path.exists(f'out/{k}.png'):
            from inkwash import paint;paint(f'out/{k}.png',f'{dst}/{k}.webp',s,crop=k in('float','pad','mallet','axe'),matte=MATTE.get(k,0));continue
        if (not only or k in only) and os.path.exists(f'out/{k}.png'):t+=(n:=finish(f'out/{k}.png',f'{dst}/{k}.webp',s,crop=k in('orb','float','pad','mallet','axe','sight'),q=82,ink=.9 if k not in('slash','slash_ink','slash_edge','spell','sword_tail','paw') else 0));print(k,n,end=' ')
    print('\nall',t)
if __name__=='__main__':
    for a in sys.argv[1:]:
        if a.startswith('to='):export(*[a[3:].split(':')[0],a.split(':')[1].split(',') if ':' in a else None])
        else:globals()[{'float':'flt'}.get(a,a)]()
