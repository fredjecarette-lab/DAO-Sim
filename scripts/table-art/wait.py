# The mark that turns while the game waits (components/ui/DaoWait.tsx, index.html): a jade ring of clouds in gold,
# a cinnabar seal with the Dao on it, and a pearl that runs in the groove between them. The ring turns on the screen,
# so it is lit evenly from all round; the light that falls on it stays still in a layer of its own (`light`).
#   python wait.py            renders ring seal pearl into out/
#   python wait.py to=<repo>  writes public/boot/*.webp
import sys
from lib2 import *
N=1200;yy,xx=np.mgrid[0:N,0:N]/(N-1)*2-1;yy=-yy;R=np.hypot(xx,yy);T=np.arctan2(yy,xx);W=2.06
r0,r1=.735,.985                                             # the ring's edges; the seal ends at .635
def air(k,col=(1,.93,.8)):
    b=bpy.context.scene.world.node_tree.nodes['Background'];b.inputs[0].default_value=(*col,1);b.inputs[1].default_value=k
def even(k=1):
    for i in range(12):
        a=i*np.pi/6;area((4.2*np.cos(a),4.2*np.sin(a),3.4),2.4,25*k,(1,.95,.88))
    area((0,0,7),3,70*k,(1,.97,.92))
def sheet(h,m,g,d,p,mask,z=0):
    V,F=grid(np.stack([xx,yy,h+z],-1));F=F[mask.reshape(-1)[F].all(1)][:,::-1]
    v=np.unique(F);k=np.zeros(len(V),int);k[v]=np.arange(len(v));o=mesh('s',V[v],k[F],m)
    for n,q in (('g',g),('d',d),('p',p)):
        a=o.data.attributes.new(n,'FLOAT','POINT');a.data.foreach_set('value',q.reshape(-1)[v].astype(np.float32))
    return o
def ring(r0=r0,out='wait_ring'):
    reset(560,560,80);t=(R-r0)/(r1-r0);q_=(r1-r0)/.25;mid=(r0+r1)/2-.007*q_;n=round(12/q_);k=2*np.pi/n
    # a curl of cloud in every twelfth, its tail running on into the next, between two threads of gold
    a=(T%k)/k;u=(a-.42)*k*.86/q_;v=(R-mid)/q_;q=np.hypot(u,v);th=np.arctan2(v,u);arm=np.abs(((q-.0135*th/np.pi*1.0-.005)/.027+.5)%1-.5)*.027
    curl=(arm<.0062)&(q<.068);tail=np.zeros_like(R,bool)
    for s in (0,1):
        w=(a+s-.42)*k/q_;x=np.clip((w-.03)/.42,0,1);c=-.070*np.cos(x*np.pi)*(1-.15*x);tail|=(np.abs((R-mid)/q_-c)<.0085*(1-x)**.6+.0012)&(w>.0)&(w<.45)
    cl=bevel((curl|tail).astype(float),max(3,7*q_));line=lambda r,w:np.sqrt(np.clip(1-((R-r)/w)**2,0,1))
    gi=line(r0+.022*q_,.017*q_);go=line(r1-.024*q_,.019*q_);body=.10*q_*np.sqrt(np.clip(1-(2*t-1)**8,0,1));h=body+(.034*cl+.030*(gi+go))*q_
    g=np.clip((gi>0)*1.+(go>0)*1.,0,1);j=jade('wt',srgb('#046b3c'),srgb('#1fa468'),srgb('#8fe6b8'),scale=2.6);b=next(q for q in j.node_tree.nodes if q.type=='BSDF_PRINCIPLED');b.inputs['Coat Weight'].default_value=.12;b.inputs['Specular IOR Level'].default_value=.12  # its gloss is the still layer
    sheet(h,j,g,(1-ND.gaussian_filter(cl,2*q_))*(1-g)*.62,cl*.8,(R>r0+.005)&(R<r1-.006));cam(W);air(.42);even(1.7);render(f'out/{out}.png')
