/* Safe Corner · „იპოვე დარღვევა“ — shared drawing helpers */
const INK = '#0E0E0E', YEL = '#EBA800';
const SK = ['#E2B08C','#C98F68','#EDC3A1','#B57B56'];
const HOSTS = {n:'ნიკოლოზ ყოლბაია', l:'ლევან გრიგალაშვილი'};

function shade(hex,amt){ const n=parseInt(hex.slice(1),16); let r=(n>>16)+amt,g=((n>>8)&255)+amt,b=(n&255)+amt; r=Math.max(0,Math.min(255,r));g=Math.max(0,Math.min(255,g));b=Math.max(0,Math.min(255,b)); return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1); }
function scLogo(x,y,size,col){ return `<use href="#sc" x="${x}" y="${y}" width="${size}" height="${size}" style="color:${col||INK}"/>`; }
function T(x,y,txt,o){ o=o||{}; return `<text x="${x}" y="${y}" text-anchor="${o.a||'start'}" font-family="${o.wide?'Archivo':'Noto Sans Georgian'}" ${o.wide?'font-stretch="125%"':''} font-weight="${o.w||700}" font-size="${o.s||12}" fill="${o.c||INK}" ${o.ls?`letter-spacing="${o.ls}"`:''}>${txt}</text>`; }
function shadow(x,y,rx,op){ return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx*.18}" fill="#0E0E0E" opacity="${op||.13}"/>`; }
function box(x,y,w,h,c,o){ o=o||{}; const d=shade(c,-22); return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${o.st||shade(c,-45)}" stroke-width="1.5"/>`+(o.tape!==false?`<rect x="${x+w/2-w*.09}" y="${y}" width="${w*.18}" height="${h}" fill="${d}" opacity=".55"/>`:'')+(o.label?`<rect x="${x+w*.12}" y="${y+h*.55}" width="${w*.3}" height="${h*.22}" fill="#F4F3EF"/>`:''); }

/* People. x,y = feet; s = scale.
   o.h helmet colour | null ; o.chef chef hat ; o.cap cap colour ; o.g goggles ; o.ear earmuffs ; o.vest colour|false
   o.pose: stand walk carry grind hammer point smoke phone climb liftBad liftOk pour hot reach wave
   o.f facing (1 right / -1 left) ; o.apron ; o.mitts */
function person(x,y,s,o){
  o = Object.assign({h:YEL,vest:YEL,shirt:'#4E6E95',pants:'#2E333B',skin:SK[0],pose:'stand',f:1,g:false,ear:false,shadow:true,hair:'#2A2320',boots:'#1A1A1A'},o||{});
  const P=o.pose, dk=shade(o.shirt,-28);
  let g='';
  if(o.shadow) g += shadow(x,y+2,30*s);
  g += `<g transform="translate(${x} ${y}) scale(${(s*o.f).toFixed(3)} ${s})">`;
  const limb=(d,c,w)=>`<path d="${d}" stroke="${c}" stroke-width="${w||11}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const hand=(x3,y3)=>`<circle cx="${x3}" cy="${y3}" r="5.5" fill="${o.mitts?'#D8432B':(o.gloves||'#3A3A38')}"/>`;
  const arm=(a,c)=>limb(`M${a[0]} ${a[1]} L${a[2]} ${a[3]} L${a[4]} ${a[5]}`,c||o.shirt)+hand(a[4],a[5]);
  // poses: [backArm, frontArm], legs type, torso rotation, drop
  const A = {
    stand:[[-12,-92,-18,-70,-16,-52],[12,-92,18,-70,16,-52]],
    walk:[[-12,-92,-20,-72,-24,-56],[12,-92,20,-72,26,-56]],
    carry:[[-12,-92,-20,-70,-4,-62],[12,-92,22,-74,6,-66]],
    grind:[[-10,-92,6,-74,26,-70],[12,-92,24,-76,30,-62]],
    hammer:[[-10,-92,4,-70,18,-66],[12,-92,22,-74,22,-66]],
    point:[[-12,-92,-18,-70,-16,-52],[12,-92,26,-101,40,-113]],
    smoke:[[-12,-92,-18,-70,-16,-52],[12,-92,24,-104,11,-115]],
    phone:[[-12,-92,-18,-70,-16,-52],[12,-92,22,-104,10,-118]],
    climb:[[-12,-92,-10,-122,-2,-150],[12,-92,18,-118,22,-140]],
    pour:[[-10,-92,8,-86,28,-90],[12,-92,24,-84,40,-88]],
    hot:[[-10,-92,6,-80,24,-80],[12,-92,26,-82,42,-80]],
    reach:[[-12,-92,-18,-70,-16,-52],[12,-92,20,-122,24,-152]],
    wave:[[-12,-92,-18,-70,-16,-52],[12,-92,30,-104,30,-126]],
    liftBad:[[-10,-92,0,-70,6,-50],[12,-92,18,-70,20,-50]],
    liftOk:[[-10,-92,2,-74,18,-62],[12,-92,22,-74,28,-62]]
  }[P] || [[-12,-92,-18,-70,-16,-52],[12,-92,18,-70,16,-52]];
  let rot=0, drop=0;
  if(P==='liftBad') rot=62;
  if(P==='liftOk') drop=20;
  // legs
  if(P==='walk'||P==='carry'||P==='hot'){
    g += limb('M-2 -55 L-14 -26 L-20 -5',o.pants,13)+limb('M4 -55 L12 -28 L20 -5',o.pants,13);
    g += `<path d="M-31 -9 h22 v9 h-24z" fill="${o.boots}"/><path d="M11 -9 h22 l2 9 h-24z" fill="${o.boots}"/>`;
  } else if(P==='liftOk'){
    g += limb('M-6 -35 L16 -30 L4 -5',o.pants,13)+limb('M6 -35 L26 -28 L18 -5',o.pants,13);
    g += `<path d="M-6 -9 h18 v9 h-20z" fill="${o.boots}"/><path d="M8 -9 h18 l2 9 h-20z" fill="${o.boots}"/>`;
  } else if(P==='climb'){
    g += limb('M-6 -55 L-4 -34 L-10 -18',o.pants,13)+limb('M6 -55 L18 -48 L16 -30',o.pants,13);
    g += `<path d="M-20 -20 h18 v8 h-20z" fill="${o.boots}"/><path d="M8 -34 h18 l2 8 h-20z" fill="${o.boots}"/>`;
  } else {
    g += limb('M-7 -55 L-9 -5',o.pants,13)+limb('M7 -55 L9 -5',o.pants,13);
    g += `<path d="M-21 -9 h18 v9 h-20z" fill="${o.boots}"/><path d="M3 -9 h18 l2 9 h-20z" fill="${o.boots}"/>`;
  }
  g += `<g transform="translate(0 ${drop}) rotate(${rot} 0 -55)">`;
  g += limb('M-7 -55 L7 -55',shade(o.pants,-15),12);
  g += arm(A[0],dk);
  // torso
  g += `<path d="M-17 -101 Q0 -107 17 -101 L15 -52 L-15 -52Z" fill="${o.shirt}"/>`;
  g += `<path d="M-17 -101 Q-12 -103 -9 -104 L-8 -52 L-15 -52Z" fill="${dk}" opacity=".45"/>`;
  if(o.vest){
    g += `<path d="M-16 -99 Q-8 -104 -4 -103 L-2 -53 L-15 -53Z M16 -99 Q8 -104 4 -103 L2 -53 L15 -53Z" fill="${o.vest}"/>`;
    g += `<path d="M-15 -72 h13 v5 h-13Z M2 -72 h13 v5 h-13Z M-15 -62 h13 v4 h-13Z M2 -62 h13 v4 h-13Z" fill="#F4F3EF"/>`;
  }
  if(o.apron) g += `<path d="M-11 -88 h22 l4 50 h-30z" fill="${o.apron}"/><path d="M-11 -88 Q0 -98 11 -88" stroke="${o.apron}" stroke-width="2" fill="none"/>`;
  if(o.chef) g += `<path d="M-6 -100 L0 -90 L6 -100" stroke="#CFCBC2" stroke-width="2" fill="none"/><circle cx="4" cy="-84" r="1.6" fill="#BDB7AA"/><circle cx="4" cy="-74" r="1.6" fill="#BDB7AA"/>`;
  if(o.harness) g += `<path d="M-13 -99 L11 -57 M13 -99 L-11 -57 M-15 -58 h30" stroke="#C0392B" stroke-width="3.5" fill="none"/><circle cx="0" cy="-80" r="3" fill="#3A3A38"/>`;
  // head
  g += `<rect x="-5" y="-111" width="10" height="11" fill="${shade(o.skin,-18)}"/>`;
  g += `<circle cx="1" cy="-121" r="14" fill="${o.skin}"/>`;
  g += `<ellipse cx="-6" cy="-120" rx="3.5" ry="4.5" fill="${shade(o.skin,-14)}"/>`;
  g += `<circle cx="8" cy="-123" r="1.8" fill="#1C1816"/><path d="M14 -116 q-3 2 -6 1" stroke="${shade(o.skin,-35)}" stroke-width="1.6" fill="none"/>`;
  if(o.beard) g += `<path d="M-8 -116 Q0 -104 13 -112 L15 -118 Q4 -110 -8 -118Z" fill="${o.hair}"/>`;
  if(o.h){
    g += `<path d="M-14 -125 C-14 -143 -4 -149 2 -149 C11 -149 17 -141 17 -125Z" fill="${o.h}"/>`;
    g += `<path d="M-4 -147 C0 -149 4 -149 6 -148 L5 -126 L-3 -126Z" fill="#fff" opacity=".35"/>`;
    g += `<path d="M-16 -125 L23 -125" stroke="${shade(o.h,-30)}" stroke-width="4" stroke-linecap="round"/>`;
  } else if(o.chef){
    g += `<path d="M-12 -128 L-12 -140 C-20 -142 -18 -156 -8 -154 C-6 -164 8 -164 10 -154 C20 -156 22 -142 14 -140 L14 -128Z" fill="#FBFAF7" stroke="#CFCBC2" stroke-width="1.5"/>`;
  } else if(o.cap){
    g += `<path d="M-14 -124 C-14 -140 -4 -145 2 -145 C11 -145 16 -138 16 -126Z" fill="${o.cap}"/><path d="M8 -127 L26 -125" stroke="${shade(o.cap,-25)}" stroke-width="4" stroke-linecap="round"/>`;
  } else {
    g += `<path d="M-14 -118 C-17 -135 -6 -139 2 -139 C10 -139 17 -133 15 -126 C8 -131 -2 -129 -6 -127 L-10 -114Z" fill="${o.hair}"/>`;
    if(o.long) g += `<path d="M-14 -122 C-20 -110 -18 -98 -10 -96 L-8 -116Z" fill="${o.hair}"/>`;
  }
  if(o.ear) g += `<path d="M-7 -141 Q-10 -124 -7 -114" stroke="#2E333B" stroke-width="3" fill="none"/><ellipse cx="-6" cy="-119" rx="6" ry="8" fill="#C0392B" stroke="#7A2318" stroke-width="1.5"/>`;
  if(o.g) g += `<rect x="1" y="-128" width="16" height="8" rx="3" fill="#7FA3B3" stroke="#1A1A1A" stroke-width="1.8"/><path d="M1 -124 h-8" stroke="#1A1A1A" stroke-width="2"/>`;
  g += arm(A[1]);
  if(P==='smoke') g += `<path d="M12 -116 l9 -2" stroke="#F4F3EF" stroke-width="3"/><circle cx="21.5" cy="-118" r="1.8" fill="#E8692F" class="flick"/><g class="smoke"><path d="M22 -122 q-4 -8 2 -14 q6 -6 0 -14" stroke="#BDB7AA" stroke-width="2.2" fill="none"/></g>`;
  if(P==='phone') g += `<rect x="6" y="-128" width="9" height="15" rx="2" fill="#1A1A1A"/><rect x="7.5" y="-126" width="6" height="10" fill="#7FA3B3"/>`;
  g += '</g></g>';
  return g;
}
const worker = person;
function host(who, helmet){
  const N = who==='n';
  const skin = N?'#E9B996':'#E7BC9C', skinD = N?'#D49F7B':'#D2A283';
  const hair = '#1C1816';
  let s = '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">';
  // body / jacket
  const jacket = N?'#22304D':'#77736B', jacketD = N?'#18223A':'#5F5B54';
  s += `<path d="M18 200 C22 160 52 146 100 144 C148 146 178 160 182 200Z" fill="${jacket}"/>`;
  if(N){ // checked shirt + collar
    s += `<path d="M78 146 L100 196 L122 146 Z" fill="#A9BDD6"/><path d="M84 148 l8 18 M92 147 l8 22 M108 147 l-8 22 M116 148 l-8 18" stroke="#5E7BA6" stroke-width="2"/>`;
    s += `<path d="M78 146 L92 170 L100 150Z M122 146 L108 170 L100 150Z" fill="#D9E3EF"/>`;
  } else { // white tee
    s += `<path d="M76 146 Q100 162 124 146 L118 200 L82 200Z" fill="#F4F2EC"/>`;
  }
  s += `<path d="M70 148 L96 200 L60 200 Z M130 148 L104 200 L140 200Z" fill="${jacketD}"/>`;
  if(helmet){ // hi-vis vest over jacket
    s += `<path d="M30 200 C34 168 56 152 76 148 L94 200Z M170 200 C166 168 144 152 124 148 L106 200Z" fill="#EBA800"/>`;
    s += `<path d="M38 182 L88 182 L91 190 L35 190Z M162 182 L112 182 L109 190 L165 190Z" fill="#F1F1EE"/>`;
  }
  // neck
  s += `<path d="M84 118 L84 148 Q100 158 116 148 L116 118Z" fill="${skinD}"/>`;
  // ears
  s += `<ellipse cx="56" cy="96" rx="9" ry="13" fill="${skin}"/><ellipse cx="144" cy="96" rx="9" ry="13" fill="${skin}"/>`;
  // head
  s += `<path d="M58 78 C58 44 78 30 100 30 C122 30 142 44 142 78 L142 100 C142 128 122 146 100 146 C78 146 58 128 58 100Z" fill="${skin}"/>`;
  if(N){
    // short side-parted hair with volume, faded sides
    if(!helmet) s += `<path d="M56 86 C52 50 66 26 98 22 C126 18 148 34 148 62 C148 74 146 82 144 88 C142 70 136 60 128 56 C112 50 88 54 70 52 C64 60 60 72 60 86Z" fill="${hair}"/>
      <path d="M70 52 C84 40 110 36 132 44 C116 42 92 44 78 54Z" fill="#3A322D"/>`;
    else s += `<path d="M58 88 C57 76 58 68 62 62 L66 62 C63 70 62 78 62 90Z M142 88 C143 76 142 68 138 62 L134 62 C137 70 138 78 138 90Z" fill="${hair}"/>`;
    // brows
    s += `<path d="M70 80 Q80 74 92 78" stroke="${hair}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M108 78 Q120 74 130 80" stroke="${hair}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    // eyes
    s += `<circle cx="82" cy="94" r="4" fill="#1C1816"/><circle cx="118" cy="94" r="4" fill="#1C1816"/>`;
    // glasses (black rectangular)
    s += `<rect x="66" y="83" width="30" height="22" rx="4" fill="#ffffff22" stroke="#111" stroke-width="5"/><rect x="104" y="83" width="30" height="22" rx="4" fill="#ffffff22" stroke="#111" stroke-width="5"/><path d="M96 92 Q100 89 104 92 M66 90 L58 88 M134 90 L142 88" stroke="#111" stroke-width="4" fill="none"/>`;
    // nose, moustache, mouth
    s += `<path d="M100 98 Q96 112 102 114" stroke="${skinD}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
    s += `<path d="M86 121 Q100 115 114 121 Q100 119 86 121Z" fill="${hair}" stroke="${hair}" stroke-width="3" stroke-linejoin="round"/>`;
    s += `<path d="M90 128 Q100 133 110 128" stroke="#9A5B48" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
  } else {
    // curly hair
    if(!helmet){
      s += `<path d="M56 92 C50 56 66 30 100 28 C134 26 152 52 146 92 C142 72 132 60 118 58 C104 56 84 58 70 62 C62 70 58 80 56 92Z" fill="${hair}"/>`;
      const curls=[[62,62,12],[72,44,13],[88,32,13],[106,28,13],[124,34,13],[138,48,12],[146,66,11],[56,80,9],[80,50,9],[100,44,9],[118,46,9],[96,22,9],[118,22,8],[74,30,8],[142,82,8]];
      curls.forEach(c=> s+=`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="${hair}"/>`);
      [[70,42],[92,28],[112,26],[132,40],[60,62]].forEach(c=> s+=`<path d="M${c[0]-5} ${c[1]+2} q5 -6 10 0" stroke="#3A322D" stroke-width="2.5" fill="none"/>`);
    } else {
      [[60,74,8],[62,86,7],[140,74,8],[138,86,7]].forEach(c=> s+=`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="${hair}"/>`);
    }
    // thick brows
    s += `<path d="M68 80 Q80 72 94 78" stroke="${hair}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M106 78 Q120 72 132 80" stroke="${hair}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    s += `<ellipse cx="82" cy="92" rx="5" ry="4.5" fill="#2A211C"/><ellipse cx="118" cy="92" rx="5" ry="4.5" fill="#2A211C"/>`;
    s += `<path d="M75 100 Q82 103 89 100 M111 100 Q118 103 125 100" stroke="${skinD}" stroke-width="2" fill="none"/>`;
    s += `<path d="M100 94 Q95 110 103 112" stroke="${skinD}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
    // full beard
    s += `<path d="M58 96 C60 112 64 120 70 126 C76 142 88 152 100 152 C112 152 124 142 130 126 C136 120 140 112 142 96 C138 108 132 116 124 118 C116 114 108 114 100 116 C92 114 84 114 76 118 C68 116 62 108 58 96Z" fill="${hair}"/>`;
    s += `<path d="M84 122 Q100 116 116 122 Q114 128 100 128 Q86 128 84 122Z" fill="${hair}"/>`;
    s += `<path d="M90 130 Q100 135 110 130" stroke="#B57766" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  }
  if(helmet){ // white hard hat with Safe Corner mark
    s += `<path d="M50 74 C50 34 74 14 100 14 C126 14 150 34 150 74Z" fill="#FAFAF7" stroke="#0E0E0E" stroke-width="3"/>`;
    s += `<path d="M92 15 Q100 13 108 15 L106 72 L94 72Z" fill="#ECEAE3"/>`;
    s += `<path d="M38 74 Q100 64 162 74 L162 82 Q100 74 38 82Z" fill="#FAFAF7" stroke="#0E0E0E" stroke-width="3" stroke-linejoin="round"/>`;
    s += `<circle cx="124" cy="48" r="11" fill="#EBA800"/><path d="M118 47v-6h6M130 47v6" stroke="#0E0E0E" stroke-width="2.2" fill="none"/>`;
  }
  return s + '</svg>';
}
