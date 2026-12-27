from modelos import *
def zapatos(xs,mat,suela):
    L=[]
    for x in xs:
        L.append(fuse([ball((x,-.16,.20),.30,mat,(.95,1.5,.72)),ball((x,.08,.30),.27,mat,(.95,1,.9))],mat,.03,5))
        L.append(ball((x,-.14,.07),.31,suela,(1,1.52,.25)))
    return L
def joven(ang=0.0,mira=0,con=True,balance=0.0,papel=False):
    """chica: pelo oscuro, buzo coral, pantalón azul petróleo. ang: ángulo del brazo derecho (de la imagen) con la botella"""
    piel='#c98d62';pelo='#3a2a24'; bz=clay('#e2725b',.62); pt=clay('#23606b',.65); L=[]
    for s in(-1,1): L.append(tube([(s*.36,0,1.9,.34),(s*.37,.02,1.1,.30),(s*.38,.02,.38,.27)],pt))
    L+=zapatos((-.40,.40),clay('#f3ece0',.6),clay('#d9cdb8',.7))
    L.append(lathe([(.02,1.62),(.62,1.62),(.86,1.72),(.92,2.05),(.90,2.7),(.80,3.3),(.62,3.72),(.40,3.92),(.02,3.98)],bz,sy=.72))
    L.append(tube([(.88*math.cos(a),.66*math.sin(a),1.74,.13) for a in [k*math.pi/8 for k in range(17)]],bz,k=4))   # puño del buzo
    L.append(tube([(.40*math.cos(a),.34*math.sin(a)-.03,3.92,.13) for a in [k*math.pi/6 for k in range(13)]],bz,k=4)) # cuello
    sz=3.45
    # brazo quieto (izquierda de la imagen)
    if papel: pass
    L.append(tube([(-.66,-.02,sz,.27),(-1.02,-.06,2.85,.25),(-1.0,-.22,2.25,.22)],bz)); L.append(mano((-1.0,-.28,2.02),piel,.2))
    # brazo de la botella: gira en el hombro
    a=ang; dx,dz=math.cos(a),math.sin(a); S=Vector((.66,-.05,sz)); E=S+Vector((dx*.75,-.12,dz*.75)); H=S+Vector((dx*1.42+.12*-dz*0,-.36,dz*1.42))
    L.append(tube([(*S,.27),(*E,.24),(*H,.21)],bz)); hp=H+Vector((dx*.18,-.03,dz*.18)); L.append(mano(tuple(hp),piel,.21))
    if con:
        b=botella(); k=.52
        bpy.context.view_layer.update()
        M=Matrix.Translation(hp)@Matrix.Rotation(-(a-math.pi/2)+.10,4,'Y')@Matrix.Scale(k,4)@Matrix.Translation((0,0,-.95))
        # la mano sostiene el cuerpo de la botella desde atrás
        M=Matrix.Translation(Vector((0,-.30,0)))@M
        for o in b: o.matrix_world=M@o.matrix_world
        L+=b
        for q in(-1,0,1):
            L.append(ball(tuple(hp+Vector((.30,-.62,.0))+Vector((-.04,0,.13*q))),.085,clay(piel,.55,.7,.2),(1.7,1,1)))
    # cabeza
    C=(0,-.06,4.78); L+=cara(C,.86,piel,pelo,mira,1.2)
    L.append(ball((0,0,4.0),.3,clay(piel,.55,.7,.2)))
    h=clay(pelo,.5,1.6,.03)
    P=[ball((0,.16,4.92),.95,h,(1.05,.92,1.0)),ball((-.80,.12,4.45),.36,h,(.8,1,1.6)),ball((.80,.12,4.45),.36,h,(.8,1,1.6)),ball((0,.35,4.4),.80,h,(1.05,.7,1.05))]
    L.append(fuse(P,h,.035,5))
    for x0,x1,z1 in((-.10,-.78,4.98),(-.02,-.55,5.18),(.0,.40,5.22),(.05,.78,5.0)):
        L.append(tube([(x0,-.50,5.62,.17),((x0+x1)/2,-.80,5.45,.20),(x1,-.70 if abs(x1)<.6 else -.42,z1,.12)],h,seg=18))
    group(L,rot=(0,balance,0)); return L
