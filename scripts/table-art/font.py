import glob,os,sys
from fontTools.ttLib import TTFont
from fontTools.merge import Merger
need=set(ord(c) for c in "墨霧赤鳳玄霜炎夜花星月王金銀角飛兵士衛全馬龍成霊風雲嵐雪竹緋蓮棋王玉将鈴夢海雷道商")
n=0;os.makedirs('f',exist_ok=True);os.makedirs('out',exist_ok=True)
for p in glob.glob(os.path.dirname(os.path.abspath(__file__))+'/../../node_modules/@fontsource/yuji-syuku/files/*.woff2'):
    f=TTFont(p);c=f.getBestCmap()
    if need&set(c):f.flavor=None;f.save(f'f/{n}.ttf');n+=1;print(p.split('/')[-1],''.join(chr(x) for x in need&set(c)))
