"""Siluet dari foto berlesen Unsplash dijejak menjadi laluan vektor, kemudian baju dan kasut dilukis di atasnya."""
import json
from PIL import Image, ImageDraw
import numpy as np
from scipy import ndimage as N
import potrace
B=lambda n: np.array(Image.open(f"i5/{n}.jpg").convert("RGB")).astype(float)/255
L=lambda a:a@np.array([.3,.59,.11])
soft=lambda v,r:np.clip((N.gaussian_filter(v.astype(float),r)-.5)*3+.5,0,1)>.5
def trace(m,turd=80):
    d=""; f=lambda P:f"{P.x:.0f} {P.y:.0f}"
    for c in potrace.Bitmap(~m).trace(turdsize=turd,alphamax=1.15,opttolerance=1.4):
        d+="M"+f(c.start_point)
        for z in c.segments: d+=("L"+f(z.c)+"L"+f(z.end_point)) if z.is_corner else ("C"+f(z.c1)+" "+f(z.c2)+" "+f(z.end_point))
        d+="Z"
    return d
class F:
    def __init__(s,n,box,fn,tw,H=1500):
        a=B(n); h,w=a.shape[:2]; a=a[int(box[1]*h):int(box[3]*h),int(box[0]*w):int(box[2]*w)]; m=fn(a); k=H/m.shape[0]
        s.m=np.array(Image.fromarray((m*255).astype("uint8")).resize((int(m.shape[1]*k),H),Image.BICUBIC))>127; s.h,s.w=s.m.shape; s.k=s.w/tw; s.y,s.x=np.mgrid[:s.h,:s.w]/s.k
    def p(s,P,curve=False):
        if curve:
            P=[np.array(q,float) for q in P]; o=[]
            for i in range(len(P)):
                a,b,c,d=P[i-1],P[i],P[(i+1)%len(P)],P[(i+2)%len(P)]
                for t in np.linspace(0,1,10,endpoint=False): o.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
            P=o
        i=Image.new("1",(s.w,s.h)); ImageDraw.Draw(i).polygon([(x*s.k,y*s.k) for x,y in P],fill=1); return np.array(i)
    def line(s,P,w):
        i=Image.new("1",(s.w,s.h)); d=ImageDraw.Draw(i); q=[(x*s.k,y*s.k) for x,y in P]; d.line(q,fill=1,width=int(w*s.k),joint="curve")
        for x,y in (q[0],q[-1]): r=w*s.k/2; d.ellipse((x-r,y-r,x+r,y+r),fill=1)
        return np.array(i)
def besar(m): lb,n=N.label(m); return lb==1+np.argmax(N.sum(m,lb,range(1,n+1)))
def siap(f,body,lit,r=5):
    body=N.binary_fill_holes(besar(soft(body,r))) ; lit=soft(lit&N.binary_erosion(body,iterations=5),3)
    ys,xs=np.where(body); x0,y0,x1,y1=xs.min(),ys.min(),xs.max()+1,ys.max()+1; c=lambda m:np.pad(m[y0:y1,x0:x1],4)
    return dict(w=int(x1-x0+8),h=int(y1-y0+8),badan=trace(c(body)),cerah=trace(c(lit)) if lit.any() else ""),(x0/f.k,y0/f.k,f.k)
