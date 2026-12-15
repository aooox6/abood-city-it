import { CITY } from './scene.js';
import { buildTowers, SLOTS } from './towerkit.js';
// أبراج الدول: برج لكل دولة على أطراف المدينة شمالاً. الارتفاع بنسبة ثابتة مع عدد الأعلام (٤٩٧ طابق = أعلى برج).
// البيانات من city.json → towers: [{ code, n }] مرتبة من الأعلى. تحديثها يكفي لتكبير الأبراج.
const list = (CITY.towers || []).filter(d => d && d.n > 0).slice().sort((a, b) => b.n - a.n);
export const towerList = buildTowers(list);
const flags = towerList.map(o => o.flag);
export const updateTowers = (t) => flags.forEach((f, i) => { f.rotation.y = Math.sin(t * 3 + i) * .12; });
export const towersBounds = () => { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const o of towerList) { x0 = Math.min(x0, o.x); x1 = Math.max(x1, o.x); z0 = Math.min(z0, o.z); z1 = Math.max(z1, o.z); } return { x0, x1, z0, z1 }; };