def abuelo(mira=0,abre=0.0,leyendo=True,balance=0.0):
    """abuelo: barba blanca, anteojos, saco mostaza"""
    piel='#edb78f';pelo='#f2efe8'; sc=clay('#d9a02a',.65); pt=clay('#6b4a3a',.7); L=[]
    for s in(-1,1): L.append(tube([(s*.36,0,1.8,.35),(s*.37,.02,1.0,.31),(s*.38,.02,.38,.28)],pt))
    L+=zapatos((-.40,.40),clay('#4a342b',.45),clay('#2f221d',.6))
    L.append(lathe([(.02,1.50),(.66,1.50),(.94,1.62),(1.02,2.05),(1.0,2.7),(.86,3.28),(.64,3.68),(.40,3.88),(.02,3.94)],sc,sy=.78))
    L.append(lathe([(.02,2.7),(.40,2.75),(.46,3.3),(.36,3.86),(.02,3.95)],clay('#f3e9d2',.7),c=(0,-.40,0),sy=.6))
    for z in(1.95,2.35): L.append(ball((0,-.82,z),.075,clay('#6b4a3a',.4)))
    if leyendo:
        for s in(-1,1):
            L.append(tube([(s*.70,-.02,3.40,.28),(s*1.14,-.26,2.80,.26),(s*.62,-.98,2.72+abre*.3,.21)],sc)); L.append(mano((s*.46,-1.10,2.78+abre*.3),piel,.2))
        z=3.02+abre*.3
        v=[];f=[];N=14
        for i in range(N+1):
            for j in range(9):
                u=i/N-.5; w=j/8-.5; v.append((u*1.05,-1.24-.10*math.cos(u*3)+.10*(w+.5)**2, z+w*.92+.02*math.sin(u*9)))
        for i in range(N):
            for j in range(8): a=i*9+j; f.append((a,a+9,a+10,a+1))
        o=obj('papel',v,f,clay('#f7f0df',.8,.6)); m=o.modifiers.new('s','SOLIDIFY'); m.thickness=.035; L.append(o)
        ink=clay('#8a9aa0',.8,0,0)
        for r in range(4): L.append(tube([(-.36,-1.385,z+.26-r*.16,.014),(0,-1.40,z+.265-r*.16,.014),(.34-.18*(r==3),-1.385,z+.26-r*.16,.014)],ink,seg=8))
    C=(0,-.06,4.72); L+=cara(C,.86,piel,'#efebe2',mira,1.0,True,0 if not leyendo else .8)
    h=clay(pelo,.75,2.2,.1)
    # barba y pelo
    B=[ball((x,-.52-.12*math.cos(x*1.6),4.22-.18*math.cos(x*2)),.27,h) for x in(-.62,-.36,-.12,.12,.36,.62)]+[ball((x,-.62,4.0),.25,h) for x in(-.3,0,.3)]+[ball((s*.80,-.14,4.5),.20,h,(.7,1,1.4)) for s in(-1,1)]
    L.append(fuse(B,h,.035,4))
    L.append(fuse([ball((s*.17,-.90,4.40),.15,h,(1.5,.8,.75),(0,s*.25,0)) for s in(-1,1)],h,.025,3))
    L.append(fuse([ball((s*.78,.05,5.0),.30,h,(.7,1.1,1.1)) for s in(-1,1)]+[ball((0,.45,4.95),.72,h,(1.1,.6,1))],h,.035,4))
    # anteojos
    g=clay('#8a3b2a',.3,0,0)
    for s in(-1,1):
        L.append(tube([(s*.33+.235*math.cos(a),-.93+.04*abs(math.cos(a)),4.74+.215*math.sin(a),.035) for a in [k*math.pi/8 for k in range(17)]],g,k=3,seg=10))
        L.append(tube([(s*.56,-.89,4.78,.03),(s*.80,-.45,4.80,.03),(s*.90,-.02,4.78,.03)],g,seg=8))
    L.append(tube([(-.10,-.94,4.78,.03),(0,-.97,4.81,.03),(.10,-.94,4.78,.03)],g,seg=8))
    group(L,rot=(0,balance,0)); return L

