// INKLAKE FISHING — rebuilt from scratch on the top-1-10 cover grammar.
// One rule drives everything: bank a catch to ink its lake spot; snap the
// line and the spot stays blank. The banner states the rule, the PLAN strip
// prices it, and the fish's NEXT/THEN intent moves the tension that decides
// BANK vs SNAP. Counts in the footer are the real content tables below.
const cv=document.getElementById('c'),x=cv.getContext('2d');
const W=1280,H=873,qs=new URLSearchParams(location.search);
let scene=Math.min(4,Math.max(1,+qs.get('s')||1)),t=0,msg='';
let tension=72,coins=0,day=4,inked=8,caught=18;

// Real content tables — footer counts are read straight from these.
const SPECIES=['GILDED KOI','INK STURGEON','PEARL TROUT','EMBER CATFISH','JADE PIKE','MOON EEL','COPPER PERCH','VELVET TENCH','GLASS MINNOW','AMBER BREAM','SABLE LOACH','CORAL DACE','IVORY RUDD','SLATE BARBEL','HONEY GUDGEON','MIST HERRING','RUBY ROACH','OPAL CHUB','BRONZE IDE','PEWTER VIMBA','SCARLET BLEAK','AZURE ZANDER','GILDED BURBOT','INK LEVIATHAN'];
const BOSSES=[['GILDED KOI',42.6,200,1330],['EMBER CATFISH',61.4,350,2510],['INK LEVIATHAN',88.8,500,3850]];
const SPOTS=['REED GATE','PEARL FALLS','OLD PIER','LOTUS BAY','SUNKEN BELL','HERON MARSH','GLASS SHOAL','EMBER COVE','MOON INLET','CEDAR POINT','INK DEEP','LEVIATHAN PIT'];
const BAITS=['GOLD WORM','INK LURE','PEARL CHARM','EMBER MOTH','JADE GRUB','MOON SHRIMP','COPPER FLY','VELVET ROE','GLASS CRICKET'];
const DAYS=7;
const bankOf=b=>Math.round(b[1]*b[2])+b[3]; // kg price + ink-spot bonus, exact

const INK='#14213d',CREAM='#fff6e0',GOLD='#ffb703',RED='#d90429',TEAL='#0a9396',DEEP='#073b4c';
function rr(a,b,w,h,r){x.beginPath();x.roundRect(a,b,w,h,r)}
function box(a,b,w,h,fill,stroke,lw){rr(a,b,w,h,14);x.fillStyle=fill;x.fill();x.lineWidth=lw||4;x.strokeStyle=stroke||INK;x.stroke()}
function txt(s,a,b,size,col,align){x.font='900 '+size+'px Georgia,serif';x.textAlign=align||'left';x.lineJoin='round';x.lineWidth=Math.max(1.5,size/13);x.strokeStyle='rgba(10,16,32,.88)';x.strokeText(s,a,b);x.fillStyle=col;x.fillText(s,a,b)}
function grad(a,b,c,d,stops){const g=x.createLinearGradient(a,b,c,d);stops.forEach(s=>g.addColorStop(s[0],s[1]));return g}
function star(a,b,r,col){x.save();x.translate(a,b);x.fillStyle=col;x.beginPath();for(let i=0;i<16;i++){const an=i*Math.PI/8,rad=i%2?r*.38:r;x.lineTo(Math.cos(an)*rad,Math.sin(an)*rad)}x.closePath();x.fill();x.restore()}

