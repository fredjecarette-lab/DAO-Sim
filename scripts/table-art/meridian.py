"""The meridian figure (Cultivate > Meridians): a jade statue after the old bronze acupuncture men, its channels inlaid.
Body: MakeHuman's base mesh, CC0 (npm pack ara3d-data@1.4.0, unpacked; its assets/ folder as MH=<folder>).
  MH=<assets> python meridian.py figure      renders out/mer_figure.png (DRAFT=.4 for a quick look)"""
import sys,gzip,json,struct
from lib2 import *
MH=os.environ.get('MH','');D=float(os.environ.get('DRAFT','1'))
def pack(p):
    b=gzip.open(p).read();n=struct.unpack('<I',b[4:8])[0];h=json.loads(b[8:8+n]);o=8+n
    return h['meta'],{a['name']:np.frombuffer(b,np.dtype(a['type'].replace('Array','').lower()),a['length'],o+a['offset']) for a in h['arrays']}
def rot(ax,deg):
    a=math.radians(deg);x,y,z=np.array(ax)/np.linalg.norm(ax);c,s=math.cos(a),math.sin(a);C=1-c
    return np.array([[c+x*x*C,x*y*C-z*s,x*z*C+y*s],[y*x*C+z*s,c+y*y*C,y*z*C-x*s],[z*x*C-y*s,z*y*C+x*s,c+z*z*C]])
def body():
    """the standing figure: (verts, quads), y up, facing +z"""
    m,a=pack(MH+'/base.pack');V=a['positions'].reshape(-1,3).astype(float).copy();tm,t=pack(MH+'/targets.pack')
    def add(k,w):
        # indices and offsets are both stored as running differences
        o,n,s=tm['targets'][k];i=np.cumsum(t['idx'][o:o+n].astype(np.int64))%65536
        for c,x in enumerate('xyz'):
            d=np.cumsum((t[x+'lo'][o:o+n].astype(np.int64)|(t[x+'hi'][o:o+n].astype(np.int64)<<8)))&65535;V[i,c]+=w*s*np.where(d>32767,d-65536,d)
    add('macrodetails/asian-male-young',1);add('macrodetails/universal-male-young-maxmuscle-averageweight',.42)
    add('macrodetails/proportions/male-young-averagemuscle-averageweight-idealproportions',1);add('macrodetails/height/male-young-averagemuscle-averageweight-maxheight',.35)
    for e in('left','right'):add('expression/units/asian/eye-%s-closure'%e,1)
    F=a['faceVerts'].reshape(-1,4)
    # pose: arms let down, palms a little open
    B={b['name']:b for b in m['bones']};idx=list(B);J=lambda n:V[m['joints'][n]].mean(0);P={n:J(B[n]['head']) for n in B}
    pose={}
    for s,k in(('L',1),('R',-1)):
        pose['clavicle.'+s]=rot((0,0,1),-3*k);pose['upperarm01.'+s]=rot((0,0,1),-float(os.environ.get('ARM','12'))*k)@rot((1,0,0),4);pose['lowerarm01.'+s]=rot((1,0,0),8)@rot((0,0,1),4*k);pose['upperleg01.'+s]=rot((0,0,1),float(os.environ.get('LEG','-2'))*k)
    G={}
    def g(n):
        if n not in G:
            p=B[n]['parent'];M=g(p).copy() if p else np.eye(4);R=pose.get(n,np.eye(3));L=np.eye(4);L[:3,:3]=R;L[:3,3]=P[n]-R@P[n];G[n]=M@L
        return G[n]
    off,bn,wv=a['wOff'],a['wBone'],a['wVal'];M=np.stack([g(n) for n in idx]);H=np.c_[V,np.ones(len(V))]
    vi=np.repeat(np.arange(len(V)),np.diff(off));O=np.zeros((len(V),3));np.add.at(O,vi,wv[:,None]*np.einsum('nij,nj->ni',M[bn],H[vi])[:,:3]);W=np.zeros(len(V));np.add.at(W,vi,wv);O/=np.maximum(W,1e-6)[:,None]
    bone=np.zeros(len(V),int);o=np.argsort(wv,kind='stable');bone[vi[o]]=bn[o]   # the bone that holds each point most
    Jp={n:O[j].mean(0) for n,j in m['joints'].items()};return O,F,np.array(idx)[bone],Jp
