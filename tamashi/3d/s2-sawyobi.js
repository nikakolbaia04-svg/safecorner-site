// 02 საწყობი (3D)
import { THREE, mat, add, B, C, S, rod, line, group, canvasTex, texMat, plane, logoCtx, sign, safetyBoard, bannerTex, noiseTex, person, SKIN, pallet, extinguisher, cbox, boxMat, FONT_KA } from './kit.js';

const blue = mat('#2C5C9E', { roughness: .5, metalness: .3 }), orange = mat('#E26A2C', { roughness: .5, metalness: .2 });
const yel = mat('#EBA800', { roughness: .5 }), wrap = mat('#DCE3E6', { roughness: .3, transparent: true, opacity: .55 });
const BAY = 2.7, LV = [0, 1.7, 3.4, 5.1];
function rack(W, x0, n, z, d, skip) {
  const g = group(W);
  for (let i = 0; i <= n; i++) { const x = x0 + i * BAY; for (const dz of [-d / 2, d / 2]) { if (skip && skip(i, dz)) continue; add(g, B(.09, 6.2, .07), blue, x, 3.1, z + dz); } for (let y = .4; y < 6; y += .9) rod(g, [x, y, z - d / 2], [x, y + .9, z + d / 2], .015, blue); add(g, B(.25, .02, d + .2), '#555', x, .01, z); }
  for (let i = 0; i < n; i++) for (const y of LV.slice(1)) for (const dz of [-d / 2, d / 2]) add(g, B(BAY - .09, .12, .05), orange, x0 + i * BAY + BAY / 2, y, z + dz);
  return g;
}
function load(W, x, y, z, ry, kind) {
  const g = group(W, x, y, z, ry); pallet(g, 0, 0, 0, 0, 1.2, 1);
  if (kind === 'drum') { for (const [dx, dz] of [[-.3, -.25], [.3, -.25], [-.3, .25], [.3, .25]]) add(g, C(.27, .27, .85, 16), mat('#2F6DB5', { roughness: .4, metalness: .3 }), dx, .55, dz); }
  else if (kind === 'wrap') { add(g, B(1.15, 1.1, .95), boxMat, 0, .68, 0); add(g, B(1.18, 1.12, .98), wrap, 0, .68, 0); }
  else { const h = kind === 'low' ? .5 : 1.0; for (const [dx, dz] of [[-.3, -.24], [.3, -.24], [-.3, .24], [.3, .24]]) cbox(g, .58, h / 2, .46, dx, .13, dz); for (const [dx, dz] of [[-.3, -.24], [.3, -.24], [-.3, .24], [.3, .24]]) cbox(g, .58, h / 2, .46, dx, .13 + h / 2, dz); }
  return g;
}
export function forklift(W, x, z, ry, o) {
  o = o || {}; const g = group(W, x, 0, z, ry);
  const body = mat('#E3A000', { roughness: .45 });
  add(g, B(1.1, .7, 1.9), body, 0, .65, 0); add(g, B(1.05, .55, .6), '#3A3A38', 0, .8, -.75);
  for (const [dx, dz, r] of [[-.5, .6, .3], [.5, .6, .3], [-.5, -.65, .25], [.5, -.65, .25]]) add(g, C(r, r, .22, 18), '#1E1E1E', dx, r, dz, { r: [0, 0, Math.PI / 2] });
  for (const dx of [-.5, .5]) { add(g, B(.06, 2.1, .06), '#3A3A38', dx, 1.85, -.05); add(g, B(.06, 2.1, .06), '#3A3A38', dx, 1.85, -.45); add(g, B(.06, .06, .5), '#3A3A38', dx, 2.9, -.25); }
  add(g, B(1.1, .06, .06), '#3A3A38', 0, 2.9, -.05); add(g, B(1.1, .06, .06), '#3A3A38', 0, 2.9, -.45);
  add(g, B(.5, .1, .5), '#2A2A2A', 0, 1.05, -.2);
  const mast = group(g, 0, 0, .98);
  add(mast, B(.08, 2.6, .1), '#2E2E2E', -.35, 1.3, 0); add(mast, B(.08, 2.6, .1), '#2E2E2E', .35, 1.3, 0); add(mast, B(.78, .08, .1), '#2E2E2E', 0, 2.6, 0);
  const fork = group(mast, 0, o.forkY ?? .08, .05); add(fork, B(.9, .45, .05), '#3A3A38', 0, .25, 0); add(fork, B(.1, .04, 1.1), '#555', -.25, 0, .55); add(fork, B(.1, .04, 1.1), '#555', .25, 0, .55);
  add(g, S(.06), mat('#FF7A1A', { emissive: '#FF6A00', emissiveIntensity: 1 }), 0, 3.0, -.3);
  const sideT = canvasTex(256, 64, (x, w, h) => { x.fillStyle = '#0E0E0E'; x.fillRect(0, 0, w, h); x.fillStyle = '#EBA800'; x.font = '800 30px Archivo'; x.textAlign = 'center'; x.fillText('SAFE CORNER', w / 2, 43); });
  plane(g, .9, .22, sideT, .56, .7, .1, Math.PI / 2); plane(g, .9, .22, sideT, -.56, .7, .1, -Math.PI / 2);
  g.userData.fork = fork; return g;
}

