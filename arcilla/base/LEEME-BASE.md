# Videos de arcilla de Seabottles

Base para producir los videos de funciones (lista: `arcilla/GUIONES.md`).

- `src/` y `piece.json`: escenas en código (canvas) para la skill animate (github.com/cth9191/animate, estilo cut-paper como base de render).
- `assets/`: piezas de arcilla de Recraft ya recortadas (botella, botella abierta y vacía, corcho, rollo, tesoros, mano que escribe, mano que lanza, abuelo, globo, mar, playa, pez). Las demás piezas se buscan primero en `arcilla/reutilizables/` y, si falta algo, se modelan en `arcilla/taller/`, que tiene su propia botella: usar una sola de las dos en todo el video.
- `audio/track.wav`: música de 20 s sin cortes. `herramientas/componer_corto.py` la genera (numpy + scipy).
- `herramientas/recorte.py`: recorte de fondos de las imágenes de Recraft (ya no hace falta: las piezas del taller salen recortadas).
- Fuentes: Fredoka (tarjetas) y Patrick Hand (escritura a mano).

Render: `node <tools>/build.mjs . && node <tools>/export.mjs . --share`, con `<tools>` = `~/animate/plugins/animate/skills/animate/tools`; después `bash herramientas/terminar.sh <fecha>-<nn>`
`ejemplo-catalogo/`: video completo hecho con piezas de `arcilla/reutilizables/` (código y hoja de contacto).

Pautas: ver `arcilla/COMO-PRODUCIR.md` y `arcilla/GUIONES.md`.
