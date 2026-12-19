import { THREE, scene, FLAGS, texFor } from './scene.js';
// برج لكل دولة بشكل برج خليفة؛ الارتفاع بنسبة ثابتة مع عدد المتابعين المصوتين (الحلقة ٢٢: ٤٢٢ = ٥٢٠ وحدة)

// أعلام إضافية للدول العربية غير الموجودة بالمدينة
const P = (f, w = 300, h = 200) => ({ w, h, draw: f });
const hs = (c, cols) => { const h = c.canvas.height / cols.length; cols.forEach((k, i) => { c.fillStyle = k; c.fillRect(0, i * h, c.canvas.width, h + 1); }); };
FLAGS.eg = FLAGS.eg || P((c, w, h) => { hs(c, ['#ce1126', '#ffffff', '#000000']); c.fillStyle = '#c09300'; c.beginPath(); c.ellipse(w / 2, h / 2, 20, 26, 0, 0, 7); c.fill(); c.fillStyle = '#a07a00'; c.fillRect(w / 2 - 22, h / 2 + 18, 44, 8); });
FLAGS.sd = FLAGS.sd || P((c, w, h) => { hs(c, ['#d21034', '#ffffff', '#000000']); c.fillStyle = '#007229'; c.beginPath(); c.moveTo(0, 0); c.lineTo(w * .4, h / 2); c.lineTo(0, h); c.fill(); });
FLAGS.lb = FLAGS.lb || P((c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#ed1c24'; c.fillRect(0, 0, w, h * .25); c.fillRect(0, h * .75, w, h * .25); c.fillStyle = '#00a651'; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(w / 2, h * (.26 + i * .13)); c.lineTo(w / 2 + 40 - i * 8, h * (.5 + i * .09)); c.lineTo(w / 2 - 40 + i * 8, h * (.5 + i * .09)); c.fill(); } c.fillRect(w / 2 - 4, h * .62, 8, h * .14); });
FLAGS.om = FLAGS.om || P((c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h * .34); c.fillStyle = '#db161b'; c.fillRect(0, h * .33, w, h * .34); c.fillStyle = '#008000'; c.fillRect(0, h * .66, w, h * .34); c.fillStyle = '#db161b'; c.fillRect(0, 0, w * .26, h); c.fillStyle = '#ffffff'; c.beginPath(); c.arc(w * .13, h * .2, 15, 0, 7); c.fill(); });
FLAGS.tn = FLAGS.tn || P((c, w, h) => { c.fillStyle = '#e70013'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.beginPath(); c.arc(w / 2, h / 2, 46, 0, 7); c.fill(); c.fillStyle = '#e70013'; c.beginPath(); c.arc(w / 2 - 3, h / 2, 33, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(w / 2 + 6, h / 2, 26, 0, 7); c.fill(); c.fillStyle = '#e70013'; c.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 6 : 15, a = -Math.PI / 2 + i * Math.PI / 5; c.lineTo(w / 2 + 6 + Math.cos(a) * r, h / 2 + Math.sin(a) * r); } c.fill(); });
FLAGS.kw = FLAGS.kw || P((c, w, h) => { hs(c, ['#007a3d', '#ffffff', '#ce1126']); c.fillStyle = '#000'; c.beginPath(); c.moveTo(0, 0); c.lineTo(w * .26, h * .33); c.lineTo(w * .26, h * .67); c.lineTo(0, h); c.fill(); }, 400, 200);
export const AN = s => String(s).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
export const NAMES = { ye: 'اليمن', sy: 'سوريا', sa: 'السعودية', iq: 'العراق', jo: 'الأردن', eg: 'مصر', om: 'عُمان', lb: 'لبنان', ps: 'فلسطين', sd: 'السودان', tn: 'تونس', kw: 'الكويت', ma: 'المغرب', ae: 'الإمارات', bh: 'البحرين' };
export const TINT = { ye: 0xff3a4a, sy: 0x3dff8a, sa: 0x3dff8a, iq: 0xff5a5a, jo: 0xff5a5a, eg: 0xffd45a, om: 0xff5a5a, lb: 0xff5a5a, ps: 0x3dff8a, sd: 0xff5a5a, tn: 0xff5a5a, kw: 0x3dff8a, ma: 0xff5a5a, ae: 0x3dff8a, bh: 0xff5a5a };
export const SLOTS = [[-170,-470],[-70,-450],[-25,-475],[20,-450],[65,-475],[110,-450],[155,-475],[195,-450],[230,-475],[265,-450],[300,-475],[335,-450],[370,-475],[405,-450],[440,-475]];
export const YMAX = 422, HMAX = 520;
const facadeTex = (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#c9d6e6'; x.fillRect(0, 0, 128, 128); for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? '#ffffff' : '#8fa3bd'; x.fillRect(i * 8, 0, 3, 128); } const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t; })();
const BX = (a, b, c) => new THREE.BoxGeometry(a, b, c);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
export function buildTowers(list, parent = scene) {
  const out = [];
  list.forEach((d, i) => {
    const n = d.n, code = d.code, rank = 1 + list.filter(q => q.n > d.n).length, [x, z] = SLOTS[i % SLOTS.length], tint = TINT[code] || 0xffd45a;
    const H = Math.max(4.5, n / YMAX * HMAX), W = clamp(H * .1 + 2.5, 3.2, 52), poleLen = Math.max(H * .15, 7), Hb = H * .85 + (H < 20 ? 3 : 0);
    const root = new THREE.Group(); root.position.set(x, 0, z); parent.add(root);
    const body = new THREE.Group(); root.add(body);
    const pad = new THREE.Mesh(BX(W + 7 + W * .25, .8, W + 7 + W * .25), new THREE.MeshLambertMaterial({ color: '#cfc4a6', emissive: '#2a2414', emissiveIntensity: .6 })); pad.position.y = .4; root.add(pad);
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const lamp = new THREE.Mesh(new THREE.SphereGeometry(.55 + W * .02, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffe08a })); lamp.position.set(sx * (W / 2 + 2.8 + W * .12), 1.3, sz * (W / 2 + 2.8 + W * .12)); root.add(lamp); }
    const mat = new THREE.MeshBasicMaterial({ map: facadeTex, color: new THREE.Color(tint).lerp(new THREE.Color(0xffffff), .55) });
    const K = n >= 100 ? 8 : n >= 30 ? 6 : n >= 8 ? 4 : n >= 3 ? 2 : 1, th = Hb / K, bt = clamp(H * .004, .14, 1.4);
    for (let t = 0; t < K; t++) { const w = W * (1 - .7 * t / K); const box = new THREE.Mesh(BX(w, th, w), mat); box.position.y = .8 + t * th + th / 2; body.add(box);
      const band = new THREE.Mesh(BX(w + bt * 1.5, bt, w + bt * 1.5), new THREE.MeshBasicMaterial({ color: tint })); band.position.y = .8 + (t + 1) * th - bt / 2; body.add(band); }
    const top = .8 + Hb, wt = W * (1 - .7 * (K - 1) / K);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(Math.max(.07, wt * .04), Math.max(.3, wt * .22), poleLen, 8), new THREE.MeshLambertMaterial({ color: '#e6e9ee' })); pole.position.y = top + poleLen / 2; body.add(pole);
    const F = FLAGS[code], TW = clamp(H * .2, 4, 40), TH = TW * F.h / F.w;
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(TW, TH), new THREE.MeshBasicMaterial({ map: texFor(code), side: THREE.DoubleSide, fog: false })); flag.position.set(TW / 2 + .15, poleLen / 2 - .3 - TH / 2, 0); pole.add(flag);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(Math.max(2.6, W * .35), Math.max(3.6, W * .5), 1600, 18, 1, true), new THREE.MeshBasicMaterial({ color: tint, transparent: true, opacity: .16, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false })); beam.position.y = 800; root.add(beam);
    const lc = document.createElement('canvas'); lc.width = 512; lc.height = 160; const c = lc.getContext('2d'); const lt = new THREE.CanvasTexture(lc); lt.colorSpace = THREE.SRGBColorSpace;
    const draw = () => { c.clearRect(0, 0, 512, 160); c.fillStyle = 'rgba(8,14,32,.92)'; c.beginPath(); c.roundRect(4, 4, 504, 152, 40); c.fill(); c.strokeStyle = '#ffd45a'; c.lineWidth = 6; c.stroke(); const fh = 110 * F.h / F.w; c.drawImage(texFor(code).image, 28, 80 - fh / 2, 110, fh); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.direction = 'rtl'; c.font = '900 72px Zain, sans-serif'; c.fillText('برج ' + (NAMES[code] || code), 330, 62); c.font = '800 46px Zain, sans-serif'; c.fillStyle = '#ffd45a'; c.fillStyle = rank === 1 ? '#ffd45a' : rank === 2 ? '#d7dde6' : rank === 3 ? '#e0a070' : '#3b4a6b'; c.beginPath(); c.arc(26, 26, 26, 0, 7); c.fill(); c.strokeStyle = '#0a1226'; c.lineWidth = 4; c.stroke(); c.fillStyle = rank <= 3 ? '#0a1226' : '#fff'; c.font = '900 38px Zain, sans-serif'; c.direction = 'rtl'; c.fillText(AN(rank), 26, 28); c.fillStyle = '#ffd45a'; c.font = '800 46px Zain, sans-serif'; c.fillText(AN(n) + (n === 1 ? ' طابق' : n === 2 ? ' طابقين' : n <= 10 ? ' طوابق' : ' طابق'), 330, 120); lt.needsUpdate = true; };
    draw(); if (document.fonts) document.fonts.load('900 60px Zain', 'برج').then(draw);
    const label = new THREE.Sprite(new THREE.SpriteMaterial({ map: lt, transparent: true, depthWrite: false, fog: false })); const lw = clamp(H * .55, 24, 170); label.scale.set(lw, lw * .3125, 1); root.add(label);
    const o = { code, n, x, z, H, W, root, body, pole, flag, beam, label, lw, topY: top + poleLen, setGrow(p) { body.scale.y = Math.max(.0001, p); body.visible = p > 0; const k = Math.max(.0001, p); label.position.y = (top + poleLen) * k + lw * .3 + 2; beam.material.opacity = (.12 + .1 * k) * (p > 0 ? 1 : .6); } };
    o.setGrow(1); out.push(o);
  });
  return out;
}
