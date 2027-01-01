"""The cover every book is bound in (components/companions/BookOpening.tsx and the Library's shelves).
    python book.py             renders out/b_cover.png
    python book.py to=<repo>   writes src/art/books/{cover,cover_s,corner}.webp
The cloth is kept as shade alone (black or white, with alpha), so the page lays it over each book's own ink; thread and
brass keep their colour."""
import sys
from gates import *
W,H=800,1200
def parts():
    L=H/W;y,x=np.mgrid[0:H,0:W]/W;y=L-y
    # brass on the two outer corners: a quarter plate with a cut edge and a curl
    br=np.zeros((H,W));bh=np.zeros((H,W))
    for cy,s in ((0,1),(L,-1)):
        u=1-x;v=(y-cy)*s;q=u+v;plate=np.clip((.185-q-.016*np.cos(np.clip(u-v,-.2,.2)*np.pi/.07))/.006,0,1);rim=band(q-.155-.012*np.cos((u-v)*np.pi/.07),.006);bh+=plate*.020+rim*plate*.012
        for a,b in ((.044,.044),):
            r=np.hypot(u-a,v-b);bh+=.016*band(r-.022,.006)*plate+.012*np.sqrt(np.clip(1-(r/.011)**2,0,1))
        br=np.maximum(br,plate>.5)
    # thread: four stitches round the spine, the long line through them, and round head and tail
    th=np.zeros((H,W));X0=.105
    def cord(d,along,w=.0065):
        tw=.5+.5*np.sin(along*420+d*240);return band(d,w)*(.75+.25*tw)
    for yy in (.13,.13+(L-.26)/3,.13+2*(L-.26)/3,L-.13):th=np.maximum(th,cord(y-yy,x)*(x<X0+.004))
    th=np.maximum(th,cord(x-X0,y)*(y>.126)*(y<L-.126))
    return x,y,L,br,bh,th
def cover():
    x,y,L,br,bh,th=parts();reset(W,H,56)
    # brocade: linked clouds woven a hair proud of the ground, in lozenges
    c=np.zeros((H,W));s=.26
    for oy,ox in ((0,0),(.5,.5)):
        u=((x/s+ox)%1-.5)*s;v=((y/s+oy)%1-.5)*s
        for a,b,r0,sg in ((-.035,-.004,.030,1),(.035,-.004,.030,-1),(0,.030,.034,1)):
            p=(u-a)*sg;q=v-b;r=np.hypot(p,q);t=np.arctan2(q,p);k=r0/2.6;arm=np.abs(((r-k*t/(2*np.pi))/k+.5)%1-.5)*k;c=np.maximum(c,np.clip((.0032-arm)/.0012,0,1)*(r<r0))
        c=np.maximum(c,np.clip((.0028-np.abs(v+.040-.010*np.cos(u*48)))/.0012,0,1)*(np.abs(u)<.062))
    l=np.minimum(np.abs(((x/s+y/s)%1)-.5),np.abs(((x/s-y/s)%1)-.5))*s*.7;c=np.maximum(c,.55*np.clip((.0022-l)/.001,0,1))
    c=ND.gaussian_filter(c,.8);we=.5*np.sin(x*2*np.pi*200)*np.sin(y*2*np.pi*200);soft=ND.gaussian_filter(rs.randn(H,W),26);soft/=soft.std()
    sp=np.clip((x-X0_)/.018,0,1);groove=np.exp(-((x-X0_-.022)/.009)**2);edge=np.minimum.reduce([x,1-x,y,L-y]);round_=np.sqrt(np.clip(1-(1-np.clip(edge/.016,0,1))**2,0,1))*.016
    c=c*(1-ND.gaussian_filter((br>.5).astype(float),2));h=.0035*c+.0011*we+.0022*soft-.010*groove+round_*2+bh+.017*th
    g=np.clip(br+(th>.05)*0,0,1);m=inlaid('cv',srgb('#6f6f6f'),srgb('#8c8c8c'),gold=(.86,.60,.24),grough=.34,rough=.78,n=(1.1,(1,1,1),.35))
    field(h,0,1,0,L,m,g=ND.gaussian_filter(g.astype(float),.6),d=np.clip(.35*groove+.10*(1-c)*(1-br),0,1)*(th<.05))
    cam(L,0,target=(.5,L/2,0));air(.45,(1,.98,.95));area((-1.4,L*1.05,1.7),1.2,58,(1,.96,.88),(.5,L*.55,0));area((2.2,L*.25,1.5),1.2,16,(.9,.94,1),(.5,L*.45,0));render('out/b_cover.png')
X0_=.105
def put(repo):
    to=repo+'/src/art/books';os.makedirs(to,exist_ok=True);im=np.asarray(Image.open('out/b_cover.png').convert('RGB')).astype(float)/255;x,y,L,br,bh,th=parts()
    k=im.mean(-1);cl=(br<.5)&(th<.08);mid=np.median(k[cl]);d=k/mid-1;a=np.where(d<0,np.clip(-d*1.15,0,.9),np.clip(d*.55,0,.75));o=np.zeros((H,W,4));o[...,:3]=np.where(d[...,None]<0,0,255);o[...,3]=a*255
    bm=ND.gaussian_filter((br>.5).astype(float),.7)[...,None];tm=np.clip(th*2.4,0,1)[...,None];tc=np.clip(k/mid,.35,1.5)[...,None]*np.array([214,186,128.])
    q=round(.2*W);cn=np.dstack([im*255,bm*255])[:q,W-q:];Image.fromarray(cn.clip(0,255).astype(np.uint8),'RGBA').save(f'{to}/corner.webp',quality=88,method=6);print('corner',os.path.getsize(f'{to}/corner.webp'))
    o[...,3]*=(br<.5);e=1-bm[...,0];o[...,3]*=e
    for msk,col in ((tm,tc),):
        al=o[...,3:]/255;A=msk+al*(1-msk);o[...,:3]=(col*msk+o[...,:3]*al*(1-msk))/np.maximum(A,1e-4);o[...,3:]=A*255
    I=Image.fromarray(o.clip(0,255).astype(np.uint8),'RGBA')
    for n,w,q in (('cover',720,80),('cover_s',240,86)):
        I.resize((w,w*3//2),Image.LANCZOS).save(f'{to}/{n}.webp',quality=q,method=6,alpha_quality=88);print(n,os.path.getsize(f'{to}/{n}.webp'))
if __name__=='__main__':
    if len(sys.argv)>1:put(sys.argv[1][3:])
    else:cover()
