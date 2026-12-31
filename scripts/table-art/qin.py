"""the guqin of the duet (components/table/games/DuetGame.tsx): its face from above, close: black lacquer, gold key round the rim,
thirteen jade studs along the far edge, a bridge at the right. The strings are the scene's own, so they can move."""
from boards import *
def qin():
    c=170;L,Hh=9.4,7.6;W,H=int(L*c),int(Hh*c);yy,xx=np.mgrid[0:H,0:W].astype(float);X=xx/c;Y=yy/c;e=np.minimum.reduce([xx,W-1-xx,yy,H-1-yy])/c
    # its body: the long edges drawn in at the waist and the neck
    dip=lambda a,w,d:d*np.exp(-((X-a)/w)**4)
    inset=.05+dip(2.05,.62,.16)+dip(6.9,.5,.12);ed=np.minimum(Y-inset,Hh-Y-inset);body=ed>0
    rim=np.clip(ed/.09,0,1)**.5;k=np.zeros((H,W))
    sm=lambda d,w:np.clip((w+.012-np.abs(d))/.012,0,1);ln=np.maximum(sm(ed-.17,.014),sm(ed-.255,.006))
    bridge=(np.abs(X-8.72)<.13)&(ed>.3);nut=(np.abs(X-.42)<.07)&(ed>.3);br=np.where(bridge,np.clip((.13-np.abs(X-8.72))/.05,0,1)**.5,0)+.6*np.where(nut,np.clip((.07-np.abs(X-.42))/.04,0,1)**.5,0)
    # a spray of plum blossom in gold down the right shoulder, before the bridge
    g=np.zeros((H,W));
    def blossom(cx,cy,r,rot):
        u,v=X-cx,Y-cy;R=np.hypot(u,v);t=np.arctan2(v,u)+rot;p=r*(.62+.38*np.abs(np.cos(2.5*t))**.6);return np.maximum.reduce([sm(R-p,.012),np.clip((r*.14-R)/.012,0,1),((np.abs(np.cos(2.5*t))>.985)&(R<r*.62)&(R>r*.2))*1.])
    for cx,cy,r,q in ((8.12,.86,.25,.2),(7.62,1.12,.17,1.1),(8.22,1.42,.14,.5),(1.05,6.72,.25,.9),(1.55,6.95,.16,.1),(.82,6.28,.15,.4)):g=np.maximum(g,blossom(cx,cy,r,q))
    h=.16*rim+.02*ln+.17*br+.07*np.sin(np.clip(Y/Hh,0,1)*np.pi)+.012*ND.gaussian_filter(g,1);top=np.maximum(sm(X-8.72,.035)*(ed>.36),sm(X-.42,.02)*(ed>.36));gold=np.maximum.reduce([ln,g,top])*body
    reset(1500,round(1500*Hh/L),40);m=inlaid('qin',srgb('#0a0505'),srgb('#3a100c'),rough=.13,coat=1,n=(.55,(.5,3,1),1.0));field(h,0,L,0,Hh,m,gold,(~body)*1.,ed<-.01)
    from discs import jade as J
    jd=J('hui',srgb('#0b6b41'),srgb('#4fc08a'),srgb('#d6f6e2'))
    # thirteen studs, spaced as on a real one (harmonics of the string), the seventh the largest
    f=[1/8,1/6,1/5,1/4,1/3,2/5,1/2,3/5,2/3,3/4,4/5,5/6,7/8]
    for i,q in enumerate(f):
        r=.115 if i==6 else .085-.004*abs(i-6)*.6;x=.5+q*8.15
        bpy.ops.mesh.primitive_uv_sphere_add(location=(x,Hh-.56,.2),radius=r,segments=40,ring_count=20);o=bpy.context.object;o.scale=(1,1,.55);o.data.materials.append(jd);o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons))
        torus(x,Hh-.56,r*1.12,.014,GOLD(),.21)
    bpy.context.scene.world.node_tree.nodes['Background'].inputs[1].default_value=.26;area((3.2,13,8),4.5,900,(1,.9,.78),(4,3,0));cam(L,0,target=(L/2,Hh/2,0));area((-2,9,7),5,1500,(1,.93,.82),(L/2,3,0));area((12,-2,6),5,520,(.75,.86,1),(L/2,3,0));area((L/2,Hh+5,3.4),5,420,(1,.9,.75),(L/2,3,0));render('out/qin.png')
if __name__=='__main__':qin()
