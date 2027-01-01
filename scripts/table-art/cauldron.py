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
def kit():
    """what every station is made of: bronze, fine gold, black iron, lacquer, wood"""
    return dict(bronze=mat('bronze',srgb('#3b2a1a'),.3,.95,noise=(srgb('#77552e'),1.5,(1,1,1),1),bump=.12),dark=mat('dark',srgb('#16100b'),.5,.8,noise=(srgb('#33241a'),2,(1,1,1),1),bump=.15),
        gold=mat('gold',(.92,.62,.22),.2,1),inside=mat('in',srgb('#0c0806'),.7,.3),iron=mat('iron',srgb('#1b1c20'),.34,.9,noise=(srgb('#3c3f47'),2.2,(1,1,1),1),bump=.1),
        lacquer=mat('lacquer',srgb('#2a0f0d'),.24,0,coat=.7,noise=(srgb('#471914'),1.3,(1,1,1),1.2)),black=mat('black',srgb('#0f0c0d'),.2,0,coat=.8,noise=(srgb('#1d1617'),1.3,(1,1,1),1)),
        wood=mat('wood',srgb('#2c1910'),.42,0,coat=.3,noise=(srgb('#4d2c1a'),1.6,(4,4,.3),1.2),bump=.12))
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
    if a and a[0].startswith('to='):print(finish('out/cauldron.png',a[0][3:]+'/src/art/play/cauldron.webp',640,ink=.55,q=88))
    else:cauldron()
