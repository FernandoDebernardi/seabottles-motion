# Cómo producir los videos de arcilla (tarea semanal)

Procedimiento que sigue la tarea programada «Seabottles · Videos de arcilla (semanal)». Cada domingo produce
los 5 videos de lunes a viernes de la semana siguiente y los deja **programados para publicarse solos** en Metricool
(decisión de Fer del 19/11/2026: si quiere cambiar alguno, entra a Metricool antes de la hora). Todo en español neutro, sin voseo.

## 1. Preparar el entorno (cada corrida empieza de cero)

```bash
git clone --depth 1 https://github.com/FernandoDebernardi/seabottles-motion ~/seabottles-motion
git clone --depth 1 https://github.com/cth9191/animate ~/animate          # motor de render (MIT)
mkdir -p ~/.fonts && cp ~/seabottles-motion/arcilla/base/herramientas/*.ttf ~/.fonts && fc-cache -f
pip install --break-system-packages numpy scipy pillow opencv-python-headless fonttools
export NODE_PATH=$(npm root -g)      # Playwright global
node -e "require('playwright').chromium.launch().then(b=>b.close()).then(()=>console.log('Chromium anda'))"
# si esa línea falla: plan B en arcilla/base/herramientas/sin-navegador/LEEME.md (no frenar el trabajo por eso)
# taller de arcilla: SOLO si al guion le falta una pieza en el catálogo; necesita Python 3.13
python3.13 -m venv ~/taller-venv && ~/taller-venv/bin/pip install -q bpy==5.3.1 numpy pillow scipy opencv-python-headless
```

Herramientas del motor: `~/animate/plugins/animate/skills/animate/tools/{build,still,export,review}.mjs`.

## 2. Elegir los guiones

Leer `arcilla/estado.json`: tomar los 5 primeros números de `orden` que no estén en `hechos`.
Si quedan menos de 5 (o ninguno), **escribir 10 guiones nuevos** con las mismas reglas (gancho humano, una sola idea,
sin repetir los ya hechos, funciones reales de la app según las preguntas frecuentes del proyecto), sumarlos al final de
`arcilla/GUIONES.md` con números correlativos y a `estado.json` → `orden`, y seguir produciendo hasta completar los 5
(pedido de Fer del 19/11/2026: que la producción no se corte cuando se termina la lista). Los guiones están en `arcilla/GUIONES.md`.

## 3. Producir cada video (uno por guion)

1. Copiar la base (la fecha es el día de publicación) y quitar lo que es solo ejemplo, para no subirlo repetido:
   `V=~/seabottles-motion/arcilla/videos/<AAAA-MM-DD>-<nn>; cp -r ~/seabottles-motion/arcilla/base $V && rm -rf $V/*.mp4 $V/ejemplo-catalogo`.
   Todos los comandos de abajo se corren desde `$V`.
2. **Piezas: primero reutilizar, después modelar** (decisión de Fer del 28/12/2026). No usar el conector de Recraft ni mirar sus
   créditos, y no reemplazarlo por otro generador de imágenes pago.
   - **a) Catálogo.** Leer `arcilla/reutilizables/LEEME.md` entero, mirar las hojas `vista-*.jpg` y buscar con `piezas.py` quién y qué
     cuenta ese guion y está libre ese día. Traerlo con `piezas.py traer ... --video ../videos/<AAAA-MM-DD>-<nn>`.
   - **b) Taller 3D, solo para lo que falte** (`arcilla/taller/LEEME.md`): un gesto, un objeto o una secuencia de poses que no hay.
     Primero una prueba chica (`ESCALA=.4 MUESTRAS=12`), **mirar cada pieza** sobre un fondo de color, corregir, y recién
     después la final con `SALIDA=~/seabottles-motion/arcilla/videos/<AAAA-MM-DD>-<nn>/assets`.
   - **No repetir un personaje en videos cercanos** (28 días) y **no mezclar personajes de distinto estilo en un mismo video**: si una
     persona sale del taller, todas salen del taller. Objetos, animales y fondos se pueden combinar.
   - **Una sola botella en todo el video:** la del catálogo si la gente es del catálogo, la del taller si la gente es del taller.
   - Personaje del catálogo: una pose, movida con respiración, inclinación, encuadres distintos y cosas que pasan alrededor.
     Personaje del taller: 2 a 4 poses o expresiones.
3. Escribir las escenas en un `src/video.js` nuevo y sumarlo a `piece.json` → `build`, después de `src/apoyo.js`.
   - Modelo completo y reciente: `arcilla/base/ejemplo-catalogo/` (código y hoja de contacto de un video de 18 s).
   - Ayudas ya hechas: `src/scenes.js` (`sprite`, `clayCard`, `birds`, `clayFish`, `splashClay`, `writeOn`, `stars`), `src/comun-semana.js`
     (`floatBottle`, `closeCards`, `stamp`, `clayWaves`) y `src/apoyo.js` (`stand`, `tinted`, `glow`, `sea`, `sand`, `sun3d`, `cloud3d`,
     `openedBottle`, `manoEscribe`). No volver a declarar esos nombres.
   - **Personas, animales y objetos apoyados: siempre con `stand()`**, que gira y respira desde los pies y pone sombra en cada pie.
   - Cambiar para cada video: `src/head.html` (`DURATION`, `NFRAMES`, `LOOP_T`, `SHOT_LIST`, `SCENE`, `cuts`, `cues`, `acts`), `ERA_BG` en
     `src/bridges.js` (un color por escena), los efectos de `src/score.js` (usan las `cues`) y título, duración y cuadros en `piece.json`.
