"""Taller de arcilla de Seabottles: modela piezas en 3D y las guarda como PNG con fondo transparente.
Uso:  python hacer.py --lista
      SALIDA=../videos/2027-01-05-31/assets python hacer.py arbol casa nina_farol
      ESCALA=.4 MUESTRAS=12 python hacer.py nina_farol      (prueba rápida y chica)
Para una pieza nueva: agregarla a CATALOGO (o a un archivo propio que importe todo de escena.py)."""
import sys, os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from escena import *
R=math.radians
def pieza_persona(n,**k): return lambda:(persona(**k),foto_persona(n,k.get('escala',1.0)))
def pieza_objeto(n,f,cx,cz,w,h,tilt=4,px=150): return lambda:(f(),shoot(n,cx,cz,w,h,px,40,tilt))
def pieza_botella(n,roll=0,llena=True,tumbada=74):
    def f():
        g=botella(llena,llena); group(g,rot=(0,0,R(roll))); group(g,rot=(0,R(tumbada),0))
        shoot(n,*((1.65,.45,4.4,2.6) if tumbada else (0,1.8,2.2,4.0)),260,40)
    return f
CATALOGO={
 # personas (inventar otras: cambiar piel, pelo, corte, ropa, brazos, expresión y lo que lleva)
 'chica_botella':pieza_persona('chica_botella',der='saluda',lleva='botella',mira=1),
 'abuela_papel':pieza_persona('abuela_papel',piel='#e8b48c',pelo='#d9d5cc',corte='rodete',ropa='#7fb0a4',abajo='#8a4f5e',falda=True,zapato='#6b3a45',suela='#4a2a32',lleva='papel',anteojos='#c9902b',expresion='emocion'),
 'chico_telefono':pieza_persona('chico_telefono',piel='#8a5a3c',pelo='#2b211d',corte='rulos',ropa='#eda50c',abajo='#3b5b7a',lleva='telefono',gacha=.8),
 'hombre_saluda':pieza_persona('hombre_saluda',piel='#efc3a0',pelo='#a4582c',corte='corto',ropa='#4e8f6a',abajo='#5b4a3e',zapato='#4a342b',suela='#2f221d',izq='cadera',der='saluda',barba='#a4582c',expresion='feliz'),
 'nina_farol':pieza_persona('nina_farol',piel='#d9a374',pelo='#5a3522',corte='largo',ropa='#5aa7b8',abajo='#e2725b',falda=True,der='ofrece',lleva='farol',expresion='sorpresa',escala=.72),
 'mujer_piensa':pieza_persona('mujer_piensa',piel='#6f452e',pelo='#241a17',corte='corto',ropa='#b85f7a',abajo='#2f4858',izq='pecho',der='menton',expresion='piensa',mira=1),
 'mano_escribe':pieza_objeto('mano_escribe',mano_sola,.55,-.35,4.2,4.4,2,220),
 # botella (la misma de siempre, de 3D)
 'botella_parada':pieza_botella('botella_parada',0,True,0),'botella_flota':pieza_botella('botella_flota'),'botella_vacia':pieza_botella('botella_vacia',0,False,82),
 # objetos
 'arbol':pieza_objeto('arbol',arbol,0,2.3,4.2,5.0),'arbol_otono':pieza_objeto('arbol_otono',lambda:arbol('otono'),0,2.3,4.2,5.0),'casa':pieza_objeto('casa',casa,0,1.55,3.8,3.6,8),
 'muelle':pieza_objeto('muelle',muelle,0,-.6,9.4,3.4,14),'mesa':pieza_objeto('mesa',mesa,0,.8,5.2,2.2,8),'barco':pieza_objeto('barco',barco,0,1.6,3.9,4.0),'luna':pieza_objeto('luna',luna,-.2,0,2.7,2.8,0),
 'estrella':pieza_objeto('estrella',estrella,0,.05,2.2,2.2,0),'montana':pieza_objeto('montana',montana,0,1.2,6.2,3.1),'montana_nevada':pieza_objeto('montana_nevada',lambda:montana('#6f8fa3',True),0,1.2,6.2,3.1),
 'corazon':pieza_objeto('corazon',corazon,0,-.05,2.2,2.2,0),'hoja':pieza_objeto('hoja',hoja,0,0,2.1,2.5,0,220),'fogata':pieza_objeto('fogata',fogata,0,1.0,3.2,2.9,10),
 # mar, playa y cielo
 'ola_fondo':lambda:ola('ola_fondo','#3f97ad',.20,0,4.0),'ola_media':lambda:ola('ola_media','#62b7c6',.24,1.6,4.0),'ola_adelante':lambda:ola('ola_adelante','#93d3dc',.27,3.3,4.0,'#f2faf8'),
 'arena':arena,'sol':sol,'rayos':rayos,'faro':faro,'gota':gota,
 'nube1':lambda:nube('nube1',((-1.0,-.15,.48),(-.3,.2,.62),(.45,.05,.55),(1.05,-.2,.42),(0,-.25,.5))),'nube2':lambda:nube('nube2',((-.7,-.15,.42),(0,.12,.55),(.7,-.15,.45),(.1,-.25,.42))),
}
def correr(cat,nombres):
    hilos=int(os.environ.get('HILOS','0'))
    for n in nombres:
        reset(); s=bpy.context.scene
        if hilos: s.render.threads_mode='FIXED'; s.render.threads=hilos
        cat[n](); print('LISTA',n,flush=True)
if __name__=='__main__':
    a=sys.argv[1:]
    if not a or '--lista' in a: print('\n'.join(CATALOGO))
    else:
        mal=[n for n in a if n not in CATALOGO]
        if mal: sys.exit('No están en el catálogo: '+', '.join(mal))
        correr(CATALOGO,a)