def part(V,F,keep):
    f=F[keep[F].all(1)];u,i=np.unique(f,return_inverse=True);return V[u],i.reshape(-1,4)
def zup(V):return np.stack([V[:,0],-V[:,2],V[:,1]],-1)
Z0,UNIT=1.36,21.5/420   # the chart's box, 240 x 420: its middle's height and one of its units
uv=lambda x,z:(120+x/UNIT,210-(z-Z0)/UNIT)
xz=lambda u,w:((u-120)*UNIT,Z0+(210-w)*UNIT)
def normals(v,f):
    a=np.cross(v[f[:,2]]-v[f[:,0]],v[f[:,3]]-v[f[:,1]]);n=np.zeros_like(v)
    for c in range(4):np.add.at(n,f[:,c],a)
    return n/np.maximum(np.linalg.norm(n,axis=1),1e-9)[:,None]
def cut(o,co,no):
    """what lies on the far side of a plane goes, clean along the plane"""
    import bmesh
    b=bmesh.new();b.from_mesh(o.data);bmesh.ops.bisect_plane(b,geom=b.verts[:]+b.edges[:]+b.faces[:],plane_co=co,plane_no=no,clear_outer=True);b.to_mesh(o.data);b.free()
def layout():
    """the twenty channels on this body, in the chart's units: yin on the viewer's left, yang on the right (MeridianChart.tsx says why)"""
    V,F,bone,Jp=body();n=13380;v,f=part(V,F,np.arange(len(V))<n);v=zup(v);bone=bone[:n];K=4;P=np.array(uv(v[:,0],v[:,2])).T
    def mask(test):
        im=Image.new('L',(240*K,420*K),0);d=ImageDraw.Draw(im)
        for q in f[np.array([test(b) for b in bone])[f].all(1)]:d.polygon([tuple(x) for x in P[q]*K],fill=255)
        return ND.binary_closing(np.asarray(im)>0,iterations=3)
    J=lambda k:np.array(uv(Jp[k][0],Jp[k][1]))
    def lanes(M,axis,fr,ts):
        """points at a share of the limb's width (-1..1, left to right on the screen) along its axis"""
        ax=np.array(axis);L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(ax,axis=0),axis=1))];L/=L[-1];at=lambda t:np.array([np.interp(t,L,ax[:,c]) for c in(0,1)]);W=[]
        for t in np.linspace(0,1,41):
            p=at(t);d=at(min(1,t+.05))-at(max(0,t-.05));d/=np.linalg.norm(d);q=np.array([d[1],-d[0]]);q*=np.sign(q[0]) or 1;e=[]
            for sg in(-1,1):
                k=0
                while k<30:
                    x=(p+q*sg*(k+.25))*K
                    if not(0<=x[0]<240*K and 0<=x[1]<420*K) or not M[int(x[1]),int(x[0])]:break
                    k+=.25
                e.append(k)
            W.append([*p,*q,*e])
        W=np.array(W);W[:,4:]=ND.gaussian_filter1d(W[:,4:],1.6,axis=0);T=np.linspace(0,1,41);o=[]
        for t,fx in zip(ts,np.broadcast_to(fr,len(ts))):
            px,py,qx,qy,l,g=[np.interp(t,T,W[:,c]) for c in range(6)];mid=(g-l)/2;h=(g+l)/2;k=mid+fx*h;o.append((px+qx*k,py+qy*k))
        return o
    O={};S=lambda k,pts,nodes,closed=False:O.update({k:dict(pts=[[round(float(x),1) for x in q] for q in pts],nodes=nodes,**({'closed':True} if closed else {}))})
    limb=lambda s,*k:(lambda b:b.endswith('.'+s) and any(b.startswith(x) for x in k))
    arm=lambda s:mask(limb(s,'upperarm','lowerarm','wrist','finger','shoulder','metacarpal'));leg=lambda s:mask(limb(s,'upperleg','lowerleg','foot','toe','pelvis'))
    def axis_arm(s):return [J('upperarm01.%s____head'%s),J('lowerarm01.%s____head'%s),J('wrist.%s____head'%s),J('finger3-1.%s____head'%s),J('finger3-3.%s____tail'%s)]
    def axis_leg(s):return [J('upperleg01.%s____head'%s),J('lowerleg01.%s____head'%s),J('foot.%s____head'%s),J('foot.%s____head'%s)+np.array([0,13])]
    ta=[.1,.25,.4,.52,.64,.76,.88,.985]
    A=arm('R');sh=J('upperarm01.R____head');Ax=axis_arm('R');neck=uv(0,Jp['neck01____head'][1]);chest=sh[1]
    for k,fx,st in(('lung',-.55,(-22,2)),('pericardium',0,(-26,19)),('heart',.55,(-31,31))):S(k,[(120+st[0],chest+st[1]),*lanes(A,Ax,[fx*.6]+[fx]*6+[fx*.55],ta)],[0,4,8])
    A=arm('L');Ax=axis_arm('L')
    for k,fx,st in(('large_intestine',.55,(25,-2)),('triple_burner',0,(28,16)),('small_intestine',-.55,(32,29))):S(k,[*lanes(A,Ax,[fx*.55]+[fx]*6+[fx*.6],ta[::-1]),(120+st[0],chest+st[1])],[0,4,8])
    # the trunk's width at a height, for what runs down it
    Tk=mask(lambda b:b.startswith(('spine','pelvis','clavicle','breast','root','upperleg')));hw=np.array([np.abs(np.where(q)[0]/K-120).max() if q.any() else 0 for q in Tk[::K]]);sy=int(chest);hw=ND.gaussian_filter1d(np.clip(hw,24,30),6);half=lambda y:hw[int(y)]
    hd=mask(lambda b:b=='head' or b.startswith(('special','jaw','orbicularis','oculi','levator','oris','temporalis','risorius','eye','tongue')));hy=np.where(hd.any(1))[0]/K;h0,h1=hy.min(),hy.max();H=lambda fx,t:(120+fx*(np.ptp(np.where(hd[int((h0+(h1-h0)*min(max(t,.03),.97))*K)])[0])/K/2),h0+(h1-h0)*t)
    waist=uv(0,1.55)[1];row=lambda fx,y:(120+fx*half(y),y);yc=np.linspace(chest+4,waist+2,4)
    tl=[.1,.3,.5,.62,.74,.86,.985]
    Lm=leg('L');Ax=axis_leg('L')
    S('stomach',[H(.3,.48),H(.34,.72),(124,(h1+chest)/2+1),*[row(.24,y) for y in yc],*lanes(Lm,Ax,-.64,tl)],[0,9,13])
    S('gallbladder',[H(.56,.38),H(.66,.18),H(.8,.42),H(.72,.8),(129.5,(h1+chest)/2+3),*[row(.5,y) for y in yc],*lanes(Lm,Ax,0,tl)],[0,11,15])
    S('bladder',[H(.16,.3),H(.22,.08),H(.62,.04),H(.97,.2),H(.97,.55),(133,(h1+chest)/2+4),*[row(.76,y) for y in yc],*lanes(Lm,Ax,.64,tl)],[0,12,16])
    S('yang_linking',lanes(Lm,Ax,-.32,[.8,.55,.32,.12]),[0,2,3]);S('yang_heel',lanes(Lm,Ax,.32,[.93,.68,.45,.25,.08]),[0,2,4])
    Lm=leg('R');Ax=axis_leg('R');tr=tl[::-1]
    S('spleen',[*lanes(Lm,Ax,-.64,tr),*[row(-.74,y) for y in yc[::-1]]],[0,3,10]);S('liver',[*lanes(Lm,Ax,0,tr),*[row(-.5,y) for y in yc[::-1][:3]]],[0,3,9]);S('kidney',[*lanes(Lm,Ax,.64,tr),*[row(-.25,y) for y in yc[::-1]],(112,chest-3)],[0,3,11])
    S('yin_linking',lanes(Lm,Ax,-.32,[.8,.55,.32,.12]),[0,2,3]);S('yin_heel',lanes(Lm,Ax,.32,[.93,.68,.45,.25,.08]),[0,2,4])
    dt=waist-9
    S('conception',[(120,waist+5),(120,dt),(120,(dt+chest)/2+4),(120,chest+10),(120,chest-7),H(0,.97)],[0,3,5]);S('thrusting',[(116.6,waist+4),(114.9,dt),(115.4,(dt+chest)/2),(116,chest+12)],[0,2,3])
    S('governing',[(110.5,(h1+chest)/2+5),H(-.9,.74),H(-.97,.42),H(-.8,.1),H(-.4,-.02),H(0,.02),H(0,.2)],[0,4,6])
    w=half(waist-3)-1;S('girdle',[(120-w,waist-5),(120-w*.6,waist-1.2),(120,waist+.4),(120+w*.6,waist-1.2),(120+w,waist-5)],[0,2,4])
    O=dict(channels=O,dantian=[120,round(dt,1)]);return O
