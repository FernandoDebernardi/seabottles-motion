from gente import *
P=3.6
def ola(nombre,col,A,fase,alto,espuma=None,w=11.6,px=150):
    m=clay(col,.55,.9); nx=260; X=[-w/2+w*i/nx for i in range(nx+1)]
    def z(x): t=2*math.pi*x/P+fase; return A*(math.sin(t)+.22*math.sin(2*t-1.2)+.12*math.sin(t/2+1))
    sec=[(-.55,-alto)]+[(-.55+.0,-.75),(-.55,-.45)]+[(-.30-.25*math.cos(a),-.25+.25*math.sin(a)) for a in [k*math.pi/16 for k in range(0,9)]]+[(.3,0),(.6,-.05)]
    v=[];f=[];n=len(sec)
    for x in X:
        for y,q in sec:
            k=max(0,1+q/1.6); v.append((x,y-.05*math.sin(9*q+x*.8)*(q<-.3),q+z(x)*(k if q>-1.6 else 0)))
    for i in range(nx):
        for j in range(n-1): a=i*n+j; f.append((a,a+1,a+n+1,a+n))
    obj('ola',v,f,m)
    if espuma:
        tube([(x,-.42,z(x)-.045,.075+.025*math.sin(x*2.7)) for x in X[::4]],clay(espuma,.6,.8),k=3,seg=14)
    # vetas modeladas
    for q,c in((-.62,.03),(-1.05,.025)):
        if alto>1.3: tube([(x,-.57,q+z(x)*.62,c+.012*math.sin(x*3+q)) for x in X[::5]],m,k=3,seg=10)
    shoot(nombre,0,-alto/2+.35,w-.6,alto+.7,px,40,tilt=6)
def arena():
    w=11.6; m=clay('#e2c07a',.8,1.9); nx=160; X=[-w/2+w*i/nx for i in range(nx+1)]
    def z(x): return .16*math.sin(x*.7+.6)+.07*math.sin(x*1.9)
    v=[];f=[];sec=[(-3.2,-4.2),(-2.4,-2.6),(-1.5,-1.2),(-.8,-.45),(-.4,-.12),(-.1,0),(.3,.0),(.6,-.1)];n=len(sec)
    P2=[]
    for i in range(len(sec)-1):
        for k in range(8): t=k/8; P2.append((sec[i][0]*(1-t)+sec[i+1][0]*t,sec[i][1]*(1-t)+sec[i+1][1]*t))
    P2.append(sec[-1]); n=len(P2)
    for x in X:
        for y,q in P2: v.append((x,y+.05*math.sin(q*5+x*1.3),q+z(x)))
    for i in range(nx):
        for j in range(n-1): a=i*n+j; f.append((a,a+1,a+n+1,a+n))
    obj('arena',v,f,m)
    import random; r=random.Random(5)
    for _ in range(34):
        x=r.uniform(-5.2,5.2); q=r.uniform(-3.3,-.5); y=-.8-(-q-.45)*.72
        ball((x,y-.02,q+z(x)),r.uniform(.04,.10),clay(r.choice(['#cfa960','#f1dba6','#c9a06a','#e9d6b0']),.7),(1.3,1,.8),seg=16)
    # conchilla
    x1,q1=-3.6,-2.7; y1=-.8-(-q1-.45)*.72; s=clay('#fbe9d2',.5)
    for k in range(7): a=math.radians(30+k*20); tube([(x1,y1-.1,q1,.07),(x1+.45*math.cos(a),y1-.14,q1+.45*math.sin(a),.085)],s,seg=12)
    shoot('arena',0,-1.6,11,3.9,150,40,tilt=6)
def sol():
    ball((0,0,0),1.0,clay('#f6b73c',.5,.8,.25),(1,.5,1)); shoot('sol',0,0,2.3,2.3,150,40,0); 
def rayos():
    for k in range(14):
        a=2*math.pi*k/14; tube([(1.28*math.cos(a),0,1.28*math.sin(a),.085),(1.66*math.cos(a),0,1.66*math.sin(a),.07)],clay('#eea42a',.5,.8,.2))
    shoot('rayos',0,0,3.8,3.8,150,40,0)
def nube(n,bs):
    h=clay('#fdfbf5',.75,1.1,.2); fuse([ball((x,0,z),r,h,(1,.7,1)) for x,z,r in bs],h,.035,10); shoot(n,0,.15,3.4,1.9,150,40,0)
