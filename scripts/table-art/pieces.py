import sys
from boards import *
def koma():
    K={'K':'王','G':'金','S':'銀','B':'角','R':'飛','P':'兵','E':'士','J':'衛','+S':'全','+B':'馬','+R':'龍','+P':'成'}
    A=1.0;half=.44;sh=.37;top=.5;bot=-.5;sy=.29
    def wid(y):
        return np.where(y<sy,half+(sh-half)*(y-bot)/(sy-bot),sh*(top-y)/(top-sy))
    for side in (1,2):
        for k,ch in K.items():
            pr=k[0]=='+';reset(230,250,40);n,mm=300,260
            v=np.linspace(0,1,n);y=bot+(top-bot)*v;w=np.maximum(wid(y),.002);u=np.linspace(-1,1,mm);X=np.outer(w,u);Y=np.repeat(y[:,None],mm,1)
            thick=.24-.09*v[:,None];e=np.minimum.reduce([(np.outer(w,1-np.abs(u)))*1.0,Y-bot,(sh*(top-Y)/(top-sy)-np.abs(X))*.8+.0]);Z=thick-.045*(1-np.clip(e/.05,0,1))**2
            fl=side==2;gy=.075 if not fl else -.075
            N=900;gm=glyph(ch,N,.50);lay=lambda x,y_:ND.map_coordinates(gm,[(.5-(y_-gy))*N,(.5+x)*N],order=1)
            sx,sy2=(X,Y) if not fl else (-X,-Y)
            G=lay(sx,sy2);dd=ND.gaussian_filter(gm,3);D=ND.map_coordinates(dd,[(.5-(sy2-gy))*N,(.5+sx)*N],order=1);Z=Z-.022*D
            # sides down to the board
            P=np.stack([X,Y,Z],-1);ring=np.pad(P,((1,1),(1,1),(0,0)),mode='edge');ring[0,:,2]=0;ring[-1,:,2]=0;ring[:,0,2]=0;ring[:,-1,2]=0;G2=np.pad(G,1);G2[0]=G2[-1]=0;G2[:,0]=G2[:,-1]=0
            if fl:ring[...,0]*=-1;ring[...,1]*=-1
            V,F=grid(ring)
            if side==1:m=inlaid('w',srgb('#d79a4e'),srgb('#f6dba0'),gold=srgb('#1c0d08' if not pr else '#b01c14'),grough=.35,rough=.3,coat=.45,n=(2.2,(3.2,.5,1),1.2))
            else:m=inlaid('w',srgb('#2a100b'),srgb('#5e2517'),gold=(.95,.66,.25) if not pr else (.95,.25,.12),grough=.22,rough=.24,coat=.7,n=(2.2,(3.2,.5,1),1.2))
            if side==1 or pr:
                nt=m.node_tree;B=next(q for q in nt.nodes if q.type=='BSDF_PRINCIPLED');[nt.links.remove(l) for l in list(B.inputs['Metallic'].links)]
            o=mesh('k',V,F[:,::-1],m)
            for nn,a in (('g',G2),('d',np.zeros_like(G2))):
                at=o.data.attributes.new(nn,'FLOAT','POINT');at.data.foreach_set('value',a.reshape(-1).astype(np.float32))
            cam(1.14,16,target=(0,0,.05));area((-2,2.6,3.6),2,240,(1,.93,.82));area((3,-1.5,3),2.6,60,(.75,.86,1));area((0,-4,1.6),2,50,(1,.85,.7));render(f'out/k{side}_{k.replace("+","p")}.png')
def rbox(w,h,z0,z1,r,m,bev=.04):
    bpy.ops.mesh.primitive_plane_add();o=bpy.context.object;bpy.data.objects.remove(o)
    # rounded rectangle outline, stacked with a rolled edge
    a=[];n=14
    for cx,cy,s in ((w/2-r,h/2-r,0),(-w/2+r,h/2-r,1),(-w/2+r,-h/2+r,2),(w/2-r,-h/2+r,3)):
        for i in range(n+1):
            t=(s+i/n)*np.pi/2;a.append((cx+r*np.cos(t),cy+r*np.sin(t),np.cos(t),np.sin(t)))
    a=np.array(a+[a[0]]);R=[]
    prof=[(0,z0)]+[(0,z0+bev)]+[(0,z1-bev)]+[(-bev*(1-np.cos(t)),z1-bev+bev*np.sin(t)) for t in np.linspace(0,np.pi/2,9)[1:]]
    for off,z in prof:R.append(np.stack([a[:,0]+a[:,2]*off,a[:,1]+a[:,3]*off,np.full(len(a),z)],-1))
    c=R[-1].copy();c[:,:2]=0;R.append(c);V,F=grid(np.array(R));return mesh('b',V,F,m)