export default {
  id: 'sawyobi', n: '02', title: 'საწყობი', place: 'ლოგისტიკური ცენტრი',
  env: { bg: '#E6E2D9', sunPos: [14, 22, 18], hemi: 1.5, sun: 1.6, shadow: 22 },
  home: { pos: [15, 11.5, 15], tgt: [0, 2, -1.5] },
  controls: { minDist: 4, maxDist: 34, minAz: -.25, maxAz: 1.55, maxPolar: Math.PI * .46 },
  iso: [['W', 'forklift'], ['M', 'vest'], ['M', 'boots'], ['E', 'exit'], ['F', 'ext'], ['W', 'elec'], ['P', 'walk'], ['M', 'goggles'], ['M', 'gloves'], ['P', 'smoke'], ['M', 'helmet'], ['W', 'excl']],
  async build(K, W) {
    // floor
    const fl = canvasTex(1024, 1024, (x, w, h) => { x.fillStyle = '#B9B6AE'; x.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { x.fillStyle = Math.random() < .5 ? '#B1AEA6' : '#C2BFB8'; x.fillRect(Math.random() * w, Math.random() * h, 2, 2); } x.strokeStyle = '#A9A69F'; x.lineWidth = 2; for (let i = 0; i < w; i += 128) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); x.beginPath(); x.moveTo(0, i); x.lineTo(w, i); x.stroke(); } });
    const f = add(W, new THREE.PlaneGeometry(26, 18), texMat(fl, { roughness: .6 }), 1, 0, 1, { r: [-Math.PI / 2, 0, 0] }); f.castShadow = false;
    add(W, B(26, .3, 18), '#8E8B84', 1, -.16, 1);
    // floor markings: forklift aisles (yellow) and pedestrian walkway (green)
    const lineY = (x0, x1, z, c) => add(W, B(x1 - x0, .005, .1), c, (x0 + x1) / 2, .006, z, { noShadow: 1 });
    const lineX = (z0, z1, x, c) => add(W, B(.1, .005, z1 - z0), c, x, .006, (z0 + z1) / 2, { noShadow: 1 });
    lineY(-11.8, 13.8, .6, '#E3B100'); lineY(-11.8, 13.8, 6.6, '#E3B100');
    add(W, B(25.6, .004, 1.3), '#3F8E5A', 1, .004, 8.6, { noShadow: 1 }); lineY(-11.8, 13.8, 7.95, '#F2F2EE'); lineY(-11.8, 13.8, 9.25, '#F2F2EE');
    for (let x = -10; x < 13; x += 3) { const t = canvasTex(128, 128, (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = '#F2F2EE'; c.beginPath(); c.arc(64, 30, 14, 0, 7); c.fill(); c.fillRect(54, 46, 20, 40); c.fillRect(50, 86, 10, 34); c.fillRect(68, 86, 10, 34); }); const m = plane(W, .9, .9, t, x, .008, 8.6, 0, { rx: -Math.PI / 2, transparent: true }); }
    // walls
    const wallT = canvasTex(512, 512, (x, w, h) => { x.fillStyle = '#E3E0D8'; x.fillRect(0, 0, w, h); x.strokeStyle = '#D3D0C8'; x.lineWidth = 3; for (let i = 0; i < w; i += 64) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); } x.fillStyle = '#8E8B84'; x.fillRect(0, h - 40, w, 40); }, [6, 1]);
    const wallM = texMat(wallT);
    add(W, B(26, 8, .3), wallM, 1, 4, -8.15); add(W, B(.3, 8, 18.3), wallM, -12.15, 4, .85);
    add(W, B(26, .5, .4), '#3A3A38', 1, 8, -8); 
    for (let x = -10; x < 14; x += 4) { add(W, B(2.6, .9, .05), mat('#BFD3DB', { roughness: .2, metalness: .2 }), x, 7.1, -7.98); }
    // roof trusses (light)
    // lamps
    for (const x of [-7, -1, 5, 11]) for (const z of [-4, 3]) { rod(W, [x, 8.6, z], [x, 7.4, z], .01, '#333'); add(W, new THREE.ConeGeometry(.45, .35, 18, 1, true), mat('#2E2E2E', { side: THREE.DoubleSide }), x, 7.3, z); add(W, S(.16), mat('#FFF4D6', { emissive: '#FFE9B0', emissiveIntensity: 1.2 }), x, 7.18, z); }
    const pl = new THREE.PointLight('#FFF0D6', 25, 22, 1.6); pl.position.set(0, 7, 0); W.add(pl);
    // branding on back wall
    const brT = canvasTex(1024, 256, (x, w, h) => { x.fillStyle = '#0E0E0E'; x.fillRect(0, 0, w, h); logoCtx(x, 40, 40, 176, '#EEECE6'); x.fillStyle = '#EEECE6'; x.font = '800 64px Archivo'; x.fillText('SAFE CORNER', 250, 120); x.fillStyle = '#EBA800'; x.font = `800 50px ${FONT_KA}`; x.fillText('საწყობი №2', 250, 196); });
    plane(W, 5.6, 1.4, brT, -2.5, 6.6, -7.99);
    const tgT = canvasTex(512, 128, (x, w, h) => { x.fillStyle = '#EBA800'; x.fillRect(0, 0, w, h); x.fillStyle = '#0E0E0E'; x.font = `800 52px ${FONT_KA}`; x.textAlign = 'center'; x.fillText('უსაფრთხოება კადრში.', w / 2, 82); });
    plane(W, 3.6, .9, tgT, -12, 6.5, -3, Math.PI / 2);
    // racks: back row z=-7 (against wall), island z=-2.4 double row
    rack(W, -11, 4, -7.2, 1.0); rack(W, -11, 5, -2.9, 1.0, (i, dz) => i === 2 && dz > 0); rack(W, -11, 5, -1.7, 1.0);
    // loads
    const kinds = ['box', 'wrap', 'box', 'wrap', 'low'];
    for (let i = 0; i < 4; i++) for (let l = 0; l < 3; l++) for (const k of [0, 1]) { if (i === 3 && l === 2) continue; load(W, -11 + i * BAY + .7 + k * 1.3, LV[l] + (l ? .06 : 0), -7.2, 0, kinds[(i + l + k) % 5]); }
    for (let i = 0; i < 5; i++) for (let l = 0; l < 4; l++) for (const k of [0, 1]) for (const z of [-2.9, -1.7]) { if (l === 3 && i === 1 && z === -1.7) continue; if ((i + l + k) % 7 === 3) continue; load(W, -11 + i * BAY + .7 + k * 1.3, LV[l] + (l ? .06 : 0), z, 0, kinds[(i * 2 + l + k) % 5]); }
    // ISO signs on walls
    sign(W, 'W', 'forklift', -12, 2.4, -5.5, .7, Math.PI / 2, 'ჩანგლიანი\nდამტვირთველი'); sign(W, 'M', 'vest', -12, 2.4, -4.4, .7, Math.PI / 2, 'სასიგნალო\nჟილეტი'); sign(W, 'M', 'boots', -12, 2.4, -3.3, .7, Math.PI / 2, 'დამცავი\nფეხსაცმელი');
    // emergency exit (left wall, z 3)
    add(W, B(.12, 2.3, 1.6), '#5E7180', -12.0, 1.15, 3); add(W, B(.14, .08, 1.2), '#C9CCCF', -11.93, 1.05, 3);
    const exT = canvasTex(256, 96, (x, w, h) => { x.fillStyle = '#0E8A4B'; x.fillRect(0, 0, w, h); const im = K.isoImg('E', 'exit'); if (im) x.drawImage(im, 4, 4, 88, 88); x.fillStyle = '#fff'; x.font = `800 26px ${FONT_KA}`; x.fillText('გასასვლელი', 98, 58); });
    plane(W, 1.2, .45, exT, -11.97, 2.6, 3, Math.PI / 2);
    sign(W, 'F', 'ext', -11.98, 2.0, 5, .45, Math.PI / 2);
    // safety board on left wall
    const sb = safetyBoard(W, -11.9, -.2, Math.PI / 2, [['W', 'forklift', 'ჩანგლიანი დამტვირთველები', 'Forklift traffic'], ['M', 'vest', 'სასიგნალო ჟილეტი', 'Hi-vis jacket'], ['M', 'boots', 'დამცავი ფეხსაცმელი', 'Safety footwear'], ['M', 'gloves', 'დამცავი ხელთათმანი', 'Safety gloves'], ['P', 'smoke', 'მოწევა აკრძალულია', 'No smoking'], ['P', 'walk', 'ქვეითებს მხოლოდ მწვანე ზოლზე', 'Use pedestrian walkway']], ['საწყობის წესები', 'WAREHOUSE SAFETY']);
    sb.position.y = -1; sb.scale.setScalar(.75); sb.position.y = 0;
    // dock doors back wall x 6..12
    for (const x of [6, 10]) { add(W, B(3.2, .25, .4), '#3A3A38', x, 4.1, -7.95); add(W, B(.25, 4, .4), '#3A3A38', x - 1.6, 2, -7.95); add(W, B(.25, 4, .4), '#3A3A38', x + 1.6, 2, -7.95); add(W, B(3.4, .15, .5), yel, x, .07, -7.6); }
    const dockT = canvasTex(128, 128, (x, w, h) => { x.fillStyle = '#9EA4A8'; x.fillRect(0, 0, w, h); x.fillStyle = '#8A9094'; for (let y = 0; y < h; y += 10) x.fillRect(0, y, w, 3); });
    add(W, B(3, 3.8, .08), texMat(dockT), 10, 1.95, -8.0);
    for (const [x, n] of [[6, 1], [10, 2]]) { const dk = canvasTex(256, 64, (c, w, h) => { c.fillStyle = '#0E0E0E'; c.fillRect(0, 0, w, h); c.fillStyle = '#EBA800'; c.font = `800 34px ${FONT_KA}`; c.textAlign = 'center'; c.fillText('დოკი ' + n, w / 2, 44); }); plane(W, 1.6, .4, dk, x, 4.6, -7.96); }
    // battery charging corner (x 11..13, z -7)
    for (const x of [11.4, 12.6]) { add(W, B(.8, 1.2, .5), '#D6D3CC', x, 1.4, -7.7); add(W, B(.5, .25, .02), '#2B2B2B', x, 1.7, -7.44); add(W, S(.04), mat('#33D17A', { emissive: '#22C55E', emissiveIntensity: 1 }), x + .25, 1.75, -7.44); line(W, [[x, .9, -7.5], [x, .4, -7.1], [x - .3, .5, -6.4]], .025, '#1A1A1A'); }
    const chT = canvasTex(256, 96, (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = '#0E0E0E'; x.font = `800 22px ${FONT_KA}`; x.fillText('აკუმულატორების', 90, 40); x.fillText('დამუხტვის ზონა', 90, 70); const im = K.isoImg('W', 'elec'); if (im) x.drawImage(im, 8, 10, 76, 76); });
    plane(W, 1.6, .6, chT, 12, 2.7, -7.98);
    const fk2 = forklift(W, 12.6, -3.0, Math.PI * .8); 
    // packing / office desk front right
    const desk = group(W, 9.5, 0, 3.5, -.3); add(desk, B(2.4, .06, 1), '#C9B79A', 0, .9, 0); for (const [dx, dz] of [[-1.1, -.4], [1.1, -.4], [-1.1, .4], [1.1, .4]]) add(desk, B(.05, .9, .05), '#555', dx, .45, dz); add(desk, B(.5, .35, .04), '#222', -.6, 1.15, -.3); cbox(desk, .5, .3, .4, .4, .93, 0);
    const clerk = person({ shirt: '#4E6E95', vest: true, helmet: null, pose: 'work', skin: SKIN[2], hair: '#4A3428' }); clerk.position.set(9.6, 0, 4.3); clerk.rotation.y = Math.PI - .3; W.add(clerk);
    // notice board and clock
    const nb = canvasTex(256, 192, (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = '#2C5C9E'; x.fillRect(0, 0, w, 40); x.fillStyle = '#fff'; x.font = `800 22px ${FONT_KA}`; x.fillText('ინსტრუქტაჟი', 14, 28); x.fillStyle = '#BBB'; for (let i = 0; i < 6; i++) x.fillRect(14, 60 + i * 20, 200 - (i % 3) * 30, 8); });
    plane(W, 1.4, 1.05, nb, 2.5, 2.4, -7.98);
    // pallets & pallet jack near docks
    for (let i = 0; i < 5; i++) pallet(W, 3.6, i * .14, 2.2, .2);
    const pj = group(W, 4.2, 0, -5.2, .4); add(pj, B(.6, .08, 1.2), '#D8432B', 0, .08, 0); rod(pj, [0, .1, -.6], [0, 1.1, -.9], .025, '#D8432B'); add(pj, B(.3, .05, .05), '#222', 0, 1.12, -.92);
    // walking worker on walkway
    const ww = person({ shirt: '#5B6E5A', helmet: null, cap: '#2E333B', pose: 'walk', skin: SKIN[1] }); ww.position.set(-4, 0, 8.6); ww.rotation.y = Math.PI / 2; W.add(ww);
  },
  items: [
    { id: 'w1', p: [-5.6, .7, -1.2], r: .9, view: [-4, 2.2, 2.6], t: 'დაზიანებული (მოღუნული) დგარი, დამცავის გარეშე', w: 'დამტვირთველის დარტყმით მოღუნული დგარი ტვირთამწეობას კარგავს. თაროები შეიძლება ჩამოიშალოს.', f: 'დაზიანებული სექცია დაუყოვნებლივ განტვირთეთ და გამორთეთ. დგარებს გაუკეთეთ დამცავები, თაროები რეგულარულად შეამოწმეთ.',
      build(K, g, bad) { if (bad) { K.add(g, B(.09, 1.0, .07), blue, -5.65, .45, -1.2, { r: [.18, 0, .12] }); K.add(g, B(.09, 5.2, .07), blue, -5.6, 3.6, -1.2); } else { K.add(g, B(.09, 6.2, .07), blue, -5.6, 3.1, -1.2); K.add(g, B(.3, .4, .3), yel, -5.6, .2, -1.05); } } },
    { id: 'w2', p: [3.2, .5, -2.3], r: 1.3, view: [6.5, 2.5, 1.5], pts: [[2.9, .4, -3.3], [2.9, .4, -1.3]], zr: .9, t: 'სტელაჟის ბოლოს დამცავი ბარიერი არ არის', w: 'სტელაჟის ბოლო ყველაზე ხშირად ზიანდება დამტვირთველის მოხვევისას. ერთი დარტყმა მთელ რიგს აზიანებს.', f: 'რიგის ბოლოებში დაამონტაჟეთ ფოლადის დამცავი ბარიერები და დგარის დამცავები.',
      build(K, g, bad) { if (!bad) { for (const z of [-3.4, -1.2]) K.add(g, B(.12, .5, .12), yel, 2.9, .25, z); K.add(g, B(.1, .2, 2.3), yel, 2.9, .4, -2.3); K.add(g, B(.1, .2, 2.3), '#111', 2.91, .25, -2.3); } } },
    { id: 'w3', p: [-6.3, 6.0, -1.2], r: 1.2, view: [-5, 7, 4], t: 'ზედა თაროზე ყუთები მოუწესრიგებლად, პალეტის კიდეს სცდება', w: 'დაუმაგრებელი, გადმოშვერილი ტვირთი ზემოდან ჩამოვარდება ქვემოთ მყოფ ადამიანს ან დამტვირთველს.', f: 'ტვირთი პალეტის ზომაში, სტრეჩ-ფირით შეფუთული. გადმოშვერილი ან დაზიანებული ტვირთი ზემოთ არ აიტანოთ.',
      build(K, g, bad) { const gg = K.group(g, -6.4, LV[3] + .06, -1.7); K.pallet(gg, 0, 0, 0); if (bad) { K.cbox(gg, .6, .45, .5, -.3, .13, -.1); K.cbox(gg, .6, .45, .5, .35, .13, .25, .1); K.cbox(gg, .5, .4, .5, -.1, .58, .35, .5); K.cbox(gg, .55, .4, .45, .2, .98, .55, .3); K.cbox(gg, .5, .35, .4, -.35, .58, -.45, .2); } else { K.add(gg, B(1.15, 1.0, .95), boxMat, 0, .63, 0); K.add(gg, B(1.18, 1.02, .98), wrap, 0, .63, 0); } } },
    { id: 'w4', p: [-.2, 2.6, -6.6], r: .8, view: [1.5, 3, -2.5], t: 'სტელაჟზე დასაშვები დატვირთვის დაფა არ არის', w: 'როცა არავინ იცის, რამდენს უძლებს თარო, მას ადვილად გადატვირთავენ.', f: 'ყველა სტელაჟზე თვალსაჩინო დაფა: მაქსიმალური დატვირთვა თაროზე და სექციაზე, მწარმოებლის მონაცემებით.',
      build(K, g, bad) { if (!bad) { const t = K.canvasTex(192, 160, (x, w, h) => { x.fillStyle = '#EBA800'; x.fillRect(0, 0, w, h); x.fillStyle = '#0E0E0E'; x.font = `800 22px ${FONT_KA}`; x.textAlign = 'center'; x.fillText('მაქს. დატვირთვა', w / 2, 34); x.font = '900 40px Archivo'; x.fillText('1000 კგ', w / 2, 84); x.font = `700 18px ${FONT_KA}`; x.fillText('ერთ თაროზე', w / 2, 112); x.fillText('სექცია: 4000 კგ', w / 2, 140); }); K.plane(g, .55, .46, t, -.2, 2.6, -6.66); } } },
    { id: 'w5', p: [6.3, 1.6, 1.4], r: 1.2, view: [9, 3, 5], t: 'დამტვირთველი უყურადღებოდ დატოვებულია აწეული ჩანგლებით', w: 'აწეულ ჩანგლებს ადამიანი თავით ან ფეხით ეჯახება, ტვირთის ქვეშ ყოფნა კი სასიკვდილოა.', f: 'გაჩერებისას: ჩანგლები იატაკზე, ოდნავ დახრილი, ძრავა გამორთული, გასაღები ამოღებული, სადგომი მუხრუჭი ჩართული.',
      build(K, g, bad) { const f = forklift(g, 6.3, 1.0, .4, { forkY: bad ? 1.6 : .04 }); } },
    { id: 'w6', p: [-1.0, 1.4, -5.2], r: .9, view: [1.5, 2.6, -3.8], t: 'მძღოლი უსაფრთხოების ღვედის გარეშე', w: 'დამტვირთველის გადაყირავებისას ღვედის გარეშე მძღოლი გადმოვარდება და კაბინის ჩარჩოს ქვეშ მოყვება.', f: 'დამტვირთველის მართვისას ღვედი ყოველთვის შეკრული. მართვა მხოლოდ მომზადებულ და უფლებამოსილ პირს.',
      build(K, g, bad) { const f = forklift(g, -1.0, -5.0, Math.PI / 2, { forkY: .35 }); const d = K.person({ helmet: null, cap: '#2E333B', pose: 'sit', shirt: '#3E4A5C', skin: SKIN[2] }); d.position.set(-1.15, .5, -5.0); d.rotation.y = Math.PI / 2; g.add(d); if (!bad) { K.add(g, B(.04, .55, .02), '#FF6A00', -1.0, 1.45, -5.0, { r: [0, Math.PI / 2, .6] }); K.add(g, B(.04, .5, .02), '#FF6A00', -1.0, 1.02, -5.0, { r: [Math.PI / 2, 0, 0] }); } } },
    { id: 'w7', p: [-6, 1, -5], r: 1.1, view: [-4, 2.5, -1.2], t: 'ქვეითი დამტვირთველის სამუშაო გასასვლელშია, ტელეფონში', w: 'დამტვირთველის მძღოლს ტვირთის გამო ხილვადობა შეზღუდული აქვს. ქვეითი და ტექნიკა ერთ ზოლზე არ უნდა იყოს.', f: 'ქვეითებისთვის მონიშნული ზოლი, სტელაჟებს შორის შესვლა მხოლოდ ტექნიკის გაჩერების შემდეგ. სიარულისას ტელეფონი არა.',
      build(K, g, bad) { const p = K.person({ helmet: null, cap: '#2E333B', pose: bad ? 'phone' : 'walk', shirt: '#7A4B3A', skin: SKIN[3] }); if (bad) { p.position.set(-6, 0, -5); p.rotation.y = 1.2; } else { p.position.set(1, 0, 8.6); p.rotation.y = -Math.PI / 2; } g.add(p); } },
    { id: 'w8', p: [-11.4, 1, 3], r: 1.3, view: [-8, 2.8, 5.5], pts: [[-11.2, .6, 2.6], [-11.1, .6, 3.7]], zr: .9, t: 'საევაკუაციო გასასვლელი პალეტებითაა ჩახერგილი', w: 'ხანძრისას ყოველი წამი მნიშვნელოვანია. ჩახერგილი გასასვლელი ადამიანებს გზას უკეტავს.', f: 'საევაკუაციო გზები და გასასვლელები ყოველთვის თავისუფალი, მონიშნული და განათებული.',
      build(K, g, bad) { if (bad) { const a = load(g, -11.2, 0, 2.6, .3, 'wrap'); const b = load(g, -11.1, 0, 3.7, -.2, 'box'); } } },
    { id: 'w9', p: [-11.9, 1.0, 5], r: .8, view: [-9, 2, 6.5], t: 'ცეცხლმაქრი ადგილზე არ არის, მხოლოდ ნიშანი და ცარიელი საკიდი', w: 'ხანძრის დაწყებისას ცეცხლმაქრის ძებნაში დაკარგული დრო მას ქრობადიდან უმართავად აქცევს.', f: 'ცეცხლმაქრი ნიშნის ქვეშ, ხელმისაწვდომ ადგილას, შემოწმების ბარათით. ამოღებული ცეცხლმაქრი მაშინვე ჩაანაცვლეთ.',
      build(K, g, bad) { K.add(g, B(.06, .12, .2), '#333', -11.97, 1.35, 5); if (!bad) K.extinguisher(g, -11.85, .65, 5, Math.PI / 2); } },
    { id: 'w10', p: [6, 1, -7.9], r: 1.6, view: [6, 3, -3], pts: [[4.8, 1, -7.9], [7.2, 1, -7.9]], zr: 1, t: 'დოკის კარი ღიაა, მანქანა არ დგას, ბარიერი არ არის', w: 'დოკის კიდიდან 1.2 მ სიმაღლიდან ვარდნა: ადამიანი ან დამტვირთველი პირდაპირ ქვემოთ გადავარდება.', f: 'მანქანის არყოფნისას დოკის კარი დაკეტილი ან ბარიერით გადაღობილი. დატვირთვა მხოლოდ დამაგრებული მანქანის დროს.',
      build(K, g, bad) { if (bad) { K.add(g, B(3, .3, .08), '#9EA4A8', 6, 3.85, -8.0); K.add(g, B(3, .02, 4), '#7E7A72', 6, -1.2, -10.2); K.add(g, B(3, 1.2, .05), '#6E6A62', 6, -.6, -8.15); K.add(g, B(6, 2, .05), '#D8D2C4', 6, 0, -12.2); } else { const t = K.canvasTex(128, 128, (x, w, h) => { x.fillStyle = '#9EA4A8'; x.fillRect(0, 0, w, h); x.fillStyle = '#8A9094'; for (let y = 0; y < h; y += 10) x.fillRect(0, y, w, 3); }); K.add(g, B(3, 3.8, .08), K.texMat(t), 6, 1.95, -8.0); for (let i = 0; i < 6; i++) K.add(g, B(.5, .12, .03), i % 2 ? '#111' : '#EBA800', 4.75 + i * .5, 1.0, -7.75); } } },
    { id: 'w11', p: [10.2, 1.2, -7.6], r: 1.0, view: [9, 2.6, -4], t: 'აკუმულატორების დამუხტვის ზონაში თვალის სარეცხი არ არის', w: 'დამუხტვისას აკუმულატორის მჟავა შეიძლება შეეშხეფოს თვალს. პირველი 10-15 წამი გადამწყვეტია.', f: 'დამუხტვის ზონაში თვალის სარეცხი სადგური, დამცავი სათვალე და ხელთათმანები, ვენტილაცია და მოწევის აკრძალვა.',
      build(K, g, bad) { if (!bad) { K.add(g, B(.5, .7, .25), '#1E8B4C', 10.2, 1.4, -7.85); K.add(g, B(.3, .1, .2), '#FBFAF7', 10.2, 1.35, -7.7); const t = K.canvasTex(128, 64, (x, w, h) => { x.fillStyle = '#1E8B4C'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.font = `800 16px ${FONT_KA}`; x.textAlign = 'center'; x.fillText('თვალის', w / 2, 26); x.fillText('სარეცხი', w / 2, 48); }); K.plane(g, .5, .25, t, 10.2, 1.95, -7.97); } } },
    { id: 'w12', p: [-3.5, 5.6, -7.2], r: 1.2, view: [-2.5, 6.5, -3], t: 'ქიმიური სითხის ბოჭკები ზედა თაროზე, დაღვრის ტაფის გარეშე', w: 'მძიმე და სახიფათო ტვირთი სიმაღლეზე: ჩამოვარდნის ან გაჟონვის შემთხვევაში სითხე ქვემოთ მყოფებს დაესხმება.', f: 'მძიმე ტვირთი და ქიმიკატები ქვედა იარუსზე, დაღვრის შემკრებ ტაფაზე, ეტიკეტითა და უსაფრთხოების ფურცლით.',
      build(K, g, bad) { if (bad) load(g, -4.3, LV[3] + .06, -7.2, 0, 'drum'); else { load(g, -4.3, LV[3] + .06, -7.2, 0, 'box'); const sp = K.group(g, 4.2, 0, 6.2); K.add(sp, B(1.4, .25, 1.2), '#EBA800', 0, .13, 0); load(sp, 0, .25, 0, 0, 'drum'); } } },
    { id: 'w13', p: [-9.2, 2.2, -4.9], r: 1.0, view: [-7, 3.2, -3.8], t: 'დასაქმებული კიბის ბოლო საფეხურზე დგას და სტელაჟს სწვდება', w: 'კიბის თავზე დგომისას წონასწორობის შენარჩუნება შეუძლებელია, ვარდნა კი თაროებზე ან იატაკზე ხდება.', f: 'გამოიყენეთ მოაჯირიანი პლატფორმიანი კიბე. ზემო ორ საფეხურზე არ დადგეთ, მძიმე ტვირთი კი ტექნიკით ჩამოიღეთ.',
      build(K, g, bad) { const lg = K.group(g, -9.2, 0, -5.0, Math.PI / 2); const h = 1.6; for (const dx of [-.25, .25]) { K.add(lg, B(.05, h + .1, .05), '#9B9B96', dx, h / 2, -.3, { r: [-.18, 0, 0] }); K.add(lg, B(.05, h + .1, .05), '#9B9B96', dx, h / 2, .3, { r: [.18, 0, 0] }); } for (let y = .4; y < h; y += .4) K.add(lg, B(.5, .04, .2), '#9B9B96', 0, y, -.3 + y * .18); K.add(lg, B(.55, .06, .3), '#9B9B96', 0, h, 0); if (!bad) { K.rod(lg, [-.25, h, .1], [-.25, h + .9, .1], .02, '#9B9B96'); K.rod(lg, [.25, h, .1], [.25, h + .9, .1], .02, '#9B9B96'); K.rod(lg, [-.25, h + .9, .1], [.25, h + .9, .1], .02, '#9B9B96'); } const p = K.person({ helmet: null, cap: '#2E333B', pose: 'reach', shirt: '#56616E' }); p.position.set(-9.2, bad ? h + .03 : 1.2, -5.0); p.rotation.y = Math.PI; g.add(p); if (!bad) { p.position.y = h - .4; } } },
    { id: 'w14', p: [3.0, 3.2, -4.6], r: .9, view: [6, 3.8, -2], t: 'ბრმა კუთხეში სფერული სარკე არ არის', w: 'სტელაჟის კუთხიდან გამოსული დამტვირთველი და ქვეითი ერთმანეთს ვერ ხედავენ.', f: 'ბრმა კუთხეებში დაამონტაჟეთ სფერული სარკეები, დაადგინეთ სიჩქარის ლიმიტი და ხმოვანი სიგნალი.',
      build(K, g, bad) { K.add(g, B(.08, 3.4, .08), '#3A3A38', 3.0, 1.7, -4.6); if (!bad) { const m = K.add(g, new THREE.SphereGeometry(.42, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2.6), mat('#E6EEF2', { roughness: .05, metalness: .9 }), 3.0, 3.4, -4.45, { r: [Math.PI / 2, 0, 0] }); K.add(g, new THREE.TorusGeometry(.38, .04, 8, 24), '#E26A2C', 3.0, 3.4, -4.45); } } }
  ]
};
