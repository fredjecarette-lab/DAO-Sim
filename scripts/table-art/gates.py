"""How each realm opens (components/world/RealmGate.tsx): the pieces of ten gates, one gesture each.
    python gates.py door curtain …      renders into out/
    python gates.py to=<repo>           writes src/art/gates/*.webp
Painted by numbers alone (no Blender): mist, frost, silk, corona, moon, sun."""
import sys
from lib2 import *
rs=np.random.RandomState(7)
def field(h,x0,x1,y0,y1,m,keep=None,**at):
    """a height picture over the rectangle, the top row at y1; attributes are pictures of the same size"""
    H,W=h.shape;X=np.repeat(np.linspace(x0,x1,W)[None],H,0);Y=np.repeat(np.linspace(y1,y0,H)[:,None],W,1);V,F=grid(np.stack([X,Y,h],-1));F=F[:,::-1][:, :]
    F=F[:,::-1]
    if keep is not None:F=F[keep.reshape(-1)[F].all(1)]
    o=mesh('f',V,F,m)
    for k in 'gdp':
        a=o.data.attributes.new(k,'FLOAT','POINT');a.data.foreach_set('value',np.asarray(at.get(k,np.zeros_like(h)),np.float32).reshape(-1))
    return o
def air(k,col=(1,.95,.88)):
    b=bpy.context.scene.world.node_tree.nodes['Background'];b.inputs[0].default_value=(*col,1);b.inputs[1].default_value=k
def fbm(H,W,s,o=5,p=.5,wrap=False):
    a=np.zeros((H,W));k=1
    for i in range(o):
        n=ND.gaussian_filter(rs.randn(H,W),max(.6,s/2**i),mode='wrap' if wrap else 'reflect');a+=k*n/n.std();k*=p
    return a/a.std()
band=lambda d,w:np.sqrt(np.clip(1-(d/w)**2,0,1))
GOLD=(.95,.64,.24)
# --- Jade Merchant City: one leaf of a pair of doors (the other is its mirror); half of the roundel on each
def door():
    W,H=590,2540;L=H/W;y,x=np.mgrid[0:H,0:W]/W;y=L-y  # x 0..1 (hinge at 0, seam at 1), y 0..L
    reset(W,H,40);h=np.zeros((H,W));g=np.zeros((H,W));d=np.zeros((H,W))
    def panel(a,b,c,e,deep=.05,line=True):
        nonlocal h,g,d
        q=np.minimum.reduce([x-a,b-x,y-c,e-y]);s=np.clip(q/.035,0,1);h=h-deep*(s*s*(3-2*s));l=band(q-.055,.009);h=h+.02*l;g=np.maximum(g,(l>0)*1.);d=np.maximum(d,.35*(q>0)*np.exp(-np.clip(q,0,1)/.05));return q
    mid=L*.60;R=.62;r=np.hypot(x-1,y-mid);t=np.arctan2(y-mid,x-1)
    panel(.12,.88,.16,.92);panel(.12,.88,1.04,mid-R-.16);panel(.12,.88,mid+R+.16,L-.16)
    # clouds in the panels: curls strung on slow waves
    for (a,b,c,e) in ((.12,.88,.16,.92),(.12,.88,1.04,mid-R-.16),(.12,.88,mid+R+.16,L-.16)):
        inn=np.minimum.reduce([x-a,b-x,y-c,e-y])>.10;cl=np.zeros((H,W))
        ny=max(1,round((e-c-.24)/.36))
        for i in range(ny):
            cy=c+.12+(i+.5)*(e-c-.24)/ny
            for cx,sg in ((.37,1),(.66,-1)):
                u=(x-cx)*sg;v=(y-cy)-.05*sg;q=np.hypot(u,v);th=np.arctan2(v,u);arm=np.abs(((q-.044*th/(2*np.pi)-.005)/.044+.5)%1-.5)*.044;cl=np.maximum(cl,np.clip(1-arm/.012,0,1)*(q<.115))
                w=np.clip((u+.02)/.30,0,1);cl=np.maximum(cl,np.clip(1-np.abs(v+.112-.05*np.sin(w*np.pi))/(.012*(1-w)+.002),0,1)*(u>-.02)*(u<.28))
        h+=.022*ND.gaussian_filter(cl*inn,1.5)
    # the roundel over the seam: gold rims, a ring of keys, her phoenix cut across both leaves
    hole=np.clip((R+.03-r)/.03,0,1);h=h*(1-hole)+hole*.05
    for q,w in ((R,.020),(R-.17,.012),(R+.035,.008)):l=band(r-q,w);h+=.03*l;g=np.maximum(g,(l>0)*1.)
    n=40;a=(t/(2*np.pi)*n)%1;b=np.clip((r-(R-.145))/.12,0,1);on=(b>0)&(b<1);w=.13
    key=on&((b>1-w)|((a<w)&(b>.0))|((b<w)&(a<.72))|((np.abs(a-.68)<w*.55)&(b<.62))|((np.abs(b-.58)<w*.5)&(a>.34)&(a<.72)));key=ND.gaussian_filter(key.astype(float),1.1);h+=.02*key;g=np.maximum(g,key>.5)
    G=1000;gm=glyph('商',G,.80);inn=.40;gx=((x-1)/(2*inn)+.5)*(G-1);gy=(.5-(y-mid)/(2*inn))*(G-1);ph=ND.map_coordinates(gm,[gy,gx],order=1,mode='constant');pb=bevel(ph,7);h+=.05*ND.gaussian_filter(pb,1.2);g=np.maximum(g,ph>.4)
    # the leaf's edges: gold at the seam
    s=1-x;l=band(s-.030,.014);l=l*(r>R+.05);h+=.03*l;g=np.maximum(g,(l>0)*1.);h-=.06*np.clip(1-s/.012,0,1)+.05*np.clip(1-x/.02,0,1)
    m=jade('dr',srgb('#032a1d'),srgb('#0a4a34'),srgb('#1f7d5a'),gold=GOLD,scale=1.1,stretch=(1,.55,1),vein=.10,glow=.35)
    field(h,0,1,0,L,m,g=ND.gaussian_filter(g.astype(float),.6),d=d*(1-g),p=.25*pb*0)
    cam(L,0,target=(.5,L/2,0));air(.28);area((-1.8,L*.95,2.4),1.4,60,(1,.92,.78),(.5,mid,0));area((2.6,L*.35,1.9),1.4,22,(.8,.95,1),(.5,L*.4,0));area((.5,L*1.25,1.6),1.2,16,(1,.88,.66),(.5,L*.8,0));area((.5,-L*.35,4),6,60,(1,.9,.72),(.5,L/2,0));render('out/g_door.png')