def halo():ring(.865,'wait_halo')   # the same ring, slim: round the Sovereign at a breakthrough (crown.py puts it in src/art/play)
def seal():
    reset(560,560,96);G=glyph('道',N,.40,.5,.49);gm=bevel(G,9);e=.635;rim=np.sqrt(np.clip(1-((R-(e-.032))/.030)**2,0,1));thr=np.sqrt(np.clip(1-((R-.535)/.007)**2,0,1))
    dome=.13*np.sqrt(np.clip(1-(R/e)**2*.80,0,1));h=dome+.050*ND.gaussian_filter(gm,1.4)+.05*rim+.012*thr;g=np.clip((G>.4)*1.+(rim>0)+(thr>0),0,1)
    m=inlaid('sl',srgb('#5e0f09'),srgb('#a3200f'),gold=(1,.7,.27),rough=.2,grough=.24,coat=.55,n=(1.6,(1,1,1),1.2))
    sheet(h,m,g,.55*np.clip((R/e-.72)/.28,0,1)*(1-g),g*0,R<e-.004);cam(W);air(.4);area((0,0,9),22,560,(1,.86,.6));area((-2.6,3,4),1.8,300,(1,.95,.86));area((4,-1.6,3),3,80,(.8,.9,1));area((0,-4,1.6),2.5,90,(1,.85,.7));render('out/wait_seal.png')
def pearl():
    reset(160,160,72);bpy.ops.mesh.primitive_uv_sphere_add(radius=1,segments=96,ring_count=48);o=bpy.context.object;o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons))
    o.data.materials.append(mat('pr',srgb('#ffe9b8'),.12,sss=.6,sssc=(1,.75,.4),coat=1,emit=.35));cam(2.1);area((-3,3.4,5),2,330,(1,.97,.9));area((4,-2,3),3,90,(.85,.92,1));render('out/wait_pearl.png')
def put(to):
    S=384;rd=lambda n:Image.open(f'out/{n}.png').convert('RGBA').resize((S,S),Image.LANCZOS);y,x=np.mgrid[0:S,0:S]/(S-1)*W-W/2;y=-y;r=np.hypot(x,y);t=np.arctan2(y,x);os.makedirs(to,exist_ok=True)
    def save(im,n,q=90):
        p=f'{to}/{n}.webp';im.save(p,quality=q,method=6,alpha_quality=92);print(n,os.path.getsize(p))
    save(rd('wait_ring'),'ring');save(rd('wait_seal'),'seal');Image.open('out/wait_pearl.png').convert('RGBA').resize((64,64),Image.LANCZOS).save(f'{to}/pearl.webp',quality=90,method=6)
    # the light that stays: a bright arc up on the left, a glint on the lower right, shade below
    q=np.clip((r-r0)/(r1-r0),0,1);on=np.clip((r-r0)*S/W,0,1)*np.clip((r1-r)*S/W,0,1);A=lambda a,w:np.exp(-(((t-a+np.pi)%(2*np.pi)-np.pi)/w)**2)
    hi=(.62*np.exp(-((q-.66)/.13)**2)*A(2.25,.62)+.24*np.exp(-((q-.30)/.10)**2)*A(-.85,.45))*on;lo=.42*on*(.5-.5*np.cos(t-2.25))**2.2
    a=hi+lo*(1-hi);c=np.where(a>1e-4,255*hi/np.maximum(a,1e-4),0);save(Image.fromarray(np.dstack([c,c,c*.95,a*255]).clip(0,255).astype(np.uint8),'RGBA'),'light')
    # the pearl's trail in the groove (it runs clockwise, so the trail lies counter-clockwise of the top)
    d=((t-np.pi/2)%(2*np.pi));f=np.clip(1-d/2.3,0,1)**1.8*np.exp(-((r-.685)/.024)**2);save(Image.fromarray(np.dstack([np.full_like(f,255),208+30*f,130+90*f,f*235]).clip(0,255).astype(np.uint8),'RGBA'),'trail')
if __name__=='__main__':
    a=sys.argv[1:]
    if a and a[0].startswith('to='):put(a[0][3:]+'/public/boot')
    else:[globals()[n]() for n in (a or ('ring','seal','pearl'))]
