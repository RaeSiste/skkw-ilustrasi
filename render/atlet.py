from PIL import Image, ImageDraw
import numpy as np
from scipy import ndimage as N
S=2400/1036; im=Image.open("senja.jpg").convert("RGB"); a=np.array(im)/255.
m=a.max(2)<.19; lb,n=N.label(m); k=lb[int((350-148)*S),int((630-121)*S)]; m=N.binary_fill_holes(lb==k)
ys,xs=np.where(m); print(xs.min(),xs.max(),ys.min(),ys.max())
p=40; x0,y0,x1,y1=xs.min()-p,ys.min()-p,xs.max()+p,ys.max()+p; Z=2
M=np.array(Image.fromarray((m[y0:y1,x0:x1]*255).astype("uint8")).resize(((x1-x0)*Z,(y1-y0)*Z),Image.BICUBIC))/255.
soft=lambda v,r:np.clip((N.gaussian_filter(v.astype(float),r)-.5)*3+.5,0,1)
M=soft(M,6); h,w=M.shape
def cr(P,n=14): # lengkung licin melalui titik
    P=[np.array(q,float) for q in P]; o=[]
    for i in range(len(P)):
        a,b,c,d=P[i-1],P[i],P[(i+1)%len(P)],P[(i+2)%len(P)]
        for t in np.linspace(0,1,n,endpoint=False): o.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return o
def sh(P,curve=True):
    i=Image.new("L",(w,h)); q=cr(P) if curve else P
    ImageDraw.Draw(i).polygon([(((x-121)*S-x0)*Z,((y-148)*S-y0)*Z) for x,y in q],fill=255); return soft(np.array(i)/255.,2)
mx=np.maximum; 
shirt=sh([(574,262),(600,236),(645,228),(686,222),(692,262),(660,276),(684,330),(712,408),(690,416),(650,420),(612,430),(596,392),(592,384),(556,388),(548,330),(556,316),(566,292)],False)
# lipatan dan bayang pada baju
sd=mx.reduce([sh([(640,262),(668,300),(690,350),(715,412),(672,424),(676,380),(660,330),(640,290)]),
 sh([(590,392),(594,340),(588,300),(597,338),(604,386),(613,428),(600,428)]),
 sh([(606,402),(640,392),(676,366),(642,397),(609,408)]),
 sh([(601,352),(630,341),(660,312),(633,346),(603,358)]),
 sh([(598,262),(606,290),(622,312),(602,293)])])
shoe=mx.reduce([sh([(360,640),(408,636),(428,622),(446,630),(474,628),(484,660),(440,672),(360,672)]),sh([(776,548),(796,524),(822,556),(846,600),(842,636),(818,634),(806,604),(790,584)])])
sole=mx(sh([(362,655),(400,661),(440,663),(482,656),(482,674),(362,674)]),sh([(800,520),(826,556),(838,596),(832,640),(852,640),(852,560),(820,515)]))
lit=mx(shirt*(1-sd),shoe*(1-sole))
stripe=mx(sh([(690,456),(640,470),(580,478),(530,494),(508,530),(484,590),(470,618),(460,614),(474,584),(499,524),(523,486),(578,468),(638,460),(686,447)]),sh([(640,520),(630,560),(650,577),(700,572),(772,560),(772,570),(700,583),(645,588),(619,562),(630,518)]))
lit=mx(lit,stripe)
O=soft(N.distance_transform_edt(M<.5)<15,2)
c=np.array([.05,.055,.08])*(1-lit[...,None])+lit[...,None]; c=c*M[...,None]+(1-M[...,None])
Image.fromarray((np.dstack([c,O])*255).astype("uint8"),"RGBA").save("v99.png"); print(w,h)
b=Image.new("RGB",(w,h),(32,96,246)); t=Image.open("v99.png"); b.paste(t,(0,0),t); b.thumbnail((1300,1300)); b.save("/tmp/s/v99.png")