def faro():
    b=clay('#f7f0e2',.6); c=clay('#dd6a52',.6); t=clay('#23606b',.55); y=clay('#ffd46a',.3,.2,.3); r=clay('#a08b74',.8,2.2); s=clay('#e2c07a',.8,1.8)
    R=lambda z:.62-.09*z
    for i in range(5):
        z0=i*.62; lathe([(.02,z0),(R(z0),z0+.01),(R(z0)+.02,z0+.06),(R(z0+.62)+.02,z0+.57),(R(z0+.62),z0+.61),(.02,z0+.62)],c if i%2 else b)
    lathe([(.02,3.1),(.52,3.11),(.56,3.18),(.52,3.26),(.02,3.27)],t); lathe([(.02,3.27),(.27,3.28),(.28,3.5),(.27,3.78),(.02,3.8)],y)
    lathe([(.02,3.78),(.44,3.79),(.42,3.9),(.22,4.15),(.02,4.32)],t); ball((0,0,4.38),.09,c)
    lathe([(.02,.1),(.17,.1),(.17,.45),(.1,.6),(.02,.62)],clay('#6b4a3a'),c=(0,-.56,0),sy=.4)
    for z in(1.35,2.3): ball((0,-R(z)-.0,z),.12,clay('#2f5d68',.3),(1,.4,1.2))
    fuse([ball((x,y0,z),q,r,(1.2,1,.8)) for x,y0,z,q in((-1.2,0,-.35,.55),(-.6,-.3,-.2,.5),(0,-.2,-.3,.7),(.7,-.3,-.2,.5),(1.3,0,-.4,.5),(1.8,0,-.6,.3),(-1.75,0,-.6,.35))],r,.04,3)
    shoot('faro',0,1.6,4.4,6.0,150,40,3)
def gota(): ball((0,0,0),.3,clay('#bfe9ee',.25,.4,.1)); shoot('gota',0,0,.7,.7,150,32,0)

# ------------------------------------------------------------------ OBJETOS SUELTOS (todos apoyados en z=0)
def arbol(estacion='verano'):
    c={'verano':'#6fa244','otono':'#e08a2e','primavera':'#8dbb4f','invierno':'#f4f6f4'}[estacion]; t=clay('#7a5236',.8,2.0)
    fuse([tube([(0,0,-.05,.34),(.03,0,.9,.24),(-.04,0,1.9,.20),(0,0,2.6,.16)],t),tube([(0,0,1.6,.14),(.45,-.05,2.2,.11),(.75,-.05,2.6,.09)],t),tube([(0,0,1.7,.13),(-.45,-.05,2.25,.10),(-.7,-.05,2.6,.08)],t)],t,.03,3)
    h=clay(c,.75,2.0,.08); fuse([ball((x,y,z),r,h) for x,y,z,r in((0,0,3.6,.95),(-.85,-.1,3.0,.72),(.88,-.1,3.05,.72),(-.45,-.35,3.5,.70),(.5,-.35,3.55,.68),(0,-.45,2.95,.62))],h,.04,4)
def casa(pared='#f3e6cf',techo='#d9694f',puerta='#23606b'):
    caja((0,0,1.0),(1.25,.9,1.0),clay(pared,.7,1.2),.12); r=clay(techo,.65,1.4)
    v=[(-1.55,-1.15,1.95),(1.55,-1.15,1.95),(1.55,1.15,1.95),(-1.55,1.15,1.95),(-.85,-.1,3.05),(.85,-.1,3.05)]
    o=obj('techo',v,[(0,1,5,4),(1,2,5),(2,3,4,5),(3,0,4),(3,2,1,0)],r); b=o.modifiers.new('b','BEVEL'); b.width=.12; b.segments=5; b.limit_method='NONE'
    caja((0,-.90,.62),(.34,.08,.62),clay(puerta,.55),.10); ball((.20,-1.0,.62),.05,clay('#eda50c',.4,0,0))
    for s in(-1,1): caja((s*.80,-.90,1.15),(.25,.06,.28),clay('#fbf5e6',.6),.06); caja((s*.80,-.95,1.15),(.18,.04,.21),clay('#8fcbd8',.25,.2),.05)
    caja((.75,.2,2.75),(.17,.17,.42),clay('#b5604a',.8,1.5),.05)
def muelle(largo=9.0):
    m=clay('#a8764c',.8,2.2); n=int(largo/.52)
    for i in range(n): caja((-largo/2+.26+i*.52,0,.0),(.235,1.2,.10),m,.05)
    k=int(largo/2.2)
    for i in range(k+1):
        x=-largo/2+.35+i*(largo-.7)/k
        tube([(x,-1.0,.55,.15),(x,-1.0,-.6,.15),(x,-1.0,-2.0,.15)],clay('#7a5236',.8,2.0))
def mesa():
    m=clay('#b07d50',.75,1.8); caja((0,0,1.5),(2.4,.9,.12),m,.08)
    for s in(-1,1): caja((s*2.0,-.55,.72),(.14,.14,.72),m,.06)