def tile():
    """a mahjong tile all of jade: a pale face with green drifting in from its corners, a deep green back, a carved line round the face"""
    import mathutils
    from bpy_extras.object_utils import world_to_camera_view as wc
    for nm,c in (('tile',('#1f9c63','#8fd9b0','#e6fbea')),('tiledear',('#cf7d12','#f6bf45','#fff1c4'))):
        reset(300,420,64);w,h=1.0,1.36;back=jade('b',srgb('#0a5c3a'),srgb('#1f9a64'),srgb('#84dcae'),scale=1.7);top=jade('t'+nm,*[srgb(x) for x in c],scale=1.15,vein=.5,glow=.85)
        rbox(w,h,0,.18,.13,back,.035);rbox(w,h,.18,.30,.13,top,.02)
        # the face: a fine grid, so the frame can be cut into it
        n,mm=340,250;v=np.linspace(-h/2,h/2,n);u=np.linspace(-w/2,w/2,mm);X,Y=np.meshgrid(u,v);r=.13;qx=np.maximum(np.abs(X)-(w/2-r),0);qy=np.maximum(np.abs(Y)-(h/2-r),0);e=r-np.hypot(qx,qy)-0*X;e=np.where((qx==0)|(qy==0),np.minimum(w/2-np.abs(X),h/2-np.abs(Y)),e);e=np.maximum(e,0)
        sx=np.where((qx>0)&(qy>0)&(np.hypot(qx,qy)>r),r/np.maximum(np.hypot(qx,qy),1e-6),1);X=np.sign(X)*(np.abs(X)-qx+qx*sx);Y=np.sign(Y)*(np.abs(Y)-qy+qy*sx)
        line=np.clip(1-((e-.085)/.013)**2,0,1)**.5;Z=.30+.07*np.sqrt(np.clip(1-(1-np.clip(e/.06,0,1))**2,0,1))-.016*line
        V,F=grid(np.stack([X,Y,Z],-1));o_=mesh('f',V,F,top)
        for k,a in (('g',line*(nm!='tile')),('d',line*.75*(nm=='tile')),('p',np.clip((e-.03)/.2,0,1)*.42)):
            at=o_.data.attributes.new(k,'FLOAT','POINT');at.data.foreach_set('value',a.reshape(-1).astype(np.float32))
        o=cam(1.75,0);a=math.radians(20);b=math.radians(-13)
        rot=mathutils.Euler((a,0,0)).to_matrix()@mathutils.Euler((0,-b,0)).to_matrix();o.rotation_euler=rot.to_euler();tg=Vector((0,0,.2));o.location=tg+rot@Vector((0,0,20))
        area((-3,4,5),2.6,410,(1,.95,.86));area((4,-2,4),3,170,(1,.98,.92));area((1,-5,1.6),2.4,210,(1,.97,.88))
        bpy.context.view_layer.update();render(f'out/{nm}.png')
        print('CORNERS',nm,[tuple(round(v,4) for v in wc(bpy.context.scene,o,Vector((x*w/2,y*h/2,.36)))[:2]) for x,y in ((-1,1),(1,1),(1,-1),(-1,-1))])