O={}
f=F("lari",(.28,.12,.56,.88),lambda a:L(a)<.2,325)
body=f.m&(f.y<424)&(f.x<285)&~((f.x>243)&(f.y>290))&~((f.y>415)&(f.x<200)); body|=f.m&f.p([(198,420),(230,420),(240,434),(258,448),(257,461),(203,461),(196,445),(204,438)])
body|=f.p([(180,122),(190,115),(207,114),(218,122),(231,131),(231,137),(219,138),(220,149),(216,158),(209,164),(209,176),(215,192),(180,180),(186,158),(178,145)])
# seluar pendek dan baju
sh=f.p([(184,161),(209,170),(220,188),(226,209),(211,217),(211,240),(199,286),(147,286),(151,255),(160,228),(155,211),(134,197),(149,172)])
fo=f.p([(150,200),(163,224),(158,262),(156,286),(146,286),(140,250)],1)|f.p([(206,200),(196,226),(172,238),(194,221)],1)|f.p([(206,238),(190,256),(166,262),(188,251)],1)|f.p([(208,186),(212,202),(209,222),(206,203)],1)
ks=f.p([(44,338),(60,333),(74,349),(56,372),(44,393),(32,388),(34,360)])|f.p([(198,438),(221,429),(259,450),(257,456),(205,452),(196,446)])
st=f.line([(188,298),(200,352),(210,420)],4)|f.line([(166,300),(154,345),(84,347)],4)
O["lari"],_=siap(f,body,(sh&~fo)|ks|st)
f=F("bola",(.44,.18,.7,.8),lambda a:L(a)<.1,312)
body=f.m&(f.y<396); body|=f.m&(f.y<409)&(f.x<100); body|=f.m&f.p([(146,390),(188,390),(172,425),(178,446),(172,456),(134,456),(138,440),(150,415)]); body&=~((f.x-98)**2+(f.y-426)**2<31**2)
sh=f.p([(184,103),(224,103),(257,128),(265,176),(238,180),(231,168),(222,246),(128,234),(135,186),(139,170),(112,164),(133,117)])
fo=f.p([(232,166),(226,200),(222,250),(206,250),(216,206),(222,170)],1)|f.p([(138,166),(150,196),(178,210),(151,203)],1)|f.p([(132,214),(160,226),(196,222),(162,232)],1)|f.p([(196,112),(205,119),(218,112),(206,126)],1)
ks=f.p([(40,386),(64,390),(92,378),(86,402),(44,412)])|f.p([(132,440),(160,438),(178,447),(174,457),(134,457)])
st=f.line([(216,256),(208,320)],5)|f.line([(116,246),(104,300)],5)
O["bola"],q=siap(f,body,(sh&~fo)|ks|st); O["bola"]["bola"]=[round((98-q[0])*q[2]),round((426-q[1])*q[2]),round(27*q[2])]
f=F("tara",(0,.2,.6,1),lambda a:(a[...,2]-a[...,0])<.22,396,1400)
ln=33+f.x*.387; body=f.m&(f.x>213)&((f.y>ln+9)|((f.x>229)&(f.x<264)&(f.y>117)))&~((f.x>264)&(f.y<ln+12)); body=N.binary_closing(body,iterations=6); body|=f.p([(244,346),(317,346),(318,352),(243,352)])
sh=f.p([(262,208),(276,216),(298,238),(312,240),(320,290),(313,353),(243,353),(253,300),(256,250),(252,226)])
fo=f.p([(300,240),(312,262),(310,320),(306,353),(322,353),(326,250)],1)|f.p([(256,262),(276,280),(300,280),(275,287)],1)|f.p([(252,304),(272,322),(300,324),(271,329)],1)
lg=f.p([(234,128),(250,121),(263,128),(268,150),(299,204),(301,222),(291,229),(276,204),(252,156),(236,146)]); gap=N.binary_dilation(lg,iterations=12)&~lg
O["tara"],q=siap(f,body,(sh&~fo&~gap)|lg); X=lambda x,y:[round((x-q[0])*q[2]),round((y-q[1])*q[2])]; O["tara"]["lembing"]=X(-8,30)+X(346,167)
for n,bx in(("larianA",(.265,.655,.32,.752)),("larianB",(.358,.63,.415,.722))):
    f=F("desa",bx,lambda a:L(a)<.12,100,900); m=f.m.copy(); O[n]=m,f
V=Image.new("L",(1200,900),255)
for i,n in enumerate(("larianA","larianB")): V.paste(Image.fromarray(((~O[n][0])*255).astype("uint8")).resize((560,int(560*O[n][0].shape[0]/O[n][0].shape[1]))),(i*600,0))
V.save("/tmp/s/la.png")
RUN={"larianA":[(0,0),(100,0),(100,1000),(0,1000)],"larianB":[(0,0),(100,0),(100,1000),(0,1000)]}
try: RUN.update(json.load(open("runpoly.json")))
except FileNotFoundError: pass
for n in RUN: m,f=O[n]; O[n],_=siap(f,(m&f.p(RUN[n]))[:,::-1],np.zeros_like(m),3)
json.dump(O,open("/tmp/f/ilustrasi.json","w"))
h='<body style="margin:0;background:#2060f6;display:flex;gap:10px">'
for n,o in O.items():
    x=f'<path fill="#fff" stroke="#0a0b10" stroke-width="9" d="M{o["lembing"][0]} {o["lembing"][1]-9}L{o["lembing"][2]} {o["lembing"][3]}L{o["lembing"][0]} {o["lembing"][1]+16}Z"/>' if "lembing" in o else ""
    if "bola" in o: c=o["bola"]; x=f'<circle cx="{c[0]}" cy="{c[1]}" r="{c[2]}" fill="#fff" stroke="#0a0b10" stroke-width="12"/>'
    h+=f'<svg height=600 style="overflow:visible;flex:none" viewBox="0 0 {o["w"]} {o["h"]}"><path d="{o["badan"]}" fill="none" stroke="#fff" stroke-width="34"/>{x}<path d="{o["badan"]}" fill="#0a0b10"/><path fill=#fff d="{o["cerah"]}"/></svg>'; print(n,o["w"],o["h"],len(o["badan"]),len(o["cerah"]))
open("/tmp/f/u.html","w").write(h)
