#!/usr/bin/env python3
"""Catálogo de piezas reutilizables de arcilla. Solo necesita Pillow.

  python3 piezas.py buscar [palabras] [--tipo personajes] [--para 2027-01-05]
  python3 piezas.py traer NOMBRE [NOMBRE ...] --video ../videos/2027-01-05-31
  python3 piezas.py devolver NOMBRE [NOMBRE ...] --video ../videos/2027-01-05-31
  python3 piezas.py hojas            # rehace las vista-*.jpg después de sumar piezas

«traer» deja la pieza como PNG en assets/ del video y anota la fecha en catalogo.json. Frena si un personaje salió
hace menos de 28 días (o sale dentro de los 28 siguientes) y si se mezclan personajes de distinto estilo en un video.
"""
import argparse, datetime as dt, glob, json, os, re, sys, unicodedata
from PIL import Image, ImageDraw, ImageFont

AQUI = os.path.dirname(os.path.abspath(__file__))
CAT = os.path.join(AQUI, 'catalogo.json')
DIAS_PERSONAJE, DIAS_RESTO = 28, 7


def leer():
    return json.load(open(CAT, encoding='utf8'))


def escribir(cat):
    json.dump(cat, open(CAT, 'w', encoding='utf8'), ensure_ascii=False, indent=1)


def plano(s):
    return ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if unicodedata.category(c) != 'Mn')


def cerca(p, dia):
    """fechas en las que la pieza sale demasiado cerca de ese día"""
    tope = DIAS_PERSONAJE if p['tipo'] == 'personajes' else DIAS_RESTO
    return [u for u in p['usos'] if u != dia.isoformat() and abs((dt.date.fromisoformat(u) - dia).days) < tope]


def fecha_de(video):
    m = re.match(r'(\d{4}-\d\d-\d\d)', os.path.basename(os.path.abspath(video)))
    if not m:
        sys.exit('La carpeta del video tiene que empezar con su fecha de publicación: AAAA-MM-DD-nn')
    return dt.date.fromisoformat(m[1])


def buscar(a):
    dia = dt.date.fromisoformat(a.para) if a.para else dt.date.today()
    pal = [plano(w) for w in a.palabras]
    n = 0
    for p in leer():
        texto = plano(' '.join([p['nombre'].replace('-', ' '), p['tipo'], p['que_se_ve'], p['pose'], p['colores']]))
        if a.tipo and p['tipo'] != a.tipo or not all(w in texto for w in pal):
            continue
        n += 1
        c = cerca(p, dia)
        print(f"{'OCUPADA (' + ', '.join(c) + ')' if c else 'libre'} · {p['nombre']} [{p['tipo']}, {p['estilo']}, {p['ancho']}x{p['alto']}]")
        print(f"    {p['que_se_ve']}. {p['pose']}. Colores: {p['colores']}." + (f" OJO: {p['cuidados']}." if p['cuidados'] else ''))
    print(f'{n} piezas para el {dia}')


def traer(a):
    dia, cat = fecha_de(a.video), leer()
    por = {p['nombre']: p for p in cat}
    faltan = [n for n in a.nombres if n not in por]
    if faltan:
        sys.exit('No están en el catálogo: ' + ', '.join(faltan))
    piezas = [por[n] for n in a.nombres]
    dest = os.path.join(a.video, 'assets')
    ya = {os.path.basename(f)[:-4] for f in glob.glob(os.path.join(dest, '*.png'))}
    for p in piezas:
        c = cerca(p, dia)
        if c and p['tipo'] == 'personajes':
            sys.exit(f"«{p['nombre']}» sale el {', '.join(c)}: elegir otro personaje.")
        if c and not p['nombre'].startswith('botella') and p['tipo'] != 'manos':
            print(f"Aviso: «{p['nombre']}» sale el {', '.join(c)}; si hay otra parecida, mejor variar.")
    estilos = {p['estilo'] for p in cat if p['tipo'] == 'personajes' and (p in piezas or p['nombre'] in ya)}
    if len(estilos) > 1:
        sys.exit('No mezclar personajes de distinto estilo en un mismo video: ' + ', '.join(sorted(estilos)))
    os.makedirs(dest, exist_ok=True)
    for p in piezas:
        Image.open(os.path.join(AQUI, p['tipo'], p['nombre'] + '.webp')).convert('RGBA').save(os.path.join(dest, p['nombre'] + '.png'))
        p['usos'] = sorted(set(p['usos']) | {dia.isoformat()})
        print(f"{p['nombre']}.png  {p['ancho']}x{p['alto']}" + (f"  OJO: {p['cuidados']}" if p['cuidados'] else ''))
    escribir(cat)
    pies(a.video, cat)


