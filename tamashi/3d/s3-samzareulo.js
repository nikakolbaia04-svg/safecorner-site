// 03 რესტორნის სამზარეულო (3D)
import { THREE, mat, add, B, C, S, rod, line, group, canvasTex, texMat, plane, logoCtx, sign, safetyBoard, person, SKIN, extinguisher, cbox, boxMat, FONT_KA } from './kit.js';

const steel = mat('#C3C7CA', { roughness: .3, metalness: .75 }), dark = mat('#2A2B2D', { roughness: .5, metalness: .4 });
const cookO = (o) => Object.assign({ helmet: null, vest: false, chef: true, chefCoat: true, pants: '#24262A', apron: '#2B2B2B', boots: '#111' }, o);
function pot(g, x, y, z, r, h, handle) { const p = group(g, x, y, z); add(p, C(r, r * .92, h, 20), steel, 0, h / 2, 0); add(p, C(r * .96, r * .96, .01, 20), '#8A6A4A', 0, h - .02, 0); if (handle) { add(p, B(.32, .03, .05), dark, r + .15, h * .7, 0); } return p; }

export default {
  id: 'samzareulo', n: '03', title: 'რესტორნის სამზარეულო', place: 'ქართული რესტორანი',
  env: { bg: '#E9E5DC', sunPos: [10, 18, 14], hemi: 1.5, sun: 1.5, shadow: 14 },
  home: { pos: [10.5, 8.5, 10.5], tgt: [-.8, 1.1, -1.4] },
  controls: { minDist: 3, maxDist: 24, minAz: -.2, maxAz: 1.6, maxPolar: Math.PI * .46 },
  iso: [['W', 'hot'], ['M', 'wash'], ['E', 'exit'], ['F', 'ext'], ['W', 'slip'], ['M', 'gloves'], ['P', 'smoke'], ['W', 'elec'], ['W', 'flame'], ['M', 'boots']],
  async build(K, W) {
    const fl = canvasTex(512, 512, (x, w, h) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.fillStyle = (i + j) % 2 ? '#B8AE9C' : '#D8D0C0'; x.fillRect(i * 64, j * 64, 64, 64); } }, [4, 3]);
    const f = add(W, new THREE.PlaneGeometry(16, 12), texMat(fl, { roughness: .55 }), 0, 0, 0, { r: [-Math.PI / 2, 0, 0] }); f.castShadow = false;
    add(W, B(16, .3, 12), '#8E8B84', 0, -.16, 0);
    const tile = canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#F1EFEA'; x.fillRect(0, 0, w, h); x.strokeStyle = '#D9D5CC'; x.lineWidth = 3; for (let i = 0; i <= w; i += 32) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); x.beginPath(); x.moveTo(0, i); x.lineTo(w, i); x.stroke(); } }, [8, 2]);
    add(W, B(16, 4.4, .2), texMat(tile), 0, 2.2, -6.1); add(W, B(.2, 4.4, 12.2), texMat(tile.clone()), -8.1, 2.2, 0);
    // ---- cooking line along back wall
    // prep counter + sink (x -7.5..-3.6)
    add(W, B(3.9, .9, .8), steel, -5.55, .45, -5.5); add(W, B(3.95, .05, .85), steel, -5.55, .92, -5.5);
    add(W, B(.9, .2, .55), '#9EA3A6', -6.3, .85, -5.5); add(W, B(.8, .02, .45), mat('#8FB2C4', { roughness: .1, metalness: .2, transparent: true, opacity: .8 }), -6.3, .87, -5.5); rod(W, [-6.3, .94, -5.85], [-6.3, 1.35, -5.85], .02, steel); rod(W, [-6.3, 1.35, -5.85], [-6.3, 1.3, -5.55], .02, steel);
    sign(W, 'M', 'wash', -6.3, 1.9, -5.99, .55, 0, 'ხელები\nდაიბანეთ');
    // range x -3.4..0.6
    add(W, B(4, .85, .9), steel, -1.4, .43, -5.45); add(W, B(4.05, .06, .95), dark, -1.4, .88, -5.45);
    for (let i = 0; i < 6; i++) { const x = -2.9 + (i % 3) * 1.0, z = i < 3 ? -5.7 : -5.2; add(W, C(.16, .16, .03, 16), '#1A1A1A', x, .92, z); }
    add(W, B(3.6, .5, .04), '#1A1A1A', -1.4, .45, -4.99);
    for (let i = 0; i < 5; i++) add(W, C(.04, .04, .05, 10), '#111', -2.8 + i * .7, .7, -4.98, { r: [Math.PI / 2, 0, 0] });
    const flames = []; for (const [x, z] of [[-2.9, -5.2], [-1.9, -5.7], [-.9, -5.2]]) { const fl2 = add(W, new THREE.ConeGeometry(.12, .1, 12, 1, true), new THREE.MeshBasicMaterial({ color: '#5CA8FF', transparent: true, opacity: .75 }), x, .97, z); flames.push(fl2); }
    this.flames = flames;
    pot(W, -1.9, .94, -5.7, .22, .35); pot(W, -.9, .94, -5.2, .18, .2);
    sign(W, 'W', 'hot', -1.4, .5, -4.97, .28);
    // fryer x 1.0..1.9
    add(W, B(.9, .95, .85), steel, 1.45, .48, -5.45); add(W, B(.7, .05, .5), mat('#C99A2E', { roughness: .2 }), 1.45, .93, -5.5); add(W, B(.25, .3, .2), steel, 1.25, 1.05, -5.6); add(W, B(.25, .3, .2), steel, 1.65, 1.05, -5.6);
    // oven x 2.2..3.4
    add(W, B(1.2, 1.4, .9), steel, 2.8, .7, -5.45); add(W, B(.9, .6, .02), '#1B1B1B', 2.8, .85, -4.99); add(W, B(.7, .04, .04), steel, 2.8, 1.25, -4.96);
    sign(W, 'W', 'hot', 2.8, 1.6, -4.99, .3);
    // hood
    add(W, B(4.6, .7, 1.2), steel, -.8, 3.05, -5.45); add(W, B(4.4, .06, 1.0), '#8E9396', -.8, 2.69, -5.4);
    add(W, B(.8, 1.2, .5), steel, -.8, 4.0, -5.7);
    const hoodT = canvasTex(512, 96, (x, w, h) => { x.fillStyle = '#B9BDC0'; x.fillRect(0, 0, w, h); x.fillStyle = '#5F6366'; x.font = '800 54px Archivo'; x.textAlign = 'center'; x.fillText('SAFE CORNER', w / 2, 66); });
    plane(W, 1.9, .34, hoodT, -.8, 3.05, -4.84);
    // right: fridge + side counter with slicer area (x 4..7.6)
    add(W, B(1.4, 2.2, .9), mat('#D9DCDE', { roughness: .3, metalness: .5 }), 6.9, 1.1, -5.45); add(W, B(.04, 1.6, .04), dark, 6.4, 1.2, -4.98); add(W, B(.04, 1.6, .04), dark, 7.4, 1.2, -4.98);
    add(W, B(2.2, .9, .8), steel, 4.9, .45, -5.5); add(W, B(2.25, .05, .85), steel, 4.9, .92, -5.5);
    // side counter along x=6.6 (z -3.5..0.5)
    add(W, B(.8, .9, 4), steel, 7.2, .45, -1.6); add(W, B(.85, .05, 4.05), steel, 7.2, .92, -1.6);
    // shelves on back wall
    add(W, B(3.6, .04, .35), steel, 5.3, 2.0, -5.85); add(W, B(3.6, .04, .35), steel, 5.3, 2.6, -5.85);
    for (let i = 0; i < 6; i++) pot(W, 3.8 + i * .55, 2.02, -5.85, .16, .18 + (i % 2) * .08);
    // order rail + tickets
    add(W, B(3, .04, .06), steel, -5.5, 2.2, -5.95);
    const tick = (t1, t2) => canvasTex(96, 128, (x, w, h) => { x.fillStyle = '#FFFEF8'; x.fillRect(0, 0, w, h); x.fillStyle = '#333'; x.font = `700 14px ${FONT_KA}`; x.fillText(t1, 8, 24); x.font = `800 17px ${FONT_KA}`; x.fillText(t2, 8, 60); x.fillStyle = '#BBB'; x.fillRect(8, 78, 60, 5); x.fillRect(8, 92, 40, 5); });
    [['მაგიდა 4', 'ხინკალი'], ['მაგიდა 7', 'ხაჭაპური'], ['მაგიდა 2', 'მწვადი'], ['მაგიდა 9', 'ფხალი']].forEach((t, i) => plane(W, .3, .4, tick(...t), -6.6 + i * .7, 2.0, -5.94));
    // churchkhela on left wall
    for (let i = 0; i < 6; i++) { const x = -8, z = -4.5 + i * .25; rod(W, [x + .05, 3.2, z], [x + .05, 3.25, z], .01, '#6B4A2A'); const c = add(W, CAPG(.04, .7), mat(i % 2 ? '#7A2E2E' : '#8E5A2E', { roughness: .7 }), x + .1, 2.8, z); }
    function CAPG(r, l) { return new THREE.CapsuleGeometry(r, l, 4, 8); }
    // branding board
    const brT = canvasTex(512, 256, (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.strokeStyle = '#0E0E0E'; x.lineWidth = 6; x.strokeRect(3, 3, w - 6, h - 6); logoCtx(x, 30, 40, 170); x.fillStyle = '#0E0E0E'; x.font = '800 50px Archivo'; x.fillText('SAFE CORNER', 220, 110); x.fillRect(220, 132, 260, 4); x.font = `800 40px ${FONT_KA}`; x.fillText('სამზარეულო', 220, 196); });
    plane(W, 2.0, 1.0, brT, 5.0, 3.4, -5.99);
    // centre island
    add(W, B(3.2, .06, 1.3), steel, -.3, .92, -.6); for (const [dx, dz] of [[-1.5, -.55], [1.5, -.55], [-1.5, .55], [1.5, .55]]) add(W, B(.06, .9, .06), steel, -.3 + dx, .45, -.6 + dz); add(W, B(3, .04, 1.1), steel, -.3, .25, -.6);
    add(W, B(.7, .04, .45), '#C9A26E', -1.2, .96, -.6); for (let i = 0; i < 3; i++) add(W, S(.07), '#C4372C', -1.4 + i * .15, 1.02, -.65);
    const tray = group(W, .5, .95, -.7); add(tray, B(.8, .03, .5), steel, 0, 0, 0); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const k = add(tray, S(.065, 12, 8), '#F2E6CE', -.3 + i * .2, .06, -.15 + j * .15); k.scale.set(1, .8, 1); add(tray, new THREE.ConeGeometry(.03, .05, 8), '#F2E6CE', -.3 + i * .2, .12, -.15 + j * .15); }
    for (const dx of [-.9, -.2]) { const kh = group(W, dx + .2, .95, .1); add(kh, B(.55, .02, .3), '#8C6A44', 0, 0, 0); const b = add(kh, S(.15, 16, 10), '#E7B868', 0, .05, 0); b.scale.set(1.8, .35, .9); add(kh, S(.06, 12, 8), '#F5C518', 0, .09, 0); }
    // cooks
    const c1 = person(cookO({ pose: 'work', skin: SKIN[0] })); c1.position.set(-1.6, 0, -4.4); c1.rotation.y = Math.PI; W.add(c1);
    const c2 = person(cookO({ pose: 'work', skin: SKIN[3], beard: true, hair: '#1E1A18' })); c2.position.set(-1.1, 0, .25); c2.rotation.y = Math.PI; W.add(c2);
    const c3 = person(cookO({ pose: 'work', skin: SKIN[2], apron: '#7A2E2E' })); c3.position.set(-5.4, 0, -4.6); c3.rotation.y = Math.PI; W.add(c3);
    // exit door left wall z 3.5
    add(W, B(.12, 2.3, 1.2), '#5E7180', -8.0, 1.15, 3.5); add(W, B(.14, .06, .9), '#C9CCCF', -7.93, 1.05, 3.5);
    const exT = canvasTex(256, 96, (x, w, h) => { x.fillStyle = '#0E8A4B'; x.fillRect(0, 0, w, h); const im = K.isoImg('E', 'exit'); if (im) x.drawImage(im, 4, 4, 88, 88); x.fillStyle = '#fff'; x.font = `800 26px ${FONT_KA}`; x.fillText('გასასვლელი', 98, 58); });
    plane(W, 1.1, .41, exT, -7.98, 2.6, 3.5, Math.PI / 2);
    // dry storage shelves on left wall (z -3..-0.6)
    for (const y of [.4, 1.1, 1.8, 2.5]) add(W, B(.5, .04, 2.4), steel, -7.75, y, -1.8);
    for (const z of [-3, -.6]) add(W, B(.04, 2.6, .04), steel, -7.52, 1.3, z);
    const sack = (y, z, c) => { const s = add(W, B(.36, .4, .3), c, -7.75, y + .22, z); };
    sack(.42, -2.7, '#E8E0CC'); sack(.42, -2.3, '#E8E0CC'); sack(.42, -1.9, '#D9C9A8'); add(W, C(.12, .12, .3, 12), '#C4372C', -7.75, 1.27, -2.2); add(W, C(.12, .12, .3, 12), '#E2B33C', -7.75, 1.27, -1.8); add(W, C(.1, .1, .28, 12), '#5B7F3A', -7.75, 1.96, -2.6);
    for (let i = 0; i < 4; i++) cbox(W, .35, .25, .3, -7.75, 2.52, -2.8 + i * .5);
    // safety board on left wall
    const sb = safetyBoard(W, -7.95, 1.2, Math.PI / 2, [['W', 'hot', 'ცხელი ზედაპირები', 'Hot surfaces'], ['W', 'slip', 'სრიალა იატაკი', 'Slippery floor'], ['M', 'wash', 'ხელები დაიბანეთ', 'Wash your hands'], ['M', 'gloves', 'დამცავი ხელთათმანი', 'Protective gloves'], ['M', 'boots', 'არასრიალა ფეხსაცმელი', 'Non-slip footwear'], ['P', 'smoke', 'მოწევა აკრძალულია', 'No smoking']], ['სამზარეულოს წესები', 'KITCHEN SAFETY']);
    sb.scale.setScalar(.62); sb.position.y = .3;
    // pass counter front right
    add(W, B(2.6, 1.0, .6), '#3A3A38', 4.6, .5, 3.6); add(W, B(2.7, .05, .7), '#C9B79A', 4.6, 1.02, 3.6);
    for (let i = 0; i < 3; i++) { add(W, C(.16, .14, .02, 20), '#FBFAF7', 3.8 + i * .7, 1.06, 3.6); }
    add(W, B(2.6, .04, .3), steel, 4.6, 1.7, 3.6); rod(W, [3.4, 1.05, 3.6], [3.4, 1.7, 3.6], .02, steel); rod(W, [5.8, 1.05, 3.6], [5.8, 1.7, 3.6], .02, steel);
    const wt = person({ helmet: null, vest: false, shirt: '#1E1E1E', pants: '#1E1E1E', skin: SKIN[1], hair: '#2A2320', pose: 'carry' }); wt.position.set(4.4, 0, 4.6); wt.rotation.y = .2; W.add(wt); add(wt, B(.5, .03, .4), steel, 0, 1.3, .45); add(wt, C(.13, .11, .03, 16), '#FBFAF7', -.1, 1.33, .45); add(wt, C(.13, .11, .03, 16), '#FBFAF7', .12, 1.33, .4);
    // bin, mop
    add(W, C(.25, .22, .7, 16), '#4A5258', 7.4, .35, 2); add(W, C(.26, .26, .04, 16), '#3A3F44', 7.4, .72, 2);
  },
  tick(t) { (this.flames || []).forEach((f, i) => { f.scale.y = .8 + Math.sin(t * 20 + i * 3) * .2 + Math.random() * .2; }); },
  items: [
    { id: 'k1', p: [-2.9, 1.1, -4.85], r: .7, view: [-2.2, 2.4, -2.6], t: 'ქვაბის სახელური გაზქურის კიდეს სცდება', w: 'გადმოშვერილ სახელურს გამვლელი ადვილად წამოედება: მდუღარე სითხე პირდაპირ სხეულზე გადმოიღვრება.', f: 'სახელურები ყოველთვის შიგნით, გაზქურის ზედაპირის ფარგლებში. ცხელი ჭურჭელი ერთ ადგილზე, გამვლელებისგან მოშორებით.',
      build(K, g, bad) { const p = pot(g, -2.9, .94, -5.2, .2, .26); K.add(g, B(.34, .03, .05), dark, -2.9, 1.12, bad ? -4.85 : -5.55, { r: [0, Math.PI / 2, 0] }); } },
    { id: 'k2', p: [3.75, .6, -5.2], r: .8, view: [4.5, 1.8, -3], t: 'თხევადი აირის ბალონი სამზარეულოში, ღუმელთან', w: 'ბალონი სითბოს წყაროსთან ახლოს: გაჟონვის ან გაცხელების შემთხვევაში აფეთქებისა და ხანძრის საფრთხე.', f: 'გაზის ბალონები შენობის გარეთ, ვენტილირებად და დაცულ კარადაში. სამზარეულოში მხოლოდ სტაციონარული მიწოდება.',
      build(K, g, bad) { if (bad) { K.add(g, C(.17, .17, .7, 16), mat('#D8432B', { roughness: .4 }), 3.75, .38, -5.2); K.add(g, S(.17), mat('#D8432B', { roughness: .4 }), 3.75, .73, -5.2); K.add(g, C(.04, .04, .1, 8), '#B08D3C', 3.75, .92, -5.2); K.line(g, [[3.75, .95, -5.2], [3.5, .9, -5.6], [3.4, .6, -5.75]], .015, '#222'); } } },
    { id: 'k3', p: [1.45, 1.75, -5.95], r: .7, view: [1.8, 2.2, -3.4], t: 'ფრიტურის მახლობლად სახანძრო საბანი არ არის', w: 'ანთებულ ზეთს წყალი ვერ ჩააქრობს, ხოლო საბნის გარეშე ცეცხლის სწრაფად დახშობა ვეღარ ხერხდება.', f: 'ფრიტურასთან სახანძრო საბანი (და F კლასის ცეცხლმაქრი) თვალსაჩინო ადგილას. ზეთის ხანძარზე წყალი არასოდეს.',
      build(K, g, bad) { if (!bad) { K.add(g, B(.42, .5, .1), '#C9271F', 1.45, 1.75, -5.95); const t = K.canvasTex(96, 112, (x, w, h) => { x.fillStyle = '#C9271F'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.font = `800 13px ${FONT_KA}`; x.textAlign = 'center'; x.fillText('სახანძრო', w / 2, 44); x.fillText('საბანი', w / 2, 62); x.fillRect(20, 80, 56, 14); }); K.plane(g, .4, .47, t, 1.45, 1.75, -5.89); } } },
    { id: 'k4', p: [-4.6, .05, -3.0], r: .7, view: [-3.4, 2, -1.2], t: 'იატაკის სადრენაჟო ღიობი ცხაურის გარეშე', w: 'ღია ღიობში ფეხი ჩავარდება: დაცემა, მოტეხილობა და ხელში არსებული ცხელი ან ბასრი ნივთით დაზიანება.', f: 'სადრენაჟო ღიობები ყოველთვის დაფარული მყარი ცხაურით, რომელიც იატაკის დონეზეა.',
      build(K, g, bad) { if (bad) { K.add(g, B(.45, .01, .45), '#1A1A1A', -4.6, .006, -3.0, { noShadow: 1 }); K.add(g, B(.47, .02, .47), '#555', -3.9, .01, -2.4, { r: [0, .5, 0] }); } else { K.add(g, B(.47, .015, .47), mat('#8A8E91', { metalness: .6, roughness: .4 }), -4.6, .008, -3.0); for (let i = 0; i < 5; i++) K.add(g, B(.02, .018, .44), '#333', -4.78 + i * .09, .012, -3.0); } } },
    { id: 'k5', p: [4.4, 1.05, -5.85], r: .7, view: [4.6, 1.9, -3.8], t: 'ერთმანეთში ჩართული დამაგრძელებლები, გადატვირთული როზეტი', w: 'ჯაჭვურად ჩართული გამანაწილებლები და მძლავრი ტექნიკა იწვევს გადახურებასა და ხანძარს, თან ტენიან გარემოში.', f: 'მძლავრი ტექნიკა პირდაპირ კედლის დამიწებულ როზეტში. დამაგრძელებლებს ერთმანეთში ნუ ჩართავთ.',
      build(K, g, bad) { K.add(g, B(.4, .3, .3), '#E7E4DE', 4.0, 1.1, -5.55); K.add(g, B(.25, .35, .25), '#C4372C', 4.6, 1.12, -5.55); K.add(g, B(.12, .1, .04), '#F4F2EE', 4.4, 1.4, -5.99); if (bad) { K.add(g, B(.4, .05, .1), '#F4F2EE', 4.35, .97, -5.8); K.add(g, B(.35, .05, .1), '#F4F2EE', 4.75, .97, -5.75, { r: [0, .4, 0] }); K.line(g, [[4.4, 1.38, -5.98], [4.3, 1.1, -5.9], [4.2, .97, -5.8]], .012, '#EEE'); K.line(g, [[4.55, .97, -5.8], [4.6, 1.0, -5.75], [4.7, .97, -5.75]], .012, '#EEE'); K.line(g, [[4.0, .97, -5.55], [4.2, .97, -5.75]], .012, '#222'); K.line(g, [[4.6, .97, -5.55], [4.8, .97, -5.72]], .012, '#222'); } else { K.add(g, B(.12, .1, .04), '#F4F2EE', 4.0, 1.4, -5.99); K.line(g, [[4.0, 1.0, -5.7], [4.0, 1.38, -5.97]], .012, '#222'); K.line(g, [[4.6, 1.0, -5.7], [4.4, 1.38, -5.97]], .012, '#222'); } } },
    { id: 'k6', p: [1.25, .98, -.05], r: .6, view: [2.6, 2, 1.4], t: 'დანა მაგიდის კიდეზე, პირით გარეთ', w: 'კიდიდან გადმოშვერილი დანა ადვილად ჩამოვარდება ფეხზე, ან გამვლელი ხელს მოიჭრის.', f: 'დანა მუშაობის შემდეგ მაშინვე დანების სადგამში ან მაგნიტურ სამაგრზე. კიდეზე და ნიჟარაში არასოდეს.',
      build(K, g, bad) { if (bad) { K.add(g, B(.08, .02, .3), dark, 1.2, .97, -.2); K.add(g, B(.06, .01, .32), mat('#D6DADC', { metalness: .9, roughness: .15 }), 1.2, .97, .1); } else { K.add(g, B(.12, .3, .2), '#5A4030', 1.3, 1.1, -1.0); K.add(g, B(.04, .1, .04), dark, 1.3, 1.29, -1.0); } } },
    { id: 'k7', p: [7.2, 1.15, -2.4], r: .8, view: [5.2, 2.1, -1.2], t: 'ხორცის საჭრელი დამცავი ფარის გარეშე, ჭრილობისგან დამცავი ხელთათმანი არ უკეთია', w: 'მბრუნავ დისკთან ხელის ერთი არასწორი მოძრაობა თითის მოკვეთით მთავრდება.', f: 'საჭრელი მხოლოდ დამცავი ფარითა და მიმწოდებლით. მუშაობა და წმენდა ჭრილობისგან დამცავი ხელთათმანით, გამორთულ და გამოერთებულ მოწყობილობაზე.',
      build(K, g, bad) { const sl = K.group(g, 7.2, .95, -2.4); K.add(sl, B(.5, .1, .55), '#D9DCDE', 0, .05, 0); K.add(sl, C(.18, .18, .02, 24), mat('#E6EAEC', { metalness: .9, roughness: .1 }), -.05, .28, 0, { r: [0, 0, Math.PI / 2] }); K.add(sl, B(.12, .35, .2), '#D9DCDE', .12, .25, 0); if (!bad) K.add(sl, new THREE.CylinderGeometry(.2, .2, .05, 24, 1, true, 0, Math.PI * 1.2), mat('#BFC4C7', { metalness: .6, side: THREE.DoubleSide }), -.08, .28, 0, { r: [0, 0, Math.PI / 2] }); const p = K.person(cookO({ pose: 'work', skin: SKIN[1], gloves: bad ? null : '#9AA3AA' })); p.position.set(6.4, 0, -2.4); p.rotation.y = Math.PI / 2; g.add(p); } },
    { id: 'k8', p: [-3.75, .4, -5.2], r: .7, view: [-3.2, 1.8, -3.4], t: 'მუყაოს ყუთები გაზქურასთან, ღია ცეცხლის გვერდით', w: 'აალებადი შესაფუთი მასალა სითბოს წყაროსთან: ცეცხლი ყუთებზე გადავა და სწრაფად გავრცელდება.', f: 'მუყაო და შესაფუთი მასალა ცალკე საწყობში, სითბოს წყაროებიდან მოშორებით. გამოცლილი ყუთები მაშინვე გაიტანეთ.',
      build(K, g, bad) { if (bad) { K.cbox(g, .45, .35, .4, -3.75, 0, -5.35); K.cbox(g, .4, .3, .35, -3.72, .35, -5.3, .3); K.cbox(g, .35, .25, .3, -3.78, .65, -5.35, -.2); } } },
    { id: 'k9', p: [-7.6, 1, 3.5], r: 1.1, view: [-5, 2.4, 5.5], t: 'საევაკუაციო კარი ყუთებითა და ტარით ჩახერგილი', w: 'ხანძრის ან გაზის გაჟონვისას თანამშრომლებს გასასვლელი ჩაკეტილი დახვდებათ.', f: 'საევაკუაციო კარი ყოველთვის თავისუფალი და შიგნიდან უგასაღებოდ გასაღები. მიწოდება სხვა შესასვლელიდან.',
      build(K, g, bad) { if (bad) { for (let i = 0; i < 3; i++) K.add(g, B(.6, .3, .4), i % 2 ? '#2E6FA8' : '#3F8E5A', -7.5, .15 + i * .3, 3.3 + (i % 2) * .1); K.cbox(g, .5, .5, .5, -7.4, 0, 3.9, .3); K.cbox(g, .45, .4, .45, -7.45, .5, 3.85); } } },
    { id: 'k10', p: [-7.75, 1.95, -1.4], r: .8, view: [-5.6, 2.4, -1.4], t: 'სარეცხი საშუალებები საკვები პროდუქტების თაროზე', w: 'ქიმიკატი შეიძლება საკვებში მოხვდეს, ან შეცდომით გამოიყენონ. სუნთქვის და კანის დაზიანების საფრთხე.', f: 'ქიმიკატები ცალკე, ქვედა, მონიშნულ კარადაში, ორიგინალ შეფუთვაში და უსაფრთხოების ფურცლით. საკვებიდან მოშორებით.',
      build(K, g, bad) { const cols = ['#2F6DB5', '#1E8B4C', '#E26A2C']; if (bad) cols.forEach((c, i) => { K.add(g, C(.07, .08, .32, 12), c, -7.75, 1.98, -1.6 + i * .2); K.add(g, C(.03, .03, .06, 8), '#FBFAF7', -7.75, 2.17, -1.6 + i * .2); }); else { K.add(g, B(.55, .6, .6), '#8E9498', 5.6, .3, -4.85); const t = K.canvasTex(128, 48, (x, w, h) => { x.fillStyle = '#EBA800'; x.fillRect(0, 0, w, h); x.fillStyle = '#0E0E0E'; x.font = `800 18px ${FONT_KA}`; x.textAlign = 'center'; x.fillText('ქიმიკატები', w / 2, 30); }); K.plane(g, .4, .15, t, 5.6, .5, -4.54); } } },
    { id: 'k11', p: [-7.1, 1.3, -.2], r: .9, view: [-4.8, 2.4, .5], t: 'დასაქმებული ყუთების წყობაზე დგას თაროს მისაწვდენად', w: 'არამდგრადი საყრდენიდან ვარდნა, თან ხელში მძიმე ტომარით.', f: 'სიმაღლეზე მისაწვდომად მხოლოდ მყარი საფეხურიანი სკამი ან კიბე. მძიმე პროდუქტი ქვედა თაროებზე.',
      build(K, g, bad) { const p = K.person(cookO({ pose: 'reach', skin: SKIN[2], apron: '#5A4030' })); if (bad) { K.add(g, B(.5, .3, .4), '#3F8E5A', -7.1, .15, -.2); K.add(g, B(.45, .3, .38), '#2E6FA8', -7.12, .45, -.18, { r: [0, .2, 0] }); p.position.set(-7.1, .6, -.2); } else { K.add(g, B(.5, .3, .4), '#9B9B96', -7.1, .3, -.2); K.add(g, B(.5, .15, .25), '#9B9B96', -6.9, .08, -.2); p.position.set(-7.1, .45, -.2); } p.rotation.y = -Math.PI / 2; g.add(p); } },
    { id: 'k12', p: [2.8, 1.3, -2.6], r: .8, view: [4.2, 2.3, -.8], t: 'ცხელი ჭურჭელი შიშველი ხელებით, ჩვრით', w: 'ჩვარი სითბოს ვერ აკავებს: დამწვრობის შიშით ჭურჭელს ხელიდან უშვებენ და მდუღარე იღვრება.', f: 'ცხელი ჭურჭლისთვის სითბოგამძლე ხელთათმანები. გადატანისას დაიძახეთ „ცხელია“ და გზა წინასწარ გაათავისუფლეთ.',
      build(K, g, bad) { const p = K.person(cookO({ pose: 'carry', skin: SKIN[0], gloves: bad ? null : '#3F3A36' })); p.position.set(2.8, 0, -2.2); p.rotation.y = Math.PI; g.add(p); K.add(g, B(.6, .05, .4), steel, 2.8, 1.25, -2.75); K.add(g, B(.5, .08, .3), '#8C4A2A', 2.8, 1.3, -2.75); if (bad) { K.add(g, B(.2, .02, .25), '#E8E4DA', 2.5, 1.27, -2.7); K.add(g, B(.2, .02, .25), '#E8E4DA', 3.1, 1.27, -2.7); } } },
    { id: 'k13', p: [3.7, 1.0, -5.98], r: .7, view: [3.6, 1.8, -3.4], t: 'ცეცხლმაქრის ნიშანი არის, ცეცხლმაქრი კი არა', w: 'ხანძრის დროს ცეცხლმაქრის ძებნა ძვირფას წამებს კარგავს.', f: 'ცეცხლმაქრი (სამზარეულოში F კლასის) ნიშნის ქვეშ, ხელმისაწვდომად. წელიწადში ერთხელ მაინც შემოწმება.',
      build(K, g, bad) { K.sign(g, 'F', 'ext', 3.7, 1.75, -5.99, .35); K.add(g, B(.15, .08, .06), '#333', 3.7, 1.3, -5.97); if (!bad) K.extinguisher(g, 3.7, .6, -5.88); } },
    { id: 'k14', p: [-.8, 2.75, -5.0], r: 1.1, view: [.4, 2.2, -2.2], pts: [[-2, 2.7, -5.05], [.4, 2.7, -5.05]], zr: .8, t: 'გამწოვის ფილტრები ცხიმითაა დაფარული, ცხიმი წვეთავს', w: 'ცხიმის ფენა გამწოვში ძალიან აალებადია: გაზქურის ალი ადვილად გადადის სავენტილაციო არხში.', f: 'გამწოვის ფილტრები გრაფიკით, რეგულარულად გაწმინდეთ, არხები კი პერიოდულად სპეციალისტმა შეამოწმოს.',
      build(K, g, bad) { const c = bad ? '#5A4426' : '#AEB3B6'; for (let i = 0; i < 4; i++) { const f = K.add(g, B(.55, .4, .03), mat(c, { roughness: bad ? .9 : .35, metalness: bad ? .1 : .7 }), -2.0 + i * .8, 2.68, -5.05, { r: [-.9, 0, 0] }); } if (bad) for (let i = 0; i < 6; i++) { const d = K.add(g, S(.03, 8, 6), '#4A3618', -2.1 + i * .5, 2.48 - (i % 3) * .05, -4.9); d.scale.y = 1.8; } } }
  ]
};
