"""The workshop each craft stands in (skills/CraftStage.tsx), built round its station (owner, 1 Jan 2027: “make it so the craft tables
fit within the room … a bit of perspective”). One camera for all: as high above the table as the station's own picture was taken from,
straight on, its vanishing point over the station; uprights stay upright. The station's model stands in the room unseen, so its fire
lights the boards and its shadow lies under it; the painted station (src/art/play) is laid over the same spot. Then it is drawn, not shown (same
day: “a style that the 2d character cutout still kinda fits and still feels similar to the gathering”): brush lines along the real shapes, pale
washes on paper, mist, colour for what glows (brush, below).
  python workshops.py alchemy cooking forge scribe      out/room_<name>.png (SEE=1 leaves the station in, to check how it sits)
  python workshops.py to=<repo> [names]                 src/art/rooms/<name>.webp, painted; prints where each is laid (CraftStage.tsx, ROOM)
DRAFT=.5 SPP=16 for a quick look. The light does well at DRAFT=.8; what the lines follow is always rendered at twice the size (ONLY=drawn: just that)."""
import sys
from lib import *
import cauldron as Q, stations as S
from cauldron import tube,smooth,worn,grain
from stations import box,turned,point,jade
D=float(os.environ.get('DRAFT','1'));SPP=int(float(os.environ.get('SPP','72')));DIST=11.;PXH=184
# the station's picture: units across, its width on the page, where its foot is (px over the scene's floor edge), how steeply it is seen; what the room shows left and right of it
ST=dict(alchemy=dict(px=114/3.15,foot=27,rise=.50,l=9.4,r=3.7),cooking=dict(px=116/2.72,foot=27,rise=.50,l=8.0,r=3.2),forge=dict(px=152/3.74,foot=32,rise=.48,l=8.6,r=3.2),scribe=dict(px=130/3.1,foot=32,rise=.66,l=8.0,r=3.3))
rg=np.random.default_rng(4);G=ND.gaussian_filter
def hush(mod):
    for k in('reset','cam','lights','area','render','light','mouth','place'):
        if hasattr(mod,k):setattr(mod,k,lambda *a,**k:None)
def station(fn,mod,lift=0):
    """the model itself, unseen: it only throws its light and its shadow"""
    was=set(bpy.data.objects);fn();new=set(bpy.data.objects)-was
    for o in new:
        if o.type=='LIGHT':o.name='fire';continue
        if not os.environ.get('SEE'):o.visible_camera=False
        if lift and not o.parent:o.location.z+=lift
def setup(n):
    s=ST[n];w=s['l']+s['r'];k=s['px'];sc=reset(int(w*k*3*D),int(PXH*3*D),SPP);sc.render.film_transparent=False;hc=DIST*s['rise'];vb=s['foot']/k;vt=PXH/k-vb
    c=bpy.data.cameras.new('c');c.sensor_width=36;c.lens=36*DIST/w;c.shift_x=(s['r']-s['l'])/2/w;c.shift_y=((vt-vb)/2-hc)/w;o=bpy.data.objects.new('c',c);bpy.context.collection.objects.link(o);o.location=(0,-DIST,hc);o.rotation_euler=(math.pi/2,0,0);sc.camera=o
    b=sc.world.node_tree.nodes['Background'];b.inputs[0].default_value=(.42,.52,.70,1);b.inputs[1].default_value=.16;return s
def fire(*a,**k):S.point(*a,**k);bpy.context.collection.objects[-1].name='fire'
def drawn(n):
    """what the brush follows (ink, below): which thing is which, which way each face looks, how far off it is"""
    sc=bpy.context.scene;vl=bpy.context.view_layer;sc.cycles.samples=12;sc.cycles.use_denoising=False;sc.view_settings.view_transform='Raw';sc.render.image_settings.color_depth='16';sc.render.resolution_percentage=round(200/D)
    for o in list(bpy.data.objects):
        if o.type=='LIGHT':o.hide_render=True
    def over(k):
        m=bpy.data.materials.new('ov'+k);m.use_nodes=True;nt=m.node_tree;L=nt.links;nt.nodes.clear();N=nt.nodes.new;out=N('ShaderNodeOutputMaterial');e=N('ShaderNodeEmission');L.new(e.outputs[0],out.inputs[0])
        if k=='id':
            i=N('ShaderNodeObjectInfo');w=N('ShaderNodeTexWhiteNoise');w.noise_dimensions='1D';L.new(i.outputs['Random'],w.inputs['W']);L.new(w.outputs['Color'],e.inputs[0])
        else:
            g=N('ShaderNodeNewGeometry');v=N('ShaderNodeVectorMath');v.operation='MULTIPLY_ADD';v.inputs[1].default_value=(.5,.5,.5);v.inputs[2].default_value=(.5,.5,.5);L.new(g.outputs['Normal'],v.inputs[0]);c=N('ShaderNodeSeparateXYZ');L.new(v.outputs[0],c.inputs[0]);d=N('ShaderNodeCameraData');q=N('ShaderNodeMath');q.operation='DIVIDE';q.inputs[1].default_value=20;L.new(d.outputs['View Z Depth'],q.inputs[0]);j=N('ShaderNodeCombineXYZ');L.new(c.outputs[0],j.inputs[0]);L.new(c.outputs[2],j.inputs[1]);L.new(q.outputs[0],j.inputs[2]);L.new(j.outputs[0],e.inputs[0])
        return m
    for k in('id','nz'):vl.material_override=over(k);render('out/room_%s_%s.png'%(n,k))
