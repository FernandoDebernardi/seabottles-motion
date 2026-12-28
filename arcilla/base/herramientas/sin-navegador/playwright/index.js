// Sustituto local (NO es un navegador): corre el <script> de la pieza en Node con @napi-rs/canvas.
const { Worker } = require('node:worker_threads'); const path = require('node:path');
class Page {
  constructor() { this.h = {}; this.n = 0; this.p = new Map(); this.w = new Worker(path.join(__dirname, 'page.js'));
    this.w.on('message', (m) => { if (m.err0) return (this.h.pageerror || []).forEach((f) => f(new Error(m.err0))); const q = this.p.get(m.id); this.p.delete(m.id); m.err ? q[1](new Error(m.err)) : q[0](m.r); });
    this.w.on('error', (e) => { console.error('worker', e); process.exit(1); }); }
  on(e, f) { (this.h[e] ||= []).push(f); }
  call(op, a) { return new Promise((r, j) => { const id = ++this.n; this.p.set(id, [r, j]); this.w.postMessage({ id, op, ...a }); }); }
  goto(url) { return this.call('goto', { url }); }
  evaluate(f, arg) { return this.call('eval', { src: String(f), arg }); }
  async waitForFunction(f) { for (let i = 0; i < 600; i++) { if (await this.evaluate(`() => !!(${String(f)})()`)) return; await new Promise((r) => setTimeout(r, 50)); } throw new Error('waitForFunction timeout'); }
  close() { return this.w.terminate(); }
}
class Browser { constructor() { this.pages = []; } async newPage() { const p = new Page(); this.pages.push(p); return p; } async newContext() { return this; } async close() { await Promise.all(this.pages.map((p) => p.close())); } }
module.exports = { chromium: { launch: async () => new Browser() } };