def barco():
    h=clay('#d9694f',.6); w=clay('#fbf5e6',.7,.8); m=clay('#7a5236',.8,1.6)
    prof=[(-1.6,.75),(-1.25,.15),(-.6,-.08),(.6,-.08),(1.25,.15),(1.7,.80)]
    P=bez([(x,0,z,.1) for x,z in prof],8); v=[];f=[];n=9
    for x,_,z,_r in P:
        k=math.sqrt(max(.02,1-(x/1.75)**2))
        for j in range(n): u=-1+2*j/(n-1); v.append((x,u*.62*k,z+(.78-z)*abs(u)**2.2))
    for i in range(len(P)-1):
        for j in range(n-1): a=i*n+j; f.append((a,a+n,a+n+1,a+1))
    o=obj('casco',v,f,h); q=o.modifiers.new('s','SOLIDIFY'); q.thickness=.12
    tube([(0,0,.0,.07),(0,0,1.8,.065),(0,0,3.3,.05)],m,seg=14)
    for s,pts in((1,((.12,.95),(.12,3.1),(1.45,1.0))),(-1,((-.12,1.15),(-.12,2.75),(-1.15,1.15)))):
        o=obj('vela',[(x,-.02,z) for x,z in pts],[(0,1,2)],w); q=o.modifiers.new('s','SOLIDIFY'); q.thickness=.09; b=o.modifiers.new('b','BEVEL'); b.width=.04; b.segments=4; b.limit_method='NONE'
def luna(): 
    a=[(.95*math.cos(t),0,.95*math.sin(t),.05+.30*math.sin((t-.9)/4.5*math.pi)) for t in [.9+4.5*k/12 for k in range(13)]]; tube(a,clay('#f8e7ae',.5,1.0,.25),k=5)
def estrella(col='#f6c64a'):
    m=clay(col,.5,1.0,.2); fuse([tube([(0,0,0,.26),(.45*math.cos(a),0,.45*math.sin(a),.20),(.85*math.cos(a),0,.85*math.sin(a),.09)],m) for a in [math.pi/2+k*2*math.pi/5 for k in range(5)]],m,.025,4)
def montana(col='#7fa98f',nieve=False):
    m=clay(col,.8,2.2); fuse([lathe([(.02,0),(1.9,0),(1.35,.8),(.75,1.7),(.28,2.35),(.02,2.5)],m),lathe([(.02,0),(1.4,0),(.95,.6),(.45,1.2),(.02,1.45)],m,c=(1.5,.2,0)),lathe([(.02,0),(1.2,0),(.8,.5),(.35,1.0),(.02,1.2)],m,c=(-1.5,.2,0))],m,.045,3)
    if nieve: lathe([(.02,1.80),(.74,1.82),(.52,2.15),(.30,2.40),(.02,2.58)],clay('#fbfbf7',.7,1.6),sy=1.03)
def corazon(col='#e2725b'):
    m=clay(col,.5,.6,.15); fuse([tube([(s*.02,0,-.80,.10),(s*.28,0,-.38,.33),(s*.46,0,.08,.44),(s*.42,0,.30,.44)],m) for s in(-1,1)]+[ball((0,-.05,-.12),.40,m,(1,1,1.1))],m,.03,40)
def hoja(lineas=4,rota=0):
    p=clay('#f7f0df',.8,.6); v=[];f=[];N=16
    for i in range(N+1):
        for j in range(13): u=i/N-.5; w=j/12-.5; v.append((u*1.7,-.10*math.cos(u*4)+.06*math.sin(w*5),w*2.2))
    for i in range(N):
        for j in range(12): a=i*13+j; f.append((a,a+13,a+14,a+1))
    o=obj('hoja',v,f,p); q=o.modifiers.new('s','SOLIDIFY'); q.thickness=.05
    for r in range(lineas): tube([(x,-.10*math.cos(x/1.7*4)+.06*math.sin((.70-r*.34)/2.2*5)-.05,.70-r*.34,.020) for x in [-.60+q*(1.2-.35*(r==lineas-1))/6 for q in range(7)]],clay('#6f8790',.8,0,0),seg=8)
def fogata():
    m=clay('#7a5236',.85,2.2); 
    for a in(-.45,.45,-.12): tube([(-1.0*math.cos(a),-.3+a*.2,.16+.0*a,.16),(0,-.3,.22+.1*abs(a),.17),(1.0*math.cos(a),-.3-a*.2,.16+.5*a*(a>0),.16)],m)
    for c,k,y in(('#e2602f',1.0,0),('#f2982c',.72,-.22),('#ffd46a',.42,-.40)): lathe([(.02,.22),(.50*k,.22+.16*k),(.60*k,.22+.50*k),(.40*k,.22+1.05*k),(.14*k,.22+1.60*k),(.01,.22+1.95*k)],clay(c,.4,.6,.3),c=(0,y,0),sy=.6)
    for i in range(9): a=i/8*math.pi; ball((-1.25*math.cos(a),-.75*math.sin(a),.12),.24,clay('#9a938a',.85,2.0),(1.1,1,.75))