def spline(pts,k=10):
    p=np.array(pts,float);n=len(p);at=lambda i:p[min(max(i,0),n-1)];o=[]
    for i in range(n-1):
        a,b,c,d=at(i-1),at(i),at(i+1),at(i+2);c1=b+(c-a)/6;c2=c-(d-b)/6
        for t in np.arange(k)/k:u=1-t;o.append(u**3*b+3*u*u*t*c1+3*u*t*t*c2+t**3*c)
    return np.array(o+[p[-1]])
def inlay(L):
    """gold wire let into him along every channel, a stud at every acupoint"""
    dg=bpy.context.evaluated_depsgraph_get();sc=bpy.context.scene;wire=mat('wire',srgb('#86692f'),.42,1);stud=mat('stud',srgb('#c19a4c'),.3,1)
    def hit(u,w):
        x,z=xz(u,w);ok,loc,no,*_=sc.ray_cast(dg,(x,-40,z),(0,1,0));return (np.array(loc),np.array(no)) if ok else (np.array([x,np.nan,z]),np.array([0,-1,0]))
    W=[];N=[]
    for k,c in L['channels'].items():
        q=[hit(*p) for p in spline(c['pts'],8)];y=np.array([a[0][1] for a in q]);ok=~np.isnan(y)
        if not ok.any():continue
        y=np.interp(np.arange(len(y)),np.where(ok)[0],y[ok]);y=np.minimum(y,ND.gaussian_filter1d(y,1.2));W.append([(a[0][0],b-.012,a[0][2]) for a,b in zip(q,y)])
        N+=[(q[i*8 if i*8<len(q) else -1][0],y[min(i*8,len(y)-1)]) for i in c['nodes']]
    for w in W:
        cu=bpy.data.curves.new('w','CURVE');cu.dimensions='3D';cu.bevel_depth=.022;cu.bevel_resolution=2;sp=cu.splines.new('POLY');sp.points.add(len(w)-1)
        for p,q in zip(sp.points,w):p.co=(*q,1)
        o=bpy.data.objects.new('w',cu);bpy.context.collection.objects.link(o);cu.materials.append(wire)
    for p,y in N:bpy.ops.mesh.primitive_uv_sphere_add(radius=.078,location=(p[0],y-.01,p[2]),scale=(1,.6,1));bpy.context.object.data.materials.append(stud);bpy.ops.object.shade_smooth()
