#!/usr/bin/env bash
# Termina un video de arcilla: mezcla, MP4 final, revisión completa y hoja de contacto. Se corre desde la carpeta del video,
# después de export.mjs:   bash herramientas/terminar.sh 2027-01-05-31
# Deja ../../../videos/arcilla-<fecha>-<nn>.mp4 y ./hoja-de-contacto.jpg. Si algo no pasa, termina con error y dice qué.
set -euo pipefail
ID=${1:?falta <fecha>-<nn>, p. ej. 2027-01-05-31}
TOOLS=${TOOLS:-$HOME/animate/plugins/animate/skills/animate/tools}
SAL="$(cd ../../.. && pwd)/videos/arcilla-$ID.mp4"; mkdir -p "$(dirname "$SAL")" tmp
ffmpeg -v error -y -i audio/track.wav -i renders/stem-sfx.wav -filter_complex "[1:a]volume=-13dB[s];[0:a][s]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[o]" -map "[o]" -ar 48000 mix.wav
ffmpeg -v error -y -i renders/share.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest tmp/mux.mp4
ffmpeg -v error -y -i tmp/mux.mp4 -c:v libx264 -preset veryfast -crf 18 -g 24 -keyint_min 24 -sc_threshold 0 -pix_fmt yuv420p -c:a copy -movflags +faststart "$SAL"
cp mix.wav renders/audio.wav                       # para que review.mjs mida la mezcla que se publica
node "$TOOLS/review.mjs" . | tee tmp/review.txt | grep -v '^shot' || true
python3 - "$SAL" <<'P'
import struct, subprocess, sys
import numpy as np
o = sys.argv[1]; mal = []
d = open(o, 'rb').read(); i = 0; at = []
while i < len(d):
    n, t = struct.unpack('>I4s', d[i:i + 8]); at.append(t.decode()); i += n or len(d)
if at.index('moov') > at.index('mdat'): mal.append('moov está después de mdat')
sh = lambda *a: subprocess.run(a, capture_output=True, text=True).stdout
k = [float(x) for x in sh('ffprobe', '-v', 'error', '-select_streams', 'v', '-skip_frame', 'nokey', '-show_entries', 'frame=pts_time', '-of', 'csv=p=0', o).replace(',', '').split()]
dur = float(sh('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', o))
if max(b - a for a, b in zip(k, k[1:] + [dur])) > 1.05: mal.append('falta un cuadro clave por segundo')
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', o, '-ac', '1', '-ar', '48000', '-f', 'f32le', '-'], capture_output=True).stdout, 'f4')
n = len(x) // 4800; db = 20 * np.log10(np.sqrt((x[:n * 4800].reshape(n, 4800) ** 2).mean(1)) + 1e-9); m = np.median(db)
ca = [f'{j / 10:.1f}s ({v - m:.0f} dB)' for j, v in enumerate(db) if v < m - 10]
if ca: mal.append('caídas de audio en ' + ', '.join(ca))
print(f'{dur:.2f} s · {len(d) / 1e6:.1f} MB · {len(k)} cuadros clave · audio: mediana {m:.1f} dB, mínimo {db.min():.1f} dB')
print('REVISIÓN DEL ARCHIVO: ' + ('; '.join(mal) if mal else 'bien')); sys.exit(bool(mal))
P
ffmpeg -v error -y -i "$SAL" -vf "fps=2:round=up:start_time=0,scale=270:-2,tile=8x6:padding=6:color=black" -frames:v 1 -q:v 3 hoja-de-contacto.jpg
echo "Listo: $SAL"; echo "MIRAR hoja-de-contacto.jpg (un cuadro cada medio segundo, de izquierda a derecha) antes de programar nada."