def both(n):
    """at work, its fire on the boards and the walls; then the same room with the fire out (one lies over the other and flickers)"""
    if os.environ.get('ONLY')=='drawn':return drawn(n)
    render('out/room_%s_lit.png'%n)
    for o in bpy.data.objects:
        if o.name.startswith('fire'):o.data.energy=0
    for m in bpy.data.materials:
        if m.name in('e0','e1','e2','hot'):
            b=next(q for q in m.node_tree.nodes if q.type=='BSDF_PRINCIPLED');b.inputs['Emission Strength'].default_value=0
    render('out/room_%s.png'%n);drawn(n)
M={}
def mats():
    M.clear();M.update(board=[grain('b%d'%i,a,b,'#8a6a4c',along=(5,.35,5)) for i,(a,b) in enumerate((('#2e1c13','#543725'),('#36221a','#5e3f2b'),('#291912','#4a3020')))],
        post=grain('post','#1f120d','#3b2418','#6e4c33',along=(5,5,.35)),rail=grain('rail','#1f120d','#3b2418','#6e4c33'),shelf=grain('sh','#2c1a11','#523522','#8b6646'),
        plaster=mat('pl',srgb('#6d675c'),.95,0,noise=(srgb('#8f8777'),.9,(1,1,1),1.6),bump=.3),stone=[mat('s%d'%i,srgb(a),.92,0,noise=(srgb(b),2.4,(1,1,1),1.6),bump=.8) for i,(a,b) in enumerate((('#3b3d40','#5b5e60'),('#45464a','#66686a'),('#33363a','#52565a')))],
        brick=[mat('k%d'%i,srgb(a),.95,0,noise=(srgb(b),3,(1,1,1),1.2),bump=.6) for i,(a,b) in enumerate((('#4b2e25','#6d4536'),('#3f2822','#5e3c30'),('#55372b','#77503d')))],
        iron=mat('ir',srgb('#1d1e22'),.5,.7,noise=(srgb('#3a3c42'),2,(1,1,1),1),bump=.3),steel=mat('stl',srgb('#7d858c'),.35,.85),brass=mat('br',(.5,.33,.13),.45,.9),cord=mat('cd',srgb('#5a4630'),.9),paper=mat('pa',srgb('#cdb98c'),.9,0,noise=(srgb('#b39c6c'),2,(1,1,1),1)),
        pot=[mat('p%d'%i,srgb(a),.55,0,noise=(srgb(b),2,(1,1,1),1.3)) for i,(a,b) in enumerate((('#4a2f22','#6b4835'),('#2d3a3a','#4a5b59'),('#6c6250','#8c8068'),('#2a2624','#453d38')))],jade=mat('jb',srgb('#1f7a5c'),.25,0,sss=.5,emit=.05),
        bamboo=mat('ba',srgb('#7b6a3c'),.6,0,noise=(srgb('#9a874f'),2,(1,1,6),1)),green=mat('gr',srgb('#3a4c2d'),.9,0,noise=(srgb('#5a6c40'),5,(1,1,1),1)),red=mat('rd',srgb('#7c1f16'),.5),garlic=mat('ga',srgb('#b5a98f'),.7),lac=mat('lc',srgb('#4a1713'),.5))
def floor(s,w,kind='board',back=3.2):
    x0=-s['l']-3;x1=s['r']+3;y0=-3.4
    if kind=='board':
        x=x0;i=0
        while x<x1:
            b=.62+.16*rg.random();cuts=[y0]+sorted(rg.uniform(y0+1,back-.6,1))+[back]
            for a,c in zip(cuts,cuts[1:]):box((x+b/2,(a+c)/2,-.06-.012*rg.random()),(b-.03,c-a-.03,.12),M['board'][int(rg.integers(3))],.014)
            x+=b;i+=1
    else:
        y=y0;j=0
        while y<back:
            d=.86;x=x0-(j%2)*.7
            while x<x1:
                b=1.25+.3*rg.random();box((x+b/2,y+d/2,-.06-.02*rg.random()),(b-.05,d-.05,.12),M['stone'][int(rg.integers(3))],.03);x+=b
            y+=d;j+=1
    box((0,0,-.2),(40,14,.1),M['iron'])
def shell(s,left,back=3.2,right=None,top=5.2,wall='plaster',posts=(),wain=.0):
    """the walls: plaster between timbers, or brick and rough stone; the left one runs back from us"""
    right=right or s['r']+.15
    if wall=='plaster':box(((left+right)/2,back+.1,top/2),(right-left+.4,.2,top),M['plaster'],.005);[box((x,0,top/2),(.2,8,top),M['plaster'],.005) for x in(left-.1,right+.1)]
    else:
        def course(along,at,a,b):
            z=0;j=0
            while z<top:
                h=.34 if wall=='stone' else .24;u=a-(j%2)*.3
                while u<b:
                    w=(.55+.4*rg.random()) if wall=='stone' else .58;p=.03*rg.random();m=M['stone' if wall=='stone' else 'brick'][int(rg.integers(3))];loc=(u+w/2,at+p,z+h/2) if along=='x' else (at-p*(1 if at<0 else -1),u+w/2,z+h/2);size=(w-.035,.24,h-.035) if along=='x' else (.24,w-.035,h-.035)
                    box(loc,size,m,.03 if wall=='stone' else .015);u+=w
                z+=h;j+=1
        course('x',back+.1,left-.2,right+.3);course('y',left-.1,-3.6,back);course('y',right+.1,-3.6,back);box((0,back+.3,top/2),(30,.1,top),M['iron'])
    for x in (left+.12,right-.12,*posts):box((x,back-.02,top/2),(.26,.26,top),M['post'],.03);turned(smooth([(.001,0),(.27,0),(.27,.07),(.2,.16),(.001,.16)],6),M['stone'][0],(x,back-.04))
    for y in(-2.4,.4):box((left+.05,y,top/2),(.26,.26,top),M['post'],.03)
    for z,h in((.1,.2),(3.72,.24)):
        box(((left+right)/2,back-.04,z),(right-left,.16,h),M['rail'],.02);box((left+.04,0,z),(.16,8,h),M['board'][1],.02);box((right-.04,0,z),(.16,8,h),M['board'][1],.02)
