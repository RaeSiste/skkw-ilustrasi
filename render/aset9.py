"""Foto senja (Joshua Earle, lesen Unsplash) -> plat langit tanpa atlet, gunung, atlet potong, dan laluan vektor."""
import re,json
from PIL import Image
import numpy as np
from scipy import ndimage as N
import potrace
O="/home/user/w/skkw-sukan/public/konsep9/"
a=np.array(Image.open("senja.jpg").convert("RGB"))[:,::-1]/255.; H,W=a.shape[:2]
dark=a.max(2)<.19; lb,n=N.label(dark); body=N.binary_fill_holes(lb==lb[468,W-1-1179])
g=lambda v,r:N.gaussian_filter(v.astype(float),r); ss=lambda t:np.clip(t,0,1)**2*(3-2*np.clip(t,0,1))
# gunung: komponen gelap di kiri (selepas dicermin)
mt=(lb==lb[1400,60]); print("gunung",mt.sum(),np.where(mt[:,0])[0].min(),"atlet",body.sum())
top=np.array([np.where(mt[:,x]&(np.arange(H)>900))[0].min() if (mt[:,x]&(np.arange(H)>900)).any() else H for x in range(W)])
# isi ruang atlet: tampal langit kanan yang diregang, dilaras pada sempadannya
near=N.binary_dilation(body,iterations=60); hole=N.binary_dilation(body|(near&(a.max(2)<.34)&(np.arange(H)[:,None]<1300)),iterations=11)
hole|=N.binary_dilation(mt,iterations=9); hole[1040:1270,0:260]=True; hole[1436:]&=mt[1436:]
k=4; w=(~hole[::k,::k]).astype(float); d=a[::k,::k]*w[...,None]; acc=np.zeros_like(d); tot=np.zeros_like(w); q_=lambda v,r:N.gaussian_filter(v,(r*.28,r))
for r in (3,6,12,24,50,100,220):
    q=q_(w,r); f=np.stack([q_(d[...,c],r) for c in range(3)],2); ww=np.clip(q,0,.5)/(r**2.2); acc+=f/np.maximum(q,1e-9)[...,None]*ww[...,None]; tot+=ww
fill=acc/np.maximum(tot,1e-12)[...,None]; fill=np.stack([N.gaussian_filter(N.zoom(fill[...,c],k,order=1)[:H,:W],(3,9)) for c in range(3)],2)
m=g(N.binary_dilation(hole,iterations=4),4)[...,None]; plate=a*(1-m)+(fill+np.random.default_rng(1).normal(0,.008,(H,W,1)))*m
L_,T=500,1400
C=np.zeros((H+T,W+L_,3)); C[T:,L_:]=plate
e=np.array(Image.fromarray((np.clip(plate[:,:300],0,1)*255).astype("uint8")).resize((L_+300,H),Image.BICUBIC))/255.; C[T:,:L_+300]=e
edge=N.gaussian_filter1d(C[T:T+50].mean(0),90,axis=0); f=np.linspace(.42,1,T)[:,None,None]; C[:T]=edge[None]*f
b=ss(np.linspace(0,1,160))[:,None,None]; C[T:T+160]=C[T:T+160]*b+edge[None]*(1-b)
MAP={"biru":None,"merah":[(0,(.06,.01,.03)),(.25,(.42,.02,.07)),(.5,(.86,.11,.14)),(.75,(1,.48,.32)),(1,(1,.95,.86))],
 "kuning":[(0,(.10,.05,.0)),(.25,(.55,.27,.0)),(.5,(.96,.62,.0)),(.75,(1,.82,.25)),(1,(1,.98,.88))],
 "hijau":[(0,(.0,.06,.05)),(.25,(.0,.25,.14)),(.5,(.04,.56,.28)),(.75,(.45,.85,.55)),(1,(.95,1,.92))]}
Lm=C@np.array([.3,.59,.11])
for n_,M in MAP.items():
    o=C
    if M: l=np.clip((Lm-.05)*1.12,0,1); o=np.stack([np.interp(l,[p[0] for p in M],[p[1][c] for p in M]) for c in range(3)],2)*.9+C*.1
    Image.fromarray((np.clip(o,0,1)*255).astype("uint8")).resize((1740,1800),Image.LANCZOS).save(O+f"langit-{n_}.webp",quality=80,method=6)
# atlet foto: potongan sebenar, tepi lembut
ys,xs=np.where(body); p=6; bx=(xs.min()-p,ys.min()-p,xs.max()+p,ys.max()+p); al=np.clip((g(body,3)-.42)/.3,0,1)
c=np.ones_like(a)*np.array([10,11,16])/255.+.002; Image.fromarray((np.dstack([c,al])*255).astype("uint8"),"RGBA").crop(bx).save(O+"atlet.webp",quality=88,method=6)
def jejak(mask,turd=60,tol=1.1,s=1.0):
    q=potrace.Bitmap(~mask).trace(turdsize=turd,alphamax=1.15,opttolerance=tol); f=lambda P:f"{P.x*s:.0f} {P.y*s:.0f}"; d=""
    for cv in q:
        d+="M"+f(cv.start_point)
        for z in cv.segments: d+=("L"+f(z.c)+"L"+f(z.end_point)) if z.is_corner else ("C"+f(z.c1)+" "+f(z.c2)+" "+f(z.end_point))
        d+="Z"
    return d
# gunung sebagai siluet: dari foto, disambung 500px ke kiri
hh=H+T; mask=np.zeros((1000,W+L_),bool); off=900
t=N.gaussian_filter1d(top.astype(float),1.5); rng=np.random.default_rng(3); ext=t[0]+np.cumsum(N.gaussian_filter1d(rng.normal(0,2.2,L_),5))[::-1]-np.linspace(60,0,L_)*1; ext+=t[0]-ext[-1]
tt=np.r_[ext,t]; 
for x in range(W+L_): mask[max(0,int(tt[x]-off)):,x]=tt[x]<H-2
mask=mask[:H-off]; gunung=jejak(mask,200,.6)
# atlet ilustrasi
im=Image.open("v99.png"); v=np.array(im)[:,::-1]/255.; A=N.gaussian_filter((v[...,3]),1)>.5
M2=N.binary_erosion(A,iterations=14); lit=(v[...,0]>.5)&M2
lit=N.binary_opening(lit,iterations=3)
K=dict(w=v.shape[1],h=v.shape[0],badan=jejak(M2,200,1.5),cerah=jejak(lit,200,1.5))
json.dump(dict(atlet=K,gunung=dict(w=W+L_,h=H-off,y=T+off,d=gunung),foto=dict(W=W+L_,H=H+T,x=int(bx[0]+L_),y=int(bx[1]+T),w=int(bx[2]-bx[0]),h=int(bx[3]-bx[1]))),open("/home/user/w/skkw-sukan/lib/babak.json","w"))
print(len(K["badan"]),len(K["cerah"]),len(gunung))