# --- Velvet Abyss: a curtain in deep folds, gold along its leading edge
def curtain():
    W,H=640,2400;L=H/W;y,x=np.mgrid[0:H,0:W]/W;y=L-y;reset(W,H,40)
    warp=.03*np.sin(y*1.3+.6)+.02*fbm(H//8,W//8,30,3).repeat(8,0).repeat(8,1);warp=ND.gaussian_filter(warp,14);u=x+warp*(1-x*.8);f=6.2*u+.55*np.sin(u*5.1+1)+.25*np.sin(y*.9)
    c=.5+.5*np.cos(2*np.pi*f);h=.12*c**.8+.03*np.cos(2*np.pi*f*2+1.4+.5*np.sin(y*1.7))+.012*ND.gaussian_filter(fbm(H//4,W//4,10,3).repeat(4,0).repeat(4,1),6)
    e=1-x;tr=(e<.085)&(e>.018);br=.5+.5*np.sin((y*46+np.abs(e-.052)*60));hh=h+tr*(.018+.012*br)*band(e-.052,.036)
    m=inlaid('vl',srgb('#2a0b33'),srgb('#4d1a59'),gold=(.86,.56,.2),grough=.3,rough=.85,n=(1.2,(1,1,1),.8));B=next(q for q in m.node_tree.nodes if q.type=='BSDF_PRINCIPLED');B.inputs['Sheen Weight'].default_value=.9;B.inputs['Sheen Roughness'].default_value=.32;B.inputs['Sheen Tint'].default_value=(.86,.45,.95,1);B.inputs['Specular IOR Level'].default_value=.12
    field(hh,0,1,0,L,m,keep=e>.004,g=tr*band(e-.052,.036)**.4,d=np.clip(.75*(1-c)**1.6,0,1)*(~tr))
    cam(L,0,target=(.5,L/2,0));air(.16,(.7,.6,1));area((2.4,L*.72,2.2),1.4,130,(1,.86,.9),(.5,L*.6,0));area((-1.6,L*.35,2),1.4,46,(.55,.6,1),(.5,L*.4,0));area((1.2,L*.1,1.6),1,20,(.9,.6,1),(.6,L*.15,0));render('out/g_curtain.png')
# --- Emerald Bamboo: three stems, and a spray of leaves
def stem(i):
    W=150;H=2400;L=H/W;reset(W,H,40);y=np.linspace(0,L,2400)[:,None];a=np.linspace(-np.pi/2,np.pi/2,90)[None];step=[5.1,4.2,6.0][i];z=(y+[.7,2.6,1.6][i])/step;k=(z-np.round(z))*step
    r=.44+.045*np.exp(-(k/.10)**2)-.03*np.exp(-((k-.17)/.06)**2)+.018*(np.abs(z%1-.5)*2)**3;X=r*np.sin(a);Z=r*np.cos(a)+0*X;gr=fbm(300,90,3,3);gr=ND.zoom(ND.gaussian_filter(gr,(26,.6)),(8,1),order=1);gr/=gr.std()
    ring=np.exp(-((k-.11)/.05)**2)+0*X;V,F=grid(np.stack([X+.5,y+0*X,Z],-1));c=[('#0f2f20','#2f6b45'),('#1c3f26','#4f7d49'),('#0a2619','#22573c')][i]
    m=inlaid(f'bm{i}',srgb(c[0]),srgb(c[1]),gold=srgb('#cfd9a6'),grough=.6,rough=.5,coat=.12,n=(.9,(1.6,.35,1),.9));nt=m.node_tree;B=next(q for q in nt.nodes if q.type=='BSDF_PRINCIPLED');[nt.links.remove(l) for l in list(B.inputs['Metallic'].links)]
    o=mesh('b',V,F[:,::-1],m)
    for n,q in (('g',ring*.55+.05*(gr>1.2)),('d',np.clip(.5*np.exp(-((k+.06)/.05)**2)+.10*gr,0,1)),('p',0*X)):
        t=o.data.attributes.new(n,'FLOAT','POINT');t.data.foreach_set('value',np.asarray(q+0*X,np.float32).reshape(-1))
    cam(L,0,target=(.5,L/2,0));air(.35,(.9,1,.92));area((-3,L*.7,5),5,900,(1,.97,.85),(.5,L*.5,0));area((4,L*.3,3),4,240,(.7,1,.9),(.5,L*.5,0));render(f'out/g_stem{i}.png')
def leaves():
    reset(560,560,56);cols=[('#1f5a34','#5fa35e'),('#2f6b35','#8dbb62'),('#174a30','#3f8a58')];r2=np.random.RandomState(3)
    ms=[inlaid(f'lf{i}',srgb(a),srgb(b),gold=srgb('#d8e2ac'),grough=.5,rough=.4,coat=.2,sss=.2,n=(2,(1,1,1),1)) for i,(a,b) in enumerate(cols)]
    for m in ms:
        nt=m.node_tree;B=next(q for q in nt.nodes if q.type=='BSDF_PRINCIPLED');[nt.links.remove(l) for l in list(B.inputs['Metallic'].links)]
    def leaf(px,py,ang,ln,m,z):
        u=np.linspace(0,1,80)[:,None];v=np.linspace(-1,1,21)[None];w=.075*ln*np.sin(np.pi*u**.62)**.9*(1-u*.25);bend=.16*u**2;X=u*ln;Y=v*w-bend*ln*np.sin(ang)*0;Z=z+.10*u*(1-u)-.03*v**2+0*X;c,s=np.cos(ang),np.sin(ang);yy=Y-.18*ln*u**2*np.cos(ang)
        V,F=grid(np.stack([px+X*c-Y*s,py+X*s+yy*c,Z+0*Y],-1));o=mesh('l',V,F,m)
        for n,q in (('g',np.exp(-(v/.05)**2)*(1-u)*.7+0*Y),('d',.25*np.abs(v)+0*Y),('p',0*Y)):
            t=o.data.attributes.new(n,'FLOAT','POINT');t.data.foreach_set('value',np.asarray(q,np.float32).reshape(-1))
    k=0
    for t in np.linspace(0,1,7):
        px,py=-.9+1.35*t,.78-.62*t**1.3
        for j in range(3):leaf(px,py,-.25-.62*j-.25*t+.25*r2.rand(),.62+.35*r2.rand(),ms[k%3],.05*k);k+=1
    t=np.linspace(-.08,1,60)[:,None];a=np.linspace(0,2*np.pi,13)[None];V,F=grid(np.stack([-.9+1.35*t+0*a,.78-.62*np.abs(t)**1.3+.012*np.cos(a),.02+.012*np.sin(a)+0*t],-1));mesh('tw',V,F[:,::-1],mat('tw',srgb('#3a5a2c'),.5))
    cam(2.2,0,target=(0,0,0));air(.4,(.92,1,.92));area((-3,4,5),2.5,420,(1,.97,.85));area((4,-2,3),3,90,(.7,1,.9));render('out/g_leaves.png')
# --- Crimson Lotus: three rings of petals, seen from above, and the heart
def lotus(i,pal=None,out='g_lotus',glow=.5,light=(1,.86,.8)):
    n,r0,ln,wd,lift,off,z=[(10,.20,.78,.255,.16,0,0),(8,.14,.60,.235,.34,.5,.10),(6,.08,.40,.20,.46,.25,.22)][i];reset(640,640,72)
    c=pal or ((('#4a0410','#8f0f1c'),('#5e0713','#a81822'),('#780d18','#bd2529')),'#e8634e');m=jade(f'lo{i}',srgb(c[0][i][0]),srgb(c[0][i][1]),srgb(c[1]),gold=GOLD,scale=1.8,glow=glow,vein=.12)
    for k in range(n):
        a=2*np.pi*(k+off)/n;u=np.linspace(0,1,120)[:,None];v=np.linspace(-1,1,61)[None];w=wd*np.sin(np.pi*np.clip(u,0,1)**.78)**.72*(1-.10*u);w=np.where(u>.995,0,w);X=r0+ln*u*(1-.10*lift*u);Y=v*w;cup=.16*(v**2)*(.5+u)
        Z=z+lift*u**2*.9+cup-.035*np.exp(-(v/.07)**2)*(1-u)*.8+.05*np.sin(np.pi*u)+(k%2)*.035;c,s=np.cos(a),np.sin(a);V,F=grid(np.stack([X*c-Y*s,X*s+Y*c,Z+0*Y],-1));o=mesh('p',V,F,m)
        vein=np.exp(-((((v*4)%1)-.5)/.13)**2)*.25*(u<.9);edge=np.clip((np.abs(v)-.9)/.1,0,1)*(u>.05)
        for q,b in (('g',edge*.7),('d',(1-u)**2*.8+vein*.6),('p',np.clip((u-.70)/.30,0,1)**1.6*.6+0*Y)):
            t=o.data.attributes.new(q,'FLOAT','POINT');t.data.foreach_set('value',np.asarray(b+0*Y,np.float32).reshape(-1))
    if i==2:
        G=mat('hg',GOLD,.25,1);bpy.ops.mesh.primitive_uv_sphere_add(radius=.17,location=(0,0,.36),segments=48,ring_count=24);o=bpy.context.object;o.scale.z=.45;o.data.materials.append(jade('ht',srgb('#a87a1a'),srgb('#e2b64a'),srgb('#fff0b0'),scale=3));[attr(o,k,lambda x,y,z:x*0) for k in 'gdp'];o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons))
        for q in range(26):
            a=q*2.39996;r=.155*np.sqrt((q+.5)/26);bpy.ops.mesh.primitive_uv_sphere_add(radius=.015,location=(r*np.cos(a),r*np.sin(a),.36+.075*np.sqrt(max(0,1-(r/.17)**2))),segments=16,ring_count=8);bpy.context.object.data.materials.append(G)
        for q in range(34):
            a=2*np.pi*q/34;r=.215+.02*(q%2);bpy.ops.mesh.primitive_uv_sphere_add(radius=.013,location=(r*np.cos(a),r*np.sin(a),.38),segments=12,ring_count=6);bpy.context.object.data.materials.append(G)
    cam(2.14);air(.34,light);area((-2.6,3,4.4),2,300,(1,.93,.84));area((3.6,-1.6,3),3,90,light if pal else (1,.7,.6));area((0,0,6),3,60,(1,.95,.9));render(f'out/{out}{i}.png')
# --- Frostveil: a crystal of ice
def crystal():
    N=1200;yy,xx=np.mgrid[0:N,0:N]/(N-1)*2-1;r=np.hypot(xx,yy);t=np.arctan2(yy,xx);k=np.pi/3;a=np.abs((t+k/2)%k-k/2);x=r*np.cos(a);y=r*np.sin(a);h=np.zeros((N,N))
    def bar(x0,y0,x1,y1,w0,w1,ht):
        nonlocal h
        dx,dy=x1-x0,y1-y0;L=np.hypot(dx,dy);u=((x-x0)*dx+(y-y0)*dy)/L**2;v=np.abs((x-x0)*dy-(y-y0)*dx)/L;w=w0+(w1-w0)*np.clip(u,0,1);tip=np.clip(np.minimum(u,1-u)*L/.03,0,1);h=np.maximum(h,ht*np.clip(1-v/w,0,1)*(u>0)*(u<1)*tip)
    bar(0,0,.965,0,.026,.014,.09)
    for x0,l,w in ((.30,.15,.017),(.44,.27,.018),(.60,.23,.016),(.74,.15,.013),(.86,.08,.010)):
        c,s=np.cos(k),np.sin(k);bar(x0,0,x0+l*c,l*s,w,w*.5,.085)
        if l>.2:
            for q in (.45,.72):bar(x0+l*q*c,l*q*s,x0+l*q*c+.075,l*q*s,.014,.007,.06)
    hexr=lambda R:np.clip(1-np.abs(x-R)/.012,0,1);h=np.maximum(h,.09*hexr(.235));h=np.maximum(h,.055*np.clip((.16-x)/.02,0,1)+.03*np.clip((.09-x)/.02,0,1));reset(720,720,72)
    m=jade('ic',srgb('#6fa8d8'),srgb('#c4e2f8'),srgb('#ffffff'),scale=2.4,glow=.6,vein=.2);B=next(q for q in m.node_tree.nodes if q.type=='BSDF_PRINCIPLED');B.inputs['Transmission Weight'].default_value=.35;keep=ND.binary_dilation(h>.004,iterations=1);field(h,-1,1,-1,1,m,keep=keep,p=np.clip(h*7,0,1))
    cam(2.04);air(.55,(.75,.88,1));area((-2.6,3,3),1.4,190,(1,.98,.95));area((3.4,-1.2,2),2,130,(.5,.75,1));area((0,-3.4,1.6),2,60,(.8,.8,1));render('out/g_crystal.png')
# --- Ashen Blade Wastes: black glass, broken in shells, embers behind it
def glass():
    from scipy.spatial import cKDTree
    W,H=720,1560;L=H/W;y,x=np.mgrid[0:H,0:W]/W;P=rs.rand(15,2)*[1.2,L+.2]-.1;wx=.05*ND.gaussian_filter(rs.randn(H,W),40)*70;wy=.05*ND.gaussian_filter(rs.randn(H,W),40)*70;Q=np.stack([x+wx*.4,y+wy*.4],-1).reshape(-1,2);D,I=cKDTree(P).query(Q,k=2);d1=D[:,0].reshape(H,W);d2=D[:,1].reshape(H,W);I=I[:,0].reshape(H,W)
    sl=rs.randn(15,2)*.34;h=(sl[I,0]*(x-P[I,0])+sl[I,1]*(y-P[I,1]))*.5-.10*d1**2;e=d2-d1;h=ND.gaussian_filter(h,1.2)
    reset(W,H,56);m=inlaid('gl',(.006,.005,.006),(.020,.014,.014),gold=(1,.16,.03),grough=.5,rough=.44,coat=0,n=(1.5,(1,1,1),1));nt=m.node_tree;B=next(q for q in nt.nodes if q.type=='BSDF_PRINCIPLED');[nt.links.remove(l) for l in list(B.inputs['Metallic'].links)]
    A=nt.nodes.new('ShaderNodeAttribute');A.attribute_name='g';mu=nt.nodes.new('ShaderNodeMath');mu.operation='MULTIPLY';mu.inputs[1].default_value=.9;nt.links.new(A.outputs['Fac'],mu.inputs[0]);nt.links.new(mu.outputs[0],B.inputs['Emission Strength']);B.inputs['Emission Color'].default_value=(1,.18,.04,1)
    em=np.exp(-(e/.004)**2)*np.clip(fbm(H//4,W//4,34,3).repeat(4,0).repeat(4,1)*.7-.35,0,1);field(h,0,1,0,L,m,g=ND.gaussian_filter(em,1))
    cam(L,0,target=(.5,L/2,0));air(.10,(1,.8,.7));area((-2.4,L*1.0,2.6),3,46,(.75,.72,.8),(.5,L*.55,0));area((2.6,L*.1,1.6),2,30,(1,.36,.16),(.5,L*.35,0));area((.5,L*1.7,1.8),2,24,(.8,.8,.95),(.5,L*.8,0));render('out/g_glass.png')
# --- Immortal Citadel: the scroll's roller
def roller():
    W,H=1240,150;L=W/H;reset(W,H,64);G=mat('rg',GOLD,.22,1);J=jade('rj',srgb('#8c6a1c'),srgb('#e6d9ae'),srgb('#fffdf0'),scale=.9,glow=.6);wood=mat('wd',srgb('#2c130a'),.25,coat=.8,noise=(srgb('#5e2c16'),1.6,(.25,5,5),1))
    def turn(prof,m):
        p=np.array(prof,float);t=np.linspace(0,2*np.pi,97)[None];V,F=grid(np.stack([p[:,:1]+0*t,p[:,1:]*np.cos(t),p[:,1:]*np.sin(t)],-1));o=mesh('t',V,F[:,::-1],m);[attr(o,k,lambda x,y,z:x*0) for k in 'gdp'];return o
    turn([(-3.42,.30),(3.42,.30)],wood)
    for s in (-1,1):
        c=lambda q:[(s*a,b) for a,b in q]
        turn(c([(3.36,.30),(3.38,.345),(3.44,.36),(3.50,.345),(3.52,.29)]),G);turn(c([(3.50,.25),(3.56,.33),(3.68,.375),(3.80,.33),(3.86,.25)]),J);turn(c([(3.84,.22),(3.87,.27),(3.92,.28),(3.98,.24),(4.05,.12),(4.07,0)]),G)
    cam(L,0,target=(0,0,0));air(.4);area((-2,4,4),3,330,(1,.94,.82));area((3,3,3),3,140,(1,.9,.75));area((0,-3,2.5),4,70,(.9,.9,1));render('out/g_roller.png')
# --- Starfall: three rings of the orrery, turning on the screen, so lit evenly
def orrery(i):
    N=1400;yy,xx=np.mgrid[0:N,0:N]/(N-1)*2-1;yy=-yy;r=np.hypot(xx,yy);t=np.arctan2(yy,xx);reset(760,760,64);R=.90;h=.03*band(r-R,.016)+.018*band(r-(R-.055),.006);n=[120,72,48][i];a=np.abs(((t/(2*np.pi)*n)%1)-.5)*2*np.pi*R/n;tick=(a>np.pi*R/n-.0032)&(r<R-.012)&(r>R-.05);h=np.maximum(h,.012*tick);m=inlaid(f'or{i}',srgb('#8f86c4'),srgb('#e6e2ff'),gold=GOLD,rough=.2,n=(2,(1,1,1),1));B=next(q for q in m.node_tree.nodes if q.type=='BSDF_PRINCIPLED');[m.node_tree.links.remove(l) for l in list(B.inputs['Metallic'].links)];B.inputs['Metallic'].default_value=1
    field(h,-1,1,-1,1,m,keep=ND.binary_dilation(h>.002),g=(np.abs(r-R)<.017)*(i!=1)*1.)
    for ang,s,c in ([(.6,.050,('#1d3f8c','#4773c8','#b9d2ff')),(3.5,.030,('#8c5a12','#e2a63a','#fff0c0'))],[(2.2,.062,('#4a2a86','#8d68cc','#e3d4ff')),(5.2,.026,('#9fb0d8','#e8eeff','#ffffff'))],[(4.3,.075,('#8a6a1a','#e8c052','#fff6cc')),(1.2,.034,('#2b6a86','#74c0d8','#dcf7ff'))])[i]:
        bpy.ops.mesh.primitive_uv_sphere_add(radius=s,location=(R*np.cos(ang),R*np.sin(ang),.05),segments=64,ring_count=32);o=bpy.context.object;o.data.materials.append(jade(f'pl{i}{s}',*map(srgb,c),scale=9));o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons));[attr(o,k,lambda x,y,z:x*0) for k in 'gdp']
    cam(2.06);air(.5,(.85,.82,1))
    for q in range(10):b=q*np.pi/5;area((4*np.cos(b),4*np.sin(b),3.2),2.2,55,(1,.97,.95))
    render(f'out/g_ring{i}.png')
# --- by numbers alone
def save(a,p,q=86):
    Image.fromarray(a.clip(0,255).astype(np.uint8),'RGBA' if a.shape[2]==4 else 'RGB').save(p,quality=q,method=6,alpha_quality=88);print(os.path.basename(p),os.path.getsize(p))
def mist(to):
    # an ink painting in three ridges, each dark along its crest and lost in cloud at its foot; two soft banks; a thin veil
    W,H=1080,760;x=np.arange(W)/W;y=np.arange(H)[:,None]/H
    def line(seed,f,sh):
        r=np.random.RandomState(seed);h=np.zeros(W)
        for c in np.arange(-.05,1.1,1/f):
            c+=r.randn()*.25/f;w=(.55+.5*r.rand())/f;t=.35+.65*r.rand();h=np.maximum(h,t*np.clip(1-np.abs((x-c)/w),0,1)**sh)
        n=sum(ND.gaussian_filter1d(r.randn(W),q)*q**.5*k for q,k in((3,.010),(9,.018),(26,.03)));return ND.gaussian_filter1d(h,2.2)+n
    for i,(seed,f,sh,top,bot,c0,c1,fade) in enumerate(((5,4.2,.85,.10,.62,'#7fa9ad','#c3dbda',.55),(12,3.3,.95,.10,.70,'#3f747c','#a6c8c9',.62),(23,2.6,1.05,.12,.80,'#163f48','#82adb1',.70))):
        h=line(seed,f,sh);crest=bot-(bot-top)*np.clip(h,0,1.05);d=y-crest[None,:];edge=np.clip(d*H/1.6,0,1);k=np.clip(d/fade,0,1)**.8
        tex=ND.gaussian_filter(rs.randn(H,W),(9,2.2));tex/=tex.std();col=np.array(srgb8(c0))+(np.array(srgb8(c1))-srgb8(c0))*np.clip(k+.035*tex*(1-k),0,1)[...,None]
        save(np.dstack([col,edge*np.clip((1-k)*1.25,0,1)*np.clip((1-y)/.24,0,1)*255]),f'{to}/ridge{i}.webp',86)
    for name,H,W,q in (('bank',360,900,2.0),('veil',300,900,1.5)):
        y2,x2=np.mgrid[0:H,0:W]/np.array([H,W])[:,None,None];n=fbm(H,W,90 if name=='bank' else 50,5,.42);a=np.clip(np.sin(np.pi*x2)*np.sin(np.pi*y2)*q-.55+.30*n,0,1);a*=np.clip(np.sin(np.pi*x2)*5,0,1)*np.clip(np.sin(np.pi*y2)*5,0,1);a=a*a*(3-2*a)*(.95 if name=='bank' else .75);save(np.dstack([np.full((H,W,3),[222,240,238]),a*255]),f'{to}/{name}.webp',80)
srgb8=lambda h:[int(h[i:i+2],16) for i in (1,3,5)]
def frost(to):
    # ferns of frost grown in from the edges
    W,H=590,1276;im=Image.new('L',(W*2,H*2),0);d=ImageDraw.Draw(im);r2=np.random.RandomState(11)
    def fern(x,y,a,l,w,dep):
        n=int(l/7);px,py=x,y
        for i in range(n):
            a+=r2.randn()*.035;q=1-i/n;nx,ny=px+7*np.cos(a),py+7*np.sin(a);d.line((px,py,nx,ny),fill=int(255*(.55+.45*q)),width=max(1,int(w*q+.6)));px,py=nx,ny
            if dep and i%2==0 and i>1:
                for s in (-1,1):fern(px,py,a+s*(.95+.1*r2.randn()),l*.40*q*(.8+.4*r2.rand()),w*.55,dep-1)
    for k in range(64):
        t=r2.rand()*(2*W+2*H);inn=lambda b:b+r2.randn()*.45
        x,y,a=(t*2,0,inn(np.pi/2)) if t<W else ((t-W)*2,2*H,inn(-np.pi/2)) if t<2*W else (0,(t-2*W)*2,inn(0)) if t<2*W+H else (2*W,(t-2*W-H)*2,inn(np.pi));fern(x,y,a,190+230*r2.rand(),5,2)
    f=np.asarray(im.resize((W,H),Image.LANCZOS))/255.;y,x=np.mgrid[0:H,0:W];e=np.minimum(np.minimum(x,W-x)/W*2,np.minimum(y,H-y)/H*2);haze=np.clip(1-e/.62,0,1)**1.7*(.80+.14*fbm(H,W,30,4));a=np.clip(f*.85+haze*.62+ND.gaussian_filter(f,6)*.5,0,1);c=np.array([168,205,236])+(np.array([255,255,255])-np.array([168,205,236]))*np.clip(f*1.3,0,1)[...,None];save(np.dstack([c,a*255]),f'{to}/frost.webp',84)
def silk(to):
    # yellow silk with clouds woven in, tone on tone; it tiles
    N=360;y,x=np.mgrid[0:N,0:N]/N;m=np.zeros((N,N))
    for cx,cy,s in ((.27,.27,1),(.77,.77,-1)):
        for ox in (-1,0,1):
            for oy in (-1,0,1):
                u=(x-cx-ox)*s;v=y-cy-oy
                for ax,ay,R,sg in ((0,0,.085,1),(.13,.045,.062,-1),(-.13,.045,.062,1)):
                    p,q=(u-ax)*sg,v-ay;r=np.hypot(p,q);t=np.arctan2(q,p);g=R/2.3;arm=np.abs(((r-g*t/(2*np.pi))/g+.5)%1-.5)*g;m=np.maximum(m,np.clip(1.6-arm/.0068,0,1)*(r<R))
                for k in (0,1):
                    w=np.clip((u+.24)/.48,0,1);m=np.maximum(m,np.clip(1.5-np.abs(v-.115-.028*k+.02*np.sin(w*np.pi*2))/.005,0,1)*(np.abs(u)<.22-.06*k))
    wv=.5+.5*np.sin(np.arange(N)*np.pi)[None]*np.ones((N,1));
    for name,lo,hi in (('silk','#6b4a12','#94702c'),('silk_ink','#17181d','#33343d')):
        b=np.array(srgb8(lo));c=np.array(srgb8(hi));z=b+(c-b)*(m*.72)[...,None];z=z*(1-.05*((np.arange(N)%3==0)[:,None]))[...,None]*(1-.03*((np.arange(N)%2==0)[None]))[...,None];save(z,f'{to}/{name}.webp',88)
def eclipse(to):
    N=900;y,x=(np.mgrid[0:N,0:N]/(N-1)*2-1)*1.0;r=np.hypot(x,y);t=np.arctan2(y,x);R=.36;S=2048
    def polar(s,sr,k):n=ND.gaussian_filter(rs.randn(300,S),(sr,s),mode=('nearest','wrap'));n/=n.std();return ND.map_coordinates(n,[np.clip((r-R)/(1-R),0,1)*299,((t/(2*np.pi))%1)*(S-1)],order=1)*k
    q=np.clip((r-R)/(1-R),0,1);st=polar(9,120,1)+polar(26,160,1.1)+polar(4,60,.45);reach=.20+.07*st;co=np.exp(-q/np.clip(reach,.06,1))*(r>R-.004);inn=np.exp(-q/.035)*(r>R-.004);a=np.clip(co*.95+inn,0,1)*np.clip((1-r)/.2,0,1);w=np.clip(inn*1.15+co**2*.35,0,1)[...,None];c=np.array([196,26,30])*(1-w)+np.array([255,226,196])*w;save(np.dstack([c,a*255]),f'{to}/corona.webp',88)
    N=480;y,x=np.mgrid[0:N,0:N]/(N-1)*2-1;r=np.hypot(x,y);al=np.clip((1-r)*N/2,0,1);n=fbm(N,N,46,6,.6)
    lim=np.sqrt(np.clip(1-r**2,0,1));c=(np.array([226,74,44])*(.35+.65*lim)[...,None]+np.array([0,60,50])*(lim**3)[...,None])*(1+.05*n)[...,None];save(np.dstack([c,al*255]),f'{to}/sun.webp',86)
    c=np.array([13,6,9])*(1+.35*n*lim)[...,None]+np.array([120,16,22])*(np.clip(1-(1-r)/.05,0,1)**2*.5)[...,None];save(np.dstack([c,al*255]),f'{to}/moon.webp',86)
def numbers(to):
    for f in (mist,frost,silk,eclipse):f(to)
def put(repo):
    to=repo+'/src/art/gates';os.makedirs(to,exist_ok=True)
    for n,w in dict(door=590,curtain=640,stem0=150,stem1=150,stem2=150,leaves=420,lotus0=600,lotus1=600,lotus2=600,crystal=640,glass=720,roller=1240,ring0=720,ring1=720,ring2=720).items():
        p=f'out/g_{n}.png'
        if not os.path.exists(p):print('no',n);continue
        im=Image.open(p).convert('RGBA');im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
        if n in('door','glass'):im=im.convert('RGB')
        im.save(f'{to}/{n}.webp',quality=86,method=6,alpha_quality=90);print(n,os.path.getsize(f'{to}/{n}.webp'))
        if n[:4]=='stem':a=np.asarray(im).astype(float);a[...,:3]*=.42;save(a,f'{to}/{n}_far.webp')
    numbers(to)
if __name__=='__main__':
    for a in sys.argv[1:]:
        if a.startswith('to='):put(a[3:])
        elif a.startswith('silk='):silk(a[5:]+'/src/art/gates')
        elif a.startswith('mist='):mist(a[5:]+'/src/art/gates')
        elif a[:-1] in('stem','lotus','orrery'):globals()[a[:-1]](int(a[-1]))
        else:globals()[a]()
