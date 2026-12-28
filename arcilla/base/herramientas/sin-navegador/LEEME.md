# Plan B: renderizar sin Chromium

Las herramientas del motor (`still`, `export`, `review`) abren la pieza en Chromium con Playwright. Si el entorno no lo trae, esto lo
reemplaza: corre la misma pieza en Node con `@napi-rs/canvas`. Probado el 28/12/2026 con un video entero de 18 s.
Usarlo **solo si falta Chromium**. No intentar bajar un navegador si el entorno lo bloquea.

```bash
mkdir -p ~/lienzo/node_modules && cp -r ~/seabottles-motion/arcilla/base/herramientas/sin-navegador/playwright ~/lienzo/node_modules/
(cd ~/lienzo && npm init -y >/dev/null && npm install --no-save @napi-rs/canvas && cp -r ~/seabottles-motion/arcilla/base/herramientas/sin-navegador/playwright node_modules/)
export NODE_PATH=~/lienzo/node_modules        # en lugar de $(npm root -g)
```

Diferencias:
- Las fuentes se leen de `~/.fonts` (Fredoka-600.ttf y PatrickHand.ttf): copiarlas antes.
- No hay Web Audio: exportar con `node <tools>/export.mjs . --workers 4 --share --no-audio` y hacer los efectos aparte con una copia de
  `sfx-ejemplo.py` (cambiar `DUR`, `cu` y las líneas de abajo según `src/score.js`): `python3 sfx.py renders/stem-sfx.wav`.