4. Música: `herramientas/componer_corto.py` adaptado (nueva melodía cada vez, skill «musica-gancho-corto», 120 BPM,
   estribillo desde el segundo 0, **sin silencios que suenen a corte**). Copiar a `audio/track.wav`. Qué se toca: `NBARS` (compases de
   2 s), `PROG` y `ROOT` (acordes), `MEL` (melodía) con su `THIRD_BELOW`, y los compases `NIGHT`, `FULL` y `PAYOFF`. Palmas suaves.
5. Cuadros clave: `node <tools>/build.mjs . && node <tools>/still.mjs . t1,t2,… look.png --scale 0.4` y **mirarlos**.
6. Render: `node <tools>/export.mjs . --workers 4 --share` (con 4 procesadores tarda 2 o 3 minutos).
7. Terminar y revisar, todo junto: `bash herramientas/terminar.sh <AAAA-MM-DD>-<nn>`. Hace la mezcla, el MP4 con inicio rápido y un cuadro
   clave por segundo (**obligatorio**, pedido de Fer del 19/11/2026: el video «empezaba y se frenaba solo»), lo deja en
   `videos/arcilla-<fecha>-<nn>.mp4` de la raíz del repo, corre `review.mjs` (cortes, texto fuera de zona, tramos quietos), mide el audio
   cada 100 ms, comprueba `moov` y cuadros clave y arma `hoja-de-contacto.jpg`. **Mirar la hoja**: los números no ven un pie en el aire.
8. Antes del commit, borrar lo que no hace falta subir: `rm -rf frames renders tmp mix.wav index.html review`.

## 4. Pautas fijas (no se negocian)

- Quien mira **no conoce Seabottles**: gancho humano, una sola idea, qué es en una línea, sin jerga interna sin explicar.
- **Gancho con movimiento y sorpresa en el cuadro 0**, con el texto completo. Pensar si sirve para TikTok.
- Versión corta: 15–20 s, 9:16. Textos en la mitad de arriba (y 250–1000), dentro de x 60–940; con una persona
  de cuerpo entero, entre y 250 y 520, para no taparle la cara.
- Misma botella en todo el video; todo de frente, sin vistas isométricas.
- Nada flota sin sentido (la única excepción es la botella que da la vuelta al planeta): árboles, faros, casas y personas apoyados en el suelo (el tronco entra en la arena o la tierra).
- Colores naturales: un árbol tiene tronco marrón y copa verde (en otoño naranja o amarilla, en invierno con nieve); nada de
  copas celestes, violetas o rosas. Lo mismo para cualquier objeto real (agua, arena, piel, madera).
- Objetos en su lugar lógico (nada de barcos en nubes); pájaros en el cielo, peces que saltan con la cabeza adelante;
  nubes y barcos en una sola dirección; el sol con rayos.
- Recortes limpios, sin sombras ni restos. Personas de cuerpo entero, con piernas, piel de color real (nunca celeste o
  verde), colores distintos para ropa y pelo; si es mayor, barba blanca. Si se escribe, se ve la mano con el lápiz.
- Lo que viaja es un papel suelto; al abrirla, la botella queda vacía. Lo extra se llama «tesoros».
- Nada romántico ni que parezca red de citas (sin corazones entre personas, sin parejas).
- Sin cifras infladas, sin prometer respuesta, sin «usuarios» ni «comunidad».
- Cierre siempre con «Súmate y lanza tu primera botella» + **seabottles.org**.
- Pantallas de la app solo si son capturas reales (nunca inventadas).

## 5. Publicar (automático)

1. (Va también `arcilla/reutilizables/catalogo.json`, que lleva la cuenta de qué salió y cuándo.) `git add arcilla videos/arcilla-*.mp4 && git commit -m "Arcilla: semana <fecha>" && git push` (rama `main`).
2. Enlace público: `https://raw.githubusercontent.com/FernandoDebernardi/seabottles-motion/main/videos/arcilla-<fecha>-<nn>.mp4`.
3. En Metricool (marca `@seabottles__org`, id `7607772`, zona `America/Argentina/Buenos_Aires`) crear con
   **createScheduledPost** con `autoPublish: true` y `draft: false` (NO usar createScheduledPostForReview), por cada video:
   - TikTok a las **10:00** del día de publicación.
   - Instagram Reel + Facebook Reel a las **10:30**.
   - Texto en español (el video está en español): gancho como primera línea, qué es Seabottles en una línea, una
     pregunta abierta para comentar, «seabottles.org» (en Instagram «Enlace en la bio»), 2 o 3 hashtags como máximo.
4. Agregar cada video a `estado.json` → `hechos` y hacer commit + push.
5. Avisar a Fer con un resumen breve: qué 5 guiones se hicieron, qué día y hora sale cada uno y el enlace (plannerUrl)
   de cada publicación, por si quiere cambiar o frenar alguno antes de su hora.