// Clean painted arena: flat shapes, one palette, big silhouettes.
function arena(horizon){
  x.fillStyle=grad(0,100,0,horizon,[[0,'#ffe5b4'],[.6,'#ffb26b'],[1,'#f4845f']]);x.fillRect(0,100,W,horizon-100);
  x.fillStyle='#fff3b0';x.beginPath();x.arc(1085,205,72,0,7);x.fill();
  x.fillStyle='rgba(255,209,102,.35)';x.beginPath();x.arc(1085,205,108,0,7);x.fill();
  const ridge=(base,peak,col)=>{x.fillStyle=col;x.beginPath();x.moveTo(-20,base);
    [[170,base-peak],[340,base-peak*.42],[540,base-peak*1.05],[730,base-peak*.48],[930,base-peak*.9],[1120,base-peak*.4],[1300,base-peak*.72]].forEach(p=>x.lineTo(p[0],p[1]));
    x.lineTo(1300,base);x.closePath();x.fill()};
  ridge(horizon,235,'#5e60ce');ridge(horizon,165,'#118ab2');ridge(horizon,95,DEEP);
  x.fillStyle='#f8f9fa';[[170,horizon-235],[540,horizon-247],[930,horizon-212]].forEach(p=>{
    x.beginPath();x.moveTo(p[0]-44,p[1]+48);x.lineTo(p[0],p[1]);x.lineTo(p[0]+44,p[1]+48);x.lineTo(p[0]+14,p[1]+30);x.lineTo(p[0],p[1]+54);x.lineTo(p[0]-16,p[1]+30);x.fill()});
  for(let i=0;i<30;i++){const px=18+i*44,py=horizon-6-((i*29)%20),s=.75+((i*13)%10)/16;
    x.fillStyle=i%2?'#064e3b':'#065f46';x.fillRect(px-3*s,py,6*s,22*s);
    for(let k=0;k<3;k++){const w=(40-k*9)*s,y0=py-k*22*s;x.beginPath();x.moveTo(px-w/2,y0);x.lineTo(px,y0-36*s);x.lineTo(px+w/2,y0);x.fill()}}
  x.fillStyle=grad(0,horizon,0,612,[[0,'#48cae4'],[.45,'#0096c7'],[1,'#023e8a']]);x.fillRect(0,horizon,W,612-horizon);
  for(let i=0;i<54;i++){const px=(i*149+t*(i%3+1))%W,py=horizon+18+(i*47)%Math.max(30,580-horizon);
    x.strokeStyle=i%4?'rgba(255,255,255,.4)':'rgba(255,209,102,.6)';x.lineWidth=3;
    x.beginPath();x.arc(px,py,15+(i%5)*7,Math.PI*1.08,Math.PI*1.62);x.stroke()}
}
function bigFish(cx,cy,s,c1,c2){
  x.save();x.translate(cx,cy);x.scale(-s,s);x.rotate(-.1);
  x.fillStyle=c2; // tail + fins first, one painted silhouette
  x.beginPath();x.moveTo(-150,0);x.quadraticCurveTo(-255,-110,-275,-140);x.quadraticCurveTo(-220,-25,-265,120);x.quadraticCurveTo(-205,60,-150,16);x.fill();
  x.beginPath();x.moveTo(-40,-80);x.quadraticCurveTo(30,-175,115,-95);x.quadraticCurveTo(25,-72,-40,-80);x.fill();
  x.beginPath();x.moveTo(15,72);x.quadraticCurveTo(75,160,140,80);x.quadraticCurveTo(65,58,15,72);x.fill();
  const g=x.createLinearGradient(-170,-110,210,110);g.addColorStop(0,c2);g.addColorStop(.5,c1);g.addColorStop(1,'#fff3b0');
  x.fillStyle=g;x.beginPath();x.moveTo(-168,0);x.quadraticCurveTo(-70,-122,85,-95);x.quadraticCurveTo(195,-55,208,0);
  x.quadraticCurveTo(195,60,78,97);x.quadraticCurveTo(-78,122,-168,0);x.fill();
  x.lineWidth=6;x.strokeStyle=INK;x.stroke();
  x.lineWidth=3;for(let r=0;r<6;r++)for(let i=0;i<9;i++){const px=-122+i*35+(r%2)*17,py=-64+r*26;
    x.strokeStyle=r%2?'rgba(255,255,255,.55)':'rgba(90,40,0,.35)';x.beginPath();x.arc(px,py,20,Math.PI*.05,Math.PI*.95);x.stroke()}
  x.fillStyle='rgba(255,255,255,.32)';[-72,8,86].forEach(px=>{x.beginPath();x.ellipse(px,0,17,84,.16,0,7);x.fill()});
  x.strokeStyle=INK;x.lineWidth=6;x.beginPath();x.arc(120,0,60,-1.15,1.15);x.stroke();
  x.fillStyle='#fff';x.beginPath();x.arc(152,-30,25,0,7);x.fill();
  x.fillStyle=INK;x.beginPath();x.arc(160,-30,12,0,7);x.fill();
  x.fillStyle='#fff';x.beginPath();x.arc(164,-35,4,0,7);x.fill();
  x.strokeStyle='#7f1d1d';x.lineWidth=7;x.beginPath();x.arc(198,14,23,.4,2.2);x.stroke();
  x.strokeStyle=INK;x.lineWidth=4;x.beginPath();
  x.moveTo(192,30);x.quadraticCurveTo(248,60,288,36);x.moveTo(190,40);x.quadraticCurveTo(238,90,282,84);x.stroke();
  x.fillStyle=c2;x.beginPath();x.moveTo(66,40);x.quadraticCurveTo(14,122,-58,108);x.quadraticCurveTo(4,56,66,40);x.fill();
  x.restore();
}
function anglerBoat(cx,cy,s){
  x.save();x.translate(cx,cy);x.scale(s,s);
  x.fillStyle='#7f4f24';x.beginPath();x.moveTo(-238,58);x.lineTo(242,58);x.lineTo(178,142);x.lineTo(-168,142);x.closePath();x.fill();
  x.lineWidth=6;x.strokeStyle=INK;x.stroke();
  for(let i=0;i<4;i++){x.strokeStyle=i%2?'#bc6c25':'#dda15e';x.lineWidth=8;x.beginPath();x.moveTo(-222+i*13,76+i*17);x.lineTo(226-i*15,76+i*17);x.stroke()}
  box(-212,12,112,46,CREAM,INK,4);txt('INKLAKE',-156,44,23,'#7f4f24','center');
  x.strokeStyle=INK;x.lineWidth=7;x.beginPath();x.moveTo(196,58);x.lineTo(196,-58);x.stroke();
  box(172,-92,48,52,GOLD,INK,4);star(196,-66,17,'#fff3b0');
  x.fillStyle='#bc6c25';x.fillRect(-128,-2,74,60);x.strokeStyle=INK;x.lineWidth=4;x.strokeRect(-128,-2,74,60);
  x.beginPath();x.moveTo(-128,-2);x.lineTo(-54,58);x.moveTo(-54,-2);x.lineTo(-128,58);x.stroke();
  // angler: one big painted figure
  x.fillStyle='#264653';x.fillRect(-38,6,30,72);x.fillRect(12,6,30,72);
  x.fillStyle=INK;x.fillRect(-50,72,50,18);x.fillRect(8,72,50,18);
  const g=x.createLinearGradient(0,-150,0,20);g.addColorStop(0,'#e76f51');g.addColorStop(1,'#9d0208');
  x.fillStyle=g;rr(-62,-148,124,164,28);x.fill();x.lineWidth=5;x.strokeStyle=INK;x.stroke();
  x.fillStyle='#f4a261';rr(-50,-122,40,46,9);x.fill();rr(12,-122,40,46,9);x.fill();rr(-50,-56,40,42,9);x.fill();rr(12,-56,40,42,9);x.fill();
  x.fillStyle=GOLD;[-104,-76,-48].forEach(py=>{x.beginPath();x.arc(0,py,6,0,7);x.fill()});
  x.fillStyle=GOLD;x.beginPath();x.ellipse(0,-156,44,18,0,0,7);x.fill();x.fillRect(26,-152,18,60);
  x.fillStyle='#f1c27d';x.beginPath();x.arc(0,-196,44,0,7);x.fill();
  x.fillStyle='#6d4c41';x.beginPath();x.arc(0,-172,35,.15,Math.PI-.15);x.fill();
  x.fillStyle=INK;x.beginPath();x.arc(-15,-204,5,0,7);x.arc(16,-204,5,0,7);x.fill();
  x.strokeStyle='#7f1d1d';x.lineWidth=4;x.beginPath();x.arc(0,-188,15,.25,Math.PI-.25);x.stroke();
  x.fillStyle=TEAL;x.beginPath();x.ellipse(0,-234,76,19,0,0,7);x.fill();rr(-44,-292,88,64,18);x.fill();
  x.fillStyle='#e9c46a';x.fillRect(-44,-242,88,15);star(50,-264,14,RED);
  x.strokeStyle='#e76f51';x.lineWidth=27;x.lineCap='round';
  x.beginPath();x.moveTo(44,-118);x.lineTo(118,-80);x.moveTo(-44,-112);x.lineTo(76,-50);x.stroke();
  x.fillStyle='#f1c27d';x.beginPath();x.arc(120,-78,16,0,7);x.arc(78,-48,16,0,7);x.fill();
  x.restore();
}
function rodLine(x0,y0,x1,y1,mx,my){
  x.lineCap='round';x.strokeStyle=INK;x.lineWidth=10;
  x.beginPath();x.moveTo(x0,y0);x.quadraticCurveTo((x0+x1)/2,(y0+y1)/2-95,x1,y1);x.stroke();
  x.strokeStyle='#e9c46a';x.lineWidth=4;
  x.beginPath();x.moveTo(x0,y0);x.quadraticCurveTo((x0+x1)/2,(y0+y1)/2-95,x1,y1);x.stroke();
  x.fillStyle='#adb5bd';x.beginPath();x.arc(x0+44,y0+28,25,0,7);x.fill();
  x.fillStyle=INK;x.beginPath();x.arc(x0+44,y0+28,11,0,7);x.fill();
  const cx=(x1+mx)/2+52,cy=(y1+my)/2+42;
  x.strokeStyle='rgba(10,16,32,.92)';x.lineWidth=8;
  x.beginPath();x.moveTo(x1,y1);x.quadraticCurveTo(cx,cy,mx,my);x.stroke();
  x.strokeStyle='#fff';x.lineWidth=3.6;
  x.beginPath();x.moveTo(x1,y1);x.quadraticCurveTo(cx,cy,mx,my);x.stroke();
  x.strokeStyle='#e5e7eb';x.lineWidth=6;x.beginPath();x.arc(mx,my,14,Math.PI*.15,Math.PI*1.55);x.stroke();
  x.fillStyle=RED;x.beginPath();x.arc(mx,my,8,0,7);x.fill();star(mx-22,my-26,13,'#fff');
}
function splash(cx,cy,s){
  for(let i=0;i<40;i++){const a=-Math.PI*(i/40),r=(66+((i*37)%126))*s;
    x.fillStyle=i%3?'rgba(255,255,255,.92)':'rgba(144,224,239,.95)';
    x.beginPath();x.arc(cx+Math.cos(a)*r*1.5,cy+Math.sin(a)*r*.52,4+(i%5)*2.4,0,7);x.fill()}
  x.strokeStyle='rgba(255,255,255,.88)';for(let i=0;i<4;i++){x.lineWidth=4-i*.6;
    x.beginPath();x.ellipse(cx,cy+8,148*s+i*54*s,27*s+i*10*s,0,0,7);x.stroke()}
}
function coinIcon(cx,cy,s){x.save();x.translate(cx,cy);x.scale(s,s);
  const g=x.createRadialGradient(-8,-8,2,0,0,30);g.addColorStop(0,'#fff3b0');g.addColorStop(1,'#f59e0b');
  x.fillStyle=g;x.beginPath();x.arc(0,0,29,0,7);x.fill();x.lineWidth=4;x.strokeStyle='#92400e';x.stroke();
  txt('¢',0,13,36,'#92400e','center');x.restore()}

