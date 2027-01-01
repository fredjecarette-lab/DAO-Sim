"""The alchemist's cauldron, open, so the brew shows (CraftStage.tsx, CauldronGame.tsx): bronze with fine gold wires, the eight
trigrams round its belly, standing over a dish of coals. The brew itself is poured live (fx/liquid.ts) into the mouth left dark.
  python cauldron.py   renders out/cauldron.png and says where its mouth and fire lie (fractions of the picture: components/ui/Brew.tsx)
  python cauldron.py to=<repo>"""
import sys
from lib import *;from lib2 import finish
D=float(os.environ.get('DRAFT','1'));W,H=900,860;TILT=62;SC=3.15;TG=(0,0,.86)
def tube(P,r,m,res=10):
    c=bpy.data.curves.new('t','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=res;c.use_fill_caps=True;q=c.splines.new('POLY');q.points.add(len(P)-1)
    for a,b in zip(q.points,P):a.co=(*b[:3],1);a.radius=b[3] if len(b)>3 else 1
    o=bpy.data.objects.new('t',c);bpy.context.collection.objects.link(o);c.materials.append(m);return o
def worn(m,rough,edge,grime,scratch=.25,pit=.35,keep=.6,hammer=0,stains=()):
    """used for years: uneven in its shine, rubbed bright along the edges, dark in the hollows, scratched and pitted (owner, 1 Jan 2027: not too shiny, these are being worked on)"""
    nt=m.node_tree;L=nt.links;b=next(q for q in nt.nodes if q.type=='BSDF_PRINCIPLED')
    def N(t,**k):
        n=nt.nodes.new('ShaderNode'+t)
        for a,v in k.items():setattr(n,a,v)
        return n
    def noise(scale,detail=8,stretch=None):
        g=N('NewGeometry');n=N('TexNoise');n.inputs['Scale'].default_value=scale;n.inputs['Detail'].default_value=detail
        if stretch:
            q=N('Mapping');q.inputs['Scale'].default_value=stretch;q.inputs['Rotation'].default_value=(.3,.5,.7);L.new(g.outputs['Position'],q.inputs[0]);L.new(q.outputs[0],n.inputs['Vector'])
        else:L.new(g.outputs['Position'],n.inputs['Vector'])
        return n.outputs[0]
    def ramp(v,a,c,lo=0.,hi=1.):
        r=N('MapRange');r.inputs[1].default_value=a;r.inputs[2].default_value=c;r.inputs[3].default_value=lo;r.inputs[4].default_value=hi;L.new(v,r.inputs[0]);return r.outputs[0]
    def mul(u,v):
        q=N('Math',operation='MULTIPLY');L.new(u,q.inputs[0]);L.new(v,q.inputs[1]);return q.outputs[0]
    def mix(f,a,c):
        q=N('MixRGB');L.new(f,q.inputs[0]);q.inputs[2].default_value=(*c,1)
        if hasattr(a,'links'):L.new(a,q.inputs[1])
        else:q.inputs[1].default_value=a
        return q.outputs[0]
    col=b.inputs['Base Color'];base=col.links[0].from_socket if col.links else tuple(col.default_value)
    patch=noise(3.2);fine=noise(11)
    ao=N('AmbientOcclusion');ao.inputs['Distance'].default_value=.16;dirt=mul(ramp(ao.outputs['AO'],.95,.45),ramp(fine,.3,.6,.45,1))
    dirt2=mul(ramp(patch,.5,.66,0,.8),ramp(fine,.36,.58,.3,1));q=N('Math',operation='MAXIMUM');L.new(dirt,q.inputs[0]);L.new(dirt2,q.inputs[1])
    c=mix(q.outputs[0],base,grime)
    for x,y,z,rad,sc in stains:
        # soot over a fire, ink round a stone: dark in the middle, ragged at its edge
        g=N('NewGeometry');v=N('VectorMath',operation='DISTANCE');L.new(g.outputs['Position'],v.inputs[0]);v.inputs[1].default_value=(x,y,z);a=N('Math',operation='ADD');L.new(v.outputs['Value'],a.inputs[0]);L.new(ramp(fine,.3,.7,-rad*.5,rad*.5),a.inputs[1]);c=mix(ramp(a.outputs[0],rad,rad*.45,0,.92),c,sc)
    # lighter where the years have worn it thin
    q=N('MixRGB',blend_type='SCREEN');L.new(mul(ramp(patch,.5,.34,0,.55),ramp(fine,.4,.62,.2,1)),q.inputs[0]);L.new(c,q.inputs[1]);q.inputs[2].default_value=(*[k*.45 for k in edge],1);c=q.outputs[0]
    pt=N('NewGeometry').outputs['Pointiness'];rub=mul(ramp(pt,.508,.56),ramp(fine,.35,.6,.1,keep));L.new(mix(rub,c,edge),col)
    L.new(ramp(patch,.3,.72,rough[0],rough[1]),b.inputs['Roughness']);b.inputs['Coat Roughness'].default_value=.32
    # pits and hammer marks first, then hair scratches, over whatever bump it had
    nr=b.inputs['Normal'];was=nr.links[0].from_socket if nr.links else None
    p1=N('Bump');p1.inputs['Strength'].default_value=pit;p1.inputs['Distance'].default_value=.05;L.new(fine,p1.inputs['Height'])
    if hammer:
        g=N('NewGeometry');v=N('TexVoronoi',feature='SMOOTH_F1');v.inputs['Scale'].default_value=6.5;v.inputs['Smoothness'].default_value=.35;L.new(g.outputs['Position'],v.inputs['Vector']);h=N('Bump');h.inputs['Strength'].default_value=hammer;h.inputs['Distance'].default_value=.06;L.new(v.outputs['Distance'],h.inputs['Height'])
        if was:L.new(was,h.inputs['Normal'])
        was=h.outputs[0]
    if was:L.new(was,p1.inputs['Normal'])
    p2=N('Bump');p2.inputs['Strength'].default_value=scratch;p2.inputs['Distance'].default_value=.02;L.new(ramp(noise(2.6,3,(.5,14,14)),.58,.66),p2.inputs['Height']);L.new(p1.outputs[0],p2.inputs['Normal']);L.new(p2.outputs[0],nr)
    return m
def kit(soot=()):
    """what every station is made of: bronze, fine gold, black iron, lacquer, wood"""
    return dict(bronze=worn(mat('bronze',srgb('#3b2a1a'),.5,.85,noise=(srgb('#6b4d2b'),1.5,(1,1,1),1),bump=.2),(.42,.72),srgb('#a8824c'),srgb('#2b3f36'),hammer=.55),
        dark=worn(mat('dark',srgb('#16100b'),.6,.7,noise=(srgb('#33241a'),2,(1,1,1),1),bump=.2),(.55,.8),srgb('#5d452b'),srgb('#0e0b09')),
        gold=worn(mat('gold',(.66,.44,.17),.4,.95),(.34,.62),(.86,.64,.3),srgb('#3b2712'),.15,.2),inside=mat('in',srgb('#0c0806'),.8,.2),
        iron=worn(mat('iron',srgb('#1b1c20'),.5,.75,noise=(srgb('#37393f'),2.2,(1,1,1),1),bump=.2),(.5,.78),srgb('#71747a'),srgb('#17110d')),
        lacquer=worn(mat('lacquer',srgb('#2a0f0d'),.45,0,coat=.25,noise=(srgb('#471914'),1.3,(1,1,1),1.2)),(.42,.66),srgb('#7a3a26'),srgb('#120807'),.3,.3,.7,stains=soot),
        black=worn(mat('black',srgb('#0f0c0d'),.45,0,coat=.2,noise=(srgb('#1d1617'),1.3,(1,1,1),1)),(.45,.68),srgb('#57351f'),srgb('#080606'),.3,.14,.5),
        wood=worn(mat('wood',srgb('#2c1910'),.6,0,coat=.06,noise=(srgb('#55331f'),1.6,(4,4,.3),1.2),bump=.5),(.55,.82),srgb('#8a6240'),srgb('#150b07'),.3,.2,.6))
def grain(name,a,c,edge,along=(.35,5,5),stains=()):
    """oiled wood, its grain running along x and standing a little proud"""
    return worn(mat(name,srgb(a),.6,0,noise=(srgb(c),2.4,along,2.2),bump=.9),(.55,.8),srgb(edge),srgb('#120a07'),.35,.25,.7,stains=stains)
def smooth(p,k=8):
    p=np.array(p,float);n=len(p);o=[]
    for i in range(n-1):
        a,b,c,d=p[max(i-1,0)],p[i],p[i+1],p[min(i+2,n-1)]
        for t in np.arange(k)/k:o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return np.array(o+[p[-1]])
def embers(R,z,n=420,seed=3,at=(0,0),k0=(.034,.066),power=1.9,ring=None):
    """a crust of ash with the fire showing through its cracks"""
    rg=np.random.default_rng(seed)
    def ember(k,heat):
        m=mat('e%d'%k,srgb('#1a100d'),.9,0,noise=(srgb('#4a342a'),9,(1,1,1),1),bump=.9);nt=m.node_tree;L=nt.links;b=next(q for q in nt.nodes if q.type=='BSDF_PRINCIPLED');g=nt.nodes.new('ShaderNodeNewGeometry')
        n=nt.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=7;n.inputs['Detail'].default_value=4;n.inputs['Distortion'].default_value=1.4;L.new(g.outputs['Position'],n.inputs['Vector']);r=nt.nodes.new('ShaderNodeValToRGB');e=r.color_ramp.elements
        e[0].position=.50-heat;e[0].color=(0,0,0,1);e[1].position=.72-heat*.6;e[1].color=(1,.52,.14,1);q=e.new(.60-heat*.8);q.color=(.85,.13,.015,1);L.new(n.outputs[0],r.inputs[0]);L.new(r.outputs[0],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=power;return m
    E=[ember(k,h) for k,h in enumerate((-.02,.04,.10))]
    for i in range(n):
        r=rg.uniform(*ring) if ring else R*rg.random()**.62;t=rg.uniform(0,6.28);k=rg.uniform(*k0);h=z+(0 if ring else .10*(1-(r/R)**2)*rg.random())
        bpy.ops.mesh.primitive_uv_sphere_add(segments=14,ring_count=8,radius=k,location=(at[0]+r*math.cos(t),at[1]+r*math.sin(t),h),rotation=tuple(rg.uniform(0,3,3)),scale=(1,rg.uniform(.6,.9),rg.uniform(.55,.8)));bpy.ops.object.shade_smooth()
        bpy.context.object.data.materials.append(E[int(rg.choice(3,p=[.35,.4,.25]))] if ring or r<R*.786 else E[0])
def spot(x,y,z):
    """a point of the model as a fraction of the picture"""
    a=math.radians(TILT);u=x-TG[0];v=(y-TG[1])*math.cos(a)+(z-TG[2])*math.sin(a);return round(.5+u/SC,4),round(.5-v/SC*W/H,4)
def cauldron():
    reset(int(W*D),int(H*D),int(float(os.environ.get('SPP','110'))));cam(SC,TILT,target=TG)
    K=kit();bronze,dark,gold,inside=(K[k] for k in('bronze','dark','gold','inside'))
    # the belly, its neck and its rolled lip; then down the inside
    pr=[(.001,.30),(.35,.315),(.66,.40),(.9,.58),(1.01,.82),(1.0,1.04),(.92,1.22),(.835,1.34),(.815,1.42),(.86,1.50),(.95,1.545),(1.0,1.57),(1.015,1.605),(.995,1.64),(.95,1.655),(.89,1.645),(.862,1.61)]
    P=smooth(pr);lathe([tuple(q) for q in P],bronze,300);lathe([(.862,1.61),(.835,1.5),(.80,1.4),(.84,1.2),(.84,.9),(.001,.7)],inside,200)
    at=lambda z:float(np.interp(z,P[:,1][:100],P[:,0][:100]))
    def wire(z,r=.011,off=.004):
        a=np.linspace(0,2*np.pi,241);R=at(z)+off;tube([(R*math.cos(t),R*math.sin(t),z) for t in a],r,gold,5)
    for z,r in((1.245,.010),(1.20,.006),(.66,.006),(.615,.010)):wire(z,r)
    a=np.linspace(0,2*np.pi,241);tube([(1.0*math.cos(t),1.0*math.sin(t),1.612) for t in a],.014,gold,5);tube([(.868*math.cos(t),.868*math.sin(t),1.632) for t in a],.011,gold,5)
    # the eight trigrams in gold bars that follow the belly
    tg=[(1,0,1),(0,0,0),(1,1,0),(1,1,1),(0,1,0),(1,0,0),(0,0,1),(0,1,1)]
    for i,bars in enumerate(tg):
        c=-math.pi/2+i*math.pi/4
        for j,b in enumerate(bars):
            z=.835+j*.095
            for u0,u1 in(((-.15,.15),) if b else ((-.15,-.03),(.03,.15))):tube([((at(z)+.006)*math.cos(c+u),(at(z)+.006)*math.sin(c+u),z) for u in np.linspace(u0,u1,9)],.0165,gold,5)
        k=c+math.pi/8;z=.93;bpy.ops.mesh.primitive_uv_sphere_add(radius=.026,location=((at(z)+.004)*math.cos(k),(at(z)+.004)*math.sin(k),z));bpy.context.object.data.materials.append(gold);bpy.ops.object.shade_smooth()
    # two standing ears, a little outwards
    for s in(-1,1):
        Q=[]
        for t in np.linspace(0,math.pi,40):
            y=-.2*math.cos(t);z=1.56+.44*math.sin(t)**.55;Q.append((s*(.965+.16*(z-1.56)),y*(1+.12*math.sin(t)),z))
        tube(Q,.048,bronze);tube([(q[0]+s*.046,q[1],q[2]) for q in Q],.009,gold,4)
    # three legs: two in front, one behind, drawn in and turned out at the foot
    for an in(-math.pi/2-.82,-math.pi/2+.82,math.pi/2):
        t=np.linspace(0,1,24);R=.72-.05*np.sin(t*np.pi)+.13*t**2.4;Z=.56-.62*t;w=.135*(1-t)**1.1+.058+.03*np.clip((t-.85)/.15,0,1)
        tube([(r*math.cos(an),r*math.sin(an),z,k/.1) for r,z,k in zip(R,Z,w)],.1,bronze);z=.02;r=float(np.interp(z,Z[::-1],R[::-1]));g=[(r*math.cos(an)+.085*math.cos(q),r*math.sin(an)+.085*math.sin(q),z) for q in np.linspace(0,2*np.pi,40)];tube(g,.008,gold,4)
    # the dish of coals
    lathe([(.001,-.15),(.72,-.15),(.9,-.11),(.985,-.03),(1.0,.0),(.985,.02),(.95,.015),(.86,-.04),(.001,-.06)],dark,240);tube([(.993*math.cos(t),.993*math.sin(t),.01) for t in a],.010,gold,5)
    embers(.84,-.03)
    lights(.55);area((-3,-4,5),2.4,420,(1,.95,.86),TG);area((4,-2,3),2,170,(.75,.88,1),TG);area((0,5,4),3,420,(1,.86,.62),TG);area((0,-.4,.05),1.3,16,(1,.45,.14),(0,-.2,1))
    (mx,my),(ex,_),(_,ty),(_,by)=spot(0,0,1.625),spot(.862,0,1.625),spot(0,.862,1.625),spot(0,-.862,1.625);print('mouth',dict(x=mx,y=my,w=round(2*(ex-mx),4),h=round(by-ty,4)));print('fire',spot(-.62,0,.0),spot(.62,0,.5))
    render('out/cauldron.png')
if __name__=='__main__':
    os.makedirs('out',exist_ok=True);a=sys.argv[1:]
    if a and a[0].startswith('to='):from inkwash import paint;paint('out/cauldron.png',a[0][3:]+'/src/art/play/cauldron.webp',640)
    else:cauldron()
