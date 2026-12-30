import sys
from lib2 import *
def wood(name,a,b,rough=.3,coat=.35,scale=2.2,stretch=(1,9,1),bump=.12,dist=.7,**k):return mat(name,srgb(a),rough,coat=coat,noise=(srgb(b),scale,stretch,dist),bump=bump,**k)
def field(h,x0,x1,y0,y1,m,g=None,d=None,hole=None,step=1,z=0):
    """a carved panel from a height picture (row 0 = top)"""
    H=h[::step,::step];n,w=H.shape;X=np.linspace(x0,x1,w);Y=np.linspace(y1,y0,n);XX,YY=np.meshgrid(X,Y)
    V,F=grid(np.stack([XX,YY,H+z],-1))
    if hole is not None:
        K=hole[::step,::step].reshape(-1);F=F[~K[F].all(1)]
    o=mesh('f',V,F,m)
    for n_,a in (('g',g),('d',d)):
        at=o.data.attributes.new(n_,'FLOAT','POINT');at.data.foreach_set('value',(np.zeros(H.size) if a is None else a[::step,::step].reshape(-1)).astype(np.float32))
    return o
def torus(x,y,r,t,m,z=0):
    bpy.ops.mesh.primitive_torus_add(location=(x,y,z),major_radius=r,minor_radius=t,major_segments=72,minor_segments=14);o=bpy.context.object;o.data.materials.append(m);o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons));return o
def key(d,x,y,u,horiz,wd,flip=False):
    p=[(0,1),(0,0),(.8,0),(.8,.72),(.27,.72),(.27,.36),(.54,.36)];q=[(0,1),(1,1)]
    for L in (p,q):
        pts=[(a,1-b) if flip else (a,b) for a,b in L];pts=[(x+a*u,y+b*u) if horiz else (x+b*u,y+a*u) for a,b in pts];d.line(pts,fill=255,width=wd,joint='curve')
def meander(W,H,x0,y0,x1,y1,u,wd):
    """a running key all round a rectangle (px)"""
    im=Image.new('L',(W,H),0);d=ImageDraw.Draw(im)
    nx=round((x1-x0-2*u)/u);ux=(x1-x0-2*u)/nx;ny=round((y1-y0-2*u)/u);uy=(y1-y0-2*u)/ny
    for i in range(nx):key(d,x0+u+i*ux,y0,u*.98,True,wd);key(d,x0+u+i*ux,y1-u,u*.98,True,wd,True)
    for i in range(ny):key(d,x0,y0+u+i*uy,u*.98,False,wd);key(d,x1-u,y0+u+i*uy,u*.98,False,wd,True)
    return np.asarray(im)/255.
GOLD=lambda:mat('gold',(.86,.55,.17),.24,1)
def corner_px(W,H,s,r):
    """ruyi cloud heads in the four corners"""
    yy,xx=np.mgrid[0:H,0:W].astype(float);cx=np.minimum(xx,W-1-xx);cy=np.minimum(yy,H-1-yy);o=np.zeros((H,W),bool)
    for a,b,rr in ((.36,.36,.36),(.82,.3,.24),(.3,.82,.24),(.62,.62,.2)):o|=np.hypot(cx-a*s,cy-b*s)<rr*s*r
    return o
def rosette(W,H,s):
    """a square gold plate with a carved flower in each corner (px side s): plate mask, height, dark"""
    yy,xx=np.mgrid[0:H,0:W].astype(float);cx=np.minimum(xx,W-1-xx)/s;cy=np.minimum(yy,H-1-yy)/s;p=(cx<1)&(cy<1);a,b=cx-.5,cy-.5;r=np.hypot(a,b);t=np.arctan2(b,a)
    pet=np.zeros((H,W));dark=np.zeros((H,W))
    for k,(R1,R0) in enumerate(((.46,.0),(.27,.0))):
        q=R1*np.abs(np.cos(4*(t+k*np.pi/8)))**.35;m=p&(r<q)&(r>R0);pet=np.maximum(pet,(k+1)*.5*np.clip((q-r)/.07,0,1)**.5*m)
    seed=p&(r<.085);pet=np.maximum(pet,1.3*seed);e=np.minimum.reduce([cx,cy,1-cx,1-cy]);rim=p&(e<.07);dark=p&(e>.07)&(pet<.12)
    return p,.05*pet+.05*rim,dark