def lattice(x0,x1,z0,z1,y,m,glow=(.34,.47,.72),e=.42,side=None,step=.26):
    """a papered window: dusk behind a fine lattice; side=x sets it in the left wall, running back from us"""
    P=lambda u,z,o=0:(u,y-o,z) if side is None else (side+o,u,z);sz=lambda a,b,d=.05:(a,d,b) if side is None else (d,a,b);cx,cz=(x0+x1)/2,(z0+z1)/2
    pm=mat('pn%g%g'%(x0,y),glow,.9,emit=e);box(P(cx,cz,.02),sz(x1-x0,z1-z0,.03),pm,.002)
    for u in(x0,x1):box(P(u,cz,.08),sz(.11,z1-z0+.11,.12),m,.015)
    for z in(z0,z1):box(P(cx,z,.08),sz(x1-x0+.11,.11,.12),m,.015)
    n=max(2,round((x1-x0)/step));q=max(2,round((z1-z0)/step))
    for i in range(1,n):
        if i%3:box(P(x0+(x1-x0)*i/n,cz,.06),sz(.03,z1-z0,.04),m,.004)
    for i in range(1,q):
        if i%3:box(P(cx,z0+(z1-z0)*i/q,.06),sz(x1-x0,.03,.04),m,.004)
VASE=[[(.001,0),(.5,0),(.62,.1),(.85,.5),(.9,.85),(.7,1.2),(.42,1.38),(.46,1.5),(.001,1.5)],[(.001,0),(.62,0),(.82,.25),(.86,.7),(.66,1.02),(.66,1.1),(.001,1.1)],[(.001,0),(.4,0),(.75,.3),(.95,.62),(.9,.64),(.001,.4)],[(.001,0),(.42,0),(.5,.5),(.34,.85),(.18,1.0),(.17,1.5),(.24,1.62),(.001,1.62)],[(.001,0),(.5,0),(.72,.3),(.5,.62),(.34,.78),(.46,1.0),(.34,1.25),(.14,1.38),(.13,1.55),(.001,1.55)]]
def vase(x,y,z,r,k,m):o=lathe([tuple(q) for q in smooth(np.array(VASE[k])*r,6)],m,40);o.location=(x,y,z);return o
def shelf(x0,x1,y,zs,d=.5,fill=None,foot=0,back=True):
    t=zs[-1]+.08
    for x in(x0,x1):box((x,y,(t+foot)/2),(.09,d,t-foot),M['post'],.012)
    if back:box(((x0+x1)/2,y+d/2,(t+foot)/2),(x1-x0,.04,t-foot),M['iron'],.004)
    for j,z in enumerate(zs):
        box(((x0+x1)/2,y,z),(x1-x0,d,.07),M['shelf'],.01)
        if fill and j<len(zs)-1:
            x=x0+.22
            while x<x1-.2:
                q=fill(j);
                if q is None:x+=.2;continue
                r,k,m=q;r=min(r,(zs[j+1]-z-.1)/1.62)
                if x+r*.9>x1-.08:break
                vase(x+r*.4,y-.04,z+.035,r,k,m);x+=r*1.9+.06
def lantern(x,y,z,r=.3,e=.95,l=26):
    m=mat('ln%g'%x,(1,.44,.12),.9,emit=e);o=lathe([tuple(q) for q in smooth([(r*.45,-r*1.05),(r*.9,-r*.7),(r,0),(r*.9,r*.7),(r*.45,r*1.05)],8)],m,40);o.location=(x,y,z)
    for s in(-1,1):o=lathe([(.001,0),(r*.5,0),(r*.5,.07),(.001,.07)],M['lac'],30);o.location=(x,y,z+s*r*1.07-.035)
    for a in np.arange(12)*math.pi/6:tube([(x+math.cos(a)*q[0],y+math.sin(a)*q[0],z+q[1]) for q in smooth([(r*.46,-r*1.05),(r*.92,-r*.7),(r*1.01,0),(r*.92,r*.7),(r*.46,r*1.05)],4)],.008,M['lac'],2)
    tube([(x,y,z+r*1.1),(x,y,z+4)],.012,M['cord'],2);tube([(x,y,z-r*1.1),(x,y,z-r*1.7,2.2)],.014,M['red'],3);point((x,y-r*1.6,z-.1),l,(1,.56,.24),r)