# ------------------------------------------------------------------ PERSONA A MEDIDA
# Una sola función para cualquier personaje. Todo es opcional; los colores van en hexadecimal.
BRAZOS={ # hombro(.66,3.45) -> codo -> mano, para el lado derecho de la imagen; el izquierdo se espeja
 'abajo':((1.02,-.06,2.85),(1.0,-.22,2.25)), 'arriba':((1.20,-.10,4.05),(1.42,-.20,4.95)),
 'saluda':((1.28,-.10,3.55),(1.52,-.25,4.35)), 'costado':((1.35,-.10,3.30),(2.05,-.25,3.30)),
 'ofrece':((1.16,-.40,2.92),(1.42,-1.00,3.12)), 'pecho':((1.12,-.26,2.80),(.50,-1.00,2.84)),
 'corazon':((1.08,-.24,2.86),(.30,-.92,3.10)), 'cadera':((1.36,-.02,2.72),(.98,-.30,2.20)),
 'menton':((1.02,-.42,2.78),(.52,-1.02,3.72))}
def cabeza(piel,pelo,corte,mira,expresion,gacha,barba,anteojos,ropa_cuello=None):
    C=(0,-.06,4.76); r=.86; h=clay(pelo,.6,1.8,.04); L=[]
    L+=cara(C,r,piel,pelo,mira,sonrisa=1.2 if expresion in('sonrie','feliz') else 0,ojos=expresion not in('dormida','feliz','emocion'),gacha=gacha)
    ink=clay('#7a3528',.5,0,0); y=-.06-r*.95; z=4.76-r*.44
    if expresion=='sorpresa': L.append(ball((0,y,z-.02),.10,ink,(.85,.5,1.15)))
    if expresion in('seria','piensa'): L.append(tube([(-.14,y+.02,z,.028),(0,y,z+(.02 if expresion=='seria' else .0),.03),(.14,y+.02,z+(0 if expresion=='seria' else .05),.028)],ink,seg=10))
    if expresion in('dormida','emocion'): L.append(tube([(-.15,y+.02,z+.02,.026),(0,y-.01,z-.05,.032),(.15,y+.02,z+.02,.026)],ink,seg=10))
    L.append(ball((0,0,4.0),.3,clay(piel,.55,.7,.2)))
    mech=lambda P:[L.append(tube(p,h,seg=18)) for p in P]
    if corte in('melena','largo'):
        k=.55 if corte=='largo' else 0
        P=[ball((0,.16,4.92),.95,h,(1.05,.92,1.0)),ball((0,.35,4.4-k*.5),.80,h,(1.05,.7,1.05+k*.7))]+[ball((s*.80,.12,4.45-k*.6),.36,h,(.8,1,1.6+k*1.3)) for s in(-1,1)]
        L.append(fuse(P,h,.035,5)); mech([[(x0,-.50,5.62,.17),((x0+x1)/2,-.80,5.45,.20),(x1,-.70 if abs(x1)<.6 else -.42,z1,.12)] for x0,x1,z1 in((-.10,-.78,4.98),(-.02,-.55,5.18),(.0,.40,5.22),(.05,.78,5.0))])
    elif corte=='corto':
        L.append(fuse([ball((0,.22,5.02),.88,h,(1.04,.92,.98))]+[ball((s*.78,.10,4.90),.24,h,(.6,1,1.2)) for s in(-1,1)],h,.035,4))
        mech([[(-.45,-.42,5.62,.17),(-.05,-.72,5.60,.21),(.42,-.66,5.36,.14)],[(-.55,-.35,5.52,.15),(-.42,-.66,5.42,.17),(-.62,-.58,5.18,.10)],[(.10,-.45,5.66,.16),(.52,-.55,5.50,.18),(.74,-.42,5.18,.11)]])
    elif corte=='rulos':
        import random; q=random.Random(3); B=[ball((0,.2,4.98),.88,h,(1.04,.9,1))]
        for i in range(46):
            a=q.uniform(-.25,math.pi+.25); f=q.uniform(-.55,.7); x,zz=math.cos(a)*.93,math.sin(a)*.93
            if f<-.25 and zz<.55: continue
            B.append(ball((x*(1-abs(f)*.25),f,4.88+zz*(1-abs(f)*.15)),q.uniform(.17,.25),h))
        L.append(fuse(B,h,.03,2))
    elif corte=='rodete':
        L.append(fuse([ball((0,.20,4.98),.90,h,(1.03,.92,1)),ball((0,.12,5.98),.36,h)]+[ball((s*.80,.08,4.74),.22,h,(.6,1,1.3)) for s in(-1,1)],h,.035,4))
        mech([[(0,-.50,5.62,.13),(s*.42,-.70,5.40,.16),(s*.78,-.40,4.98,.10)] for s in(-1,1)])
    elif corte=='pelado':
        L.append(fuse([ball((s*.78,.05,4.98),.30,h,(.7,1.1,1.1)) for s in(-1,1)]+[ball((0,.45,4.93),.72,h,(1.1,.6,1))],h,.035,4))
    if barba:
        b=clay(barba,.75,2.2,.1)
        L.append(fuse([ball((x,-.52-.12*math.cos(x*1.6),4.26-.18*math.cos(x*2)),.27,b) for x in(-.62,-.36,-.12,.12,.36,.62)]+[ball((x,-.62,4.04),.25,b) for x in(-.3,0,.3)]+[ball((s*.80,-.14,4.54),.20,b,(.7,1,1.4)) for s in(-1,1)],b,.035,4))
        L.append(fuse([ball((s*.17,-.90,4.44),.15,b,(1.5,.8,.75),(0,s*.25,0)) for s in(-1,1)],b,.025,3))
    if anteojos:
        g=clay(anteojos,.3,0,0)
        for s in(-1,1):
            L.append(tube([(s*.33+.235*math.cos(a),-.93+.04*abs(math.cos(a)),4.78+.215*math.sin(a),.035) for a in [k*math.pi/8 for k in range(17)]],g,k=3,seg=10))
            L.append(tube([(s*.56,-.89,4.82,.03),(s*.80,-.45,4.84,.03),(s*.90,-.02,4.82,.03)],g,seg=8))
        L.append(tube([(-.10,-.94,4.82,.03),(0,-.97,4.85,.03),(.10,-.94,4.82,.03)],g,seg=8))
    return L