def vase():
    # units: the field's height / 100; mouth radius 5.4, ears 10.7 out, 39 tall (PitchGame)
    prof=[(4.6,-6),(4.7,-1),(5.0,0),(5.5,.35),(5.75,0),(5.5,-1.2),(5.0,-2.5),(4.6,-7),(4.5,-12.6),(4.9,-13.2),(4.9,-14),(4.5,-14.5),(6.2,-16),(9.6,-19),(11.4,-23),(11.6,-26.5),(10.4,-31),(8,-35),(6.6,-37),(6.9,-37.8),(7.6,-38.4),(7.7,-39),(0,-39)]
    from scipy.interpolate import PchipInterpolator as PI
    p=np.array(prof);s=np.concatenate([[0],np.cumsum(np.hypot(*np.diff(p,axis=0).T))]);q=np.linspace(0,s[-1],620);R=PI(s,p[:,0])(q);Z=PI(s,p[:,1])(q)
    th=np.linspace(0,2*np.pi,901);T,_=np.meshgrid(th,q);RR=np.repeat(R[:,None],901,1);ZZ=np.repeat(Z[:,None],901,1);out=np.repeat((q>s[4])[:,None],901,1)
    P=T*0
    def petals(n,z0,z1,off=0,up=1):
        k=2*np.pi/n;a=((T+off)%k)/k-.5;t=np.clip((ZZ-z0)/(z1-z0),0,1);t=t if up>0 else 1-t;w=.49*(1-t**3)**.6;inn=(ZZ>min(z0,z1))&(ZZ<max(z0,z1));m=inn&(np.abs(a)<w);return np.where(m,np.clip((w-np.abs(a))/.09,0,1)**.5-.45*np.exp(-(a/.05)**2),0),inn&~m
    h1,g1=petals(14,-37,-30.4);h2,g2=petals(14,-20.4,-15.4,0,1);h3,g3=petals(8,-7.2,-12.4)
    # a scroll of waves, and the character for fortune in four medallions
    N=1000;fu=glyph('鳳',N,.8);med=np.zeros_like(T);rg=np.zeros_like(T);mm=np.zeros_like(T,bool)
    for j in range(4):
        x=((T+np.pi/2-j*np.pi/2+np.pi)%(2*np.pi)-np.pi)*11.4;y=ZZ+25.4;r=np.hypot(x,y);mm|=r<4.7
        med=np.maximum(med,(r<4)*ND.map_coordinates(fu,[(.5-y/7)*N,(.5+x/7)*N],order=1));rg=np.maximum(rg,(np.abs(r-4.35)<.2)*1.)
    wave=(np.abs(ZZ+25.4-1.5*np.sin(T*14))<.22)|(np.abs(ZZ+25.4+1.5*np.sin(T*14))<.22);wave=wave&~mm&out;band=np.zeros_like(T)
    for z in (-13.6,-20.9,-29.8):band=np.maximum(band,(np.abs(ZZ-z)<.2)*1.)
    rel=(.32*h1+.3*h2+.25*h3+.22*ND.gaussian_filter(med,1.2)+.16*rg+.14*wave+.14*band)*out;RR=RR+rel
    gold=np.maximum.reduce([med>.4,rg>0,band>0,(ZZ>-.5)&out,(ZZ<-37.9)&out]).astype(float);dark=np.clip((g1|g2|g3).astype(float)*.55*out+(~out)*(ZZ<-.4)*1.,0,1)
    glaze=lambda n:inlaid(n,srgb('#4f9c88'),srgb('#a9dcc6'),rough=.1,coat=1,sss=.2,n=(.12,(1,1,1),1.2))
    def build(RR,ZZ,T,g,d,m,cx=0):
        V,F=grid(np.stack([RR*np.cos(T)+cx,RR*np.sin(T),ZZ],-1));o=mesh('v',V,F,m)
        for nn,a in (('g',g),('d',d)):
            at=o.data.attributes.new(nn,'FLOAT','POINT');at.data.foreach_set('value',a.reshape(-1).astype(np.float32))
    reset(800,900,64);m=glaze('gl');build(RR,ZZ,T,gold,dark,m)
    ep=np.array([(2.05,-8),(2.1,-1),(2.3,.1),(2.6,.35),(2.85,0),(2.6,-1),(2.5,-3),(2.5,-9),(2.7,-9.6),(2.4,-10.4),(0,-11)]);es=np.concatenate([[0],np.cumsum(np.hypot(*np.diff(ep,axis=0).T))]);qq=np.linspace(0,es[-1],160);tt=np.linspace(0,2*np.pi,181);ET,_=np.meshgrid(tt,qq);ER=np.repeat(PI(es,ep[:,0])(qq)[:,None],181,1);EZ=np.repeat(PI(es,ep[:,1])(qq)[:,None],181,1);eo=np.repeat((qq>es[4])[:,None],181,1)
    for sx in (-1,1):
        build(ER,EZ,ET,(((EZ>-.5)|(np.abs(EZ+3.2)<.25)|(EZ<-9.3))&eo)*1.,((~eo)&(EZ<-.4))*1.,m,sx*10.7)
        for z in (-3.4,-7.6):
            bpy.ops.mesh.primitive_cylinder_add(radius=.55,depth=5,location=(sx*6.6,0,z),rotation=(0,math.pi/2,0));bpy.context.object.data.materials.append(GOLD())
    # seen a little from above
    o=cam(44,0);a=math.radians(74);o.rotation_euler=(a,0,0);tg=Vector((0,0,-19));o.location=tg+Vector((0,-80*math.sin(a),80*math.cos(a)));bpy.data.cameras[0].clip_end=300
    area((-30,-40,30),24,42000,(1,.93,.82),(0,0,-19));area((34,-26,-6),22,13000,(.72,.85,1),(0,0,-19));area((0,20,30),20,9000,(1,.9,.75),(0,0,-10))
    from bpy_extras.object_utils import world_to_camera_view as wc
    bpy.context.view_layer.update();print('VASE',[tuple(round(v,4) for v in wc(bpy.context.scene,o,Vector(p))[:2]) for p in ((0,0,0),(5.5,0,0),(0,-5.5,0),(10.7,0,0),(0,0,-39),(2.6+10.7,0,0))]);render('out/vase.png')