def hang(x,y,z,kind):
    tube([(x,y,z),(x,y,z-.25)],.012,M['cord'],2)
    if kind=='herb':
        for i in range(26):
            a=rg.uniform(0,6.28);r=rg.uniform(.04,.2);l=rg.uniform(.45,.8);tube([(x,y,z-.2,.5),(x+r*.5*math.cos(a),y+r*.5*math.sin(a),z-.2-l*.55,1.2),(x+r*math.cos(a),y+r*math.sin(a),z-.2-l,.2)],.03,M['green'],2)
    else:
        for i in range(22):
            a=i*2.4;h=z-.2-i*.036
            if kind=='chilli':tube([(x+.02*math.cos(a),y+.02*math.sin(a),h,1),(x+.1*math.cos(a),y+.1*math.sin(a),h-.05,1.1),(x+.13*math.cos(a),y+.13*math.sin(a),h-.15,.2)],.024,M['red'],3)
            elif i%2:bpy.ops.mesh.primitive_uv_sphere_add(radius=.075,segments=16,ring_count=10,location=(x+.07*math.cos(a),y+.07*math.sin(a),h),scale=(1,1,.85));bpy.ops.object.shade_smooth();bpy.context.object.data.materials.append(M['garlic'])
def picture(x,z1,w,h,y,src,box_=(0,0,1,1)):
    """a hanging scroll with a painting on it"""
    im=bpy.data.images.load(src);m=bpy.data.materials.new('pic');m.use_nodes=True;nt=m.node_tree;b=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED');t=nt.nodes.new('ShaderNodeTexImage');t.image=im;nt.links.new(t.outputs[0],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.95
    me=bpy.data.meshes.new('q');me.from_pydata([(x-w/2,y-.03,z1-h),(x+w/2,y-.03,z1-h),(x+w/2,y-.03,z1),(x-w/2,y-.03,z1)],[],[(0,1,2,3)]);uv=me.uv_layers.new();a,c,d,e=box_;[setattr(uv.data[i],'uv',p) for i,p in enumerate(((a,c),(d,c),(d,e),(a,e)))];me.materials.append(m);bpy.context.collection.objects.link(bpy.data.objects.new('q',me))
    box((x,y-.01,z1-h/2),(w+.16,.02,h+.5),M['lac'],.003)
    for z in(z1+.27,z1-h-.27):tube([(x-w/2-.16,y-.05,z),(x+w/2+.16,y-.05,z)],.045,M['rail'])
    tube([(x-w/3,y-.05,z1+.28),(x,y-.05,z1+.6),(x+w/3,y-.05,z1+.28)],.012,M['cord'],2)
def glow(at_,e,col,size=1.,aim=(0,0,0)):return area(at_,size,e,col,aim)
REPO=__file__.rsplit('/scripts/',1)[0];PEAKS=REPO+'/src/art/gemini/maps/sect_imperial.webp'

def alchemy():
    s=setup('alchemy');mats();floor(s,0);L=-7.35;shell(s,L,posts=(-3.05,))
    # the wall of a hundred drawers, each with its brass ring, jars along its top
    x0,x1,z0,z1=-2.75,1.05,.28,2.72;box(((x0+x1)/2,2.72,(z0+z1)/2),(x1-x0,.62,z1-z0),M['post'],.02);nx,nz=9,6
    for i in range(nx):
        for j in range(nz):
            w=(x1-x0-.16)/nx;h=(z1-z0-.16)/nz;cx=x0+.08+w*(i+.5);cz=z0+.08+h*(j+.5);out=.10*(rg.random()<.06);box((cx,2.40-out,cz),(w-.05,.06+out*2,h-.05),M['shelf'],.012);box((cx,2.36-out*2,cz+.08),(w*.42,.012,.085),M['paper'],.002);bpy.ops.mesh.primitive_torus_add(major_radius=.045,minor_radius=.010,location=(cx,2.35-out*2,cz-.06),rotation=(math.pi/2,0,0),major_segments=20,minor_segments=6);bpy.context.object.data.materials.append(M['brass'])
    for x,r,k,m in((-2.4,.30,1,0),(-1.75,.24,4,2),(-1.2,.28,0,3),(-.5,.2,3,'j'),(-.1,.2,3,'j'),(.4,.3,1,1)):vase(x,2.7,z1,r,k,M['jade'] if m=='j' else M['pot'][m])
    # jade bottles on open shelves, left, and a scroll of peaks between
    shelf(-6.85,-4.95,2.85,(.35,1.1,1.85,2.6,3.3),.5,lambda j:(.20,3 if rg.random()<.6 else 4,M['jade']) if j in(1,2) else (rg.uniform(.22,.3),int(rg.integers(0,2)),M['pot'][int(rg.integers(4))]))
    picture(-4.0,3.25,1.15,1.95,3.1,PEAKS,(.04,0,.96,1))
    shelf(1.55,3.5,2.85,(.35,1.1,1.85,2.6,3.3),.5,lambda j:(rg.uniform(.2,.3),int(rg.integers(0,5)),M['pot'][int(rg.integers(4))]))
    lattice(-1.6,1.6,1.15,3.3,0,M['post'],side=L+.02);glow((L+.6,0,2.4),130,(.55,.72,1),1.8,(-2,.5,0))
    # a low table with a mortar, a gourd on the floor
    box((-5.5,1.5,.62),(1.5,.7,.08),M['shelf'],.02);[box((-5.5+a*.62,1.5+b*.26,.3),(.09,.09,.6),M['post']) for a in(-1,1) for b in(-1,1)];vase(-5.8,1.5,.66,.24,2,M['stone'][1]);tube([(-5.8,1.5,.8),(-5.6,1.4,1.15)],.045,M['stone'][1]);vase(-5.15,1.5,.66,.2,3,M['jade']);vase(-6.5,.7,0,.42,1,M['pot'][0]);vase(2.75,1.5,0,.5,0,M['pot'][1])
    lantern(-3.05,1.6,3.55,.27);lantern(1.9,1.9,3.75,.25)
    station(Q.cauldron,Q,.15);fire((0,-1.55,.45),130,(1,.42,.13),.35);fire((0,1.5,1.1),70,(1,.48,.18),.4);glow((0,-.2,3.6),40,(.45,1,.8),1.2,(0,3,1.6)).name='fire';glow((-3,-6,7),170,(1,.86,.68),4,(-2,1,.8))
    both('alchemy')
