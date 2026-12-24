/* ობიექტი 02 · საწყობი */
SCENES.push({
id:'sawyobi', n:'02', title:'საწყობი', place:'ლოგისტიკური ცენტრი', bg:'#DCD6CA',
items:[
 {id:'w1',x:560,y:420,r:70,t:'ადამიანი დამტვირთველის ჩანგლებზე',w:'ჩანგლები ადამიანის ასაწევად არ არის. ერთი უხეში მოძრაობა და ის ჩამოვარდება.',f:'სიმაღლეზე ასასვლელად გამოიყენეთ სერტიფიცირებული სამუშაო პლატფორმა ან კიბე.'},
 {id:'w2',x:1340,y:880,r:62,t:'ტელეფონში ჩაძირული დასაქმებული დამტვირთველის გზაზე',w:'მძღოლმა ტვირთის გამო შეიძლება ვერ დაინახოს, ის კი ტელეფონს უყურებს.',f:'ფეხით მოსიარულე მხოლოდ მონიშნულ ბილიკზე უნდა მოძრაობდეს და გზაზე ტელეფონს არ უნდა უყურებდეს.'},
 {id:'w3',x:360,y:596,r:44,t:'დაზიანებული თაროს დგარი',w:'მოღუნული დგარი დატვირთვას ვეღარ უძლებს და მთელი სტელაჟი შეიძლება ჩამოიშალოს.',f:'დაზიანებული სექცია დაუყოვნებლივ დაცალეთ და შეაკეთეთ. დგარებს ძირში დამცავი ბარიერი უნდა ჰქონდეს.'},
 {id:'w4',x:870,y:735,r:58,t:'ყუთების დახრილი, არამდგრადი წყობა',w:'წყობა ნებისმიერ წამს შეიძლება გადმოიქცეს.',f:'ყუთები სწორად და მყარად დააწყვეთ, მძიმე ქვემოთ, მსუბუქი ზემოთ, საჭიროებისას ფირით შეკარით.'},
 {id:'w5',x:280,y:248,r:58,t:'მძიმე კასრები ზედა თაროზე',w:'ზემოდან ჩამოვარდნილი მძიმე ტვირთი შეიძლება სასიკვდილო აღმოჩნდეს.',f:'მძიმე ტვირთი ქვედა იარუსებზე განათავსეთ, ზედა თაროზე მხოლოდ მსუბუქი.'},
 {id:'w6',x:968,y:580,r:54,t:'ჩახერგილი ავარიული გასასვლელი',w:'ხანძრის ან ავარიის დროს ადამიანები გარეთ ვერ გავლენ.',f:'ავარიული გასასვლელი და მისკენ მიმავალი გზა ყოველთვის თავისუფალი უნდა იყოს.'},
 {id:'w7',x:1052,y:600,r:40,t:'ჩახერგილი ცეცხლმაქრი',w:'საჭირო წამს ცეცხლმაქრთან მისვლა შეუძლებელი იქნება.',f:'ცეცხლმაქრთან მისასვლელი ყოველთვის თავისუფალი და მონიშნული უნდა იყოს.'},
 {id:'w8',x:1335,y:430,r:68,t:'თაროზე ცოცვა',w:'სტელაჟი კიბე არ არის: ფეხი შეიძლება დაუსხლტეს ან თარო გადაიხაროს.',f:'მაღალ თაროსთან გამოიყენეთ მოაჯირიანი მოძრავი კიბე ან სამუშაო პლატფორმა.'},
 {id:'w9',x:760,y:850,r:62,t:'დაღვრილი სითხე გაფრთხილების გარეშე',w:'მოლიპულ იატაკზე ადამიანი დაეცემა, დამტვირთველი კი შეიძლება მოსრიალდეს.',f:'დაღვრილი სითხე მაშინვე მონიშნეთ გამაფრთხილებელი ნიშნით და გაწმინდეთ.'},
 {id:'w10',x:120,y:560,r:56,t:'დაზიანებული პალეტი თაროზე',w:'გატეხილი ფიცრები ტვირთს ვეღარ იჭერს და ის შეიძლება ქვემოთ ჩამოვარდეს.',f:'დაზიანებული პალეტი ექსპლუატაციიდან ამოიღეთ, ტვირთი კი მთელ პალეტზე გადაიტანეთ.'},
 {id:'w11',x:1010,y:720,r:58,t:'ტვირთის აწევა მოხრილი წელით',w:'ასე აწევისას დატვირთვა ხერხემალზე მოდის და წელის ტრავმა ადვილად ხდება.',f:'ტვირთი აწიეთ მუხლების მოხრით, სწორი ზურგით და ტანთან ახლოს. მძიმე ტვირთისთვის გამოიყენეთ ურიკა.'},
 {id:'w12',x:740,y:520,r:90,t:'ღია სატვირთო დოკი დამცავის გარეშე',w:'ღია კიდიდან ადამიანი ან დამტვირთველი შეიძლება ჩავარდეს.',f:'როცა მანქანა არ დგას, დოკის კარი დაკეტილი ან ჯაჭვით შემოფარგლული უნდა იყოს.'},
 {id:'w13',x:360,y:905,r:52,t:'ერთმანეთში ჩართული დამაგრძელებლები',w:'გადატვირთული დამაგრძელებელი ცხელდება და ხანძარს იწვევს.',f:'მოწყობილობები პირდაპირ კედლის როზეტში ჩართეთ, დამაგრძელებლები ერთმანეთში არ ჩართოთ.'},
 {id:'w14',x:190,y:800,r:56,t:'დასაქმებული მაღალი ხილვადობის ჟილეტის გარეშე',w:'დამტვირთველების ზონაში მძღოლმა ის შეიძლება ვერ შეამჩნიოს.',f:'საწყობში, სადაც ტექნიკა მოძრაობს, მაღალი ხილვადობის ჟილეტი ყველასთვის სავალდებულოა.'},
 {id:'w15',x:1150,y:800,r:72,t:'ზედმეტად მაღალი ტვირთი მძღოლს ხედვას უბლოკავს',w:'მძღოლი წინ ვერაფერს ხედავს და ადამიანს შეიძლება დაეჯახოს.',f:'ტვირთი ხედვის დონეზე დაბლა უნდა იყოს. თუ ვერ ხედავთ, იმოძრავეთ უკუსვლით ან დამხმარე გამოიყენეთ.'}
],
build(on){
  const BLUE='#2F5D8A', OR='#E8692F', CB='#C9A26B', WOOD='#B8874E';
  const pallet=(x,y,w,broken)=>{ let p=`<rect x="${x}" y="${y-10}" width="${w}" height="10" fill="${WOOD}" stroke="#7A5530" stroke-width="1.5"/>`;
    for(let i=0;i<3;i++) p+=`<rect x="${x+4+i*(w-18)/2}" y="${y-10}" width="10" height="10" fill="#8F6A3C"/>`;
    if(broken) p=`<path d="M${x} ${y-10} L${x+w*.42} ${y-2} L${x+w*.5} ${y-12} L${x+w} ${y-10} L${x+w} ${y} L${x} ${y}Z" fill="${WOOD}" stroke="#7A5530" stroke-width="1.5"/><path d="M${x+w*.42} ${y-2} l6 10 M${x+w*.5} ${y-12} l-4 14" stroke="#5E3F20" stroke-width="2"/>`;
    return p; };
  const cbox=(x,y,w,h,c)=>box(x,y,w,h,c||CB,{label:true});
  const stack=(x,y,w,cols,rows,c,skew)=>{ let s='', bw=w/cols, bh=bw*.72; for(let r=0;r<rows;r++) for(let k=0;k<cols;k++){ const dx=(skew||0)*r; s+=cbox(x+k*bw+dx,y-(r+1)*bh,bw-2,bh-2,c); } return s; };
  let s = `<defs>
    <linearGradient id="s2floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D4CEC2"/><stop offset="1" stop-color="#C4BDAE"/></linearGradient>
    <linearGradient id="s2wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DED8CC"/><stop offset="1" stop-color="#E8E3D8"/></linearGradient>
    <radialGradient id="s2lamp" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#FFF4D0" stop-opacity=".85"/><stop offset="1" stop-color="#FFF4D0" stop-opacity="0"/></radialGradient>
    <pattern id="s2corr" width="26" height="10" patternUnits="userSpaceOnUse"><rect width="26" height="10" fill="url(#s2wall)"/><rect width="3" height="10" fill="#D4CDBF"/></pattern>
    <linearGradient id="s2out" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7F2E6"/><stop offset="1" stop-color="#E9DCC0"/></linearGradient>
  </defs>`;
  // ceiling + trusses + skylights
  s += `<rect width="1600" height="140" fill="#CFC8BA"/>`;
  [240,800,1360].forEach(x=> s+=`<rect x="${x-120}" y="20" width="240" height="22" fill="#F4F0E6"/>`);
  s += `<g stroke="#8F877A" stroke-width="4" fill="none"><path d="M0 70 H1600 M0 130 H1600"/>`;
  for(let x=0;x<1600;x+=80) s+=`<path d="M${x} 130 L${x+40} 70 L${x+80} 130"/>`;
  s += `</g>`;
  // back wall
  s += `<rect y="140" width="1600" height="500" fill="url(#s2corr)"/><rect y="590" width="1600" height="50" fill="#BFB7A7"/><rect y="588" width="1600" height="4" fill="${YEL}"/>`;
  // lamps
  [300,800,1300].forEach(x=> s+=`<path d="M${x} 130 V170" stroke="#3A3A38" stroke-width="3"/><path d="M${x-34} 196 L${x-18} 170 H${x+18} L${x+34} 196Z" fill="#3A3A38"/><path d="M${x-34} 196 L${x-260} 760 H${x+260} L${x+34} 196Z" fill="url(#s2lamp)" class="glow"/><ellipse cx="${x}" cy="197" rx="30" ry="5" fill="#FFF4D0"/>`);
  // branding on wall
  s += `<rect x="604" y="158" width="272" height="74" fill="#EEECE6" stroke="${INK}" stroke-width="2"/>`+scLogo(616,166,58)+T(686,192,'SAFE CORNER',{wide:1,w:800,s:17})+`<rect x="686" y="200" width="176" height="2" fill="${INK}"/>`+T(686,222,'საწყობი №2',{s:14});
  s += `<rect x="900" y="160" width="180" height="70" fill="${YEL}"/>`+T(990,190,'უსაფრთხოება',{a:'middle',s:16,w:800})+T(990,214,'კადრში.',{a:'middle',s:16,w:800});
  // dock door (w12)
  s += `<rect x="600" y="300" width="280" height="290" fill="#8F877A"/>`;
  if(on('w12')){
    s += `<rect x="610" y="310" width="260" height="280" fill="url(#s2out)"/><rect x="610" y="520" width="260" height="70" fill="#A7B8A0"/><path d="M610 470 Q700 440 760 470 T870 460 V520 H610Z" fill="#C9D3BF"/>`;
    s += `<rect x="610" y="310" width="260" height="26" fill="#A7A091"/>${[0,1].map(i=>`<path d="M610 ${318+i*9} H870" stroke="#8F877A" stroke-width="2"/>`).join('')}`;
    s += `<rect x="600" y="584" width="280" height="8" fill="${YEL}"/><rect x="600" y="592" width="280" height="48" fill="#4A4A48"/>`;
  } else {
    s += `<rect x="610" y="310" width="260" height="280" fill="#B7B0A2"/>`;
    for(let y=318;y<590;y+=14) s+=`<path d="M610 ${y} H870" stroke="#A39C8D" stroke-width="3"/>`;
    s += `<rect x="725" y="570" width="30" height="10" fill="#6E6B64"/><path d="M600 600 H880" stroke="${YEL}" stroke-width="5"/><path d="M600 612 H880" stroke="#3A3A38" stroke-width="3" stroke-dasharray="10 8"/>`;
  }
  s += T(740,292,'დოკი 1',{a:'middle',s:13,w:800,c:'#3A3A38'});
  // exit door + sign (w6)
  s += `<rect x="928" y="470" width="82" height="120" fill="#6E8A9B" stroke="${INK}" stroke-width="2"/><path d="M938 532 h22" stroke="#DADADA" stroke-width="5"/><rect x="918" y="436" width="102" height="28" fill="#008A4B"/>`+isoSign('E','exit',920,438,24)+T(983,455,'გასასვლელი',{a:'middle',s:9.5,w:800,c:'#fff'});
  if(on('w6')) s += pallet(924,640,92)+stack(926,630,88,2,3,'#B89363');
  // extinguisher (w7)
  s += isoSign('F','ext',1039,490,28)+`<rect x="1043" y="530" width="20" height="48" rx="7" fill="#D8432B" stroke="${INK}" stroke-width="1.5"/><path d="M1047 530 v-8 h12" stroke="${INK}" stroke-width="3" fill="none"/>`;
  if(on('w7')) s += pallet(1022,646,70)+stack(1024,636,66,2,2,'#B48E5E');
  else s += `<path d="M1030 640 h46 v-6 h-46z" fill="#D8432B" opacity=".6"/>`;
  // ---- LEFT RACK ----
  const rack=(x0,x1,bays)=>{ let r=''; const w=(x1-x0)/bays;
    for(let i=0;i<=bays;i++){ const x=x0+i*w; r+=`<rect x="${x-6}" y="140" width="12" height="500" fill="${BLUE}"/>`; for(let y=160;y<630;y+=22) r+=`<rect x="${x-2}" y="${y}" width="4" height="8" fill="#244A6E"/>`; }
    [300,460,620].forEach(y=> r+=`<rect x="${x0}" y="${y}" width="${x1-x0}" height="13" fill="${OR}" stroke="#B5501F" stroke-width="1.5"/>`);
    return r; };
  s += rack(40,520,3);
  // contents left rack
  s += pallet(46,300,148)+(on('w5')? '' : stack(48,290,144,3,2,'#C8A06A'));
  if(on('w5')) [212,280].forEach(x=> s+=`<rect x="${x}" y="196" width="58" height="94" rx="6" fill="#55636E" stroke="${INK}" stroke-width="2"/><path d="M${x} 222 h58 M${x} 264 h58" stroke="#3A464F" stroke-width="3"/><rect x="${x+10}" y="234" width="38" height="20" fill="${YEL}"/>`+T(x+29,248,'250კგ',{a:'middle',s:10,w:900}));
  else s += pallet(206,300,148)+stack(208,290,144,3,2,'#D1AC77');
  s += pallet(366,300,148)+stack(368,290,144,2,2,'#BE9862');
  s += pallet(46,460,148,on('w10'))+(on('w10')? `<g transform="rotate(6 120 440)">${stack(52,446,140,3,2,'#C8A06A')}</g>` : stack(48,450,144,3,2,'#C8A06A'));
  s += pallet(206,460,148)+`<rect x="210" y="380" width="140" height="70" fill="#CFE0E6" opacity=".6" stroke="#9DB8BD"/>`+stack(212,450,136,4,1,'#D1AC77');
  s += pallet(366,460,148)+stack(368,450,144,3,2,'#C39A63');
  s += pallet(46,620,148)+[60,100,140].map(x=>`<rect x="${x}" y="540" width="34" height="70" rx="6" fill="#2F6DB5" stroke="${INK}" stroke-width="1.5"/>`).join('');
  s += pallet(206,620,148)+stack(208,610,144,3,2,'#C8A06A');
  s += pallet(366,620,148)+stack(368,610,144,2,1,'#B89363');
  // w3 damaged upright at x=360
  if(on('w3')) s += `<rect x="352" y="540" width="16" height="100" fill="#E9E5DC"/><path d="M360 540 L360 570 Q372 588 356 606 L360 640" stroke="${BLUE}" stroke-width="12" fill="none"/><path d="M352 586 l14 -6 M350 598 l16 2" stroke="#C9C2B4" stroke-width="2"/>`;
  else s += `<path d="M346 640 v-34 h28 v34" fill="${YEL}" stroke="${INK}" stroke-width="2"/>`;
  [200,520].forEach(x=> s+=`<path d="M${x-14} 640 v-30 h28 v30" fill="${YEL}" stroke="${INK}" stroke-width="2"/>`);
  s += `<rect x="470" y="466" width="40" height="18" fill="${YEL}"/>`+T(490,479,'1000კგ',{a:'middle',s:9,w:900});
  // ---- RIGHT RACK ----
  s += rack(1100,1580,3);
  s += pallet(1106,300,148)+stack(1108,290,144,3,2,'#C8A06A');
  s += pallet(1266,300,148)+stack(1268,290,144,2,2,'#D1AC77');
  s += pallet(1426,300,148)+stack(1428,290,144,3,1,'#BE9862');
  s += pallet(1106,460,148)+stack(1108,450,144,3,2,'#C39A63');
  s += pallet(1266,460,148)+stack(1268,450,144,3,1,'#C8A06A');
  s += pallet(1426,460,148)+stack(1428,450,144,2,2,'#D1AC77');
  s += pallet(1106,620,148)+stack(1108,610,144,3,2,'#C8A06A');
  s += pallet(1266,620,148)+[1280,1320,1360,1400].map(x=>`<rect x="${x}" y="545" width="32" height="65" rx="6" fill="#4E8A5A" stroke="${INK}" stroke-width="1.5"/>`).join('');
  s += pallet(1426,620,148)+stack(1428,610,144,3,2,'#B89363');
  [1100,1260,1420,1580].forEach(x=> s+=`<path d="M${x-14} 640 v-30 h28 v30" fill="${YEL}" stroke="${INK}" stroke-width="2"/>`);
  // w8 climbing / rolling ladder
  if(on('w8')) s += person(1330,470,1,{h:null,pose:'climb',f:1,shirt:'#5B6E5A',skin:SK[2]});
  else {
    s += `<g stroke="#9AA3A8" stroke-width="6" fill="none"><path d="M1290 640 L1312 400 M1360 640 L1360 400 M1312 400 H1376 M1312 380 V400 M1376 360 V430"/></g>`;
    for(let i=0;i<6;i++) s+=`<path d="M${1294+i*3} ${610-i*40} H1360" stroke="#9AA3A8" stroke-width="5"/>`;
    s += `<circle cx="1292" cy="642" r="6" fill="#3A3A38"/><circle cx="1360" cy="642" r="6" fill="#3A3A38"/>`+person(1340,400,1,{h:null,f:1,shirt:'#5B6E5A',skin:SK[2]});
  }
  // ---- FLOOR ----
  s += `<rect y="640" width="1600" height="360" fill="url(#s2floor)"/>`;
  s += `<path d="M0 700 H1600" stroke="${YEL}" stroke-width="6"/><path d="M0 940 H420 M860 940 H1600" stroke="${YEL}" stroke-width="6"/>`;
  s += `<path d="M420 940 V1000 M860 940 V1000" stroke="${YEL}" stroke-width="6"/>`;
  s += `<g fill="#BDB59F" opacity=".9"><circle cx="640" cy="958" r="6"/><path d="M634 966 h12 l4 18 h-6 l-4 -10 l-4 10 h-6z"/></g>`+T(640,996,'ფეხით მოსიარულეთა ბილიკი',{a:'middle',s:11,w:700,c:'#A69E88'});
  s += `<path d="M1180 770 l40 0 l0 -10 l22 16 l-22 16 l0 -10 l-40 0z" fill="#BDB59F" opacity=".8"/>`;
  s += isoSign('W','forklift',536,250,50)+isoSign('M','vest',540,320,40)+T(560,378,'სასიგნალო',{a:'middle',s:8,w:800})+T(560,389,'ჟილეტი',{a:'middle',s:8,w:800});
  // details: notice board, empty pallets, pallet jack, wall clock
  s += `<rect x="1004" y="290" width="88" height="110" fill="#FBFAF7" stroke="${INK}" stroke-width="2"/><rect x="1004" y="290" width="88" height="20" fill="#2F6DB5"/>`+T(1048,304,'წესები',{a:'middle',s:10,w:800,c:'#fff'});
  for(let i=0;i<6;i++) s+=`<rect x="1014" y="${320+i*12}" width="${60-(i%3)*12}" height="4" fill="#CFCBC2"/>`;
  s += `<circle cx="1048" cy="250" r="20" fill="#FBFAF7" stroke="${INK}" stroke-width="3"/><path d="M1048 250 V236 M1048 250 L1058 256" stroke="${INK}" stroke-width="2.5"/>`;
  s += [0,1,2,3,4].map(i=>pallet(884,946-i*12,100)).join('');
  s += shadow(500,720,60)+`<path d="M440 716 H556 V706 H452Z" fill="#E8692F" stroke="${INK}" stroke-width="1.5"/><path d="M452 706 L436 640" stroke="#3A3A38" stroke-width="5"/><path d="M426 640 h20" stroke="#1A1A1A" stroke-width="6" stroke-linecap="round"/><circle cx="458" cy="720" r="6" fill="#1A1A1A"/><circle cx="548" cy="720" r="5" fill="#1A1A1A"/>`;
  // w9 spill
  s += `<path d="M700 838 q30 -16 70 -8 t60 10 q10 12 -20 18 t-80 4 q-34 -6 -30 -24z" fill="#5E6A73" opacity=".7"/><path d="M720 838 q30 -6 60 0" stroke="#9AA7AF" stroke-width="3" fill="none"/>`;
  if(!on('w9')) s += `<path d="M826 862 L840 806 L854 862" stroke="${YEL}" stroke-width="5" fill="none"/>`+isoSign('W','slip',820,800,40);
  // w4 leaning stack
  s += pallet(820,800,104);
  s += on('w4') ? `<g transform="rotate(-9 830 790)">${stack(822,790,100,2,4,'#C8A06A')}</g>` : stack(822,790,100,2,4,'#C8A06A');
  // w1 forklift A (person on forks)
  const forky = on('w1') ? 500 : 632;
  s += shadow(680,646,110,.18);
  s += `<rect x="586" y="330" width="8" height="310" fill="#3A3A38"/><rect x="598" y="330" width="8" height="310" fill="#3A3A38"/>`;
  s += `<rect x="560" y="${forky-50}" width="10" height="50" fill="#3A3A38"/><rect x="500" y="${forky-6}" width="92" height="7" fill="#2E333B"/>`;
  s += pallet(500,forky-6,84);
  if(on('w1')) s += person(540,forky-16,.95,{h:null,pose:'reach',f:-1,shirt:'#8A5A44',skin:SK[1]});
  else s += stack(502,forky-16,80,2,2,'#C39A63');
  s += `<path d="M606 640 V560 Q606 540 626 540 H730 Q752 540 752 566 V640Z" fill="${YEL}" stroke="${INK}" stroke-width="2"/><rect x="730" y="560" width="40" height="80" fill="#3A3A38"/>`;
  s += `<path d="M616 540 V440 H716 V540 M622 440 L710 440" stroke="#2E333B" stroke-width="6" fill="none"/>`;
  s += `<rect x="652" y="500" width="40" height="10" fill="#2E333B"/><rect x="674" y="470" width="14" height="40" fill="#2E333B"/>`;
  s += `<circle cx="664" cy="484" r="11" fill="${SK[0]}"/><path d="M652 482 C652 470 676 468 676 480Z" fill="#2E333B"/><rect x="656" y="494" width="18" height="28" fill="${YEL}"/><path d="M660 506 h12" stroke="#fff" stroke-width="3"/>`;
  s += `<circle cx="640" cy="636" r="22" fill="#1A1A1A"/><circle cx="640" cy="636" r="9" fill="#8F877A"/><circle cx="730" cy="640" r="18" fill="#1A1A1A"/><circle cx="730" cy="640" r="7" fill="#8F877A"/>`;
  s += `<circle cx="700" cy="436" r="6" fill="#E8692F" class="blink"/>`;
  // w11 lifting
  s += person(1000,780,1,{pose:on('w11')?'liftBad':'liftOk',f:1,shirt:'#4E6E95',skin:SK[0],h:null});
  s += on('w11') ? cbox(1040,742,46,36,'#B89363') : cbox(1018,732,44,34,'#B89363');
  // packing desk + w14 worker + w13 cords
  s += person(190,900,1.05,{h:null,vest:on('w14')?false:YEL,shirt:'#7A4B3A',skin:SK[3],f:1,pose:'carry',hair:'#3A2C24'});
  s += `<rect x="50" y="836" width="300" height="14" fill="#9B7B55" stroke="#6E5236" stroke-width="2"/><rect x="60" y="850" width="10" height="70" fill="#6E6B64"/><rect x="330" y="850" width="10" height="70" fill="#6E6B64"/>`;
  s += `<rect x="70" y="796" width="62" height="40" fill="#3A3A38"/><rect x="76" y="802" width="50" height="28" fill="#9CB6BD"/><rect x="96" y="836" width="10" height="4" fill="#3A3A38"/>`;
  s += `<rect x="250" y="806" width="70" height="30" fill="#EEECE6" stroke="#8F877A" stroke-width="2"/><rect x="262" y="800" width="46" height="8" fill="#BDB7AA"/>`;
  s += cbox(150,800,60,36,'#C8A06A');
  s += `<rect x="388" y="790" width="22" height="34" fill="#F4F3EF" stroke="#8F877A" stroke-width="2"/><circle cx="395" cy="802" r="2.5" fill="#3A3A38"/><circle cx="403" cy="802" r="2.5" fill="#3A3A38"/>`;
  if(on('w13')){
    s += `<path d="M398 824 C400 870 360 880 330 900 S290 930 320 940" stroke="#1A1A1A" stroke-width="4" fill="none"/>`;
    s += `<rect x="314" y="928" width="60" height="16" rx="3" fill="#F4F3EF" stroke="#6E6B64" stroke-width="2"/><rect x="360" y="900" width="56" height="15" rx="3" fill="#F4F3EF" stroke="#6E6B64" stroke-width="2" transform="rotate(-14 388 908)"/>`;
    s += `<path d="M330 928 C320 880 300 870 260 850 M346 928 C350 890 380 890 384 906 M402 900 C420 880 380 870 330 852 M372 904 C360 870 300 870 120 850" stroke="#1A1A1A" stroke-width="3" fill="none"/>`;
    s += `<path d="M392 892 l6 -10 l-1 8 l7 -9" stroke="${YEL}" stroke-width="2.5" fill="none" class="flick"/>`;
  } else s += `<path d="M398 824 C400 850 360 850 330 852" stroke="#1A1A1A" stroke-width="4" fill="none"/>`;
  // w15 forklift B + w2 pedestrian
  s += shadow(1150,946,120,.18);
  s += `<path d="M1060 940 V860 Q1060 840 1080 840 H1180 Q1202 840 1202 866 V940Z" fill="${YEL}" stroke="${INK}" stroke-width="2"/><rect x="1040" y="860" width="30" height="80" fill="#3A3A38"/>`;
  s += `<path d="M1070 840 V740 H1170 V840" stroke="#2E333B" stroke-width="6" fill="none"/><rect x="1206" y="640" width="8" height="300" fill="#3A3A38"/><rect x="1218" y="640" width="8" height="300" fill="#3A3A38"/>`;
  s += `<circle cx="1120" cy="786" r="11" fill="${SK[2]}"/><path d="M1108 784 C1108 772 1132 770 1132 782Z" fill="${YEL}"/><rect x="1112" y="796" width="18" height="30" fill="${YEL}"/><path d="M1130 806 l22 10" stroke="#2E333B" stroke-width="6"/>`;
  s += `<rect x="1226" y="926" width="96" height="7" fill="#2E333B"/>`+pallet(1230,926,88);
  s += on('w15') ? stack(1232,916,84,2,6,'#C39A63') : stack(1232,916,84,2,1,'#C39A63');
  s += `<circle cx="1094" cy="938" r="20" fill="#1A1A1A"/><circle cx="1094" cy="938" r="8" fill="#8F877A"/><circle cx="1180" cy="940" r="18" fill="#1A1A1A"/><circle cx="1180" cy="940" r="7" fill="#8F877A"/><circle cx="1150" cy="736" r="6" fill="#E8692F" class="blink"/>`;
  if(on('w2')) s += person(1350,962,1.05,{h:null,pose:'phone',f:-1,shirt:'#56616E',skin:SK[0],long:true,hair:'#4A3424'});
  else s += person(560,985,1.05,{h:null,pose:'walk',f:1,shirt:'#56616E',skin:SK[0],long:true,hair:'#4A3424'});
  // extra people (OK)
  s += person(1500,962,1.05,{h:null,f:-1,shirt:'#3E4A5C',skin:SK[1],pose:'carry'})+cbox(1452,880,40,30,'#C8A06A');
  return s;
}
});