// --- Cover grammar: rule banner -> arena action -> PLAN -> tension -> footer
function banner(){
  x.fillStyle=RED;x.fillRect(0,0,W,66);x.fillStyle=GOLD;x.fillRect(0,66,W,5);
  txt('BANK A CATCH TO INK ITS SPOT — SNAP, THE SPOT STAYS BLANK',640,47,36,'#ffffff','center');
}
function subHud(right){
  x.fillStyle=DEEP;x.fillRect(0,71,W,42);
  txt('INKLAKE FISHING',24,102,27,GOLD);
  txt('DAY '+day+'/'+DAYS+'  ·  LAKE INKED '+inked+'/'+SPOTS.length+'  ·  SPECIES '+caught+'/'+SPECIES.length,470,102,23,'#caf0f8');
  coinIcon(1052,92,.62);txt(right,1088,103,27,'#ffffff');
}
function plan(eq){
  box(12,612,1256,68,CREAM,RED,5);
  txt('PLAN',92,660,36,RED,'center');txt(eq,712,660,33,DEEP,'center');
}
function tensionRow(label){
  x.fillStyle=DEEP;x.fillRect(0,688,W,58);
  txt(label,24,727,25,'#caf0f8');
  rr(300,704,760,26,13);x.fillStyle='#0b1d2a';x.fill();
  const g=x.createLinearGradient(300,0,1060,0);g.addColorStop(0,'#06d6a0');g.addColorStop(.65,GOLD);g.addColorStop(1,RED);
  rr(300,704,760*Math.min(100,tension)/100,26,13);x.fillStyle=g;x.fill();
  txt(tension+'%',1256,732,40,tension>85?'#ff5964':GOLD,'right');
}
function footer(){
  x.fillStyle=INK;x.fillRect(0,746,W,127);x.fillStyle=GOLD;x.fillRect(0,746,W,5);
  txt(SPECIES.length+' SPECIES · '+BOSSES.length+' BOSSES · '+SPOTS.length+' SPOTS · '+BAITS.length+' BAITS · '+DAYS+' DAYS',640,810,44,GOLD,'center');
  txt('CATCH → SELL / LOG → UPGRADE → BOSS   ·   SPACE REEL · ←→ STEER',640,854,23,'#caf0f8','center');
}
function intent(cx,cy,next,then){
  box(cx-232,cy-36,464,72,INK,'#c77dff',5);
  txt('NEXT '+next+'  →  THEN '+then,cx,cy+12,29,'#e0aaff','center');
}
function giant(cx,cy,big,small){
  x.save();x.translate(cx,cy);x.rotate(-.09);
  txt(big,0,30,112,'#ffffff','center');txt(small,0,90,46,'#ffd60a','center');x.restore();
}
function baitHand(){
  // depth on frame 1: the 1-of-3 bait hand you are fishing from
  const hand=[['GOLD WORM','+40% RARE'],['INK LURE','BOSS FIRST'],['PEARL','+INK BONUS']];
  hand.forEach((c,i)=>{const px=22+i*150;
    box(px,468,138,132,i===1?'#fff3b0':CREAM,i===1?RED:INK,i===1?6:4);
    if(i===0){x.strokeStyle='#ff8fab';x.lineWidth=13;x.lineCap='round';x.beginPath();
      x.moveTo(px+34,532);x.quadraticCurveTo(px+58,492,px+78,524);x.quadraticCurveTo(px+94,548,px+106,502);x.stroke()}
    if(i===1)bigFish(px+69,522,.2,'#ffafcc','#7209b7');
    if(i===2){x.fillStyle='#4cc9f0';x.beginPath();x.moveTo(px+69,552);x.lineTo(px+36,512);x.lineTo(px+52,488);
      x.lineTo(px+88,488);x.lineTo(px+104,512);x.closePath();x.fill();star(px+94,494,12,'#fff')}
    txt(c[0],px+69,576,19,DEEP,'center');txt(c[1],px+69,596,16,RED,'center')});
  box(122,438,240,30,INK,GOLD,3);txt('BAIT HAND 1 OF 3',242,461,19,'#ffffff','center');
}
function mapStrip(cx,cy){
  box(cx-218,cy-30,436,60,'rgba(255,246,224,.95)',INK,4);
  SPOTS.forEach((s,i)=>{const px=cx-188+i*34;
    x.fillStyle=i<inked?TEAL:'#ced4da';x.beginPath();x.arc(px,cy-4,13,0,7);x.fill();
    x.lineWidth=3;x.strokeStyle=INK;x.stroke();
    if(i===inked)star(px,cy-4,11,RED)});
  txt('NEXT SPOT '+(inked+1)+'/'+SPOTS.length,cx,cy+24,18,DEEP,'center');
}