def arrow():
    reset(900,150,64);w=mat('s',srgb('#a8713a'),.35,coat=.4,noise=(srgb('#e0b679'),2,(.3,6,6),1));G=GOLD()
    def cyl(r,x0,x1,m,r2=None):
        bpy.ops.mesh.primitive_cone_add(vertices=48,radius1=r,radius2=r if r2 is None else r2,depth=x1-x0,location=((x0+x1)/2,0,0),rotation=(0,math.pi/2,0));o=bpy.context.object;o.data.materials.append(m);o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons))
    cyl(.085,.35,8.2,w)
    for x in (.3,2.55,7.7):cyl(.125,x,x+.18,G)
    cyl(.17,7.95,8.35,G);cyl(.23,8.35,9,G,.0)
    for side in (0,1):
        f=mat('f',(.92,.92,.9),.6)
        P=[]
        for i in range(60):
            t=i/59;x=.5+t*2.0;hh=.6*np.sin(np.pi*min(1,t*.72+.12))**.8*(1-.15*np.sin(i*3.1)**8);P.append([(x-.22*k_,(.08+hh*k_)*(1 if side==0 else -1),.02+.02*np.sin(i*1.9)) for k_ in np.linspace(0,1,8)])
        V,F=grid(np.array(P));mesh('fe',V,F,f)
    cam(9.0,0,target=(4.5,0,0));area((2,5,6),4,420,(1,.94,.85),(4,0,0));area((6,-5,4),4,120,(.8,.88,1),(4,0,0));render('out/arrow.png')
def roofed(z,s,m,tile_m,G,lit,storey=1.0):
    """one storey: walls with lit windows under a swept roof"""
    bpy.ops.mesh.primitive_cube_add(location=(0,0,z+storey*.3));o=bpy.context.object;o.scale=(.62*s,.62*s,storey*.36);o.data.materials.append(m)
    for i in (-1,0,1):
        bpy.ops.mesh.primitive_cube_add(location=(i*.38*s,-.625*s,z+storey*.27));q=bpy.context.object;q.scale=(.13*s,.012,storey*.17);q.data.materials.append(lit)
        for dx in (-.045,.045):
            bpy.ops.mesh.primitive_cube_add(location=((i*.38+dx)*s,-.64*s,z+storey*.27));q=bpy.context.object;q.scale=(.008,.012,storey*.17);q.data.materials.append(m)
        bpy.ops.mesh.primitive_cube_add(location=(i*.38*s,-.64*s,z+storey*.3));q=bpy.context.object;q.scale=(.13*s,.012,.008);q.data.materials.append(m)
    for i in (-1.55,-.53,.53,1.55):
        bpy.ops.mesh.primitive_cylinder_add(radius=.05,depth=storey*.72,location=(i*.4*s,-.66*s,z+storey*.3));q=bpy.context.object;q.data.materials.append(m)
    bpy.ops.mesh.primitive_cube_add(location=(0,-.0,z-.02));q=bpy.context.object;q.scale=(.68*s,.68*s,.03);q.data.materials.append(m)
    for k in range(4):
        n,l=24,140;t=np.linspace(0,1,n)[:,None];u=np.linspace(-1,1,l)[None,:];wd=(.5+.62*t)*s;y=-(.5+.62*t)*s+0*u;X=wd*u;zz=z+storey*(.62+.36*(1-t)**1.7)+.22*np.abs(u)**4*t**2+.018*np.abs(np.sin(u*np.pi*9))*t**.3-.0
        a=k*np.pi/2;Xr=X*np.cos(a)-y*np.sin(a);Yr=X*np.sin(a)+y*np.cos(a);V,F=grid(np.stack([Xr,Yr,zz],-1));mesh('r',V,F,tile_m)
        t1=np.ones((1,l));zE=z+storey*.62+.22*np.abs(u)**4;e=[]
        for dz,dy in ((.0,.0),(-.05,.01),(-.05,-.05),(0.0,-.05)):
            yy=-(1.12*s+(-dy))*np.ones((1,l));e.append(np.stack([X[-1:]*np.cos(a)-yy*np.sin(a),X[-1:]*np.sin(a)+yy*np.cos(a),zE+dz],-1)[0])
        V,F=grid(np.array(e));mesh('g',V,F,G)
