// Safe Corner 3D kit: materials, primitives, textures, signs, people
import * as THREE from 'three';
export { THREE };

const MAT = {};
export const mat = (c, o) => { const k = c + JSON.stringify(o || {}); return MAT[k] || (MAT[k] = new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: .85, metalness: 0 }, o || {}))); };
export function add(parent, geo, m, x, y, z, o) {
  const me = new THREE.Mesh(geo, typeof m === 'string' ? mat(m) : m);
  me.position.set(x, y, z); me.castShadow = !(o && o.noShadow); me.receiveShadow = true;
  if (o && o.r) me.rotation.set(o.r[0], o.r[1], o.r[2]);
  parent.add(me); return me;
}
export const B = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const C = (r1, r2, h, s) => new THREE.CylinderGeometry(r1, r2, h, s || 16);
export const S = (r, w, h) => new THREE.SphereGeometry(r, w || 20, h || 14);
export const CAP = (r, l) => new THREE.CapsuleGeometry(r, l, 6, 12);
export const group = (parent, x, y, z, ry) => { const g = new THREE.Group(); g.position.set(x || 0, y || 0, z || 0); if (ry) g.rotation.y = ry; parent.add(g); return g; };
// tube between two points
export function rod(parent, a, b, r, m) {
  const A = new THREE.Vector3(...a), Bv = new THREE.Vector3(...b), d = Bv.clone().sub(A), L = d.length();
  const me = new THREE.Mesh(C(r, r, L, 8), typeof m === 'string' ? mat(m) : m);
  me.position.copy(A).add(Bv).multiplyScalar(.5);
  me.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  me.castShadow = true; me.receiveShadow = true; parent.add(me); return me;
}
export function line(parent, pts, r, m) {
  const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)));
  return add(parent, new THREE.TubeGeometry(curve, Math.max(8, pts.length * 10), r, 6), m, 0, 0, 0);
}
export function canvasTex(w, h, draw, rep) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); draw(x, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
  return t;
}
export const texMat = (t, o) => new THREE.MeshStandardMaterial(Object.assign({ map: t, roughness: .9 }, o || {}));
export function plane(parent, w, h, t, x, y, z, ry, o) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), (o && o.basic) ? new THREE.MeshBasicMaterial({ map: t, transparent: true, side: o.side || THREE.FrontSide }) : texMat(t, { transparent: !!(o && o.transparent) }));
  m.position.set(x, y, z); m.rotation.y = ry || 0; if (o && o.rx) m.rotation.x = o.rx; m.receiveShadow = true; parent.add(m); return m;
}
// Safe Corner logo on canvas
export function logoCtx(x, X, Y, Sz, col) {
  const k = Sz / 340; x.fillStyle = col || '#0E0E0E';
  [[0, 0, 120, 20], [0, 0, 20, 120], [220, 0, 120, 20], [320, 0, 20, 120], [220, 320, 120, 20], [320, 220, 20, 120]].forEach(r => x.fillRect(X + r[0] * k, Y + r[1] * k, r[2] * k, r[3] * k));
  x.fillStyle = '#EBA800'; x.fillRect(X, Y + 164 * k, 32 * k, 176 * k); x.fillRect(X, Y + 308 * k, 176 * k, 32 * k);
  x.fillStyle = col || '#0E0E0E'; x.font = `900 ${150 * k}px Archivo`; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillText('SC', X + 172 * k, Y + 222 * k); x.textAlign = 'left';
}
export const FONT_KA = '"Noto Sans Georgian"', FONT_W = 'Archivo';
// ISO 7010 sign images (from art.js isoSign)
const ISO = {};
function svgImg(svgStr) { return new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgStr); }); }
export async function preloadIso(list) { await Promise.all(list.map(async ([k, p]) => { const key = k + p; if (!ISO[key]) ISO[key] = await svgImg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="256" height="256">${window.isoSign(k, p, 0, 0, 100)}</svg>`); })); }
export const isoImg = (k, p) => ISO[k + p];
export function sign(parent, k, p, x, y, z, size, ry, label) {
  const lab = label ? 1 : 0;
  const t = canvasTex(256, lab ? 340 : 256, (c, w, h) => {
    if (lab) { c.fillStyle = '#FBFAF7'; c.fillRect(0, 0, w, h); c.strokeStyle = '#0E0E0E33'; c.lineWidth = 4; c.strokeRect(2, 2, w - 4, h - 4); }
    const im = isoImg(k, p); if (im) c.drawImage(im, lab ? 24 : 0, lab ? 14 : 0, lab ? 208 : 256, lab ? 208 : 256);
    if (lab) { c.fillStyle = '#0E0E0E'; c.font = `800 30px ${FONT_KA}`; c.textAlign = 'center'; const ls = String(label).split('\n'); ls.forEach((s, i) => c.fillText(s, w / 2, 262 + i * 36)); }
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, lab ? size * 340 / 256 : size), new THREE.MeshStandardMaterial({ map: t, transparent: !lab, roughness: .8 }));
  m.position.set(x, y, z); m.rotation.y = ry || 0; parent.add(m); return m;
}
export function textPanel(parent, w, h, x, y, z, ry, draw, px) {
  const s = px || 256; const t = canvasTex(Math.round(s * w / h), s, draw);
  return plane(parent, w, h, t, x, y, z, ry);
}
// Bilingual Safe Corner SITE SAFETY board
export function safetyBoard(parent, x, z, ry, rows, title) {
  const t = canvasTex(768, 1152, (c, w, h) => {
    c.fillStyle = '#FBFAF7'; c.fillRect(0, 0, w, h); c.fillStyle = '#0E0E0E'; c.fillRect(0, 0, w, 190); logoCtx(c, 36, 30, 130, '#EEECE6');
    c.fillStyle = '#EEECE6'; c.font = `800 46px ${FONT_KA}`; c.fillText(title ? title[0] : 'უსაფრთხოების დაფა', 200, 90); c.fillStyle = '#EBA800'; c.font = '800 56px Archivo'; c.fillText(title ? title[1] : 'SITE SAFETY', 200, 160);
    const rh = (h - 270) / rows.length;
    rows.forEach((r, i) => { const y = 200 + i * rh; if (i) { c.fillStyle = '#0E0E0E22'; c.fillRect(20, y, w - 40, 2); } const im = isoImg(r[0], r[1]); const s = Math.min(90, rh - 20); if (im) c.drawImage(im, 26, y + (rh - s) / 2, s, s); c.fillStyle = '#0E0E0E'; c.font = `800 30px ${FONT_KA}`; c.fillText(r[2], 136, y + rh / 2 - 4); c.fillStyle = '#6B6A66'; c.font = '700 24px Archivo'; c.fillText(r[3], 136, y + rh / 2 + 30); });
    c.fillStyle = '#EBA800'; c.fillRect(0, h - 64, w, 64); c.fillStyle = '#0E0E0E'; c.font = `800 30px ${FONT_KA}`; c.fillText('უსაფრთხოება კადრში.', 30, h - 22); c.font = '800 26px Archivo'; c.textAlign = 'right'; c.fillText('SAFECORNER.GE', w - 30, h - 22);
  });
  const bd = group(parent, x, 0, z, ry);
  add(bd, B(.1, 2, .1), '#6E6B64', -1.1, 1, 0); add(bd, B(.1, 2, .1), '#6E6B64', 1.1, 1, 0);
  add(bd, B(2.6, 3.9, .08), '#0E0E0E', 0, 3.7, -.05);
  plane(bd, 2.5, 3.75, t, 0, 3.7, 0);
  return bd;
}
// Branded banner texture
export const bannerTex = (sub) => canvasTex(1024, 256, (x, w, h) => {
  x.fillStyle = '#EEECE6'; x.fillRect(0, 0, w, h); x.fillStyle = '#0E0E0E'; x.fillRect(0, 0, w, 14); logoCtx(x, 40, 58, 150);
  x.font = '800 52px Archivo'; x.fillText('SAFE CORNER', 220, 130); x.font = `700 40px ${FONT_KA}`; x.fillText(sub || 'უსაფრთხოება კადრში.', 220, 190);
  x.fillStyle = '#BDB7AA'; x.fillRect(w - 4, 0, 4, h);
});
export const noiseTex = (base, a, b, n, rep, sz) => canvasTex(sz || 512, sz || 512, (x, w, h) => { x.fillStyle = base; x.fillRect(0, 0, w, h); for (let i = 0; i < (n || 5000); i++) { x.fillStyle = Math.random() < .5 ? a : b; x.fillRect(Math.random() * w, Math.random() * h, 2, 2); } }, rep);

/* ---------- people ---------- */
export const SKIN = ['#E2B08C', '#C98F68', '#EDC3A1', '#B57B56'];
export function person(o) {
  o = Object.assign({ helmet: '#EBA800', vest: true, shirt: '#4E6E95', pants: '#2E333B', skin: SKIN[0], pose: 'stand', harness: false, goggles: false, ear: false, chef: false, apron: null, hair: '#2A2320', beard: false }, o);
  const g = new THREE.Group(); const sit = o.pose === 'sit';
  // legs
  const leg = (side) => { const L = new THREE.Group(); L.position.set(side * .11, .9, 0); g.add(L); add(L, CAP(.085, .62), o.pants, 0, -.42, 0); add(L, B(.17, .1, .3), o.boots || '#1A1A1A', 0, -.85, .05); return L; };
  const lL = leg(-1), lR = leg(1);
  if (o.pose === 'walk' || o.pose === 'carry') { lL.rotation.x = .35; lR.rotation.x = -.3; }
  if (sit) { lL.rotation.x = lR.rotation.x = -1.45; lL.position.y = lR.position.y = .62; lL.children[1].rotation.x = 1.45; lR.children[1].rotation.x = 1.45; }
  if (o.pose === 'kneel') { lL.rotation.x = -1.4; lL.position.y = .5; lR.rotation.x = .1; lR.position.set(.11, .52, -.25); lR.scale.y = .6; }
  const ty = sit ? .72 : o.pose === 'kneel' ? .52 : .9;
  const T = new THREE.Group(); T.position.y = ty; g.add(T);
  if (o.pose === 'bend') T.rotation.x = .7;
  add(T, CAP(.21, .34), o.shirt, 0, .32, 0).scale.set(1.1, 1, .66);
  if (o.vest) { const v = add(T, CAP(.215, .26), mat('#E7A400', { roughness: .7 }), 0, .32, 0); v.scale.set(1.12, 1, .7); add(T, C(.242, .242, .04, 18), '#F2F2EE', 0, .2, 0).scale.set(1, 1, .64); add(T, C(.242, .242, .04, 18), '#F2F2EE', 0, .32, 0).scale.set(1, 1, .64); }
  if (o.apron) { add(T, B(.4, .62, .02), o.apron, 0, .12, .16); }
  if (o.chefCoat) { add(T, CAP(.218, .32), '#F7F6F2', 0, .32, 0).scale.set(1.1, 1, .67); for (const y of [.42, .3, .18]) { add(T, S(.018), '#333', -.06, y, .145); add(T, S(.018), '#333', .06, y, .145); } }
  if (o.harness) { const hm = '#D2412B'; add(T, C(.24, .24, .05, 18), hm, 0, .08, 0).scale.set(1, 1, .7); add(T, B(.05, .62, .02), hm, -.09, .34, .15, { r: [0, 0, .15] }); add(T, B(.05, .62, .02), hm, .09, .34, .15, { r: [0, 0, -.15] }); add(T, B(.05, .62, .02), hm, -.09, .34, -.15); add(T, B(.05, .62, .02), hm, .09, .34, -.15); add(T, B(.06, .06, .05), '#888', 0, .55, -.17); }
  const arm = (side, rx, rz, ry) => { const a = new THREE.Group(); a.position.set(side * .27, .58, 0); add(a, CAP(.065, .46), o.chefCoat ? '#F7F6F2' : o.shirt, 0, -.27, 0); add(a, S(.065), o.gloves || o.skin, 0, -.56, 0); a.rotation.set(rx, ry || 0, rz); T.add(a); return a; };
  const P = o.pose; let aL, aR;
  if (P === 'carry') { aL = arm(-1, -1.2, -.1); aR = arm(1, -1.2, .1); }
  else if (P === 'smoke') { aL = arm(-1, 0, .1); aR = arm(1, -2.2, -.35); add(aR, B(.015, .015, .09), '#F4F3EF', 0, -.6, .05); }
  else if (P === 'point') { aL = arm(-1, 0, .1); aR = arm(1, -1.6, -.2); }
  else if (P === 'work' || P === 'bend' || P === 'sit') { aL = arm(-1, -1.0, .12); aR = arm(1, -1.0, -.12); }
  else if (P === 'reach') { aL = arm(-1, -2.9, .1); aR = arm(1, -2.9, -.1); }
  else if (P === 'phone') { aL = arm(-1, 0, .1); aR = arm(1, -2.5, -.5); add(aR, B(.07, .13, .015), '#111', 0, -.6, .06); }
  else if (P === 'kneel') { aL = arm(-1, -1.1, .1); aR = arm(1, -1.1, -.1); }
  else { aL = arm(-1, P === 'walk' ? -.3 : 0, .08); aR = arm(1, P === 'walk' ? .3 : 0, -.08); }
  g.userData.armL = aL; g.userData.armR = aR; g.userData.torso = T;
  // head
  add(T, C(.06, .06, .1, 10), o.skin, 0, .7, 0);
  const H = new THREE.Group(); H.position.y = .86; T.add(H); g.userData.head = H;
  add(H, S(.135), o.skin, 0, 0, 0).scale.set(1, 1.08, 1);
  add(H, S(.018, 8, 6), '#1C1816', -.05, .02, .125, { noShadow: 1 }); add(H, S(.018, 8, 6), '#1C1816', .05, .02, .125, { noShadow: 1 });
  add(H, S(.03, 8, 6), o.skin, 0, -.02, .135, { noShadow: 1 });
  if (o.beard) add(H, S(.12, 14, 10, 0), o.hair, 0, -.07, .03).scale.set(1, .7, .95);
  if (o.goggles) { add(H, B(.24, .06, .04), mat('#7FA3B3', { roughness: .2, metalness: .3 }), 0, .025, .125); add(H, C(.138, .138, .03, 20), '#222', 0, .025, 0); }
  if (o.mask) add(H, B(.16, .09, .04), '#F2F2F2', 0, -.05, .12);
  if (o.ear) { add(H, C(.055, .055, .05, 12), '#C0392B', -.145, 0, 0, { r: [0, 0, Math.PI / 2] }); add(H, C(.055, .055, .05, 12), '#C0392B', .145, 0, 0, { r: [0, 0, Math.PI / 2] }); }
  if (o.helmet) {
    const hm = mat(o.helmet, { roughness: .4 });
    const h = new THREE.Mesh(new THREE.SphereGeometry(.16, 22, 12, 0, Math.PI * 2, 0, Math.PI / 2), hm); h.position.set(0, .05, 0); h.castShadow = true; H.add(h);
    add(H, C(.2, .2, .02, 24), hm, 0, .055, .02).scale.set(1, 1, 1.05); add(H, B(.04, .04, .3), hm, 0, .2, 0);
    if (o.chin !== false) add(H, B(.012, .012, .012), '#222', 0, -.13, .05);
  } else if (o.chef) { add(H, C(.13, .13, .08, 18), '#FAFAF7', 0, .12, 0); add(H, S(.15), '#FAFAF7', 0, .23, 0).scale.set(1, .7, 1); }
  else if (o.cap) { add(H, new THREE.SphereGeometry(.142, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), o.cap, 0, .03, 0); add(H, B(.2, .015, .12), o.cap, 0, .035, .14); }
  else add(H, new THREE.SphereGeometry(.142, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2.3), o.hair, 0, .02, -.01);
  if (o.lanyard) g.userData.clip = new THREE.Vector3(0, ty + .55, -.17);
  return g;
}
// marker sprite (viewfinder corners)
export function markerTex(label, miss) {
  return canvasTex(256, 256, (x) => {
    const c = miss ? '#D8432B' : '#EBA800'; x.lineCap = 'square';
    const L = 70; const draw = (col, lw, lw2) => { x.strokeStyle = col; x.lineWidth = lw; x.beginPath(); x.moveTo(20, 20 + L); x.lineTo(20, 20); x.lineTo(20 + L, 20); x.moveTo(236 - L, 20); x.lineTo(236, 20); x.lineTo(236, 20 + L); x.moveTo(236, 236 - L); x.lineTo(236, 236); x.lineTo(236 - L, 236); x.stroke(); x.lineWidth = lw2; x.beginPath(); x.moveTo(20, 236 - L * 1.3); x.lineTo(20, 236); x.lineTo(20 + L * 1.3, 236); x.stroke(); };
    draw('#0E0E0E', 22, 30); draw(c, 11, 20);
    x.fillStyle = c; x.fillRect(196, 0, 60, 60); x.strokeStyle = '#0E0E0E'; x.lineWidth = 6; x.strokeRect(199, 3, 54, 54); x.fillStyle = '#0E0E0E'; x.font = '900 40px Archivo'; x.textAlign = 'center'; x.fillText(label, 226, 44);
  });
}
// cardboard box with tape
const boxTex = canvasTex(128, 128, (x, w, h) => { x.fillStyle = '#C49A68'; x.fillRect(0, 0, w, h); x.fillStyle = '#D9B98C'; x.fillRect(w / 2 - 8, 0, 16, h); x.fillStyle = '#FFFFFFcc'; x.fillRect(16, 80, 40, 26); });
export const boxMat = texMat(boxTex);
export function cbox(parent, w, h, d, x, y, z, ry) { const b = add(parent, B(w, h, d), boxMat, x, y + h / 2, z); if (ry) b.rotation.y = ry; return b; }
export function pallet(parent, x, y, z, ry, w, d) {
  const g = group(parent, x, y, z, ry); w = w || 1.2; d = d || 1;
  for (const k of [-1, 0, 1]) add(g, B(w, .1, .1), '#A97F4E', 0, .05, k * (d / 2 - .05));
  for (let i = 0; i < 5; i++) add(g, B(.12, .025, d), '#B98C58', -w / 2 + .06 + i * (w - .12) / 4, .112, 0);
  return g;
}
export function extinguisher(parent, x, y, z, ry) {
  const g = group(parent, x, y, z, ry);
  add(g, C(.08, .08, .5, 16), mat('#C9271F', { roughness: .4 }), 0, .25, 0); add(g, S(.08), mat('#C9271F', { roughness: .4 }), 0, .5, 0);
  add(g, B(.06, .06, .08), '#222', 0, .6, 0); add(g, B(.12, .02, .03), '#222', .04, .64, 0); line(g, [[0, .6, .03], [.07, .5, .08], [.09, .3, .09]], .012, '#222');
  add(g, B(.12, .14, .005), '#FBFAF7', 0, .3, .08);
  return g;
}