def pies(video, cat):
    """src/pies.js: dónde apoya cada pie de la gente que está en assets/, para que stand() le ponga su sombra"""
    ya = {os.path.basename(f)[:-4] for f in glob.glob(os.path.join(video, 'assets', '*.png'))}
    d = {p['nombre'] + '.png': p['pies'] for p in cat if p.get('pies') and p['nombre'] in ya}
    os.makedirs(os.path.join(video, 'src'), exist_ok=True)
    with open(os.path.join(video, 'src', 'pies.js'), 'w', encoding='utf8') as g:
        g.write('// lo escribe solo «piezas.py traer»: [corrimiento x, altura, ancho] de cada pie, en partes del tamaño de la pieza\n')
        g.write('const PIES = ' + json.dumps(d, ensure_ascii=False) + ';\n')


def devolver(a):
    dia, cat = fecha_de(a.video).isoformat(), leer()
    for p in cat:
        if p['nombre'] in a.nombres:
            p['usos'] = [u for u in p['usos'] if u != dia]
            f = os.path.join(a.video, 'assets', p['nombre'] + '.png')
            if os.path.exists(f):
                os.remove(f)
            print('devuelta:', p['nombre'])
    escribir(cat)
    pies(a.video, cat)


def hojas(_):
    cat = leer()
    try:
        F = ImageFont.truetype('DejaVuSans.ttf', 15)
    except OSError:
        F = ImageFont.load_default()
    for f in glob.glob(os.path.join(AQUI, 'vista-*.jpg')):
        os.remove(f)
    grupos = {}
    for p in cat:
        k = p['tipo'] if p['tipo'] != 'personajes' else f"personajes-{p['estilo']}"
        grupos.setdefault(k, []).append(p)
    for k, ps in grupos.items():
        t, c = 250, 7
        S = Image.new('RGB', (c * t, -(-len(ps) // c) * (t + 44)), (171, 205, 200))
        d = ImageDraw.Draw(S)
        for i, p in enumerate(ps):
            im = Image.open(os.path.join(AQUI, p['tipo'], p['nombre'] + '.webp')).convert('RGBA')
            im.thumbnail((t - 14, t - 10), Image.LANCZOS)
            x, y = i % c * t, i // c * (t + 44)
            S.paste(im, (x + (t - im.width) // 2, y + t - im.height), im)
            renglon, y2 = '', y + t + 3
            for w in p['nombre'].split('-'):
                prueba = (renglon + '-' + w) if renglon else w
                if d.textlength(prueba, font=F) > t - 10:
                    d.text((x + 6, y2), renglon + '-', fill=(20, 40, 45), font=F)
                    renglon, y2 = w, y2 + 18
                else:
                    renglon = prueba
            d.text((x + 6, y2), renglon, fill=(20, 40, 45), font=F)
        S.save(os.path.join(AQUI, f'vista-{k}.jpg'), quality=84)
        print(f'vista-{k}.jpg', len(ps))


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest='orden', required=True)
    s = sub.add_parser('buscar'); s.add_argument('palabras', nargs='*'); s.add_argument('--tipo'); s.add_argument('--para'); s.set_defaults(f=buscar)
    for n, f in (('traer', traer), ('devolver', devolver)):
        s = sub.add_parser(n); s.add_argument('nombres', nargs='+'); s.add_argument('--video', required=True); s.set_defaults(f=f)
    sub.add_parser('hojas').set_defaults(f=hojas)
    a = ap.parse_args()
    a.f(a)
