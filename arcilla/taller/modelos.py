from arcilla import *
VIDRIO=os.environ.get('VIDRIO','#dcf4f7')
def botella(rollo=True,corcho=True):
    """de pie: base z=0, alto ~3.4, radio .72"""
    g=glass(VIDRIO)
    L=[]
    out=[(0.0,0),(.52,.0),(.70,.10),(.74,.45),(.74,1.3),(.70,1.75),(.48,2.15),(.27,2.42),(.24,2.7),(.25,2.85),(.33,2.95),(.33,3.05),(.27,3.10)]
    L.append(lathe(out,g,closed=False))
    if rollo:
        p=clay('#f6efdc',.8,.5)
        # rollo de papel en espiral
        v=[];f=[];N=90;h0,h1=.28,2.0
        for i in range(N):
            a=i/N*2*math.pi*2.4; r=.36-.10*i/N
            v+= [(r*math.cos(a),r*math.sin(a),h0),(r*math.cos(a),r*math.sin(a),h1)]
        for i in range(N-1): f.append((2*i,2*i+2,2*i+3,2*i+1))
        o=obj('rollo',v,f,p); m=o.modifiers.new('s','SOLIDIFY'); m.thickness=.045; o.rotation_euler=(0,.12,0); o.location=(-.06,0,.02); L.append(o)
        t=clay('#e08a1e',.6,.6)
        L.append(tube([(.40*math.cos(a)-.02,.40*math.sin(a),1.12,.05) for a in [k*math.pi/6 for k in range(13)]],t,k=4,seg=12))
    if corcho: L.append(lathe([(0.02,2.72),(.21,2.74),(.24,3.0),(.27,3.42),(.24,3.50),(.02,3.51)],clay('#b9865a',.85,1.8)))
    # cordel con moño
    n=clay('#d97a1c',.6,.8)
    L.append(tube([(.30*math.cos(a),.30*math.sin(a),2.52+.02*math.sin(a),.065) for a in [k*math.pi/6 for k in range(13)]],n,k=4,seg=14))
    L.append(ball((.10,-.34,2.52),.11,n)); L.append(tube([(.12,-.36,2.5,.05),(.30,-.42,2.30,.055),(.36,-.42,2.05,.05)],n)); L.append(tube([(.08,-.36,2.5,.05),(-.06,-.44,2.28,.055),(-.10,-.44,2.10,.05)],n))
    return L
def cara(c,r,piel,pelo,mira=0,sonrisa=1,ojos=True,gacha=0):
    """cabeza de frente en c; gacha inclina hacia abajo"""
    x,y,z=c; L=[]; sk=clay(piel,.55,.7,.2)
    L.append(ball(c,r,sk,(1,.94,1.06)))
    for s in(-1,1): L.append(ball((x+s*r*.98,y+.02,z-.05*r),r*.2,sk,(.7,.8,1.1)))
    dy=-r*.93
    ink=clay('#2b2521',.3,0,0)
    if ojos:
        for s in(-1,1):
            ex=x+s*r*.36+mira*r*.08; L.append(ball((ex,y+dy*.97,z+r*.08-gacha*r*.10),r*.085,ink,(1,.6,1.25)))
            L.append(ball((ex-r*.025,y+dy*1.02,z+r*.12-gacha*r*.10),r*.022,clay('#ffffff',.3,0,0)))
    else:
        for s in(-1,1):
            ex=x+s*r*.36; L.append(tube([(ex-r*.13,y+dy*.96,z-r*.02,r*.028),(ex,y+dy*1.0,z-r*.07,r*.032),(ex+r*.13,y+dy*.96,z-r*.02,r*.028)],ink,seg=10))
    for s in(-1,1): L.append(tube([(x+s*r*.20,y+dy*.96,z+r*.37-gacha*r*.06,r*.04),(x+s*r*.38,y+dy*.93,z+r*.43-gacha*r*.06,r*.05),(x+s*r*.55,y+dy*.86,z+r*.31-gacha*r*.06,r*.035)],clay(pelo,.7),seg=12))
    L.append(ball((x+mira*r*.08,y+dy*1.06,z-r*.13-gacha*r*.06),r*.13,sk,(1,.9,.9)))
    for s in(-1,1): L.append(ball((x+s*r*.55,y+dy*.80,z-r*.22),r*.17,clay('#e88d78',.7,.4,.2),(1,.28,.75)))
    if sonrisa: L.append(tube([(x-r*.24,y+dy*.93,z-r*.40,r*.03),(x,y+dy*.96,z-r*.52*(1+.06*sonrisa),r*.036),(x+r*.24,y+dy*.93,z-r*.40,r*.03)],clay('#7a3528',.5,0,0),seg=10))
    return L
def mano(p,piel,r=.17): return ball(p,r,clay(piel,.55,.7,.2),(1,.9,1.05))
def caja(c,m,mat,radio=.08):
    """caja redondeada: centro, medias medidas, material y radio de borde"""
    x,y,z=m; v=[(a*x,b*y,d*z) for a in(-1,1) for b in(-1,1) for d in(-1,1)]
    o=obj('caja',v,[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)],mat); o.location=c
    b=o.modifiers.new('b','BEVEL'); b.width=min(radio,min(m)*.95); b.segments=5; b.limit_method='NONE'
    return o