def four():
    c=120;bx,bt,bb=.42,.62,.5;W=int((7+2*bx)*c);H=int((6+bt+bb)*c);yy,xx=np.mgrid[0:H,0:W].astype(float);X=xx/c-bx;Y=yy/c-bt
    inside=(X>0)&(X<7)&(Y>0)&(Y<6);fx,fy=X-np.floor(X)-.5,Y-np.floor(Y)-.5;R=np.hypot(fx,fy);hole=inside&(R<.425)
    gx,gy=X-np.round(X),Y-np.round(Y);near=(np.round(X)>0)&(np.round(X)<7)&(np.round(Y)>0)&(np.round(Y)<6)
    r=np.hypot(gx,gy);t=np.arctan2(gy,gx);fl=near&(r<.215*np.abs(np.cos(2*t))**.55+.0);flower=bevel(fl.astype(float),8);seed=near&(r<.05)
    k=meander(W,H,int(.09*c),int(.09*c),W-int(.09*c),H-int(.09*c),int(.245*c),5);kb=bevel(k,3)
    line=np.zeros((H,W));
    for m_ in (.03,.36):
        e=np.minimum.reduce([xx/c-m_,(W-1-xx)/c-m_,yy/c-m_,(H-1-yy)/c-m_]);line=np.maximum(line,(np.abs(e)<.016)*1.)
    # the crest over the top: a lotus, each petal apart
    crest=np.zeros((H,W),bool);cb=np.zeros((H,W));px,py=X-3.5,Y+.06
    for a,ln_,wd in sorted([(a,.50-.10*abs(a),.12) for a in (0,.55,-.55,1.1,-1.1,1.5,-1.5)],key=lambda q:-abs(q[0])):
        u=px*np.cos(a)+py*np.sin(a);v=px*np.sin(a)-py*np.cos(a);wv=wd*np.sin(np.pi*np.clip(v/ln_,0,1))**.75;m_=(v>0)&(v<ln_)&(np.abs(u)<wv)
        hh=np.where(m_,np.clip((wv-np.abs(u))/.035,0,1)**.5-.35*np.exp(-(u/.012)**2),0);cb=np.where(m_,hh,cb);crest|=m_
    k=k*(~ND.binary_dilation(crest,iterations=9));kb=kb*(~ND.binary_dilation(crest,iterations=9))
    cp,ch,cd=rosette(W,H,int(.36*c));k=k*~cp;kb=kb*~cp
    edge=np.minimum.reduce([xx,W-1-xx,yy,H-1-yy])/c;frame=np.clip(edge/.05,0,1)**.5
    h=.12*frame+.07*flower+.045*kb+.05*line+.09*cb+ch-.05*((~inside)&(edge>.05)&(edge<.35)&~cp)
    g=np.maximum.reduce([(flower>.1)*.0+seed*1.,k*1.,line,crest*(cb>.25)*1.,(cp&~cd)*1.,(near&(np.abs(r-.215*np.abs(np.cos(2*t))**.55)<.014)&(r>.03))*1.])
    reset(1100,round(1100*H/W),40)
    m=inlaid('lac',srgb('#260b09'),srgb('#521610'),rough=.2,coat=.9,n=(1.2,(1,5,1),.8))
    field(h,-bx,7+bx,-bb,6+bt,m,g,np.maximum(((~inside)&(edge>.05)&(edge<.35)&~crest&~cp)*.8,cd*.9),hole);G=GOLD()
    for i in range(7):
        for j in range(6):torus(i+.5,j+.5,.425,.035,G,.13)
    cam(7+2*bx,0,target=(3.5,(6+bt-bb)/2,0));area((-4,11,8),5,1500,(1,.93,.82),(3.5,3,0));area((11,-1,6),5,420,(.75,.86,1),(3.5,3,0));render('out/four.png')
def draughts():
    c=150;n=6;b=.46;L=n+2*b;W=int(L*c);yy,xx=np.mgrid[0:W,0:W].astype(float);e=np.minimum.reduce([xx,W-1-xx,yy,W-1-yy])/c
    k=meander(W,W,int(.12*c),int(.12*c),W-int(.12*c),W-int(.12*c),int(.21*c),5);line=(np.abs(e-.055)<.014)|(np.abs(e-.4)<.016);cn,ch,cd=rosette(W,W,int(.41*c));k=k*~cn
    h=.1*np.clip(e/.06,0,1)**.5+.04*bevel(k,3)+.03*line*~cn+ch-.04*((e>.08)&(e<.38)&~cn);g=np.maximum(k,line*1.);g=np.where(cn,(~cd)*1.,g)
    reset(1080,1080,40);m=inlaid('rose',srgb('#3a130c'),srgb('#64261a'),rough=.28,coat=.6,n=(1.6,(1,7,1),.8));f=field(h,-b,n+b,-b,n+b,m,g,np.maximum(((e>.08)&(e<.38)&~cn)*.7,cd*.9),e>b-.005)
    N=150;y2,x2=np.mgrid[0:N,0:N]/(N-1)*2-1;ed=1-np.maximum(np.abs(x2),np.abs(y2));r=np.hypot(x2,y2);t=np.arctan2(y2,x2);base=.05*np.clip(ed/.05,0,1)**.5
    q=.62*np.abs(np.cos(2*t))**.45;ql=(np.abs(r-q)<.028)&(r>.1);q2=(np.abs(r-.72*np.abs(np.cos(2*(t+np.pi/4)))**2.2)<.03)&(r>.16);dot=r<.075;bord=np.abs(ed-.1)<.016;ig=np.maximum.reduce([ql*1.,dot*1.,bord*.9,q2*.8])
    dark=inlaid('dk',srgb('#2b1009'),srgb('#5c2616'),gold=(.80,.62,.36),grough=.3,rough=.22,coat=.8,n=(1.1,(1,6,1),1.2));lt=mat('lt',srgb('#c99a5e'),.25,coat=.7,noise=(srgb('#e9cd97'),1.3,(1,7,1),1.1))
    for i in range(n):
        for j in range(n):
            dk=(i+(n-1-j))%2==1;field(base*.8,i+.008,i+.992,j+.008,j+.992,dark if dk else lt,ig if dk else None,None)
    cam(L,0,target=(n/2,n/2,0));area((-4,11,8),5,1500,(1,.93,.82),(3,3,0));area((11,-1,6),5,420,(.75,.86,1),(3,3,0));render('out/draughts.png')
