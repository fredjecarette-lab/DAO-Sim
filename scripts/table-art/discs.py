import sys
from lib2 import *
N=1024;yy,xx=np.mgrid[0:N,0:N]/(N-1)*2-1;R=np.hypot(xx,yy);T=np.arctan2(yy,xx)
WHO={'you':('墨','#1c8a5f','#7fd6a8'),'yunxi':('霧','#4fa9c4','#e4f6f8'),'chilian':('蓮','#a81f22','#f08a5e'),'fengzhi':('鳳','#b8641a','#f6cf78'),'xuanji':('玄','#5b3d8f','#c4a5ea'),'lengshuang':('霜','#5b86bf','#f0f6ff'),'fengling':('風','#a83a2a','#e8b08c'),'yemo':('夜','#2c2140','#8a6fb8'),'huaqing':('花','#c05a86','#fbd3de'),'xinglan':('星','#24407f','#8fb4f0'),'chiyue':('月','#7c1a3c','#e58ba0')}
def rel(ch,king):
    g=bevel(glyph(ch,N,.62 if not king else .6),16);gm=glyph(ch,N,.62 if not king else .6)
    k=np.pi/4;a=(T%k)/k-.5;t=np.clip((R-.645)/.21,0,1);w=.45*np.sin(np.pi*np.clip(t*.8+.2,0,1))**.6
    pm=(np.abs(a)<w)&(R>.645)&(R<.855);pet=bevel(pm.astype(float),20)
    ring=lambda r,w:np.clip(1-((R-r)/w)**2,0,1)**.5
    h=.08*g+.035*ring(.6,.028)+.075*pet-.05*(R<.57)+.05*ring(.905,.032)
    gold=np.maximum.reduce([gm,(ring(.905,.032)>0)*1.,(ring(.6,.02)>0)*.95,(pet>.05)*1.*king])
    dark=np.clip((R>.62)&(R<.88)&~pm,0,1)*.75+(R<.57)*.35*(1-gm)
    return h,gold,dark
def disc(who,king):
    ch,a,b=WHO[who];h,g,d=rel(ch if not king else '王',king);H=.36 if not king else .6
    m=inlaid('j',srgb(a),srgb(b),rough=.14,sss=.4,coat=.7)
    prof=[(r,H) for r in np.linspace(0,.94,330)]+[(.94+.06*np.sin(x),H-.06*(1-np.cos(x))) for x in np.linspace(0,np.pi/2,12)[1:]]
    if king:prof+=[(1,H*.56),(.955,H*.5),(1,H*.44),(1,.05),(.96,0)]
    else:prof+=[(1,H*.62),(.985,H*.5),(1,H*.38),(1,.05),(.96,0)]
    f,fg,fd=sampler(h,1),sampler(g,1),sampler(d,1);o=lathe(prof,m,512,lambda X,Y:f(X,Y)*(np.hypot(X,Y)<.94))
    top=lambda x,y,z:(np.hypot(x,y)<.94)&(z>H*.6)
    band=lambda x,y,z:(np.hypot(x,y)>.95)&(np.abs(z-H*.5)<.03)
    attr(o,'g',lambda x,y,z:np.where(top(x,y,z),fg(x,y),band(x,y,z)*1.));attr(o,'d',lambda x,y,z:top(x,y,z)*fd(x,y))
def go(who,kind):
    king=kind=='king';face=kind=='face'
    reset(300,300,48);disc(who,king);cam(2.3 if not king else 2.45,0 if face else 26,target=(0,0,.14 if not king else .28));lights(.55);render(f'out/{kind}_{who}.png')
who=sys.argv[1].split(',')
for w in who:
    for k in ('man','king','face'):go(w,k)
