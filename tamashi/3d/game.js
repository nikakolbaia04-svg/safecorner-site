import * as THREE from 'three';
import { OrbitControls } from './lib/OrbitControls.js';
import { RoomEnvironment } from './lib/RoomEnvironment.js';
import * as K from './kit.js';
import S1 from './s1-mshenebloba.js?v=2';
import S2 from './s2-sawyobi.js?v=2';
import S3 from './s3-samzareulo.js?v=2';

const SCENES = [S1, S2, S3];
const LEVELS = { dam: { time: 150, hints: 2, pen: 3, pick: 8, name: 'დამწყები' }, spec: { time: 120, hints: 0, pen: 5, pick: 11, name: 'სპეციალისტი' } };
const $ = id => document.getElementById(id);
const store = { get(k, d) { try { const v = localStorage.getItem('sc-game3d-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('sc-game3d-' + k, JSON.stringify(v)); } catch (e) { } } };

try { await Promise.race([Promise.all(['800 40px Archivo', '900 40px Archivo', '800 30px "Noto Sans Georgian"', '700 30px "Noto Sans Georgian"'].map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 4000))]); } catch (e) { }

/* ---------- renderer ---------- */
const canvas = $('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
{ const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .55; }
const camera = new THREE.PerspectiveCamera(45, 1, .1, 500);
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true; controls.dampingFactor = .08; controls.screenSpacePanning = false;
const hemi = new THREE.HemisphereLight('#FFF7E8', '#B9AE98', 1.25); scene.add(hemi);
const sun = new THREE.DirectionalLight('#FFF2DC', 2.2); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .03; scene.add(sun); scene.add(sun.target);
let world = null, hzGroup = null, markGroup = null, SC = null, HOME0 = null, HOME = { pos: new THREE.Vector3(), tgt: new THREE.Vector3() };

const isoNeeded = [];
SCENES.forEach(s => (s.iso || []).forEach(i => isoNeeded.push(i)));
const isoReady = K.preloadIso(isoNeeded);

async function loadScene(sc) {
  $('loading').classList.remove('off');
  await isoReady; await new Promise(r => setTimeout(r, 30));
  if (world) { scene.remove(world); world.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
  world = new THREE.Group(); scene.add(world);
  hzGroup = new THREE.Group(); world.add(hzGroup); markGroup = new THREE.Group(); world.add(markGroup);
  SC = sc;
  const env = sc.env || {};
  scene.background = new THREE.Color(env.bg || '#EFEAE0');
  scene.fog = env.fog ? new THREE.Fog(env.bg || '#EFEAE0', env.fog[0], env.fog[1]) : null;
  hemi.intensity = env.hemi ?? 1.25; scene.environmentIntensity = env.envI ?? .55; sun.intensity = env.sun ?? 2.2;
  sun.position.set(...(env.sunPos || [22, 34, 16])); sun.target.position.set(0, 0, 0);
  const sh = env.shadow || 36; Object.assign(sun.shadow.camera, { left: -sh, right: sh, top: sh, bottom: -sh, near: 1, far: 120 }); sun.shadow.camera.updateProjectionMatrix();
  const c = sc.controls || {};
  controls.minDistance = c.minDist || 5; controls.maxDistance = c.maxDist || 60; controls.maxPolarAngle = c.maxPolar || Math.PI * .47;
  controls.minAzimuthAngle = c.minAz ?? -Infinity; controls.maxAzimuthAngle = c.maxAz ?? Infinity;
  controls.enablePan = true;
  HOME0 = new THREE.Vector3(...sc.home.pos); HOME.tgt.set(...sc.home.tgt);
  await sc.build(K, world);
  $('barTitle').textContent = sc.title;
  resize(); camera.position.copy(HOME.pos); controls.target.copy(HOME.tgt); controls.update();
  $('loading').classList.add('off');
}

/* ---------- game state ---------- */
let st = null, lvl = store.get('level', 'dam'), scIdx = Math.min(SCENES.length - 1, store.get('scene', 0)), bt;
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
function buildHazards(activeIds) {
  hzGroup.clear(); markGroup.clear(); SC.anim = [];
  SC.items.forEach(h => { const g = new THREE.Group(); g.userData.hz = h.id; hzGroup.add(g); h.build(K, g, activeIds.has(h.id), SC); });
}
function reset() {
  const L = LEVELS[lvl];
  const act = new Set(shuffle(SC.items.map(h => h.id)).slice(0, Math.min(L.pick, SC.items.length)));
  buildHazards(act);
  st = { items: SC.items.filter(h => act.has(h.id)), found: new Set(), order: [], left: L.time, T: L.time, hints: L.hints, pen: L.pen, wrong: 0, used: 0, running: false, speaker: 0 };
  $('found').innerHTML = '0<span>/' + st.items.length + '</span>'; $('hintN').textContent = st.hints; $('hintBtn').disabled = !st.hints; upd();
}
function upd() { const l = Math.max(0, st.left); $('tnum').textContent = Math.ceil(l); $('tfill').style.width = (l / st.T * 100) + '%'; $('tbar').classList.toggle('low', l <= 15); }
async function start() {
  store.set('level', lvl); store.set('scene', scIdx);
  $('start').hidden = true; $('end').hidden = true; $('backRes').hidden = true;
  if (SC !== SCENES[scIdx]) await loadScene(SCENES[scIdx]);
  reset(); st.running = true; controls.autoRotate = false; flyTo(HOME.pos, HOME.tgt, true);
  $('help').style.opacity = 1; setTimeout(() => $('help').style.opacity = 0, 7000);
}
/* ---------- markers ---------- */
const zones = h => [h.p, ...(h.pts || [])];
function addMarker(h, label, miss, at) {
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: K.markerTex(String(label), miss), depthTest: false, transparent: true }));
  sp.position.set(...(at || h.p)); const s = h.r * 2.1; sp.scale.set(s, s, 1); sp.renderOrder = 10; markGroup.add(sp);
}
/* ---------- picking ---------- */
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let down = null;
canvas.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY, performance.now()]; controls.autoRotate = false; fly = null; });
canvas.addEventListener('pointerup', e => {
  if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 8 || performance.now() - down[2] > 600) return;
  if (!st || !st.running) { if (!$('backRes').hidden) return; return; }
  const r = canvas.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  // nearest surface hit distance (to avoid picking through walls)
  const surf = ray.intersectObject(world, true).find(i => i.object.type === 'Mesh');
  const surfD = surf ? surf.distance : 1e9;
  // 1) clicked directly on a hazard's own object
  if (surf) { let o = surf.object; while (o && o.userData.hz === undefined) o = o.parent; if (o) { const h = st.items.find(i => i.id === o.userData.hz); if (h) { if (st.found.has(h.id)) return; return hit(h, nearestZone(h, surf.point)); } } }
  // 2) near any of the hazard's zones
  let best = null, bd = 1e9, bz = null;
  for (const h of st.items) {
    if (st.found.has(h.id)) continue;
    const rr = h.zr || h.r;
    zones(h).forEach((z, k) => {
      const c = new THREE.Vector3(...z); const d = ray.ray.distanceToPoint(c);
      const dist = camera.position.distanceTo(c); const r = k ? rr : h.r;
      const tol = Math.max(r, dist * .025);
      if (d < tol && dist < surfD + r * 1.6 + 1) { const sc = d / tol; if (sc < bd) { bd = sc; best = h; bz = z; } }
    });
  }
  if (best) return hit(best, bz);
  if (st.items.some(h => st.found.has(h.id) && zones(h).some(z => ray.ray.distanceToPoint(new THREE.Vector3(...z)) < (h.zr || h.r)))) return;
  st.wrong++; st.left -= st.pen; upd(); SND.miss();
  const p = document.createElement('div'); p.className = 'pen'; p.textContent = '−' + st.pen; p.style.left = (e.clientX - r.left) + 'px'; p.style.top = (e.clientY - r.top) + 'px'; $('stage').appendChild(p); setTimeout(() => p.remove(), 900);
});
/* ---------- sound ---------- */
let actx = null, muted = store.get('muted', false);
const sndIcon = () => $('sndBtn').innerHTML = `<svg class="i"><use href="#ic-${muted ? 'mute' : 'snd'}"/></svg>`; sndIcon();
$('sndBtn').onclick = () => { muted = !muted; store.set('muted', muted); sndIcon(); };
function tone(f, d, t, v, w) { if (muted) return; try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); const T0 = actx.currentTime + (w || 0), o = actx.createOscillator(), g = actx.createGain(); o.type = t || 'sine'; o.frequency.value = f; g.gain.setValueAtTime(.0001, T0); g.gain.exponentialRampToValueAtTime(v || .18, T0 + .02); g.gain.exponentialRampToValueAtTime(.0001, T0 + d); o.connect(g).connect(actx.destination); o.start(T0); o.stop(T0 + d + .05); } catch (e) { } }
const SND = { hit() { tone(880, .16, 'triangle', .2); tone(1320, .22, 'triangle', .16, .08); }, miss() { tone(180, .22, 'sawtooth', .12); }, win() { [523, 659, 784, 1047].forEach((f, i) => tone(f, .3, 'triangle', .18, i * .11)); }, lose() { [392, 330, 262].forEach((f, i) => tone(f, .35, 'triangle', .16, i * .14)); }, tick() { tone(1000, .05, 'square', .05); } };
/* ---------- hits / bubble ---------- */
function nearestZone(h, pt) { let b = h.p, bd = 1e9; zones(h).forEach(z => { const d = pt.distanceTo(new THREE.Vector3(...z)); if (d < bd) { bd = d; b = z; } }); return b; }
function hit(h, at) {
  st.found.add(h.id); st.order.push(h.id); addMarker(h, st.order.length, false, at); SND.hit();
  $('found').innerHTML = st.found.size + '<span>/' + st.items.length + '</span>';
  const who = st.speaker++ % 2 ? 'l' : 'n'; $('bav').innerHTML = host(who, true); $('bwho').textContent = HOSTS[who]; $('bn').textContent = String(st.order.length).padStart(2, '0'); $('bh').textContent = h.t; $('bp').innerHTML = `${h.w} <b>სწორად:</b> ${h.f}`;
  $('bubble').classList.add('on'); clearTimeout(bt); bt = setTimeout(() => $('bubble').classList.remove('on'), 5200);
  if (st.found.size === st.items.length) setTimeout(() => end(true), 1000);
}
$('bx').onclick = () => $('bubble').classList.remove('on');
/* ---------- camera ---------- */
let fly = null;
function flyTo(pos, tgt, slow) { fly = { p0: camera.position.clone(), t0: controls.target.clone(), p1: pos.clone(), t1: tgt.clone(), k: 0, sp: slow ? .9 : 1.4 }; }
$('camBtn').onclick = () => flyTo(HOME.pos, HOME.tgt);
$('hintBtn').onclick = () => {
  if (!st || !st.running || st.hints <= 0) return; const left = st.items.filter(h => !st.found.has(h.id)); if (!left.length) return;
  const h = left[Math.floor(Math.random() * left.length)]; st.hints--; st.used++; $('hintN').textContent = st.hints; if (!st.hints) $('hintBtn').disabled = true;
  const t = new THREE.Vector3(...h.p); const view = h.view ? new THREE.Vector3(...h.view) : t.clone().add(camera.position.clone().sub(t).normalize().multiplyScalar(Math.max(5, h.r * 5)));
  flyTo(view, t);
};
/* ---------- end ---------- */
const VERD = [[1, 'ბრწყინვალეა! ნამდვილი სპეციალისტის თვალი გაქვს. ასეთი ინსპექტორი ყველა ობიექტს სჭირდება.'], [.75, 'ძალიან კარგია! რამდენიმე დეტალი გამოგრჩა, ქვემოთ ნახე, რატომაა საშიში.'], [.5, 'ცუდი არაა, მაგრამ ობიექტზე ჯერ კიდევ ბევრი საფრთხე დარჩა. გადახედე ახსნებს და კიდევ სცადე.'], [0, 'ამ ობიექტზე დღეს ინსპექცია ვერ გავიდოდა. ნახე, რა გამოგრჩა, და თავიდან სცადე.']];
function points() { const n = st.found.size; let p = n * 100 - st.wrong * 15 + (st.found.size === st.items.length ? Math.ceil(Math.max(0, st.left)) * 5 : 0) + st.hints * 50 + (lvl === 'spec' ? n * 20 : 0); return Math.max(0, p); }
function end(all) {
  if (!st.running) return; st.running = false; $('bubble').classList.remove('on');
  st.items.forEach(h => { if (!st.found.has(h.id)) addMarker(h, '!', true); });
  all ? SND.win() : SND.lose();
  const pts = points(); const bk = `best-${SC.id}-${lvl}`; const best = store.get(bk, 0); const rec = pts > best; if (rec) store.set(bk, pts);
  st.pts = pts;
  setTimeout(() => {
    const ratio = st.found.size / st.items.length; const who = Math.random() < .5 ? 'n' : 'l';
    $('endEb').textContent = (all ? `ყველა იპოვე · ${Math.ceil(st.left)} წამი დაგრჩა` : 'დრო ამოიწურა') + ` · ${SC.title} · ${LEVELS[lvl].name}`;
    $('endN').innerHTML = st.found.size + '<span>/' + st.items.length + '</span>';
    $('endPts').innerHTML = `<b>${pts}</b> ქულა` + (rec ? ' · ახალი რეკორდი!' : ` · რეკორდი ${best}`) + (st.wrong ? ` · ${st.wrong} არასწორი დაჭერა` : '');
    $('vav').innerHTML = host(who, true); $('vtx').innerHTML = `<b>${HOSTS[who]}:</b> ` + VERD.find(v => ratio >= v[0])[1];
    const it = (h, ok, k) => `<div class="item ${ok ? '' : 'no'}"><div class="n">${ok ? String(k).padStart(2, '0') : '!'}</div><div><b>${h.t}</b><p>${h.w} <b>სწორად:</b> ${h.f}</p></div></div>`;
    const miss = st.items.filter(h => !st.found.has(h.id));
    $('list').innerHTML = miss.map(h => it(h, false)).join('') + st.order.map((id, k) => it(SC.items.find(h => h.id === id), true, k + 1)).join('');
    $('end').hidden = false; $('end').scrollTop = 0;
  }, all ? 400 : 900);
}
$('viewBtn').onclick = () => { $('end').hidden = true; $('backRes').hidden = false; flyTo(HOME.pos, HOME.tgt); };
$('backRes').onclick = () => { $('backRes').hidden = true; $('end').hidden = false; };
$('againBtn').onclick = start;
$('menuBtn').onclick = () => { $('end').hidden = true; showStart(); };
$('quitBtn').onclick = () => { if (st) st.running = false; $('bubble').classList.remove('on'); $('backRes').hidden = true; showStart(); };
/* ---------- share card ---------- */
function drawCard() {
  const c = $('card'), x = c.getContext('2d'), W = 1080, H = 1350;
  x.fillStyle = '#EEECE6'; x.fillRect(0, 0, W, H);
  x.drawImage(canvas, 0, 0, canvas.width, canvas.height, 0, 0, 0, 0);
  // scene snapshot
  const sw = canvas.width, sh = canvas.height, tw = W - 120, th = 560, s = Math.max(tw / sw, th / sh);
  x.save(); x.beginPath(); x.rect(60, 330, tw, th); x.clip(); x.drawImage(canvas, (sw - tw / s) / 2, (sh - th / s) / 2, tw / s, th / s, 60, 330, tw, th); x.restore();
  x.strokeStyle = '#0E0E0E'; x.lineWidth = 4; x.strokeRect(60, 330, tw, th);
  K.logoCtx(x, 60, 60, 110); x.fillStyle = '#0E0E0E'; x.font = '800 38px Archivo'; x.fillText('SAFE CORNER', 196, 118); x.fillStyle = '#6B6A66'; x.font = '700 28px "Noto Sans Georgian"'; x.fillText('იპოვე დარღვევა · 3D', 196, 160);
  x.fillStyle = '#0E0E0E'; x.font = '800 54px "Noto Sans Georgian"'; x.fillText(SC.title, 60, 280);
  x.font = '900 190px Archivo'; x.fillText(st.found.size, 60, 1110); const w1 = x.measureText(String(st.found.size)).width; x.fillStyle = '#6B6A66'; x.font = '900 86px Archivo'; x.fillText('/' + st.items.length, 70 + w1, 1110);
  x.fillStyle = '#0E0E0E'; x.font = '800 40px "Noto Sans Georgian"'; x.textAlign = 'right'; x.fillText(st.pts + ' ქულა', W - 60, 1040); x.fillStyle = '#6B6A66'; x.font = '700 32px "Noto Sans Georgian"'; x.fillText(LEVELS[lvl].name, W - 60, 1094); x.textAlign = 'left';
  x.fillStyle = '#EBA800'; x.fillRect(0, H - 120, W, 120); x.fillStyle = '#0E0E0E'; x.font = '800 40px "Noto Sans Georgian"'; x.fillText('შენ რამდენს იპოვი?', 60, H - 46); x.font = '800 34px Archivo'; x.textAlign = 'right'; x.fillText('SAFECORNER.GE/TAMASHI', W - 60, H - 48); x.textAlign = 'left';
}
$('shareBtn').onclick = () => { $('end').hidden = true; flyTo(HOME.pos, HOME.tgt); setTimeout(() => { renderer.render(scene, camera); drawCard(); $('share').hidden = false; }, 900); };
$('shX').onclick = () => { $('share').hidden = true; $('end').hidden = false; };
$('shDl').onclick = () => { const a = document.createElement('a'); a.download = 'safe-corner-tamashi.png'; a.href = $('card').toDataURL('image/png'); a.click(); };
$('shDo').onclick = () => { $('card').toBlob(async b => { const f = new File([b], 'safe-corner-tamashi.png', { type: 'image/png' }); const data = { title: 'იპოვე დარღვევა · Safe Corner', text: `${SC.title}: ${st.found.size}/${st.items.length} დარღვევა ვიპოვე. შენ რამდენს იპოვი?`, url: 'https://safecorner.ge/tamashi/' }; try { if (navigator.canShare && navigator.canShare({ files: [f] })) await navigator.share({ ...data, files: [f] }); else if (navigator.share) await navigator.share(data); else window.open('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(data.url), '_blank'); } catch (e) { } }); };
/* ---------- start screen ---------- */
function showStart() {
  $('start').hidden = false;
  document.querySelectorAll('#lvlSeg button').forEach(b => b.classList.toggle('on', b.dataset.l === lvl));
  $('cards').innerHTML = SCENES.map((s, i) => { const b = store.get(`best-${s.id}-${lvl}`, 0); return `<button class="card ${i === scIdx ? 'on' : ''}" data-i="${i}"><div class="pic"><img src="3d/img/${s.id}.jpg" alt="" loading="lazy"><span class="num">${s.n}</span></div><div class="tx"><b>${s.title}</b><span>${s.place} · ${s.items.length} შესაძლო დარღვევა</span><em>${b ? 'რეკორდი: ' + b + ' ქულა' : 'ჯერ არ გითამაშია'}</em></div></button>`; }).join('');
  document.querySelectorAll('#cards .card').forEach(c => c.onclick = () => { scIdx = +c.dataset.i; showStart(); });
}
document.querySelectorAll('#lvlSeg button').forEach(b => b.onclick = () => { lvl = b.dataset.l; showStart(); });
$('goBtn').onclick = start;
/* ---------- loop ---------- */
const clock = new THREE.Clock();
function resize() {
  const r = $('stage').getBoundingClientRect(); renderer.setSize(r.width, r.height, false); camera.aspect = r.width / r.height; camera.updateProjectionMatrix();
  if (!HOME0) return; const a = camera.aspect, k = a < .8 ? 1.9 : a < 1.2 ? 1.4 : 1;
  HOME.pos.copy(HOME.tgt).add(HOME0.clone().sub(HOME.tgt).multiplyScalar(k));
}
addEventListener('resize', () => { resize(); if (!st || !st.running) camera.position.copy(HOME.pos); });
let lastTick = 0;
function frame() {
  const dt = Math.min(clock.getDelta(), .1), t = clock.elapsedTime;
  if (st && st.running) { st.left -= dt; upd(); if (st.left <= 10 && Math.ceil(st.left) !== lastTick) { lastTick = Math.ceil(st.left); SND.tick(); } if (st.left <= 0) end(false); }
  if (fly) { fly.k = Math.min(1, fly.k + dt * fly.sp); const e = fly.k < .5 ? 2 * fly.k * fly.k : 1 - Math.pow(-2 * fly.k + 2, 2) / 2; camera.position.lerpVectors(fly.p0, fly.p1, e); controls.target.lerpVectors(fly.t0, fly.t1, e); if (fly.k >= 1) fly = null; }
  if (SC && SC.anim) SC.anim.forEach(f => f(t));
  if (SC && SC.tick) SC.tick(t);
  controls.update(); renderer.render(scene, camera);
  if (!window.__noloop) requestAnimationFrame(frame);
}
showStart();
await loadScene(SCENES[scIdx]); reset(); controls.autoRotate = true; controls.autoRotateSpeed = .5;
frame();
window.__game = { SCENES, get st() { return st; }, camera, controls, renderer, scene, start, loadScene, buildHazards, frame, set lvl(v) { lvl = v; }, set scIdx(v) { scIdx = v; }, get SC() { return SC; } };
window.__ready = true;