def cooking():
    s=setup('cooking');mats();floor(s,0,'stone');L=-6.15;shell(s,L,posts=(-2.5,))
    # the pole under the beam: herbs, chillies, garlic, a basket
    tube([(L,2.3,3.42),(3.4,2.3,3.42)],.05,M['bamboo'])
    for x,k in((-5.4,'herb'),(-4.95,'chilli'),(-4.5,'herb'),(-3.7,'garlic'),(-3.25,'herb'),(-1.9,'chilli'),(-1.45,'garlic'),(1.5,'herb'),(1.95,'chilli')):hang(x,2.3,3.42,k)
    # shelves of bowls and jars, steamers stacked on the long counter
    shelf(-2.2,1.35,2.95,(1.45,2.12,2.75),.42,lambda j:(rg.uniform(.2,.27),int(rg.choice([1,2,2,0])),M['pot'][int(rg.integers(4))]),foot=1.4)
    box((-.45,2.75,.5),(3.7,.75,.9),M['brick'][0],.03);box((-.45,2.72,1.0),(3.85,.9,.1),M['shelf'],.02)
    def steamer(x,y,z,r,n):
        for i in range(n):o=lathe([(.001,0),(r,0),(r,.2),(r*.9,.2),(.001,.19)],M['bamboo'],50);o.location=(x,y,z+i*.215);tube([(x+(r+.006)*math.cos(t),y+(r+.006)*math.sin(t),z+i*.215+.1) for t in np.linspace(0,6.283,50)],.014,M['cord'],2)
        o=lathe([tuple(q) for q in smooth([(r*1.02,0),(r*.8,.13),(.06,.2),(.05,.27),(.001,.28)],6)],M['bamboo'],50);o.location=(x,y,z+n*.215)
    steamer(-1.75,2.6,1.05,.36,1);vase(-2.1,2.5,0,.3,1,M['pot'][1])
    # the chopping table by the window
    box((-4.7,2.2,.86),(2.0,.85,.12),M['shelf'],.025);[box((-4.7+a*.86,2.2+b*.32,.42),(.12,.12,.84),M['post']) for a in(-1,1) for b in(-1,1)]
    turned(smooth([(.001,.92),(.3,.92),(.31,1.0),(.3,1.06),(.001,1.06)],4),M['shelf'],(-4.35,2.05));box((-4.28,2.0,1.10),(.34,.04,.13),M['steel'],.005,.5);steamer(-5.3,2.3,.92,.3,2);vase(-3.95,2.4,.92,.16,2,M['garlic'])
    vase(-5.45,.9,0,.5,1,M['pot'][0]);vase(-5.0,.35,0,.34,1,M['pot'][1]);vase(2.4,1.7,0,.46,0,M['pot'][0]);[tube([(2.2+.15*i,2.5,.1+.13*(i%2)),(2.2+.15*i,1.9,.1+.13*(i%2))],.065,M['post']) for i in range(6)]
    lattice(-1.5,1.9,1.2,3.2,0,M['post'],side=L+.02);glow((L+.6,0,2.4),130,(.55,.72,1),1.8,(-2,.5,0));lantern(-2.5,1.7,2.95,.25);lantern(1.75,1.9,3.05,.23)
    station(S.kitchen,S);fire((0,-1.65,.45),140,(1,.44,.14),.35);fire((.1,1.55,.9),60,(1,.5,.2),.4);glow((0,-.2,3.4),55,(1,.8,.5),1.2,(0,3,1.6)).name='fire';glow((-3,-6,7),170,(1,.86,.68),4,(-2,1,.8))
    both('cooking')
