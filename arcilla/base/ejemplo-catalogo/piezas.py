# piezas nuevas del video 2027-01-05-31: la casa de noche, con luz en las ventanas
import sys, os; sys.path.insert(0, os.path.expanduser('~/seabottles-motion/arcilla/taller'))
from hacer import *
def luz(h='#ffb43c', k=1.0):
    m = clay(h, .5, .3, 0).copy(); p = m.node_tree.nodes['Principled BSDF']
    p.inputs['Emission Color'].default_value = hexc(h); p.inputs['Emission Strength'].default_value = k
    return m
def casa_noche():
    casa(pared='#f0dcb8', techo='#c9583f')
    L = luz(); marco = clay('#fbf5e6', .6)
    for s in (-1, 1):
        caja((s*.80, -1.0, 1.15), (.19, .04, .22), L, .05)           # vidrio encendido
        caja((s*.80, -1.05, 1.15), (.022, .02, .22), marco, .01)     # cruz de la ventana
        caja((s*.80, -1.05, 1.15), (.19, .02, .022), marco, .01)
C = {'casa_noche': pieza_objeto('casa_noche', casa_noche, 0, 1.55, 3.8, 3.6, 4, 240)}
correr(C, sys.argv[1:] or C)
