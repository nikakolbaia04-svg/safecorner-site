// 01 სამშენებლო მოედანი (3D)
import { THREE, mat, add, B, C, S, rod, line, group, canvasTex, texMat, plane, logoCtx, sign, safetyBoard, bannerTex, noiseTex, person, SKIN, pallet, extinguisher, cbox, FONT_KA } from './kit.js';

const brickTex = canvasTex(256, 128, (x, w, h) => { x.fillStyle = '#B9673F'; x.fillRect(0, 0, w, h); x.strokeStyle = '#93502F'; x.lineWidth = 3; for (let r = 0; r < 8; r++) { x.beginPath(); x.moveTo(0, r * 16); x.lineTo(w, r * 16); x.stroke(); for (let k = 0; k < 5; k++) { const bx = (k * 64 + (r % 2) * 32) % w; x.beginPath(); x.moveTo(bx, r * 16); x.lineTo(bx, r * 16 + 16); x.stroke(); } } }, [2, 1.5]);
const brickM = texMat(brickTex, { roughness: .95 });
const tube = mat('#9A968F', { roughness: .45, metalness: .55 });
const plank = mat('#B8874E', { roughness: .9 });
const yel = mat('#E3A000', { roughness: .6 });
const SX = [-9.6, -6.85, -4.1, -1.35, 1.4], ZI = 2.5, ZO = 3.7, LIFTS = [2, 4, 6, 8];
const scaffMid = (x, y) => (x[0] + x[x.length - 1]) / 2;

function tagTex(ok) {
  return canvasTex(160, 240, (x, w, h) => {
    x.fillStyle = ok ? '#1E8B4C' : '#C8321F'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.fillRect(10, 10, w - 20, 70);
    x.fillStyle = ok ? '#1E8B4C' : '#C8321F'; x.font = `900 30px Archivo`; x.textAlign = 'center'; x.fillText(ok ? 'SAFE' : 'DANGER', w / 2, 58);
    x.fillStyle = '#fff'; x.font = `800 22px ${FONT_KA}`; (ok ? ['ხარაჩო', 'შემოწმებულია', 'გამოიყენეთ'] : ['ხარაჩო', 'არ გამოიყენოთ', 'შეუმოწმებელია']).forEach((s, i) => x.fillText(s, w / 2, 120 + i * 32));
    x.beginPath(); x.arc(w / 2, 220, 8, 0, 7); x.fillStyle = '#0006'; x.fill();
  });
}