def forge():
    s=setup('forge');mats();floor(s,0,'stone');L=-6.7;shell(s,L,wall='stone',posts=(-3.6,1.9))
    # the flue over the furnace
    for j in range(20):
        z=2.25+j*.2;w=1.9-min(j*.11,.9)
        for i in range(4):box((-.78+w*((i+.5+.25*(j%2))/4-.5),2.55,z+.1),(w/4-.03,1.0,.17),M['brick'][int(rg.integers(3))],.015)
    box((-.78,2.4,2.18),(2.15,1.25,.14),M['rail'],.02);[box((-.78+a*.95,2.5,1.05),(.2,.9,2.1),M['brick'][1],.02) for a in(-1,1)]
    def sword(x,z,l,y=2.95):tube([(x,y,z,1),(x,y-.01,z-l*.75,.95),(x,y-.01,z-l,.1)],.035,M['steel']);box((x,y-.02,z+.03),(.2,.06,.05),M['brass'],.01);tube([(x,y,z+.03),(x,y,z+.34)],.034,M['lac']);tube([(x,y,z+.34),(x,y,z+.39)],.045,M['brass'])
    # the rack: what was made here
    for z in(2.55,1.5):box((-5.0,3.0,z),(2.3,.1,.1),M['rail'],.015)
    for i,l in enumerate((1.6,1.75,1.5,1.7)):sword(-5.85+i*.55,2.62,l)
    # hammers and tongs on the beam to the right of the flue
    box((-2.6,3.0,2.5),(1.4,.1,.12),M['rail'],.015)
    for i,x in enumerate((-3.05,-2.6,-2.15)):tube([(x,2.93,2.5),(x,2.93,1.55)],.032,M['shelf']);box((x,2.9,1.52),(.34,.18,.18),M['iron'],.02)
    for x in(1.0,2.5):
        for i in range(9):bpy.ops.mesh.primitive_torus_add(major_radius=.085,minor_radius=.022,location=(x,2.5,4.3-i*.13),rotation=(math.pi/2,0,math.pi/2*(i%2)),major_segments=20,minor_segments=8);bpy.context.object.scale=(.7,1.1,1);bpy.context.object.data.materials.append(M['iron'])
    def barrel(x,y,r,h):
        o=lathe([tuple(q) for q in smooth([(.001,0),(r*.86,0),(r,h*.5),(r*.86,h),(r*.78,h),(r*.78,h*.9),(.001,h*.9)],8)],M['post'],60);o.location=(x,y,0)
        for z,k in((.14,.915),(.5,1.01),(.86,.915)):tube([(x+r*k*math.cos(t),y+r*k*math.sin(t),h*z) for t in np.linspace(0,6.283,60)],.025,M['iron'],3)
    barrel(-5.6,1.5,.5,1.05);barrel(2.55,1.6,.5,1.05)
    # coal by the wall, a whetstone wheel in its frame
    for i in range(70):
        a=rg.uniform(0,6.28);r=.75*rg.random()**.6;k=rg.uniform(.08,.15);bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=k,location=(-3.9+r*math.cos(a),2.35+r*.5*math.sin(a),.04+.42*(1-r/.75)*rg.random()),rotation=tuple(rg.uniform(0,3,3)));bpy.context.object.data.materials.append(M['iron'])
    lattice(-1.5,1.7,1.7,3.2,0,M['post'],side=L+.14);glow((L+.7,0,2.5),120,(.55,.72,1),1.6,(-2,.5,0));lantern(-3.6,1.7,3.0,.25)
    station(S.forge,S);fire((-.78,-1.5,.45),140,(1,.40,.12),.35);fire((-.78,1.4,1.9),110,(1,.42,.13),.3);fire((1.4,-1.6,1.6),16,(1,.5,.2),.3);glow((-3,-6,7),170,(1,.84,.66),4,(-2,1,.8))
    both('forge')