def shogi(w,hh):
    c=int(900/w);b=.24*w/3;W=int((w+2*b)*c);H=int((hh+2*b)*c);yy,xx=np.mgrid[0:H,0:W].astype(float);X=xx/c-b;Y=yy/c-b;e=np.minimum.reduce([xx,W-1-xx,yy,H-1-yy])/c
    lw=.012*w/3;ins=(X>-lw)&(X<w+lw)&(Y>-lw)&(Y<hh+lw);ln=ins&((np.abs(X-np.round(X))<lw)|(np.abs(Y-np.round(Y))<lw))
    st=np.zeros_like(ln)
    for a,bb in ([(1,1),(2,1),(1,3),(2,3)] if w==3 else [(1,1),(4,1),(1,4),(4,4)]):st|=np.hypot(X-a,Y-bb)<.045*w/3
    h=.12*np.clip(e/(.05*w/3),0,1)**.5-.02*(ln|st);reset(900,round(900*H/W),40)
    m=inlaid('kaya',srgb('#c58a45'),srgb('#e9bf7a'),gold=(.05,.02,.01),grough=.5,rough=.26,coat=.6,n=(1.0*3/w,(1,8,1),1.5))
    # lines are ink, not gold: metal off
    nt=m.node_tree;B=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED');[nt.links.remove(l) for l in list(B.inputs['Metallic'].links)]
    field(h,-b,w+b,-b,hh+b,m,(ln|st)*1.,(np.abs(e-b*.7)<.006*w/3)*.6,e<b*.5)
    lm=inlaid('lac',srgb('#4a120c'),srgb('#7a2216'),rough=.2,coat=.9,n=(1.2*3/w,(1,5,1),.8));gl=(np.abs(e-b*.44)<.014*w/3)|(np.abs(e-b*.12)<.010*w/3);cp,ch,cd=rosette(W,H,int(b*c*.5));field(.12*np.clip(e/(.04*w/3),0,1)**.5+.02+.03*gl*~cp+ch*w/3,-b,w+b,-b,hh+b,lm,np.where(cp,(~cd)*1.,gl*1.),cd*.9,e>b*.5)
    cam(max(w,hh)+2*b,0,target=(w/2,hh/2,0));k=(w/7)**2*1.6;area((-w*.6,hh*1.7,w*1.2),w*.7,1500*k,(1,.93,.82),(w/2,hh/2,0));area((w*1.6,-1,w*.9),w*.7,400*k,(.75,.86,1),(w/2,hh/2,0));render(f'out/shogi{w}.png')
def table():
    reset(860,1100,32);W=860;H=1100;h=np.zeros((H//2,W//2));m=wood('t','#1d0a07','#4d2014',.3,.8,1.3,(1.1,.11,1),.05,1.6)
    field(h,0,4.3,0,5.5,m);cam(5.5,0,target=(2.15,2.75,0));area((2.15,14,5),9,1500,(1,.82,.6),(2.15,3.2,0));render('out/table.png')
    # its carved edge, one key wide, laid side by side
    c=200;u=c;WW=4*c;HH=int(.62*c);im=Image.new('L',(WW,HH),0);d=ImageDraw.Draw(im)
    for i in range(10):key(d,i*80+6,int(.135*c),70,True,9)
    d.line([(0,int(.135*c)+70),(WW,int(.135*c)+70)],fill=255,width=9)
    k=np.asarray(im)/255.;yy=np.mgrid[0:HH,0:WW][0]/c;ln=(np.abs(yy-.045)<.03)|(np.abs(yy-.575)<.03);h=.06*bevel(k,5)+.05*ln
    reset(400,62,48);m=inlaid('e',srgb('#4a120c'),srgb('#6d2014'),rough=.25,coat=.8);field(h,-1,3,0,.62,m,np.maximum(k,ln*1.),(~ln)*.4)
    cam(2,0,target=(1,.31,0));area((1,5,4),6,420,(1,.93,.82),(1,.3,0));render('out/edge.png')
if __name__=='__main__':{'four':four,'draughts':draughts,'shogi3':lambda:shogi(3,4),'shogi5':lambda:shogi(5,5),'table':table}[sys.argv[1]]()