def pagoda():
    n=6;st=1.12;H=n*st+1.5;reset(300,round(300*H/2.62),48);red=mat('r',srgb('#7a1a12'),.35,coat=.4,noise=(srgb('#a82c1c'),3,(1,1,.3),.6));t=mat('t',srgb('#1d5a4c'),.22,coat=.7,noise=(srgb('#3f9478'),3,(1,1,1),1));G=GOLD();lit=mat('lit',(1,.5,.14),.5,emit=1.25)
    for i in range(n):roofed(i*st,1.0,red,t,G,lit,st)
    z=n*st-.12
    for r,h in ((.2,.12),(.12,.2),(.17,.1),(.09,.2),(.13,.08),(.05,.42)):
        bpy.ops.mesh.primitive_cone_add(vertices=40,radius1=r,radius2=r*.7 if h<.4 else 0,depth=h,location=(0,0,z+h/2));bpy.context.object.data.materials.append(G);z+=h
    o=cam(H,0);a=math.radians(81);o.rotation_euler=(a,0,0);tg=Vector((0,0,H/2-.05));o.location=tg+Vector((0,-40*math.sin(a),40*math.cos(a)))
    area((-7,-9,H+3),5,2600,(1,.93,.82),(0,0,H*.6));area((8,-6,2),6,700,(.72,.85,1),(0,0,H*.4));render('out/pagoda.png')
def lanterns():
    n=5;st=1.62;H=n*st+1.0;reset(260,round(260*H/1.8),48);silk=mat('s',srgb('#b5170f'),.4,coat=.3,sss=.2,emit=.0);nt=silk.node_tree;b=next(q for q in nt.nodes if q.type=='BSDF_PRINCIPLED');b.inputs['Emission Color'].default_value=(1,.12,.03,1);b.inputs['Emission Strength'].default_value=.16;G=GOLD();rope=mat('ro',srgb('#6d3b1a'),.7);tas=mat('ta',srgb('#c33a1c'),.6)
    for i in range(n):
        z=1.0+i*st;th=np.linspace(0,2*np.pi,361);v=np.linspace(-1,1,60)[:,None];R=.72*np.sqrt(1-(np.abs(v)*.86)**2.6)*(1-.035*np.abs(np.cos(th*7))**10);V,F=grid(np.stack([R*np.cos(th),R*np.sin(th),z+.55+.5*v+0*th],-1));mesh('l',V,F,silk)
        for k in range(14):
            a=(k+.5)*2*np.pi/14;V=[];pts=[(.735*np.sqrt(1-(abs(w)*.86)**2.6)*math.cos(a),.735*np.sqrt(1-(abs(w)*.86)**2.6)*math.sin(a),z+.55+.5*w) for w in np.linspace(-1,1,24)];cu=bpy.data.curves.new('c','CURVE');cu.dimensions='3D';sp=cu.splines.new('POLY');sp.points.add(23);[setattr(sp.points[j],'co',(*p,1)) for j,p in enumerate(pts)];cu.bevel_depth=.011;ob=bpy.data.objects.new('c',cu);cu.materials.append(G);bpy.context.collection.objects.link(ob)
        for dz,r in ((.0,.36),(1.1,.36)):
            bpy.ops.mesh.primitive_cylinder_add(vertices=64,radius=r,depth=.12,location=(0,0,z+dz));bpy.context.object.data.materials.append(G)
        bpy.ops.mesh.primitive_cylinder_add(radius=.03,depth=st-1.0,location=(0,0,z+1.1+(st-1.1)/2));bpy.context.object.data.materials.append(rope)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.12,location=(0,0,.84));bpy.context.object.data.materials.append(G)
    for k in range(26):
        a=k*2.4;r=.1*math.sqrt(k/26);bpy.ops.mesh.primitive_cone_add(vertices=8,radius1=.03,radius2=.02,depth=.72,location=(r*math.cos(a)*1.2,r*math.sin(a),.42));bpy.context.object.data.materials.append(tas)
    o=cam(H,0);a=math.radians(86);o.rotation_euler=(a,0,0);tg=Vector((0,0,H/2));o.location=tg+Vector((0,-40*math.sin(a),40*math.cos(a)));area((-6,-9,H+2),5,2200,(1,.93,.82),(0,0,H*.5));area((8,-6,2),6,600,(.72,.85,1),(0,0,H*.4));render('out/lanterns.png')