def persona(piel='#c98d62',pelo='#3a2a24',corte='melena',ropa='#e2725b',abajo='#23606b',falda=False,zapato='#f3ece0',suela='#d9cdb8',
            izq='abajo',der='abajo',lleva=None,mira=0,expresion='sonrie',gacha=0.0,barba=None,anteojos=None,balance=0.0,escala=1.0):
    """izq/der: nombre de BRAZOS (lados de la IMAGEN). lleva: None, 'botella' (mano der.), 'papel', 'telefono', 'farol'.
    expresion: sonrie, feliz, seria, piensa, sorpresa, dormida, emocion. escala .72 = niño o niña."""
    L=[]; bz=clay(ropa,.62); pt=clay(abajo,.65); sk=clay(piel,.55,.7,.2)
    if falda:
        for s in(-1,1): L.append(tube([(s*.30,0,1.2,.17),(s*.31,.02,.7,.165),(s*.32,.02,.34,.15)],sk))
        L.append(lathe([(.02,.80),(.80,.80),(.90,.88),(.84,1.3),(.72,1.75),(.60,2.0),(.02,2.05)],pt,sy=.76))
    else:
        for s in(-1,1): L.append(tube([(s*.36,0,1.9,.34),(s*.37,.02,1.1,.30),(s*.38,.02,.38,.27)],pt))
    L+=zapatos((-.38,.38),clay(zapato,.6),clay(suela,.7))
    L.append(lathe([(.02,1.62),(.62,1.62),(.86,1.72),(.92,2.05),(.90,2.7),(.80,3.3),(.62,3.72),(.40,3.92),(.02,3.98)],bz,sy=.72))
    L.append(tube([(.88*math.cos(a),.66*math.sin(a),1.74,.12) for a in [k*math.pi/8 for k in range(17)]],bz,k=4))
    L.append(tube([(.40*math.cos(a),.34*math.sin(a)-.03,3.92,.13) for a in [k*math.pi/6 for k in range(13)]],bz,k=4))
    if lleva in('papel','telefono'): izq=der='pecho'
    M={}
    for s,n in((-1,izq),(1,der)):
        E,H=BRAZOS[n]; E=(s*E[0],E[1],E[2]); H=(s*H[0],H[1],H[2]); dy=-.02 if n=='abajo' else -.05
        L.append(tube([(s*.66,dy,3.45,.27),(*E,.245),(*H,.215)],bz)); d=(Vector(H)-Vector(E)).normalized()*.20
        hp=Vector(H)+d; M[s]=hp; L.append(ball(tuple(hp),.21,sk,(1,.9,1.05)))
    if lleva=='botella':
        hp=M[1]; b=botella(); bpy.context.view_layer.update(); up=der in('arriba','saluda','costado')
        T=Matrix.Translation(hp+Vector((0,-.30,0)))@Matrix.Rotation(.45 if up else .12,4,'Y')@Matrix.Scale(.52,4)@Matrix.Translation((0,0,-.95))
        for o in b: o.matrix_world=T@o.matrix_world
        L+=b
        for q in(-1,0,1): L.append(ball(tuple(hp+Vector((.22,-.64,.13*q))),.085,sk,(1.7,1,1)))
    if lleva=='farol':
        hp=M[1]; x,y,z=hp; mt=clay('#6b4a3a',.5,.8)
        L.append(tube([(x-.16,y-.1,z-.42,.03),(x-.10,y-.1,z-.10,.03),(x,y-.1,z+.02,.03),(x+.10,y-.1,z-.10,.03),(x+.16,y-.1,z-.42,.03)],mt,seg=8))
        L.append(lathe([(.02,-.42),(.24,-.43),(.27,-.50),(.02,-.52)],mt,c=(x,y-.1,z))); L.append(lathe([(.02,-.52),(.20,-.53),(.22,-.75),(.20,-.98),(.02,-1.0)],clay('#ffd46a',.3,.2,.3),c=(x,y-.1,z))); L.append(lathe([(.02,-1.0),(.27,-1.0),(.27,-1.10),(.02,-1.11)],mt,c=(x,y-.1,z)))
    if lleva=='papel':
        z=3.06; v=[];f=[];N=14
        for i in range(N+1):
            for j in range(9): u=i/N-.5; w=j/8-.5; v.append((u*1.05,-1.24-.10*math.cos(u*3)+.10*(w+.5)**2,z+w*.92+.02*math.sin(u*9)))
        for i in range(N):
            for j in range(8): a=i*9+j; f.append((a,a+9,a+10,a+1))
        o=obj('papel',v,f,clay('#f7f0df',.8,.6)); m=o.modifiers.new('s','SOLIDIFY'); m.thickness=.035; L.append(o)
        for r in range(4): L.append(tube([(-.36,-1.385,z+.26-r*.16,.014),(0,-1.40,z+.265-r*.16,.014),(.34-.18*(r==3),-1.385,z+.26-r*.16,.014)],clay('#8a9aa0',.8,0,0),seg=8))
    if lleva=='telefono': L.append(caja((0,-1.22,3.02),(.30,.05,.50),clay('#f6f2ea',.4,.3),.07))
    L+=cabeza(piel,pelo,corte,mira,expresion,gacha,barba,anteojos)
    group(L,rot=(0,balance,0))
    if escala!=1:
        bpy.context.view_layer.update()
        for o in L: o.matrix_world=Matrix.Scale(escala,4)@o.matrix_world
    return L
