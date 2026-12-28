const { parentPort } = require('node:worker_threads'); const vm = require('node:vm'), fs = require('node:fs'), { fileURLToPath } = require('node:url');
const C = require('@napi-rs/canvas'); const F = process.env.HOME + '/.fonts/';
C.GlobalFonts.registerFromPath(F + 'Fredoka-600.ttf', 'Fredoka Light'); C.GlobalFonts.registerFromPath(F + 'PatrickHand.ttf', 'Patrick Hand');
let cx;
async function run(m) {
  if (m.op === 'goto') {
    const u = new URL(m.url), html = fs.readFileSync(fileURLToPath(u.origin === 'null' ? 'file://' + u.pathname : u), 'utf8'), els = {};
    const mk = (t) => { if (t !== 'canvas') throw new Error('createElement ' + t); return C.createCanvas(300, 150); };
    const cm = /<canvas id="(\w+)" width="(\d+)" height="(\d+)"/.exec(html); els[cm[1]] = C.createCanvas(+cm[2], +cm[3]); els[cm[1]].addEventListener ||= () => {};
    const g = { console, setTimeout, clearTimeout, performance, URLSearchParams, Buffer, btoa, atob, Image: C.Image, DOMPoint: C.DOMPoint, Path2D: C.Path2D, location: { search: u.search },
      CanvasRenderingContext2D: { prototype: Object.getPrototypeOf(els[cm[1]].getContext('2d')) },
      document: { title: 'pieza', createElement: mk, getElementById: (i) => els[i] || null, fonts: { ready: Promise.resolve(), load: async () => {} } }, requestAnimationFrame: () => {}, addEventListener: () => {} };
    g.window = g; cx = vm.createContext(g); vm.runInContext('globalThis.window = globalThis;', cx);
    try { vm.runInContext(/<script>([\s\S]*)<\/script>/.exec(html)[1], cx); } catch (e) { parentPort.postMessage({ err0: e.stack }); }
    return;
  }
  cx.__arg = m.arg; const r = await vm.runInContext(`(${m.src})(__arg)`, cx); return r === undefined || r === null ? r : typeof r === 'object' ? JSON.parse(JSON.stringify(r)) : r;
}
let q = Promise.resolve();
parentPort.on('message', (m) => { q = q.then(() => run(m)).then((r) => parentPort.postMessage({ id: m.id, r }), (e) => parentPort.postMessage({ id: m.id, err: e.stack || String(e) })); });
