import sys, os; sys.path.insert(0, os.path.expanduser('~/seabottles-motion/arcilla/taller'))
from hacer import *
# Ana: la que encuentra la botella de noche. Piel morena clara, pelo castaño largo, buzo mostaza, pantalón azul noche.
A = dict(piel='#b8805a', pelo='#2e1f19', corte='largo', ropa='#e3a93a', abajo='#2b3a5c', zapato='#efe6d6', suela='#cfc2ad')
C = {
  # 1 · camina por la orilla con un farol, mira hacia la izquierda (donde está la botella)
  'ana_farol': pieza_persona('ana_farol', **A, izq='abajo', der='ofrece', lleva='farol', expresion='sonrie', mira=-1),
  # 2 · la levanta: la botella en alto, cara de sorpresa
  'ana_botella': pieza_persona('ana_botella', **A, izq='cadera', der='arriba', lleva='botella', expresion='sorpresa', mira=0),
  # 3 y 4 · lee el papel: piensa, después sonríe
  'ana_lee': pieza_persona('ana_lee', **A, lleva='papel', expresion='piensa', gacha=.5),
  'ana_lee2': pieza_persona('ana_lee2', **A, lleva='papel', expresion='feliz', gacha=.3),
  # Tomás, en Chile: escribe la respuesta (piel más clara, pelo corto oscuro, camisa verde mar, pantalón arena)
  'tomas_papel': pieza_persona('tomas_papel', piel='#e6b795', pelo='#1f1a17', corte='corto', ropa='#4e8f7a', abajo='#b89a6a', zapato='#5a4a3e', suela='#3b2f27', lleva='papel', expresion='feliz', barba='#1f1a17'),
  'tomas_saluda': pieza_persona('tomas_saluda', piel='#e6b795', pelo='#1f1a17', corte='corto', ropa='#4e8f7a', abajo='#b89a6a', zapato='#5a4a3e', suela='#3b2f27', izq='cadera', der='saluda', expresion='feliz', barba='#1f1a17'),
  # la botella del taller: tumbada en la arena (llena) y vacía
  'bot_arena': pieza_botella('bot_arena', 0, True, 80),
  'bot_vacia': pieza_botella('bot_vacia', 0, False, 82),
  'bot_parada': pieza_botella('bot_parada', 0, True, 0),
}
correr(C, sys.argv[1:] or list(C))
