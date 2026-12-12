import { THREE, scene, houses, FLAGS, texFor } from './scene.js';
// أبراج الدول: برج لكل دولة على أطراف المدينة (شمالاً)، عدد الطوابق = عدد الأعلام في المدينة
const NAMES = { ye: 'اليمن', sy: 'سوريا', sa: 'السعودية', jo: 'الأردن', iq: 'العراق', ma: 'المغرب', tr: 'تركيا', de: 'ألمانيا', ps: 'فلسطين', eg: 'مصر', ae: 'الإمارات', kw: 'الكويت', qa: 'قطر', om: 'عُمان', bh: 'البحرين', lb: 'لبنان', dz: 'الجزائر', tn: 'تونس', ly: 'ليبيا', sd: 'السودان' };
const TINT = { ye: 0xff3a4a, sy: 0x3dff8a, sa: 0x3dff8a, jo: 0xff5a5a, iq: 0xff5a5a, ma: 0xff5a5a, tr: 0xff5a5a, de: 0xffd45a, ps: 0x3dff8a };
const SLOTS = [[-170, -300], [-105, -332], [-45, -296], [15, -332], [70, -296], [125, -332], [185, -306], [207, -330], [229, -306], [255, -330], [-235, -332], [-215, -296], [-290, -306], [-300, -330]];
const FH = 3.4;
const counts = {}; for (const h of houses) { const c = h.f && h.f.flag; if (c && FLAGS[c]) counts[c] = (counts[c] || 0) + 1; }
const list = Object.entries(counts).sort((a, b) => b[1] - a[1]);
const facadeTex = (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#c9d6e6'; x.fillRect(0, 0, 128, 128); for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? '#ffffff' : '#8fa3bd'; x.fillRect(i * 8, 0, 3, 128); } const tx = new THREE.CanvasTexture(c); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.colorSpace = THREE.SRGBColorSpace; return tx; })();
const BX = (a, b, c) => new THREE.BoxGeometry(a, b, c);
const group = new THREE.Group(); scene.add(group);
const flagsTop = []; const towers = [];
list.forEach(([code, n], i) => {
  const [x, z] = SLOTS[i % SLOTS.length]; const tint = TINT[code] || 0xffd45a; const small = n <= 2, W = small ? 8 : 11;
  const g = new THREE.Group(); g.position.set(x, 0, z); group.add(g);
  const pad = new THREE.Mesh(BX(W + 7, .8, W + 7), new THREE.MeshLambertMaterial({ color: '#cfc4a6', emissive: '#2a2414', emissiveIntensity: .6 })); pad.position.y = .4; g.add(pad);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const lamp = new THREE.Mesh(new THREE.SphereGeometry(.55, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffe08a })); lamp.position.set(sx * (W / 2 + 2.8), 1.3, sz * (W / 2 + 2.8)); g.add(lamp); }
  const mat = new THREE.MeshBasicMaterial({ map: facadeTex, color: new THREE.Color(tint).lerp(new THREE.Color(0xffffff), .55) });
  const K = Math.min(n, 7);
  for (let k = 0; k < n; k++) { const tier = Math.floor(k * K / n), w = W * (1 - .62 * tier / K);
    const box = new THREE.Mesh(BX(w, FH, w), mat); box.position.y = .8 + k * FH + FH / 2; g.add(box);
    if (k === n - 1 || Math.floor((k + 1) * K / n) !== tier) { const band = new THREE.Mesh(BX(w + .25, .3, w + .25), new THREE.MeshBasicMaterial({ color: tint })); band.position.y = .8 + (k + 1) * FH - .15; g.add(band); } }
  const top = .8 + n * FH;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(.07, .45, 16, 8), new THREE.MeshLambertMaterial({ color: '#e6e9ee' })); pole.position.y = top + 8; g.add(pole);
  const F = FLAGS[code], TW = small ? 5 : 7.5, TH = TW * F.h / F.w; const flag = new THREE.Mesh(new THREE.PlaneGeometry(TW, TH), new THREE.MeshBasicMaterial({ map: texFor(code), side: THREE.DoubleSide, fog: false })); flag.position.set(TW / 2 + .15, 7.2 - TH / 2, 0); pole.add(flag); flagsTop.push(flag);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.6, 420, 18, 1, true), new THREE.MeshBasicMaterial({ color: tint, transparent: true, opacity: .16, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false })); beam.position.y = 210; g.add(beam);
  const lc = document.createElement('canvas'); lc.width = 512; lc.height = 160; const c = lc.getContext('2d'); c.fillStyle = 'rgba(8,14,32,.92)'; c.beginPath(); c.roundRect(4, 4, 504, 152, 40); c.fill(); c.strokeStyle = '#ffd45a'; c.lineWidth = 6; c.stroke();
  const draw = () => { c.clearRect(0, 0, 512, 160); c.fillStyle = 'rgba(8,14,32,.92)'; c.beginPath(); c.roundRect(4, 4, 504, 152, 40); c.fill(); c.strokeStyle = '#ffd45a'; c.lineWidth = 6; c.stroke(); const fh = 150 * F.h / F.w; c.drawImage(texFor(code).image, 28, 80 - fh / 2, 150, fh); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.direction = 'rtl'; c.font = '900 76px Zain, sans-serif'; c.fillText('برج ' + (NAMES[code] || code.toUpperCase()), 340, 80); c.font = '800 34px Zain, sans-serif'; c.fillStyle = '#ffd45a'; c.fillText(n + (n === 1 ? ' طابق' : n === 2 ? ' طابقان' : n <= 10 ? ' طوابق' : ' طابق'), 340, 132); lt.needsUpdate = true; };
  const lt = new THREE.CanvasTexture(lc); lt.colorSpace = THREE.SRGBColorSpace; draw(); if (document.fonts) document.fonts.load('900 60px Zain', 'برج').then(draw);
  const label = new THREE.Sprite(new THREE.SpriteMaterial({ map: lt, transparent: true, depthWrite: false, fog: false })); label.scale.set(small ? 26 : 34, small ? 8.1 : 10.6, 1); label.position.y = top + 24; g.add(label);
  towers.push({ code, n, x, z, top });
});
export const towerList = towers;
export const updateTowers = (t) => flagsTop.forEach((f, i) => { f.rotation.y = Math.sin(t * 3 + i) * .12; });
export const towersBounds = () => { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const o of towers) { x0 = Math.min(x0, o.x); x1 = Math.max(x1, o.x); z0 = Math.min(z0, o.z); z1 = Math.max(z1, o.z); } return { x0, x1, z0, z1 }; };