def scribe():
    s=setup('scribe');mats();floor(s,0);L=-6.15;shell(s,L,posts=(-3.0,1.75))
    # the moon window, bamboo behind its paper
    c=(-.62,2.15);R=1.28;sky=mat('mo',(.34,.47,.74),.95,emit=.5);bpy.ops.mesh.primitive_cylinder_add(radius=R,depth=.03,vertices=120,location=(c[0],3.10,c[1]),rotation=(math.pi/2,0,0));bpy.context.object.data.materials.append(sky);leaf=mat('lf',srgb('#16242a'),1)
    for x,l in((-1.3,.1),(-.95,-.05),(.1,.08)):
        tube([(c[0]+.62+x-l*1.2,3.07,c[1]-1.3),(c[0]+.62+x+l*1.2,3.07,c[1]+1.3)],.035,leaf,3)
    for x,z in((-1.18,.62),(-.98,-.28),(-.86,.30),(-1.25,-.02),(-.55,.78),(-.42,.12),(.12,.55),(.22,-.05),(.02,-.55),(.45,.28),(.55,-.42),(-.15,.95)):
        # a spray of leaves, hanging from its twig
        for a in(-2.55,-2.1,-1.62,-1.1,-.62):
            a+=rg.uniform(-.14,.14);l=rg.uniform(.24,.38);q=(c[0]+x+.3+l*math.cos(a),c[1]+z+l*math.sin(a))
            if math.hypot(q[0]-c[0],q[1]-c[1])<R*.97:tube([(c[0]+x+.3+(q[0]-c[0]-x-.3)*t,3.065,c[1]+z+(q[1]-c[1]-z)*t,k) for t,k in((0,.15),(.35,1),(.65,.8),(1,.04))],.03,leaf,2)
        a=rg.uniform(0,6.28);r=R*.86*rg.random()**.5;x,z=c[0]+r*math.cos(a),c[1]+r*math.sin(a);d=rg.uniform(-.5,.5);tube([(x,3.065,z,.2),(x+.12*(1 if rg.random()<.5 else -1),3.065,z-.10+d*.1,1),(x+.24*(1 if rg.random()<.5 else -1),3.065,z-.24,.1)],.026,leaf,2)
    for r,w in((R+.02,.085),(R-.14,.02)):tube([(c[0]+r*math.cos(t),3.0,c[1]+r*math.sin(t)) for t in np.linspace(0,2*np.pi,160)],w,M['post'],8)
    for u in(-.45,.45):h=math.sqrt(R*R-u*u);tube([(c[0]+u,3.02,c[1]-h),(c[0]+u,3.02,c[1]+h)],.018,M['post'],3);tube([(c[0]-h,3.02,c[1]+u),(c[0]+h,3.02,c[1]+u)],.018,M['post'],3)
    # the case of scrolls
    x0,x1,z0,z1=-5.75,-3.35,.3,3.3;box(((x0+x1)/2,2.95,(z0+z1)/2),(x1-x0,.5,z1-z0),M['iron'],.02);nx,nz=4,5
    for i in range(nx+1):box((x0+(x1-x0)*i/nx,2.72,(z0+z1)/2),(.07,.5,z1-z0+.07),M['shelf'],.01)
    for j in range(nz+1):box(((x0+x1)/2,2.72,z0+(z1-z0)*j/nz),(x1-x0,.5,.07),M['shelf'],.01)
    for i in range(nx):
        for j in range(nz):
            cx=x0+(x1-x0)*(i+.5)/nx;zb=z0+(z1-z0)*j/nz+.04
            for q,(a,b) in enumerate(((-.17,.085),(0,.085),(.17,.085),(-.085,.235),(.085,.235),(0,.385))[:int(rg.integers(2,7))]):
                tube([(cx+a,2.9,zb+b),(cx+a,2.52,zb+b)],.078,M['paper']);tube([(cx+a,2.52,zb+b),(cx+a,2.46,zb+b)],.03,M['brass' if rg.random()<.3 else 'lac'],4)
    # two lines of drying talismans, across the right and by the scrolls
    cin=mat('ci',srgb('#8e2117'),.7)
    for (xa,xb,z,y,n) in((.95,3.5,3.42,2.2,5),(-3.2,-1.9,3.5,1.9,3)):
        tube([(x,y,z-.22*(1-((x-(xa+xb)/2)/((xb-xa)/2))**2)) for x in np.linspace(xa,xb,20)],.012,M['cord'],2)
        for i in range(n):
            x=xa+(xb-xa)*(i+.5)/n;zz=z-.22*(1-((x-(xa+xb)/2)/((xb-xa)/2))**2);t=rg.uniform(-.1,.1);o=box((x,y,zz-.42),(.30,.012,.82),M['paper'],.002);o.rotation_euler=(t*.5,t*.4,t*2)
            for k in range(3):q=box((x+rg.uniform(-.03,.03),y-.016,zz-.2-.2*k),(rg.uniform(.1,.18),.012,.022),cin,.001);q2=box((x,y-.016,zz-.42),(.022,.012,.5),cin,.001)
    picture(2.45,2.55,.8,1.35,3.1,PEAKS,(.04,0,.96,1))
    # a stand of brushes, a low bookchest, a vase with scrolls
    box((-2.35,2.55,.5),(1.0,.55,.9),M['shelf'],.02);[box((-2.35+a*.24,2.26,.5),(.44,.02,.74),M['post'],.01) for a in(-1,1)];vase(-2.6,2.5,.95,.16,1,M['pot'][1]);[tube([(-2.6,2.5,1.1),(-2.6+.16*math.cos(a),2.5+.1*math.sin(a),1.62)],.016,M['bamboo']) for a in(0,1.3,2.5,4)];[box((-2.1,2.5,.99+.07*i),(.42-.04*i,.3,.06),M['lac' if i%2 else 'pot'][2] if 0 else (M['lac'] if i%2 else M['pot'][1]),.008,.1*i) for i in range(3)]
    vase(-5.3,1.2,0,.5,0,M['pot'][1]);[tube([(-5.3,1.2,.4),(-5.3+.22*math.cos(a),1.2+.16*math.sin(a),1.45+.1*a%.3)],.07,M['paper']) for a in(.3,1.9,3.3,4.9)];vase(2.6,1.5,0,.42,1,M['pot'][0])
    lattice(-1.5,1.7,1.15,3.2,0,M['post'],side=L+.02);glow((L+.6,0,2.4),120,(.55,.72,1),1.8,(-2,.5,0));glow((c[0],2.7,c[1]),70,(.55,.72,1),1.6,(-.5,-1,0));lantern(-3.0,1.5,2.9,.25);lantern(1.75,1.5,3.0,.24)
    station(S.scribe,S);fire((.9,-1.2,2.1),75,(1,.62,.28),.4);fire((1.0,1.2,1.6),40,(1,.62,.28),.4);glow((-3,-6,7),170,(1,.86,.68),4,(-2,1,.8))
    both('scribe')
