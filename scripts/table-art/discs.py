import sys
from lib2 import *
N=1024;yy,xx=np.mgrid[0:N,0:N]/(N-1)*2-1;R=np.hypot(xx,yy);T=np.arctan2(yy,xx)
#      character, deep, mid, pale
WHO={'you':('墨','#0b6b41','#2ba36c','#a6e6c1'),'yunxi':('霧','#3d8ea6','#a5d8e0','#f1fbf8'),'chilian':('蓮','#8f1512','#cf3a26','#ffb48a'),'fengzhi':('鳳','#b06a12','#e2a63a','#ffe9ae'),'xuanji':('玄','#7d5bb0','#b196da','#efe4ff'),'lengshuang':('霜','#4f7dbd','#b3cdee','#fbfdff'),'fengling':('風','#8a3a1c','#c4703f','#f6cfa4'),'yemo':('夜','#1c1530','#453566','#a994d2'),'huaqing':('花','#b8487a','#ec9fb9','#fff0f2'),'xinglan':('星','#1d3f8c','#4773c8','#b9d2ff'),'chiyue':('月','#6e1035','#a83a60','#f3abbd'),
 # companions who play four or draughts (data/tables/friends): their own jade
 'waner':('影','#3a1f5c','#7a4fae','#d3b4f2'),'luchen':('劍','#2b5fa8','#6fa3dc','#dcecff'),'huaqian':('梅','#5b1730','#b03a5c','#f5c2cb'),'xiuyin':('陣','#1f6b5c','#4fae98','#c9f2e4'),'qinshuang':('雷','#3b3fa0','#7a80e0','#d9dcff'),'yanming':('火','#9c3b0c','#e07a2c','#ffd79a'),
 'shenlian':('丹','#7a2417','#c65b3c','#f6c3a0'),'ruoxi':('刃','#51606e','#9fb0bf','#f0f6fa'),'hanfeng':('鐵','#4a3a2c','#8d745a','#dcc7a6'),'baizhan':('路','#5b6a2c','#9caf56','#e6efb8'),'duguxue':('戰','#7d0f1d','#c9303c','#ffb0a8'),'tieshan':('山','#3f5a45','#7fa07f','#d8e8cf'),'moqing':('天','#22335c','#5570a8','#c3d4f2')}
def rel(ch,king):
    gm=glyph(ch,N,.66);g=bevel(gm,20);k=np.pi/6;a=(T%k)/k-.5;t=np.clip((R-.66)/.2,0,1)
    # a band of clouds: petals overlapping like the rim of a carved bi
    w=.47*np.sin(np.pi*np.clip(t*.86+.14,0,1))**.55;pm=(np.abs(a)<w)&(R>.665)&(R<.86);pet=bevel(pm.astype(float),22);pet=pet-.4*np.exp(-(a/.06)**2)*pm*(t<.75)
    ring=lambda r,w:np.clip(1-((R-r)/w)**2,0,1)**.5
    h=.12*ND.gaussian_filter(g,1.5)+.045*ring(.615,.03)+.07*ND.gaussian_filter(pet,1.5)-.06*np.clip((.6-R)/.03,0,1)+.055*ring(.91,.04)
    gold=np.maximum(gm,(ring(.615,.026)>0)*1.) if king else np.zeros_like(gm)
    dark=np.maximum(np.clip((R>.645)&(R<.87)&~pm,0,1)*.7,(R<.59)*.72*(1-ND.gaussian_filter(gm,1.5)));pale=ND.gaussian_filter(gm,1)*.8*(not king)+.28*pm
    return h,gold,dark,pale
def disc(who,king):
    ch,a,b,c=WHO[who];h,g,d,p=rel(ch if not king else '王',king);H=.4 if not king else .66
    m=jade('j'+who,srgb(a),srgb(b),srgb(c))
    prof=[(r,H) for r in np.linspace(0,.93,330)]+[(.93+.07*np.sin(x),H-.07*(1-np.cos(x))) for x in np.linspace(0,np.pi/2,14)[1:]]
    prof+=[(1,H*.6),(.965,H*.53),(.965,H*.47),(1,H*.4),(1,.07),(.98,.02),(.95,0)]
    f=[sampler(q,1) for q in (h,g,d,p)];o=lathe(prof,m,512,lambda X,Y:f[0](X,Y)*(np.hypot(X,Y)<.93));top=lambda x,y,z:(np.hypot(x,y)<.93)&(z>H*.6);band=lambda x,y,z:(np.hypot(x,y)>.94)&(np.abs(z-H*.5)<H*.05)&king
    attr(o,'g',lambda x,y,z:np.where(top(x,y,z),f[1](x,y),band(x,y,z)*1.));attr(o,'d',lambda x,y,z:top(x,y,z)*f[2](x,y));attr(o,'p',lambda x,y,z:top(x,y,z)*f[3](x,y))
def go(who,kind):
    king=kind=='king';face=kind=='face';reset(300,300,56);disc(who,king);cam(2.3 if not king else 2.45,0 if face else 26,target=(0,0,.15 if not king else .3))
    area((-3.2,3.6,5.5),2.2,430,(1,.96,.9));area((5,-1,4),4,150,(.8,.9,1));area((0,-6,1.2),3,190,(1,.97,.88));kind!='face' and area((-.6,.8,8),1.1,120);render(f'out/{kind}_{who}.png')
if __name__=='__main__':
    for w in sys.argv[1].split(','):
        for k in (sys.argv[2].split(',') if len(sys.argv)>2 else ('man','king','face')):go(w,k)
