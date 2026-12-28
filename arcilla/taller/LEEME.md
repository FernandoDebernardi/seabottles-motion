# Taller de arcilla: piezas en 3D hechas con código (sin Recraft)

Desde el 27/12/2026 las piezas de los videos se modelan acá, con Blender como librería de Python. Lo pidió Fer
porque se da de baja la cuenta de Recraft. No usa ninguna cuenta ni gasta créditos.
Cada pieza sale como PNG con fondo transparente y se usa en `assets/` igual que antes.

**Antes de venir acá, mirar `arcilla/reutilizables/`** (decisión de Fer del 28/12/2026): primero se reutilizan sus piezas y el taller hace solo
lo que falte. Si un guion necesita aunque sea una persona del taller, toda la gente y la botella de ese video son del taller.

![Catálogo](catalogo.jpg)

## Preparar (una vez por corrida, cerca de 1 minuto)

```bash
python3.13 -m venv ~/taller-venv && ~/taller-venv/bin/pip install -q bpy==5.3.1 numpy pillow scipy opencv-python-headless
```

`bpy` 5.3.1 necesita Python 3.13. El aviso «CUEW initialization failed» es normal: no hay placa de video y usa el procesador.

## Hacer piezas

```bash
cd ~/seabottles-motion/arcilla/taller
~/taller-venv/bin/python hacer.py --lista                                             # qué hay en el catálogo
ESCALA=.4 MUESTRAS=12 SALIDA=/tmp/prueba ~/taller-venv/bin/python hacer.py nina_farol  # prueba chica, segundos
SALIDA=../videos/<fecha>-<nn>/assets ~/taller-venv/bin/python hacer.py nina_farol      # pieza final, 1 a 2 minutos
```

`ESCALA` mayor que 1 agranda (el sol y las nubes de `piezas/` son chicos: para un sol enorme, `ESCALA=2.6`).
Una casa con luz en las ventanas: ver `arcilla/base/ejemplo-catalogo/piezas.py`.
Con varias piezas, correr 4 a la vez con `HILOS=1`. Probar siempre chico primero, mirar, corregir y recién después la final.

## Inventar piezas para cada guion

`piezas/` trae el catálogo ya hecho en tamaño final. Sirve de fondo (olas, arena, sol, nubes, faro) y de referencia, pero
**los personajes que se modelan acá se hacen nuevos para cada video** (regla de Fer: no reutilizar siempre las mismas imágenes; lo único
que se repite es la botella). Escribir un `piezas.py` dentro de la carpeta del video:

```python
import sys, os; sys.path.insert(0, os.path.expanduser('~/seabottles-motion/arcilla/taller'))
from hacer import *
C = {
  'marinera': pieza_persona('marinera', piel='#a86b45', pelo='#3b2a22', corte='rodete', ropa='#f2e8d5', abajo='#2f5d7a',
                 izq='cadera', der='saluda', lleva='botella', mira=1),
  'marinera2': pieza_persona('marinera2', piel='#a86b45', pelo='#3b2a22', corte='rodete', ropa='#f2e8d5', abajo='#2f5d7a',
                 izq='cadera', der='arriba', lleva='botella', mira=1, expresion='feliz'),
}
correr(C, sys.argv[1:] or C)
```

Para objetos, `pieza_objeto(nombre, función, centro_x, centro_z, ancho, alto)`; para la botella, `pieza_botella(nombre, giro, llena, inclinación)`.

- **Personas:** `persona()` en `gente.py`.
  - Cortes: `melena`, `largo`, `corto`, `rulos`, `rodete`, `pelado`.
  - Brazos (`izq` y `der` son los lados de la imagen): `abajo`, `arriba`, `saluda`, `costado`, `ofrece`, `pecho`, `corazon`, `cadera`, `menton`.
  - Lleva: `botella`, `papel`, `telefono`, `farol`.
  - Expresión: `sonrie`, `feliz`, `seria`, `piensa`, `sorpresa`, `dormida`, `emocion`.
  - También `falda`, `barba`, `anteojos`, `gacha` (mira hacia abajo) y `escala` (.72 para niños).
- **Movimiento:** hacer la misma persona en 2 a 4 poses o expresiones y alternarlas en el video. Una sola pose quieta se ve muerta.
- **Mano de cerca que escribe:** `mano_sola()`.
- **Objetos:** `escena.py` (árbol por estación, casa, muelle, mesa, barco, luna, estrella, montaña, corazón, hoja, fogata, faro).
- **Un objeto que no está:** armarlo con las formas de `arcilla.py`: `ball` (bola), `lathe` (torneado), `tube` (rollo), `caja`,
  `fuse` (une piezas como arcilla amasada) y `clay('#color')`. `shoot()` saca la foto. Si sirve para más videos, sumarlo a
  `escena.py` y a `CATALOGO`, y subirlo.

## Cuidados

- **La botella es una sola en todo el video:** la del taller (`botella_parada`, `botella_flota`, `botella_vacia`, o la que lleva la
  persona). No mezclarla con `assets/botella*.png` ni con la de `reutilizables/`, que es la de Recraft.
- En el agua la botella va acostada y con una ola por delante, nunca parada ni entera sobre el mar.
- Mirar cada pieza sobre un fondo de color liso antes de usarla: manos que se hunden en la ropa, objetos que no tocan la mano,
  bordes cortados por el cuadro.
- Todo de frente. Nada de texto modelado: los textos los pone el video.
- Peces, pájaros, barquitos y aviones chicos de fondo siguen siendo figuras planas hechas con código, como hasta ahora.
- Los personajes tienen la cara y las manos más simples que los de Recraft: contar con el gesto del cuerpo y con lo que llevan.
- Las olas, la arena, la manga de `mano_escribe` y el tronco del árbol terminan en un corte recto: ese borde queda fuera del cuadro
  o tapado por otra capa (el tronco entra en la arena).
- No dibujar personajes ni marcas conocidas.