def brush(n,out,seed=5):
    """a room as the painters of the game's landscapes would have it: brushed contours along what stands there, pale washes on warm paper, mist; colour for what glows and a few small things"""
    O='out/room_%s'%n;idm=np.asarray(Image.open(O+'_id.png').convert('RGB')).astype(np.float32)/255;h,w=idm.shape[:2];nz=np.asarray(Image.open(O+'_nz.png').convert('RGB')).astype(np.float32)/255
    up=lambda q:np.asarray(Image.open(O+q+'.png').convert('RGB').resize((w,h),Image.BICUBIC)).astype(np.float32)/255
    c,l=up(''),up('_lit');rg=np.random.default_rng(seed);noise=lambda *s:(lambda a:a/a.std())(G(rg.normal(0,1,(h,w)).astype(np.float32),s if len(s)>1 else s[0]))
    lum=lambda a:a@np.array([.3,.59,.11],np.float32);y=(np.arange(h)[:,None]+.5)/h;x=(np.arange(w)[None]+.5)/w
    rng=lambda a,s=3:ND.maximum_filter(a,s)-ND.minimum_filter(a,s);ramp=lambda a,lo,hi:np.clip((a-lo)/(hi-lo),0,1)
    z=ND.median_filter(nz[...,2],3)*20
    # the lines: heavy where one thing stands before another, light where two boards meet or a form turns
    e=ramp(np.max([rng(idm[...,i]) for i in range(3)],0),.05,.22);far=ramp(rng(z,5),.16,.55);turn=ramp(np.max([rng(G(nz[...,i],.7)) for i in(0,1)],0),.07,.30)
    press=np.clip(.80+.26*noise(46),.35,1.25);dry=np.clip(1.1+.5*noise(7,3),.35,1);deep=ramp(z,9.5,14.5)
    heavy=G(ND.maximum_filter(far*ramp(e+turn,.2,.6),3),.9);light=G(np.maximum(e*.62,turn*.5),.7)
    S=np.clip(np.maximum(heavy*1.15*press,light*press*dry)*(1-.42*deep)*(1-.55*ramp(ND.uniform_filter(e,31),.22,.5)),0,1)
    # the washes
    L=lum(c);t=np.clip(L/np.percentile(L,96),0,1)**.66;q=ND.uniform_filter;m=q(t,21);v=q(t*t,21)-m*m;a=v/(v+.0022);flat=q(a,21)*t+q(m*(1-a),21);det=t-flat
    st=np.array([.16,.32,.48,.64,.80,.95]);md=(st[1:]+st[:-1])/2;f=st[0]+sum((st[i+1]-st[i])/(1+np.exp(-(flat-md[i])*38)) for i in range(5));tone=.62*f+.38*flat+np.clip(det,-.16,.10)*1.5+.020*np.clip(noise(1.4,12),-2,2)
    val=.20+.68*np.clip(tone,0,1)**1.05
    # paper, and what little colour there is
    mx,mn=c.max(-1),c.min(-1);sat=(mx-mn)/np.maximum(mx,.02);hue=np.stack([G(c[...,i],2) for i in range(3)],-1);hue=hue/np.maximum(lum(hue),.02)[...,None];acc=ramp(sat,.58,.85)*ramp(mx,.10,.22);keep=(.19+.42*acc)[...,None];hue=1+(np.clip(hue,0,2.2)-1)*keep
    o=val[...,None]*hue*np.array([1.0,.98,.95])
    pool=noise(70);o*=(1+.035*pool)[...,None]                     # the wash dries unevenly
    o=o*(1-S[...,None]*.93)+np.array([.135,.115,.105])*S[...,None]*.93
    # mist along the foot of the far wall and under the beams; the near floor in shade
    mist=np.clip(.55*np.exp(-((y-.56)/.10)**2)+.55*ramp(.20-y,0,.20)**1.2+.5*ramp(.10-x,0,.10)+.5*ramp(x-.94,0,.06),0,1)*ramp(z,7.5,12.5);mist=mist*np.clip(.62+.34*noise(60,150),0,1)*.80;o=o*(1-mist[...,None])+np.array([.885,.876,.858])*mist[...,None]
    o*=(1-.30*ramp(y,.60,1.0)**1.3)[...,None]
    o*=(1+.016*noise(1.0))[...,None]
    # lanterns: orange laid on wet
    lam=ramp(l[...,0],.66,.86)*ramp(l[...,0]-l[...,2],.3,.5)*(y<.5);lam=ND.binary_opening(ND.binary_fill_holes(lam>.35),iterations=w//150).astype(np.float32);lam=np.clip(G(lam,2),0,1)[...,None];ol=np.array([1.,.74,.40])*(.90+.10*t[...,None]);rib=(1-S[...,None]*.55);o=o*(1-lam)+ol*rib*lam;halo=G(lam[...,0],w/40)[...,None]*(1-lam);o=o*(1-halo*(1-np.array([1.05,.93,.74])))
    # the fire's light: a warm wash over the boards and the wall behind
    W=G(np.clip((lum(l)-L)/(np.percentile(L,96))*1.0,0,1)**.8,5)[...,None]*(1-lam);f=o*(1-W*(1-np.array([1.16,.80,.46])))*(1+.20*W)
    # a hand's small wander
    dy,dx=noise(26)*1.3,noise(26)*1.3;yy,xx=np.mgrid[:h,:w].astype(np.float32)
    def fin(a):
        a=np.dstack([ND.map_coordinates(a[...,i],[yy+dy,xx+dx],order=1,mode='nearest') for i in range(3)]);im=Image.fromarray((a*255).clip(0,255).astype(np.uint8)).resize((w//2,h//2),Image.LANCZOS);return im.filter(ImageFilter.UnsharpMask(.8,60,1))
    fin(o).save(out%(n,''),quality=86,method=6);fin(f).save(out%(n,'_lit'),quality=86,method=6)
def lay(n,repo):
    s=ST[n];brush(n,repo+'/src/art/rooms/%s%s.webp');print('ROOM',n,dict(left=round(s['l']*s['px'],1),right=round(s['r']*s['px'],1)))
if __name__=='__main__':
    os.makedirs('out',exist_ok=True);a=sys.argv[1:];hush(Q);R_=render;hush(S)
    if a and a[0].startswith('to='):
        for n in a[1:] or ST:lay(n,a[0][3:])
    else:
        for n in a or ST:globals()[n]()