def floor():
    reset(1000,210,48);rug=1
    for i in range(16):
        bpy.ops.mesh.primitive_cube_add(location=(0,i*.62,-.05));o=bpy.context.object;o.scale=(7.4,.302,.05);o.data.materials.append(mat(f'p{i}',srgb(['#5a2f1b','#663620','#512816'][i%3]),.5,coat=.0,noise=(srgb(['#7e4a2b','#8a5430','#6f3d22'][i%3]),1.4,(.12,3,1),1.2)))
    c=100;W,HH=11*c,3*c;yy,xx=np.mgrid[0:HH,0:W].astype(float);e=np.minimum.reduce([xx,W-1-xx,yy,HH-1-yy])/c;k=meander(W,HH,int(.16*c),int(.16*c),W-int(.16*c),HH-int(.16*c),int(.36*c),9);g=np.maximum(k,((np.abs(e-.07)<.025)|(np.abs(e-.62)<.025))*1.)
    gx=(xx/c-5.5+.75)%1.5-.75;gy=yy/c-1.5;r=np.hypot(gx,gy);t=np.arctan2(gy,gx);fl=(np.abs(r-.55*np.abs(np.cos(2.5*t))**.4)<.03)&(e>.8);g=np.maximum(g,fl*1.)
    m=inlaid('rug',srgb('#6b1410'),srgb('#8a1f18'),gold=srgb('#d9a648'),rough=.85,grough=.7,n=(6,(1,1,1),.3));nt=m.node_tree;B=next(q for q in nt.nodes if q.type=='BSDF_PRINCIPLED');[nt.links.remove(l) for l in list(B.inputs['Metallic'].links)];B.inputs['Coat Weight'].default_value=0
    field(np.full((HH,W),.03)+.01*g,-5.5,5.5,1.1,6.0,m,g,(e<.03)*1.)
    c_=bpy.data.cameras.new('c');c_.lens=42;o=bpy.data.objects.new('c',c_);bpy.context.collection.objects.link(o);bpy.context.scene.camera=o;o.location=(0,-9.2,3.0);o.rotation_euler=(math.radians(83.5),0,0);c_.shift_y=-.115
    area((-4,-2,7),5,900,(1,.85,.6),(0,3,0));area((6,8,5),5,350,(.8,.85,1),(0,3,0));render('out/floor.png')
def frame():
    c=80;L=11.;W=int(L*c);yy,xx=np.mgrid[0:W,0:W].astype(float);b=.8;e=np.minimum.reduce([xx,W-1-xx,yy,W-1-yy])/c
    k=meander(W,W,int(.2*c),int(.2*c),W-int(.2*c),W-int(.2*c),int(.4*c),6);cp,ch,cd=rosette(W,W,int(b*c));k=k*~cp;line=(np.abs(e-.07)<.045)|(np.abs(e-.73)<.045)
    h=.18*np.clip(e/.08,0,1)**.5+.07*bevel(k,3)+.06*line*~cp+1.8*ch;g=np.where(cp,(~cd)*1.,np.maximum(k,line*1.));reset(880,880,48);m=inlaid('r',srgb('#4a120c'),srgb('#74241a'),rough=.25,coat=.7,n=(1.2,(1,5,1),.8))
    field(h,0,L,0,L,m,g,np.where(cp,cd*.9,((e>.12)&(e<.68))*.6),e>b);cam(L,0,target=(L/2,L/2,0));area((-6,19,14),8,4200,(1,.93,.82),(L/2,L/2,0));area((19,-1,10),8,1200,(.75,.86,1),(L/2,L/2,0));render('out/frame.png')
if __name__=='__main__':globals()[sys.argv[1]]()
