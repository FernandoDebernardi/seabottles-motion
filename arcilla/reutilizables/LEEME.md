# Piezas reutilizables: lo primero que se mira para cada video

Decisión de Fer del 28/12/2026: **primero se reutilizan las piezas que ya tiene** (hechas en Recraft, recortadas y limpias) y
**solo lo que falte se modela en 3D** en `arcilla/taller/`. No se genera nada nuevo en Recraft ni en otro servicio pago.

Hay 136 piezas con fondo transparente: 43 personajes, 3 manos que escriben, 19 animales, 12 de playa, 15 barcos, faros y cosas de mar,
19 de cielo y naturaleza, 9 botellas y papeles, 16 objetos.

## Cómo elegir (en este orden)

1. **Mirar las hojas** `vista-*.jpg` de esta carpeta (en `vista-personajes-suave.jpg` está casi toda la gente).
2. **Buscar y ver qué está libre** para el día de publicación (alcanza con Python 3 y Pillow):
   ```bash
   cd ~/seabottles-motion/arcilla/reutilizables
   python3 piezas.py buscar lee --tipo personajes --para 2027-01-05    # quién lee y está libre ese día
   python3 piezas.py buscar pez                                        # palabras sueltas, sin tildes también anda
   ```
3. **Traerlas al video.** Las deja como PNG en `assets/` y anota la fecha en `catalogo.json`:
   ```bash
   python3 piezas.py traer botella abuela-lee-carta fogata-encendida --video ../videos/2027-01-05-31
   ```
   Si después una no se usa: `python3 piezas.py devolver NOMBRE --video ...`. `catalogo.json` se sube junto con el video.
4. **Si no hay una pieza que cuente lo que pide el guion, taller 3D** (`arcilla/taller/LEEME.md`). Casos típicos: un gesto que no existe
   (alguien lanzando la botella, saludando, abrazando un papel), la misma persona en dos o más poses, un objeto que no está.
   No forzar una pieza parecida que cuente otra cosa.

## Dos reglas que no se rompen (aceptadas por Fer el 28/12/2026)

- **No repetir un personaje en videos cercanos:** mínimo 28 días entre un video y otro. `traer` frena solo. Entre los dos videos de una
  misma semana cambian también las edades y los colores de ropa. Animales y objetos: mejor no repetirlos en la misma semana (`traer` avisa).
- **No mezclar personajes de distinto estilo en un mismo video.** Hay tres grupos de gente: `suave` (la mayoría), `plastilina` (los de colores
  vivos de los videos del 4 al 17 de diciembre) y `liso` (solo el cartero). Los del **taller 3D son otro grupo más**: si el guion necesita
  aunque sea un personaje del taller, toda la gente de ese video se hace en el taller. Los objetos, animales y fondos sí se pueden combinar.
  Las manos que escriben cuentan como objeto.

## La botella: una sola en todo el video

- Con gente del catálogo (o sin gente): `botella`, de esta carpeta. Es el mismo dibujo de siempre, al doble de tamaño; `traer` la deja con el
  nombre `botella.png` y reemplaza a la chica. En código propio, el corcho y el rollo se calculan sobre 467 px de ancho de botella, no sobre
  `botella.naturalWidth`. Va con `botella-abierta`, `botella-vacia`, `corcho` y `rollo` de `arcilla/base/assets/`
  (no traer el `corcho` del catálogo si se usa la secuencia de abrir: es otro).
- Con gente del taller: la botella del taller, en todas las escenas.
- `botella-celeste-parada`, `dos-botellas-celestes` y las dos `botella-con-mono...` no son la botella de la serie: solo para guiones que hablen
  de decorar la botella o de muchas botellas.

## Que una pose fija no se vea muerta

Cada pieza trae una sola pose. Moverla siempre, con cosas chicas:
- `stand(nombre, x, yPies, ancho, { sy: breathe(), rot: 0.024 * wob(1.57) })` de `src/apoyo.js`: respira 1 % y se inclina 1 o 2 grados desde los
  pies, sin despegarlos, y pone una sombra en cada pie (los toma de `src/pies.js`, que escribe `traer`). `sprite()` gira desde el centro: no usarlo para gente;
- que pase algo alrededor: el papel llega, la botella flota, la luz de la fogata late, pájaros atrás, el texto entra;
- cambiar de encuadre: entera en una escena, de la cintura para arriba en la siguiente (se puede agrandar hasta 1,3 veces);
- cambiar de escena cada 2 a 4 segundos;
- espejar (`flip`) para que mire hacia lo que importa. No espejar la mano que escribe.
- Pares ya hechos: `fogata-apagada` / `fogata-encendida`, `pelicano` / `pelicano-alas-abiertas`, `arbol-de-verano` / `arbol-de-otono` / `arbol-de-invierno`.

## Cuidados

- Leer el «OJO» que imprime `traer`. No agrandar una pieza más de 1,3 veces su tamaño (el video mide 1080x1920).
- **Personas:** los pies siempre apoyados en arena, muelle o piso, con una sombra suave propia; nunca flotando ni cortadas por el borde del dibujo.
- **De noche o al atardecer**, teñir personas y objetos con `tinted` o la opción `tint` de `stand`; si no, parecen pegados.
- Peces: `clayFish` usa `pez.png`. Sobre un sol amarillo el mostaza no se ve: traer `pez-naranja` y copiarlo como `pez.png`.
- `palmera`, `luna-con-tres-estrellas`, `faro-rojo-sobre-rocas`, `velero-rojo`, `castillo-de-arena`, `mundo-de-plastilina` y los tres animales de
  estilo `plastilina` son más brillantes: con gente `suave`, atrás y chicos, o buscar el parecido `suave`.
- Quien está sentado también se apoya: en la arena o en algo.
- **En el agua:** botella, boya y barcos llevan una ola por delante que les tapa el borde de abajo.
- La gente ya tiene piel y pelo de color real (algunos venían amarillos o celestes y se corrigieron), por eso no coincide exacto con videos viejos.
- Personajes que ya salieron mucho no son «gratis» por estar libres: elegir primero los que tienen `usos` vacío.
- Mirar cada cuadro clave sobre el fondo real antes de renderizar.

## Sumar piezas

Guardar la imagen recortada como `<tipo>/<nombre>.webp`, agregar su ficha a `catalogo.json` con los mismos campos (`pies`: vacío si no está de pie) y correr `python3 piezas.py hojas`.
Los originales enteros están en el Drive de Fer (carpeta Recraft) y no hacen falta para producir.
Una pieza del taller que sirva para otros videos se suma en `arcilla/taller/`, no acá.