def figure():
    V,F,bone,Jp=body();v,f=part(V,F,np.arange(len(V))<13380);v=zup(v);n=normals(v,f);top=v[:,2].max();zf=v[:,2].min();print('box',v.min(0),v.max(0));s=reset(int(1200*D),int(2100*D),int(float(os.environ.get('SPP','96'))))
    skin=jade('meridian',srgb('#0b2521'),srgb('#1c5245'),srgb('#4d9880'),scale=.42,glow=.7,vein=.16);b=next(q for q in skin.node_tree.nodes if q.type=='BSDF_PRINCIPLED');b.inputs['Coat Weight'].default_value=.35;b.inputs['Coat Roughness'].default_value=.22
    for l in list(skin.node_tree.links):
        if l.to_socket==b.inputs['Roughness']:skin.node_tree.links.remove(l)
    b.inputs['Roughness'].default_value=.42
    bronze=mat('bronze',srgb('#2a2118'),.35,.9,noise=(srgb('#5a4527'),1.4,(1,1,1),1),bump=.15);gold=mat('gold',(.86,.56,.18),.26,1);hair=mat('hair',srgb('#15110f'),.38,.5,coat=.4)
    silk=mat('silk',srgb('#17191f'),.46,.15,noise=(srgb('#2b2c35'),.8,(1,1,1),1),coat=.15);b=next(q for q in silk.node_tree.nodes if q.type=='BSDF_PRINCIPLED');b.inputs['Sheen Weight'].default_value=.5
    o=mesh('body',v,f,skin);o.modifiers.new('s','SUBSURF').render_levels=2
    for k in 'pdg':attr(o,k,lambda a,b,c:a*0)
    # the trousers: silk drawn over his own legs (the body, smoothed and let out a finger's width), tucked into a slim cuff below the knee
    wt,wl=1.3,float(os.environ.get('WL','-6.55'));B=bone[:len(v)] if len(bone)>=len(v) else bone
    leg=np.array([b.startswith(('upperleg','lowerleg','pelvis','root','spine05','spine04','foot')) for b in B])&(np.abs(v[:,0])<2.6);keep=leg[f].all(1)&(v[f][:,:,2].max(1)>wl-.5)&(v[f][:,:,2].min(1)<wt+.6)
    g=f[keep];u,ix=np.unique(g,return_inverse=True);g=ix.reshape(-1,4);c=v[u].copy();E=np.concatenate([g[:,[0,1]],g[:,[1,2]],g[:,[2,3]],g[:,[3,0]]]);E=np.concatenate([E,E[:,::-1]]);dg=np.bincount(E[:,0],minlength=len(c))[:,None]
    def soften(q,k,w=.5):
        for _ in range(k):
            a=np.zeros_like(q);np.add.at(a,E[:,0],q[E[:,1]]);q=q+w*(a/np.maximum(dg,1)-q)
        return q
    w0=c[:,2].copy();m=normals(c,g);c=soften(c+m*.1,8);c[:,2]=w0*.6+c[:,2]*.4;m=normals(c,g);k=np.clip((wt-c[:,2])/(wt-wl),0,1)
    full=.015+.085*np.sin(np.pi*np.clip(k*1.02+.03,0,1))**.8;c=c+m*full[:,None]
    def cloth(name,lo,hi,out,mt,fold=True):
        q=mesh(name,c+m*out,g,mt);q.modifiers.new('s','SUBSURF').render_levels=3;bpy.context.view_layer.objects.active=q;q.modifiers['s'].levels=3;bpy.ops.object.modifier_apply(modifier='s')
        cut(q,(0,0,hi),(0,0,1));cut(q,(0,0,lo),(0,0,-1))
        if fold:
            n_=len(q.data.vertices);P=np.zeros(n_*3);q.data.vertices.foreach_get('co',P);P=P.reshape(-1,3);N_=np.zeros(n_*3);q.data.vertices.foreach_get('normal',N_);N_=N_.reshape(-1,3);x,y,z=P.T;sd=np.sign(x);ax=np.abs(x);h=0
            # creases: drawn from the hip across the thigh, gathered over the knee, and close above the cuff
            kn=float(Jp['lowerleg01.L____head'][1]);up=lambda z0,w:np.exp(-((z-z0)/w)**2);ph=sd*1.3
            h=h+.032*np.sin((z*1.5+ax*3.4+.5*np.sin(y*2+ph))*3.1+ph)*up(.1,.9)+.03*np.sin((z+ax*.55+.12*np.sin(y*3+ph))*9+ph)*up(kn+.15,.55)+.03*np.sin((z-ax*.3+.1*np.sin(ax*5+ph))*12)*up(wl+.35,.42)+.014*np.sin(ax*11+z*.8+ph)*np.clip((z-wl)/1.5,0,1)
            P+=N_*(h-np.abs(h)*.2)[:,None];q.data.vertices.foreach_set('co',P.ravel());q.data.update()
        md=q.modifiers.new('w','SOLIDIFY');md.thickness=.03;md.offset=1;bpy.ops.object.shade_smooth();return q
    cloth('trousers',wl,wt,0,silk);cloth('cuff',wl-.02,wl+.1,.03,gold,False);cloth('belt',wt-.16,wt+.02,.045,gold,False)
    # the sash's knot and its two falling ends, lying on the cloth
    fr=np.abs(c[:,0])<.35;front=lambda z:np.array([c[fr&(np.abs(c[:,2]-q)<.3)][:,1].min() if (fr&(np.abs(c[:,2]-q)<.3)).any() else np.nan for q in np.atleast_1d(z)])
    y0=front(wt-.1)[0]-.12;bpy.ops.mesh.primitive_uv_sphere_add(radius=.13,location=(0,y0,wt-.1),scale=(1.15,.6,1));bpy.context.object.data.materials.append(gold);bpy.ops.object.shade_smooth()
    for e,l in((-1,1.45),(1,1.15)):
        t=np.linspace(0,1,40)[:,None];q_=np.linspace(-1,1,13)[None];wd=.055+.045*t;yf=front(wt-.14-l*t[:,0]);yf=np.interp(np.arange(40),np.where(~np.isnan(yf))[0],yf[~np.isnan(yf)]);yf=np.minimum.accumulate(ND.gaussian_filter1d(yf,3))[:,None]
        P=np.stack([e*(.03+.13*t**.8+.035*np.sin(t*5))+q_*wd,yf-.1-.04*t+.02*np.cos(q_*3+t*6),np.broadcast_to(wt-.14-l*t,(40,13))-.03*np.abs(q_)*t],-1);q=mesh('end',*grid(P),gold);q.modifiers.new('w','SOLIDIFY').thickness=.02
    # hair: a cap over the skull, drawn up into a knot with a small crown and its pin
    u=n.copy();u[(np.abs(v[:,0])>.66)&(v[:,2]<top-.95)]*=-1.2   # never over the ears
    q=mesh('hair',v+u*.07,f,hair);cut(q,(0,-1.35,top-.72),(0,-.62,-.78));cut(q,(0,0,top-1.95),(0,0,-1));q.modifiers.new('s','SUBSURF').render_levels=2
    ky=v[v[:,2]>top-.05][:,1].mean()+.12;t=np.linspace(0,np.pi,24);kn=lathe([(max(.001,(.3+.07*math.cos(k*.9+2.4))*math.sin(k)**.75),.36-.36*math.cos(k)) for k in t],hair,64,name='knot');kn.location=(0,ky,top+.02)
    cr=lathe([(.3,0),(.45,0),(.48,.06),(.42,.17),(.45,.28),(.34,.32),(.3,.24)],gold,96,name='crown');cr.location=(0,ky,top+.03)
    bpy.ops.mesh.primitive_cylinder_add(radius=.032,depth=1.7,location=(0,ky,top+.2),rotation=(0,math.pi/2,0));bpy.context.object.data.materials.append(gold)
    for e in(-1,1):bpy.ops.mesh.primitive_uv_sphere_add(radius=.075,location=(e*.85,ky,top+.2));bpy.context.object.data.materials.append(gold);bpy.ops.object.shade_smooth()
    # the plinth
    pl=lathe([(0.001,0),(2.2,0),(2.32,-.06),(2.32,-.18),(2.16,-.24),(2.22,-.32),(2.55,-.42),(2.55,-.6),(.001,-.6)],bronze,200,name='plinth');pl.location=(0,-.35,zf+.02);tr=lathe([(2.33,-.08),(2.37,-.12),(2.33,-.16)],gold,200);tr.location=(0,-.35,zf+.02)
    c=cam(420*UNIT);c.location=(0,-40,Z0);c.rotation_euler=(math.pi/2,0,0)
    area((-8,-13,14),9,2600,(1,.93,.82),(0,0,2));area((10,-10,5),9,900,(.72,.88,1),(0,0,0));area((-7,8,9),5,2600,(.75,1,.9),(0,0,3));area((8,8,5),5,2300,(1,.86,.6),(0,0,1))
    return o
if __name__=='__main__':
    for w in sys.argv[1:]:
        if w=='layout':json.dump(layout(),open('out/layout.json','w'))
        if w=='figure':L=layout();json.dump(L,open('out/layout.json','w'));figure();inlay(L);render('out/mer_figure.png')