export default {
  id: 'mshenebloba', n: '01', title: 'სამშენებლო მოედანი', place: 'თბილისი',
  env: { bg: '#EFEAE0', fog: [90, 190], sunPos: [24, 36, 18], shadow: 34, envI: .25 },
  home: { pos: [14.5, 10, 18.5], tgt: [-1.5, 3.2, 3] },
  controls: { minDist: 4, maxDist: 70 },
  iso: [['W', 'load'], ['P', 'nostand'], ['M', 'helmet'], ['M', 'goggles'], ['M', 'boots'], ['M', 'vest'], ['P', 'smoke'], ['P', 'walk'], ['W', 'elec'], ['W', 'excl'], ['F', 'ext'], ['M', 'harness'], ['W', 'flame']],
  async build(K, W) {
    const SC = this;
    // ---- ground with trench hole (x -3..2, z 8.4..10.4)
    const gTex = noiseTex('#D3CAB7', '#C5BBA6', '#DCD4C2', 5000, [1, 1]);
    const gm = (w, d) => { const t = gTex.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(w / 12, d / 12); return texMat(t, { roughness: 1 }); };
    const gp = (x0, x1, z0, z1) => { const m = add(W, new THREE.PlaneGeometry(x1 - x0, z1 - z0), gm(x1 - x0, z1 - z0), (x0 + x1) / 2, 0, (z0 + z1) / 2, { r: [-Math.PI / 2, 0, 0] }); m.castShadow = false; };
    gp(-90, 90, -90, 8.4); gp(-90, 90, 10.4, 90); gp(-90, -3, 8.4, 10.4); gp(2, 90, 8.4, 10.4);
    const earth = mat('#8E6E4E', { roughness: 1 });
    add(W, B(5, .02, 2), '#6E553C', -.5, -1.8, 9.4); add(W, B(5, 1.8, .02), earth, -.5, -.9, 8.41); add(W, B(5, 1.8, .02), earth, -.5, -.9, 10.39); add(W, B(.02, 1.8, 2), earth, -2.99, -.9, 9.4); add(W, B(.02, 1.8, 2), earth, 1.99, -.9, 9.4);
    // site paths
    add(W, B(30, .01, 2.2), '#C9BFA9', 3, .005, 6, { noShadow: 1 }).receiveShadow = true;
    // ---- Tbilisi backdrop
    const skyTex = canvasTex(2048, 512, (x, w, h) => {
      x.fillStyle = '#E2DBCD'; x.beginPath(); x.moveTo(0, 330); x.bezierCurveTo(300, 240, 520, 200, 800, 190); x.bezierCurveTo(1000, 180, 1100, 120, 1300, 110); x.bezierCurveTo(1500, 100, 1700, 220, 2048, 250); x.lineTo(2048, 512); x.lineTo(0, 512); x.fill();
      x.strokeStyle = '#BDB39F'; x.lineWidth = 5; x.beginPath(); x.moveTo(1270, 112); x.lineTo(1300, 30); x.lineTo(1330, 112); x.stroke(); x.fillStyle = '#BDB39F'; x.fillRect(1288, 20, 24, 18); x.fillRect(1298, 0, 4, 24);
      x.fillStyle = '#D0C6B2'; x.fillRect(360, 250, 240, 140); x.fillRect(400, 190, 160, 64); x.fillRect(440, 140, 80, 54); x.beginPath(); x.arc(480, 142, 42, Math.PI, 0); x.fill(); x.fillRect(476, 60, 8, 44); x.fillRect(466, 72, 28, 6);
      x.fillStyle = '#CEC4AF'; x.fillRect(1600, 190, 220, 24); for (let i = 0; i < 14; i++) x.fillRect(1604 + i * 16, 178, 9, 12); x.fillRect(1640, 150, 30, 44); x.fillRect(1760, 140, 34, 54);
    });
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(300, 75), new THREE.MeshBasicMaterial({ map: skyTex, transparent: true, fog: false, opacity: .8 })); sky.position.set(0, 4, -110); W.add(sky);
    // ---- building frame x -10..2, z -6..2
    const conc = mat('#C9C2B4', { roughness: .95 }), slab = mat('#B8B1A3', { roughness: .95 });
    for (const y of [3, 6, 9]) add(W, B(12.4, .3, 8.4), slab, -4, y, -2);
    add(W, B(12.4, .2, 8.4), slab, -4, .1, -2);
    for (const x of [-10, -6, -2, 2]) for (const z of [-6, -2, 2]) add(W, B(.4, 9, .4), conc, x, 4.5, z);
    add(W, B(3.6, 2.8, .25), brickM, -8, 1.65, -5.9); add(W, B(3.6, 2.8, .25), brickM, 0, 4.65, -5.9); add(W, B(.25, 2.8, 3.6), brickM, -9.9, 1.65, -4); add(W, B(3.6, 2.8, .25), brickM, -4, 1.65, -5.9);
    add(W, B(3.6, 1.4, .25), brickM, -8, 3.85, -5.9);
    for (let x = -9.8; x <= 1.8; x += .6) add(W, C(.022, .022, .8, 6), '#7C4A33', x, 9.55, 1.95);
    for (let z = -5.8; z <= 1.8; z += .6) add(W, C(.022, .022, .8, 6), '#7C4A33', -9.95, 9.55, z);
    // permanent edge protection (east floors 3 and 9 are walls/brick; floor 3 east has guardrail)
    const guard = (y, z0, z1, x) => { for (let z = z0; z <= z1 + .01; z += 2) add(W, B(.06, 1.1, .06), '#3A3A38', x, y + .55, z); add(W, B(.05, .05, z1 - z0), yel, x, y + 1.05, (z0 + z1) / 2); add(W, B(.05, .05, z1 - z0), yel, x, y + .55, (z0 + z1) / 2); add(W, B(.03, .15, z1 - z0), yel, x, y + .08, (z0 + z1) / 2); };
    guard(3.15, -6, 2, 2.1); guard(3.15, -6, 2, -10.1); guard(6.15, -6, 2, -10.1);
    // banner on east facade
    const banTex = canvasTex(512, 384, (x, w, h) => { x.fillStyle = '#EEECE6'; x.fillRect(0, 0, w, h); x.strokeStyle = '#0E0E0E'; x.lineWidth = 8; x.strokeRect(4, 4, w - 8, h - 8); logoCtx(x, 40, 40, 150); x.fillStyle = '#0E0E0E'; x.font = '800 54px Archivo'; x.fillText('SAFE', 220, 100); x.fillText('CORNER', 220, 160); x.fillRect(40, 230, w - 80, 5); x.font = `700 44px ${FONT_KA}`; x.fillText('ობიექტი №1', 40, 310); });
    plane(W, 3.4, 2.55, banTex, 2.25, 4.6, -3.6, Math.PI / 2);
    // ---- scaffold (static parts: standards, ledgers, transoms, decks, guardrails except hazard-controlled)
    const scf = group(W);
    for (const x of SX) for (const z of [ZI, ZO]) add(scf, C(.024, .024, 9.6, 8), tube, x, 4.95, z);
    for (const y of LIFTS) {
      for (const z of [ZI, ZO]) add(scf, C(.024, .024, SX[4] - SX[0], 6), tube, scaffMid(SX), y, z, { r: [0, 0, Math.PI / 2] });
      for (const x of SX) add(scf, C(.022, .022, 1.4, 6), tube, x, y + .02, (ZI + ZO) / 2, { r: [Math.PI / 2, 0, 0] });
      for (let i = 0; i < 5; i++) add(scf, B(SX[4] - SX[0] + .2, .05, .22), plank, scaffMid(SX), y + .07, ZI + .14 + i * .235);
      // inner side ledger at knee height
      add(scf, C(.02, .02, SX[4] - SX[0], 6), tube, scaffMid(SX), y + .5, ZI, { r: [0, 0, Math.PI / 2] });
      // end guardrails
      for (const x of [SX[0], SX[4]]) for (const hh of [.5, 1]) add(scf, C(.02, .02, 1.2, 6), tube, x, y + hh, (ZI + ZO) / 2, { r: [Math.PI / 2, 0, 0] });
    }
    for (const x of SX) add(scf, C(.024, .024, .6, 8), tube, x, .3, ZI); // lower ledger stubs
    // scaffold ties to building
    for (const x of [SX[1], SX[3]]) for (const y of [3.4, 7.4]) add(scf, C(.02, .02, .5, 6), tube, x, y, 2.25, { r: [Math.PI / 2, 0, 0] });
    // scaffold workers
    const w1 = person({ shirt: '#5B6E5A', pose: 'work', skin: SKIN[1] }); w1.position.set(-2.5, 8.1, 3.1); w1.rotation.y = Math.PI; W.add(w1);
    const w2 = person({ shirt: '#3E4A5C', pose: 'work', skin: SKIN[2], goggles: true }); w2.position.set(-8, 4.1, 3.1); w2.rotation.y = Math.PI; W.add(w2);
    add(W, B(.3, .25, .25), '#8B8F94', -7.6, 4.22, 3.3);
    // ---- crane
    const crane = group(W, 15, 0, -9); SC.crane = crane;
    add(crane, B(2.4, .6, 2.4), '#8F877A', 0, .3, 0);
    for (const [dx, dz] of [[-.7, -.7], [.7, -.7], [-.7, .7], [.7, .7]]) add(crane, B(.12, 24, .12), yel, dx, 12.3, dz);
    for (let y = 1; y < 24; y += 1.6) { add(crane, B(1.5, .08, .08), yel, 0, y, .7); add(crane, B(1.5, .08, .08), yel, 0, y, -.7); add(crane, B(.08, .08, 1.5), yel, .7, y, 0); add(crane, B(.08, .08, 1.5), yel, -.7, y, 0); add(crane, B(.06, 2.2, .06), yel, 0, y + .8, .7, { r: [0, 0, .75] }); add(crane, B(.06, 2.2, .06), yel, .7, y + .8, 0, { r: [.75, 0, 0] }); }
    add(crane, B(1.6, 1.6, 1.6), yel, 0, 25, 0); add(crane, B(1.3, 1.3, 1.3), mat('#EBA800'), 1.1, 24, 1.1); add(crane, B(1.2, .6, .05), mat('#88A6B5', { roughness: .2, metalness: .3 }), 1.1, 24.2, 1.76);
    add(crane, B(24, .6, .8), yel, -10, 25.6, 0); add(crane, B(6, .6, .8), yel, 4, 25.6, 0); add(crane, B(2, 1.8, 1.4), '#8F877A', 6.5, 24.6, 0); add(crane, B(.3, 3, .3), yel, 0, 27.5, 0);
    rod(crane, [0, 29, 0], [-14, 26, 0], .03, '#333'); rod(crane, [0, 29, 0], [6, 26, 0], .03, '#333');
    const craneBan = canvasTex(512, 96, (x, w, h) => { x.fillStyle = '#0E0E0E'; x.fillRect(0, 0, w, h); x.fillStyle = '#EBA800'; x.font = '800 60px Archivo'; x.textAlign = 'center'; x.fillText('SAFE CORNER', w / 2, 70); });
    add(crane, new THREE.PlaneGeometry(6, 1.1), new THREE.MeshBasicMaterial({ map: craneBan, side: THREE.DoubleSide }), -5, 24.6, .45, { noShadow: 1 });
    add(crane, B(.9, .4, 1), '#3A3A38', -7, 25.1, 0);
    const hook = group(crane, -7, 25, 0); SC.hook = hook;
    add(hook, C(.02, .02, 20.2, 4), '#222', 0, -10.1, 0); add(hook, B(.3, .35, .3), '#EBA800', 0, -20.3, 0);
    for (const [dx, dz] of [[-.75, -.45], [.75, -.45], [-.75, .45], [.75, .45]]) rod(hook, [0, -20.4, 0], [dx, -21.4, dz], .012, '#222');
    add(hook, B(1.8, .12, 1.1), plank, 0, -22.0, 0); add(hook, B(1.6, .55, .95), brickM, 0, -21.65, 0);
    // ---- fence (branded)
    const fenceM = texMat(bannerTex());
    for (let x = -30; x < 30; x += 8) add(W, B(8, 2.2, .1), fenceM, x + 4, 1.1, -16);
    for (let z = -16; z < 16; z += 8) { add(W, B(.1, 2.2, 8), fenceM, -30, 1.1, z + 4); add(W, B(.1, 2.2, 8), fenceM, 30, 1.1, z + 4); }
    // ---- site office container
    const off = group(W, -20, 0, -10, .3);
    add(off, B(6, 2.6, 2.4), '#E8E4DA', 0, 1.3, 0); add(off, B(6.1, .15, 2.5), '#3A3A38', 0, 2.65, 0);
    add(off, B(1, 2, .05), '#5E6F7E', 1.8, 1.05, 1.21); add(off, B(1.6, .9, .05), mat('#9DB6C2', { roughness: .2, metalness: .2 }), -1.2, 1.6, 1.21);
    const offT = canvasTex(512, 128, (x, w, h) => { x.fillStyle = '#0E0E0E'; x.fillRect(0, 0, w, h); logoCtx(x, 20, 18, 92, '#EEECE6'); x.fillStyle = '#EEECE6'; x.font = `800 34px ${FONT_KA}`; x.fillText('საობიექტო ოფისი', 132, 60); x.fillStyle = '#EBA800'; x.font = '800 30px Archivo'; x.fillText('SITE OFFICE', 132, 102); });
    plane(off, 2.8, .7, offT, -.9, 2.25, 1.22);
    sign(off, 'M', 'helmet', 2.6, 1.8, 1.22, .45);
    // ---- safety board
    safetyBoard(W, 16, 6, -.75, [['W', 'load', 'ყურადღება! დაკიდებული ტვირთი', 'Overhead loads'], ['P', 'nostand', 'არ დადგეთ ტვირთის ქვეშ', 'Do not stand under loads'], ['M', 'helmet', 'ჩაფხუტი სავალდებულოა', 'Hard hat area'], ['M', 'goggles', 'დამცავი სათვალე', 'Safety goggles'], ['M', 'boots', 'დამცავი ფეხსაცმელი', 'Safety footwear'], ['M', 'vest', 'სასიგნალო ჟილეტი', 'Hi-vis jacket'], ['M', 'harness', 'სიმაღლეზე: აღკაზმულობა', 'Use fall protection'], ['P', 'walk', 'უცხო პირთა შესვლა აკრძალულია', 'No admittance']]);
    // ---- decor
    add(W, new THREE.ConeGeometry(2, 1.4, 24), '#C9B48F', -14, .7, 9);
    for (const [x, z] of [[7, 12], [8.5, 12]]) add(W, new THREE.ConeGeometry(.22, .7, 16), '#E8692F', x, .35, z);
    const p1 = pallet(W, 6, 0, -11); add(p1, B(1.1, .9, .9), brickM, 0, .57, 0);
    const p2 = pallet(W, 4.3, 0, -11.3, .2); add(p2, B(1.1, .6, .9), brickM, 0, .42, 0);
    const okW = person({ goggles: true, pose: 'walk', shirt: '#56616E' }); okW.position.set(-6, 0, 6); okW.rotation.y = 1.4; W.add(okW);
    const okW2 = person({ helmet: '#FAFAF7', pose: 'point', shirt: '#2F3B4C', skin: SKIN[2] }); okW2.position.set(12, 0, 12); okW2.rotation.y = -2.5; W.add(okW2);
    // wheelbarrow
    const wb = group(W, -4, 0, 13, .5); add(wb, B(.7, .35, 1), '#2E5E8C', 0, .55, 0); add(wb, C(.18, .18, .08, 16), '#222', 0, .2, .55, { r: [0, 0, Math.PI / 2] }); rod(wb, [-.25, .45, -.5], [-.3, .5, -1.2], .02, '#444'); rod(wb, [.25, .45, -.5], [.3, .5, -1.2], .02, '#444');
    // ISO signs around
    sign(W, 'M', 'harness', SX[4] + .05, 1.6, ZO + .03, .5);
    add(W, B(1.4, 1.8, .05), '#6E6B64', 12.83, .9, 2.35); add(W, B(1.5, .05, .6), '#6E6B64', 12.83, 1.82, 2.6); sign(W, 'P', 'smoke', 12.55, 2.2, 2.4, .5); sign(W, 'W', 'flame', 13.1, 2.2, 2.4, .5);
    sign(W, 'W', 'load', 10, 1.6, -15.9, .7); sign(W, 'P', 'nostand', 11, 1.6, -15.9, .7);
  },
  tick(t) { if (this.hook) this.hook.rotation.z = Math.sin(t * .8) * .02; },
  items: [
    { id: 'c1', p: [-6.85, 3.0, 3.75], r: 1.9, view: [-4, 4, 14], pts: [0,1,2,3].flatMap(i => [[(SX[i] + SX[i + 1]) / 2, 2, ZO], [(SX[i] + SX[i + 1]) / 2, 6, ZO]]), zr: 1.4, t: 'ხარაჩოს გარე სიბრტყეზე დიაგონალური კავშირები არ არის', w: 'დიაგონალური კავშირების გარეშე ხარაჩო გრძივ მიმართულებით არამდგრადია და შეიძლება დაიხრას ან ჩამოიშალოს.', f: 'გარე სიბრტყეზე დიაგონალები ყოველ მე-5 მალზე მაინც და მთელ სიმაღლეზე, მწარმოებლის ინსტრუქციის მიხედვით.',
      build(K, g, bad) { if (bad) return; for (let i = 0; i < 4; i++) { const a = SX[i], b = SX[i + 1]; const flip = i % 2; K.rod(g, [flip ? b : a, .3, ZO + .06], [flip ? a : b, 4, ZO + .06], .022, tube); K.rod(g, [flip ? a : b, 4, ZO + .06], [flip ? b : a, 8, ZO + .06], .022, tube); } } },
    { id: 'c2', p: [-4.1, .2, 3.1], r: 1.6, view: [-2, 2.5, 9], pts: SX.flatMap(x => [[x, .15, ZI], [x, .15, ZO]]), zr: .6, t: 'ხარაჩოს დგარები გრუნტზე დგას, საბაზისო ფირფიტებისა და საყრდენი ფიცრების გარეშე', w: 'დგარი რბილ გრუნტში ჩაიწევს, ხარაჩო არათანაბრად დაჯდება და დაიხრება.', f: 'ყველა დგარის ქვეშ საბაზისო ფირფიტა (ან რეგულირებადი ძირი) და ხის საყრდენი ფიცარი, მყარ და გასწორებულ საფუძველზე.',
      build(K, g, bad) { for (const x of SX) for (const z of [ZI, ZO]) { if (bad) { K.add(g, C(.03, .03, .12, 8), tube, x, .02, z); } else { K.add(g, B(.16, .02, .16), '#555', x, .1, z); K.add(g, C(.018, .018, .1, 6), '#555', x, .15, z); } } if (!bad) for (const z of [ZI, ZO]) K.add(g, B(SX[4] - SX[0] + .5, .08, .24), plank, scaffMid(SX), .04, z); } },
    { id: 'c3', p: [-4.1, 8.15, 3.75], r: 1.5, view: [-3, 10, 9], pts: [0,1,2,3].map(i => [(SX[i] + SX[i + 1]) / 2, 8.15, ZO]), zr: 1.2, t: 'ზედა სამუშაო იარუსზე ფეხის დამცავი დაფა არ არის', w: 'იატაკის დონეზე ღია ზოლიდან ქვემოთ ცვივა ხელსაწყოები და მასალა, ხოლო ფეხი შეიძლება გადასრიალდეს.', f: 'ყველა სამუშაო იარუსზე მოაჯირი, შუა ძელი და მინ. 15 სმ სიმაღლის ფეხის დამცავი დაფა.',
      build(K, g, bad, SC) { for (const y of LIFTS) { if (!bad || y !== 8) K.add(g, B(SX[4] - SX[0], .15, .03), plank, scaffMid(SX), y + .17, ZO + .02); } } },
    { id: 'c4', p: [1.55, 1.45, 3.9], r: .8, view: [4.5, 2, 7], t: 'ხარაჩოს წითელი ბარათი „არ გამოიყენოთ“, მასზე კი ხალხი მუშაობს', w: 'წითელი ბარათი ნიშნავს, რომ ხარაჩო შეუმოწმებელია ან დაზიანებულია. მასზე ასვლა აკრძალულია.', f: 'ხარაჩოზე მუშაობა მხოლოდ კომპეტენტური პირის შემოწმების შემდეგ, მწვანე ბარათით, რომელზეც თარიღი და ხელმოწერაა.',
      build(K, g, bad) { const m = K.plane(g, .32, .48, tagTex(!bad), 1.55, 1.45, ZO + .05, 0); } },
    { id: 'c5', p: [-1.35, 4.55, 3.75], r: 1.5, view: [1, 5, 10], pts: [0,1,2,3].map(i => [(SX[i] + SX[i + 1]) / 2, 4.5, ZO]), zr: 1.2, t: 'მეორე იარუსზე შუა ძელი აკლია', w: 'მარტო ზედა ძელი არ კმარა: მის ქვეშ 1 მეტრიანი ღიობიდან ადამიანი შეიძლება გადავარდეს.', f: 'მოაჯირი დაახლოებით 1 მ სიმაღლეზე, შუა ძელი 0.5 მ-ზე და ფეხის დამცავი დაფა, ყველა იარუსზე.',
      build(K, g, bad) { for (const y of LIFTS) { K.add(g, C(.022, .022, SX[4] - SX[0], 6), tube, scaffMid(SX), y + 1, ZO, { r: [0, 0, Math.PI / 2] }); if (!bad || y !== 4) K.add(g, C(.022, .022, SX[4] - SX[0], 6), tube, scaffMid(SX), y + .5, ZO, { r: [0, 0, Math.PI / 2] }); } } },
    { id: 'c6', p: [2.05, 2.1, 3.1], r: .9, view: [6, 3, 6], pts: [[2.3, 1, 3.1]], zr: .7, t: 'კიბე გასასვლელ მოედანს 1 მეტრით არ სცდება და დამაგრებული არ არის', w: 'კიბიდან იარუსზე გადასვლისას ხელის მოსაკიდი არაფერია, დაუმაგრებელი კიბე კი გვერდზე გასრიალდება.', f: 'კიბე მოედანს დაახლოებით 1 მ-ით უნდა სცდებოდეს, ზედა ნაწილში დამაგრებული იყოს და დახრა დაახლოებით 1:4 ჰქონდეს.',
      build(K, g, bad) { const len = bad ? 2.05 : 3.1; const L = K.group(g, 2.55, 0, 3.1); L.rotation.z = .24; for (const dz of [-.22, .22]) K.add(L, B(.05, len, .05), '#9B9B96', 0, len / 2, dz); for (let y = .28; y < len; y += .28) K.add(L, C(.015, .015, .44, 6), '#9B9B96', 0, y, 0, { r: [Math.PI / 2, 0, 0] }); if (!bad) { K.rod(g, [2.05, 2.1, 2.9], [1.45, 2.1, 2.9], .012, '#E8692F'); K.rod(g, [2.05, 2.1, 3.3], [1.45, 2.1, 3.3], .012, '#E8692F'); } } },
    { id: 'c7', p: [-6.4, 9.2, -3.2], r: 1.1, view: [-3, 14.5, 3.5], t: 'გადახურვაზე ღია ღიობი, გადაუხურავი და მოუნიშნავი', w: 'იატაკის ღიობში ჩავარდნა ერთ-ერთი ყველაზე ხშირი სიკვდილის მიზეზია მშენებლობაზე.', f: 'ღიობი გადახურეთ მყარი, დამაგრებული და მონიშნული ფარით („ღიობი, არ აიღოთ“) ან შემოფარგლეთ მოაჯირით.',
      build(K, g, bad) { if (bad) { K.add(g, B(1.3, .02, 1.3), '#1E1C1A', -6.4, 9.16, -3.2, { noShadow: 1 }); } else { K.add(g, B(1.5, .05, 1.5), '#C59A5E', -6.4, 9.18, -3.2); const t = K.canvasTex(128, 128, (x, w, h) => { x.fillStyle = '#C59A5E'; x.fillRect(0, 0, w, h); x.strokeStyle = '#EBA800'; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10); x.fillStyle = '#0E0E0E'; x.font = `800 22px ${FONT_KA}`; x.textAlign = 'center'; x.fillText('ღიობი', w / 2, 60); x.font = `700 16px ${FONT_KA}`; x.fillText('არ აიღოთ', w / 2, 86); }); K.plane(g, 1.45, 1.45, t, -6.4, 9.21, -3.2, 0, { rx: -Math.PI / 2 }); } } },
    { id: 'c8', p: [1.6, 6.9, -2.8], r: 1.4, view: [8, 8, -2], pts: [[2.1, 6.6, -5], [2.1, 6.6, -1], [2.1, 6.6, 1]], zr: 1.2, t: 'მეორე სართულის კიდეზე დამცავი მოაჯირი არ არის', w: 'დასაქმებული კიდესთან მუშაობს 6 მეტრის სიმაღლეზე და ვარდნისგან არაფერი იცავს.', f: 'სართულის ღია კიდეები დაიცავით კოლექტიური საშუალებით: მოაჯირი, შუა ძელი, ფეხის დამცავი დაფა.',
      build(K, g, bad) { const p = K.person({ shirt: '#7A4B3A', skin: SKIN[3], pose: 'work' }); p.position.set(1.35, 6.15, -3.2); p.rotation.y = Math.PI / 2; g.add(p); K.add(g, B(.8, .6, .5), brickM, 1.0, 6.45, -2.2); if (!bad) { for (let z = -6; z <= 2.01; z += 2) K.add(g, B(.06, 1.1, .06), '#3A3A38', 2.1, 6.7, z); K.add(g, B(.05, .05, 8), yel, 2.1, 7.2, -2); K.add(g, B(.05, .05, 8), yel, 2.1, 6.7, -2); K.add(g, B(.03, .15, 8), yel, 2.1, 6.23, -2); } } },
    { id: 'c9', p: [-1.4, 9.9, 1.4], r: 1.2, view: [-1, 12.5, 7], pts: [[-1.4, 9.75, 1.95]], zr: .6, t: 'აღკაზმულობის სტროპი არმატურაზეა მიბმული', w: 'არმატურის ღერო ანკერის წერტილი არ არის: ვარდნისას დატვირთვას ვერ გაუძლებს და დასაქმებული მასთან ერთად ჩამოვარდება.', f: 'სტროპი მიამაგრეთ სერტიფიცირებულ ანკერზე ან ჰორიზონტალურ სამაშველო ბაგირზე, რომელიც მინ. 12 კნ დატვირთვას უძლებს.',
      build(K, g, bad) { const p = K.person({ harness: true, shirt: '#3E4A5C', skin: SKIN[2], pose: 'bend' }); p.position.set(-1.6, 9.15, 1.2); p.rotation.y = .2; g.add(p); const back = [-1.6, 10.35, .95]; if (bad) { K.line(g, [back, [-1.5, 10.0, 1.4], [-1.4, 9.75, 1.95]], .035, '#FF5A1F'); } else { K.add(g, B(.15, .5, .15), '#5A5A5A', -1.5, 9.4, -1.2); K.add(g, C(.06, .06, .02, 12), '#EBA800', -1.5, 9.7, -1.2); K.line(g, [back, [-1.55, 10.0, -.2], [-1.5, 9.7, -1.2]], .035, '#FF5A1F'); } } },
    { id: 'c10', p: [-.5, -.6, 9.4], r: 2.1, view: [3, 6, 15], pts: [[-2.5, -.6, 9.4], [1.5, -.6, 9.4], [-.5, .5, 11.2]], zr: 1.4, t: 'თხრილი გამაგრების გარეშე, გრუნტი პირდაპირ კიდეზეა დაყრილი', w: '1.8 მ სიღრმის თხრილის კედელი ჩამოიშლება, კიდეზე დაყრილი გრუნტი კი დამატებით აწვება მას. შიგნით დასაქმებულია.', f: '1.25 მ-ზე ღრმა თხრილი გაამაგრეთ (ფარები, დაქანება), გრუნტი კიდიდან მინ. 1 მ-ით მოაშორეთ, შემოღობეთ და კიბე ჩადგით.',
      build(K, g, bad) { const p = K.person({ shirt: '#5B6E5A', pose: 'work', skin: SKIN[1] }); p.position.set(-1.2, -1.8, 9.4); p.rotation.y = .5; g.add(p); const heap = K.add(g, new THREE.SphereGeometry(1, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), '#8E6E4E', -.5, 0, bad ? 11.2 : 13.2); heap.scale.set(2.6, .9, .9);
        if (!bad) { for (const z of [8.5, 10.3]) K.add(g, B(4.6, 1.6, .06), '#6C7A87', -.5, -1, z); for (const x of [-2, -.5, 1]) K.rod(g, [x, -.7, 8.55], [x, -.7, 10.25], .04, '#EBA800'); for (const z of [8.1, 10.7]) { K.add(g, B(5.6, .1, .05), '#D8432B', -.5, 1, z); for (const x of [-3.2, -.5, 2.2]) K.add(g, B(.06, 1, .06), '#3A3A38', x, .5, z); } const L = K.group(g, 1.4, -1.8, 9.4); L.rotation.x = .15; for (const dx of [-.2, .2]) K.add(L, B(.05, 2.8, .05), '#9B9B96', dx, 1.4, 0); for (let y = .3; y < 2.8; y += .3) K.add(L, B(.4, .03, .03), '#9B9B96', 0, y, 0); } } },
    { id: 'c11', p: [12.8, 1.1, 2.5], r: 1.1, view: [12, 2.5, 6.5], t: 'გაზის ბალონები ჯაჭვით დამაგრებული არ არის, ვენტილებს თავსახური არ აქვს', w: 'წაქცეული ბალონის ვენტილი შეიძლება მოტყდეს: გაზი გაჟონავს, ბალონი კი ჭურვივით გაფრინდება.', f: 'ბალონები ვერტიკალურად, ჯაჭვით ან სამაგრით დამაგრებული, ვენტილებზე დამცავი თავსახურით და ჟანგბადი ცალკე.',
      build(K, g, bad) { const cy = [['#2F6DB5', 12.45], ['#D8432B', 12.85], ['#D8432B', 13.2]]; cy.forEach(([c, x], i) => { const b = K.add(g, C(.15, .15, 1.35, 16), mat(c, { roughness: .4 }), x, .68, 2.6); if (bad && i === 2) { b.rotation.z = .12; } K.add(g, S(.15), mat(c, { roughness: .4 }), x + (bad && i === 2 ? -.08 : 0), 1.36, 2.6); if (!bad) K.add(g, C(.1, .12, .2, 12), '#555', x, 1.52, 2.6); else K.add(g, C(.03, .03, .14, 8), '#B08D3C', x, 1.52, 2.6); }); if (!bad) { K.add(g, B(1.1, .025, .025), '#666', 12.83, 1.1, 2.77); K.add(g, B(1.1, .025, .025), '#666', 12.83, .55, 2.77); } } },
    { id: 'c12', p: [8, 2.6, -9], r: 1.9, view: [11, 4, -2], pts: [[8.3, 1, -8.6]], zr: 1, t: 'დასაქმებული ტვირთს ხელით მართავს, უშუალოდ მის ქვეშ დგას', w: 'დაკიდებული ტვირთის ქვეშ ყოფნა აკრძალულია: სტროპის გაწყვეტის ან ტვირთის გაქანების შემთხვევაში ადამიანი ტვირთის ქვეშ მოყვება.', f: 'ტვირთი მართეთ დამხმარე (გზამკვლევი) თოკით, უსაფრთხო მანძილიდან. ტვირთის ქვეშ და მის გადაადგილების ზონაში არავინ უნდა იყოს.',
      build(K, g, bad) { const p = K.person({ helmet: '#FAFAF7', shirt: '#6D5A49', skin: SKIN[1], pose: bad ? 'reach' : 'point' }); if (bad) { p.position.set(8.3, 0, -8.6); p.rotation.y = 2.8; } else { p.position.set(11.2, 0, -5.6); p.rotation.y = -2.3; K.line(g, [[8.6, 2.6, -8.6], [9.8, 1.6, -7.0], [10.9, 1.35, -5.9]], .012, '#EBA800'); } g.add(p); } },
    { id: 'c13', p: [6, .85, 7.4], r: 1.1, view: [8.5, 2.4, 10], t: 'კუთხსახეხს დამცავი გარსაცმი მოხსნილი აქვს, სახის დამცავი ფარი არ უკეთია', w: 'გარსაცმის გარეშე დისკის დაშლისას ნამსხვრევები პირდაპირ სახეში და სხეულში მოხვდება.', f: 'კუთხსახეხი მხოლოდ დამცავი გარსაცმით. მუშაობისას: დამცავი სათვალე და სახის ფარი, ყურსაცმი და ხელთათმანები.',
      build(K, g, bad, SC) { for (const x of [5.2, 6.8]) K.add(g, B(.08, .7, .6), '#555', x, .35, 7.8); K.add(g, B(2.2, .12, .12), '#5D6670', 6, .76, 7.8); const p = K.person({ shirt: '#4E6E95', pose: 'kneel', goggles: !bad, ear: true, gloves: '#C9A15A' }); p.position.set(6, 0, 7.2); g.add(p); if (!bad) { K.add(p.userData.head, B(.3, .3, .02), mat('#BFD4DC', { transparent: true, opacity: .55, roughness: .1 }), 0, -.02, .19); } const gr = K.group(g, 6.05, .82, 7.65); K.add(gr, C(.04, .04, .32, 10), '#2F8C4C', 0, 0, -.1, { r: [Math.PI / 2, 0, 0] }); K.add(gr, C(.08, .08, .01, 20), '#666', 0, -.07, .05); if (!bad) K.add(gr, new THREE.CylinderGeometry(.095, .095, .05, 20, 1, true, 0, Math.PI), '#333', 0, -.04, .05, { r: [0, Math.PI / 2, 0] });
        const sp = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(90), 3)), new THREE.PointsMaterial({ color: '#FFB52E', size: .05 })); g.add(sp); const pos = sp.geometry.attributes.position; SC.anim.push(t => { for (let i = 0; i < 30; i++) { const k = ((t * 3 + i / 30) % 1); pos.setXYZ(i, 6.05 + k * (Math.sin(i) * .4), .72 - k * .5 * k, 7.75 - k * .9); } pos.needsUpdate = true; }); } },
    { id: 'c14', p: [-8.2, .45, 7], r: .9, view: [-7, 2.5, 10.5], t: 'სვეტის არმატურა დამცავი თავსახურების გარეშე, გასასვლელთან', w: 'ამოშვერილ ღეროზე წაქცევამ ან დაცემამ შეიძლება სასიკვდილო ჭრილობა გამოიწვიოს.', f: 'ამოშვერილ არმატურას დაადეთ დამცავი თავსახურები ან გადაღუნეთ, ზონა მონიშნეთ.',
      build(K, g, bad) { K.add(g, B(.9, .25, .9), '#B3AC9E', -8.2, .12, 7); for (const dx of [-.3, -.1, .1, .3]) for (const dz of [-.3, .3]) { K.add(g, C(.02, .02, 1, 6), '#7C4A33', -8.2 + dx, .7, 7 + dz); if (!bad) K.add(g, new THREE.SphereGeometry(.06, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), '#EBA800', -8.2 + dx, 1.19, 7 + dz); } } },
    { id: 'c15', p: [-5.5, 8.6, 3.1], r: 1.1, view: [-5.5, 11, 9], t: 'ხარაჩოს იარუსი აგურით გადატვირთულია', w: 'ხარაჩოს იარუსს გარკვეული დასაშვები დატვირთვა აქვს. ერთ ადგილას დაწყობილმა მძიმე მასალამ შეიძლება ფიცრები გატეხოს ან ხარაჩო ჩამოშალოს.', f: 'მასალა ხარაჩოზე დაწყვეთ მცირე რაოდენობით, თანაბრად და მხოლოდ დასაშვები დატვირთვის ფარგლებში (დატვირთვის კლასი ბარათზეა მითითებული).',
      build(K, g, bad) { const h = bad ? 1.0 : .3; K.add(g, B(1.0, h, .8), brickM, -5.5, 8.1 + h / 2, 3.1); } },
    { id: 'c16', p: [-13, .8, -1.2], r: 1.2, view: [-12, 3, 3.5], pts: [[-11.6, .5, -.6]], zr: .9, t: 'ცეცხლსაშიში სამუშაო აალებად მასალასთან, ცეცხლმაქრის გარეშე', w: 'შედუღების ნაპერწკალი 10 მეტრამდე ვრცელდება. მახლობლად დაწყობილი ხე და მუყაო ადვილად აალდება.', f: 'ცეცხლსაშიში სამუშაოს წინ აალებადი მასალა გაიტანეთ, დადგით ცეცხლმაქრი და დამცავი ეკრანი. სამუშაო ნებართვით.',
      build(K, g, bad, SC) { K.add(g, B(1.4, .06, .8), '#6B7178', -13, .5, -1.2); for (const x of [-13.5, -12.5]) K.add(g, B(.06, .5, .6), '#555', x, .25, -1.2); const p = K.person({ shirt: '#3A4048', pose: 'kneel', helmet: null, gloves: '#7C5A3A' }); p.position.set(-13, 0, -1.8); K.add(p.userData.head, B(.3, .34, .24), '#2B2B2B', 0, .02, .04); g.add(p); const fl = K.add(g, S(.06), new THREE.MeshBasicMaterial({ color: '#CDEBFF' }), -13, .58, -1.25); SC.anim.push(t => { fl.scale.setScalar(.7 + Math.random() * .8); });
        if (bad) { const pl = K.pallet(g, -11.6, 0, -.6, .3); K.cbox(g, .6, .5, .5, -11.6, .12, -.6); K.cbox(g, .5, .4, .5, -11.7, .62, -.6, .4); for (let i = 0; i < 4; i++) K.add(g, B(2, .08, .2), plank, -12.6, .04 + i * .08, .2 + i * .02); } else { K.add(g, B(1.8, 1.6, .05), mat('#B0402B', { transparent: true, opacity: .75 }), -12.8, .8, -.35); K.extinguisher(g, -12.3, 0, -.2); } } }
  ]
};