function scene1(){
  const b=BOSSES[0];tension=72;
  arena(468);banner();subHud('0');
  mapStrip(248,158);
  anglerBoat(392,428,.92);
  splash(880,592,1.18);bigFish(880,408,1.32,GOLD,'#fb8500');
  giant(880,398,b[1].toFixed(1)+' KG','BANK +'+bankOf(b).toLocaleString('en-US'));
  intent(1002,178,'SURGE +18','DIVE');
  rodLine(500,352,812,222,612,420);
  baitHand();
  plan(b[1].toFixed(1)+' KG × '+b[2]+' + INK '+b[3].toLocaleString('en-US')+' = BANK '+bankOf(b).toLocaleString('en-US')+' · SURGE 72→90 · SNAP = 0');
  tensionRow('LINE TENSION');footer();
}
function scene2(){
  const b=BOSSES[0];tension=38;
  arena(468);banner();subHud(bankOf(b).toLocaleString('en-US'));
  box(70,140,1140,452,CREAM,INK,6);
  txt('SOLD + LOGGED — SPOT INKED!',640,202,46,DEEP,'center');
  bigFish(272,322,.58,GOLD,'#fb8500');txt(b[1].toFixed(1)+' KG',272,352,52,'#ffffff','center');txt('+'+bankOf(b).toLocaleString('en-US'),272,398,36,'#b45309','center');
  txt(b[0]+'  ·  SPECIES '+caught+'/'+SPECIES.length,790,262,27,RED,'center');
  txt(b[1].toFixed(1)+' KG × '+b[2]+' = '+(Math.round(b[1]*b[2])).toLocaleString('en-US')+'   +   INK SPOT '+b[3].toLocaleString('en-US')+'   =   BANK '+bankOf(b).toLocaleString('en-US'),790,318,29,DEEP,'center');
  mapStrip(640,382);
  txt('DRAFT 1 OF 3 BAITS FOR '+SPOTS[inked],640,470,32,DEEP,'center');
  [['GOLD WORM','+40% RARE FISH'],['INK LURE','BOSSES BITE FIRST'],['PEARL CHARM','INK BONUS +50%']].forEach((c,i)=>{
    const px=150+i*350;box(px,492,300,82,i===1?'#fff3b0':'#ffffff',i===1?RED:INK,i===1?6:4);
    txt(c[0],px+150,528,27,DEEP,'center');txt(c[1],px+150,558,20,RED,'center')});
  plan('SELL → LOG → DRAFT: NEXT SPOT PAYS ONLY IF YOU BANK IT');
  tensionRow('DAY '+day+' OF '+DAYS);footer();
}
function scene3(){
  tension=45;
  arena(468);banner();subHud(bankOf(BOSSES[0]).toLocaleString('en-US'));
  box(70,140,1140,452,CREAM,INK,6);
  txt('UPGRADE BEFORE THE BOSS GATE',640,202,46,DEEP,'center');
  const ups=[['ROD LV 4','TENSION CAP 90 → 100','2,400'],['LINE LV 3','SURGE +18 → +10','1,800'],['REEL LV 4','DIVE PULL −30%','2,100']];
  ups.forEach((u,i)=>{const px=120+i*370;
    box(px,232,330,190,i===1?'#fff3b0':'#ffffff',i===1?RED:INK,i===1?6:4);
    txt(u[0],px+165,292,34,DEEP,'center');txt(u[1],px+165,338,23,RED,'center');
    coinIcon(px+105,384,.72);txt(u[2],px+140,396,32,DEEP)});
  txt('LAKE MAP — '+inked+'/'+SPOTS.length+' SPOTS INKED · BOSS GATE AT '+SPOTS[11],640,478,30,DEEP,'center');
  SPOTS.forEach((s,i)=>{const px=150+i*90;
    x.fillStyle=i<inked?TEAL:(i===11?'#7209b7':'#ced4da');
    x.beginPath();x.arc(px,532,30,0,7);x.fill();x.lineWidth=4;x.strokeStyle=INK;x.stroke();
    txt(String(i+1),px,543,26,'#ffffff','center')});
  plan('UPGRADES MOVE THE INTENT: SURGE +18 BECOMES +10');
  tensionRow('LINE TENSION');footer();
}
function scene4(){
  const b=BOSSES[2];tension=91;
  arena(468);banner();subHud('48,250');
  anglerBoat(392,432,.9);
  splash(885,600,1.35);bigFish(885,405,1.52,'#7209b7','#10002b');
  giant(885,392,b[1].toFixed(1)+' KG','BANK +'+bankOf(b).toLocaleString('en-US'));
  intent(1002,178,'SNAP +9','DIVE');
  txt('⚠ BOSS 3/3 · '+b[0],300,168,36,'#ffffff','center');
  rodLine(492,356,790,218,548,418);
  baitHand();
  plan(b[1].toFixed(1)+' KG × '+b[2]+' + INK '+b[3].toLocaleString('en-US')+' = BANK '+bankOf(b).toLocaleString('en-US')+' · SNAP AT 100 · SNAP = 0');
  tensionRow('LINE TENSION');footer();
}
function draw(){t++;x.clearRect(0,0,W,H);[scene1,scene2,scene3,scene4][scene-1]();
  if(msg)txt(msg,640,640,34,GOLD,'center')}
addEventListener('keydown',e=>{
  if(e.key>='1'&&e.key<='4'){scene=+e.key;msg=''}
  if(e.code==='Space'){e.preventDefault();tension=Math.min(100,tension+9);
    msg=tension>=100?'LINE SNAPPED — SPOT STAYS BLANK':'REELING… '+tension+'%'}
  if(e.key==='ArrowLeft')tension=Math.max(5,tension-6);
  if(e.key==='ArrowRight')tension=Math.min(100,tension+4);
  if(e.key.toLowerCase()==='r'){scene=1;tension=55;msg='NEW LAKE!'}
  draw();
});
cv.addEventListener('click',()=>{scene=scene%4+1;msg='';draw()});
draw();setInterval(()=>{if(!qs.get('s'))draw()},140);