def foto_persona(nombre,escala=1.0,ancho=5.6): shoot(nombre,0,3.1*escala,ancho*escala,6.9*escala,150/escala,40)
def mano_sola(piel='#edb78f',lapiz=True,manga='#23606b'):
    """mano de cerca que escribe (o señala): entra desde abajo a la derecha"""
    sk=clay(piel,.55,.7,.2); P=[tube([(1.9,.0,-1.9,.50),(1.1,-.05,-1.05,.46),(.62,-.08,-.55,.46)],sk),ball((.42,-.10,-.35),.58,sk,(1.05,.8,.92))]
    P+=[tube([(.05,-.42,.02,.19),(-.42,-.58,-.02,.185),(-.72,-.52,-.42,.16)],sk),tube([(.30,-.52,-.42,.20),(-.18,-.66,-.36,.19),(-.62,-.60,-.58,.16)],sk),
        tube([(.40,-.40,-.72,.19),(.00,-.52,-.80,.18),(-.36,-.46,-.86,.15)],sk),tube([(.52,-.28,-.92,.17),(.18,-.38,-1.04,.16),(-.12,-.34,-1.08,.13)],sk)]
    L=[fuse(P,sk,.03,6)]; L.append(tube([(2.5,.05,-2.5,.66),(1.75,.0,-1.72,.62)],clay(manga,.62)))
    if lapiz:
        L.append(tube([(-.86,-.74,-.86,.09),(.10,-.72,.42,.095),(.86,-.66,1.42,.095)],clay('#eda50c',.5,.5),seg=16)); L.append(tube([(-1.02,-.74,-1.08,.018),(-.95,-.74,-.98,.045),(-.86,-.74,-.86,.09)],clay('#f1d9b0',.7,.4),seg=16))
        L.append(ball((.90,-.66,1.47),.115,clay('#e2725b',.6,.5)))
    return L
