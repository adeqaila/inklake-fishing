// INKLAKE FISHING — hand-written canvas game. Cast, hook, reel the ink lake.
const cv=document.getElementById('c'),x=cv.getContext('2d');
const W=1280,H=873,qs=new URLSearchParams(location.search);
let scene=+qs.get('s')||1, t=0, tension=72, caught=18, coins=9850, power=0, msg='';
const FISH=[['GILDED KOI','#ffb703','#fb8500',42.6],['INK STURGEON','#4361ee','#7209b7',38.2],['PEARL TROUT','#e0fbfc','#98c1d9',12.4],['EMBER CATFISH','#ef476f','#9d0208',27.9],['JADE PIKE','#06d6a0','#118ab2',19.7],['MOON EEL','#c77dff','#5a189a',9.8]];
function rr(a,b,w,h,r){x.beginPath();x.roundRect(a,b,w,h,r)}
function panel(a,b,w,h,fill,stroke){rr(a,b,w,h,16);x.fillStyle=fill;x.fill();x.lineWidth=3;x.strokeStyle=stroke||'#8a5a12';x.stroke();rr(a+5,b+5,w-10,h-10,12);x.lineWidth=1;x.strokeStyle='rgba(255,215,120,.75)';x.stroke()}
function txt(s,a,b,size,col,align,weight){x.font=(weight||900)+' '+size+'px Georgia,serif';x.textAlign=align||'left';x.lineWidth=Math.max(2,size/9);x.strokeStyle='rgba(40,20,0,.85)';x.strokeText(s,a,b);x.fillStyle=col;x.fillText(s,a,b)}
function grad(a,b,c,d,stops){const g=x.createLinearGradient(a,b,c,d);stops.forEach(s=>g.addColorStop(s[0],s[1]));return g}
function sparkle(a,b,r,col){x.save();x.translate(a,b);x.fillStyle=col||'#ffe66d';x.beginPath();for(let i=0;i<8;i++){const ang=i*Math.PI/4,rad=i%2?r*.32:r;x.lineTo(Math.cos(ang)*rad,Math.sin(ang)*rad)}x.closePath();x.fill();x.restore()}
function bg(){
 x.fillStyle=grad(0,0,0,H,[[0,'#ffe8b3'],[.34,'#ffb26b'],[.55,'#2a9d8f'],[1,'#073b4c']]);x.fillRect(0,0,W,H);
 // sun + rays
 x.save();x.translate(1040,150);for(let i=0;i<24;i++){x.rotate(Math.PI/12);x.fillStyle=i%2?'rgba(255,209,102,.20)':'rgba(255,209,102,.07)';x.beginPath();x.moveTo(0,0);x.lineTo(900,-28);x.lineTo(900,28);x.fill()}x.restore();
 let g=x.createRadialGradient(1040,150,10,1040,150,130);g.addColorStop(0,'#fffbe6');g.addColorStop(.55,'#ffd166');g.addColorStop(1,'rgba(255,209,102,0)');x.fillStyle=g;x.beginPath();x.arc(1040,150,130,0,7);x.fill();
 // mountains layered, snow, ink hatching
 const mtn=(base,h,col,snow)=>{x.fillStyle=col;x.beginPath();x.moveTo(-40,base);[[150,base-h],[300,base-h*.45],[470,base-h*1.05],[650,base-h*.5],[830,base-h*.95],[1010,base-h*.42],[1180,base-h*.8],[1330,base]].forEach(p=>x.lineTo(p[0],p[1]));x.lineTo(1330,base);x.fill();
  x.fillStyle=snow;[[150,base-h],[470,base-h*1.05],[830,base-h*.95],[1180,base-h*.8]].forEach(p=>{x.beginPath();x.moveTo(p[0]-52,p[1]+58);x.lineTo(p[0],p[1]);x.lineTo(p[0]+52,p[1]+58);x.lineTo(p[0]+18,p[1]+38);x.lineTo(p[0],p[1]+62);x.lineTo(p[0]-20,p[1]+36);x.fill()});
  x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=2;for(let i=0;i<26;i++){const px=(i*97)%W,py=base-h+40+(i*53)%(h-30);x.beginPath();x.moveTo(px,py);x.lineTo(px+34,py+16);x.stroke()}};
 mtn(470,300,'#5e60ce','#f1fa8c');mtn(500,230,'#118ab2','#ffffff');mtn(535,150,'#073b4c','#caf0f8');
 // pine forest silhouettes detailed
 for(let i=0;i<34;i++){const px=i*40+((i*37)%18),py=512+((i*29)%26),s=.7+((i*13)%10)/14;x.fillStyle=i%2?'#064e3b':'#065f46';x.fillRect(px-3*s,py,6*s,26*s);for(let k=0;k<4;k++){const w=(34-k*6)*s,y0=py-k*20*s;x.beginPath();x.moveTo(px-w/2,y0);x.lineTo(px,y0-34*s);x.lineTo(px+w/2,y0);x.fill()}}
 // lake
 x.fillStyle=grad(0,520,0,H,[[0,'#48cae4'],[.35,'#0096c7'],[1,'#023e8a']]);x.fillRect(0,520,W,H-520);
 for(let i=0;i<90;i++){const px=(i*137+t*(i%3+1))%W,py=535+(i*61)%315;x.strokeStyle=i%4?'rgba(255,255,255,.35)':'rgba(255,209,102,.55)';x.lineWidth=i%4?2:3;x.beginPath();x.arc(px,py,16+(i%5)*7,Math.PI*1.08,Math.PI*1.62);x.stroke()}
 // lily pads + lotus
 [[90,790],[210,835],[1130,815],[1215,760],[1020,845]].forEach((p,i)=>{x.fillStyle='#2d6a4f';x.beginPath();x.ellipse(p[0],p[1],54,17,.2,0,7);x.fill();x.fillStyle='#40916c';x.beginPath();x.ellipse(p[0]-6,p[1]-4,44,13,.2,0,7);x.fill();
  for(let k=-2;k<3;k++){x.fillStyle=k?'#ffafcc':'#ffc8dd';x.beginPath();x.ellipse(p[0]+k*11,p[1]-16-Math.abs(k)*-3,10,20,k*.45,0,7);x.fill()}x.fillStyle='#ffd166';x.beginPath();x.arc(p[0],p[1]-16,7,0,7);x.fill()});
}
function fish(cx,cy,s,flip,c1,c2,name){
 x.save();x.translate(cx,cy);x.scale(flip*s,s);x.rotate(-.12);
 // tail layered
 for(let k=0;k<3;k++){x.fillStyle=k%2?c2:c1;x.beginPath();x.moveTo(-150,0);x.quadraticCurveTo(-245,-95+k*18,-265,-125+k*42);x.quadraticCurveTo(-215,-20,-255,105-k*30);x.quadraticCurveTo(-205,55,-150,18);x.fill()}
 // fins
 x.fillStyle=c2;x.beginPath();x.moveTo(-30,-78);x.quadraticCurveTo(35,-165,105,-92);x.quadraticCurveTo(30,-70,-30,-78);x.fill();
 x.beginPath();x.moveTo(20,70);x.quadraticCurveTo(80,150,135,78);x.quadraticCurveTo(70,58,20,70);x.fill();
 // body
 let g=x.createLinearGradient(-170,-110,190,110);g.addColorStop(0,c2);g.addColorStop(.45,c1);g.addColorStop(1,'#fff3b0');x.fillStyle=g;x.beginPath();x.moveTo(-165,0);x.quadraticCurveTo(-70,-118,80,-92);x.quadraticCurveTo(190,-55,205,0);x.quadraticCurveTo(190,58,75,94);x.quadraticCurveTo(-75,118,-165,0);x.fill();x.lineWidth=5;x.strokeStyle='#5f370e';x.stroke();
 // scales rows
 x.lineWidth=2.4;for(let r=0;r<6;r++)for(let i=0;i<9;i++){const px=-120+i*34+(r%2)*17,py=-62+r*25;x.strokeStyle=r%2?'rgba(255,255,255,.55)':'rgba(90,40,0,.35)';x.beginPath();x.arc(px,py,19,Math.PI*.05,Math.PI*.95);x.stroke()}
 // stripes + gems
 x.fillStyle='rgba(255,255,255,.35)';[-70,10,85].forEach(px=>{x.beginPath();x.ellipse(px,0,17,82,.18,0,7);x.fill()});
 [[-35,-38],[38,28],[105,-30]].forEach(p=>{x.save();x.translate(p[0],p[1]);x.rotate(Math.PI/4);x.fillStyle='#ef476f';x.fillRect(-11,-11,22,22);x.fillStyle='#ffd6ff';x.fillRect(-5,-5,10,10);x.restore()});
 // gill, eye, mouth, whiskers
 x.strokeStyle='#5f370e';x.lineWidth=5;x.beginPath();x.arc(118,0,58,-1.15,1.15);x.stroke();
 x.fillStyle='#fff';x.beginPath();x.arc(150,-28,24,0,7);x.fill();x.fillStyle='#111';x.beginPath();x.arc(157,-28,12,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(161,-33,4,0,7);x.fill();
 x.strokeStyle='#7f1d1d';x.lineWidth=6;x.beginPath();x.arc(196,12,22,.4,2.2);x.stroke();
 x.lineWidth=4;x.strokeStyle='#5f370e';x.beginPath();x.moveTo(190,28);x.quadraticCurveTo(245,58,285,35);x.moveTo(188,38);x.quadraticCurveTo(235,88,278,82);x.stroke();
 // pectoral fin ornate
 x.fillStyle=c2;x.beginPath();x.moveTo(65,38);x.quadraticCurveTo(15,118,-55,105);x.quadraticCurveTo(5,55,65,38);x.fill();x.strokeStyle='rgba(255,255,255,.6)';for(let i=0;i<5;i++){x.beginPath();x.moveTo(58,42);x.lineTo(-38+i*18,100-i*7);x.stroke()}
 x.restore();
 if(name)txt(name,cx,cy+128*s,26,'#fff','center');
}
function angler(cx,cy,s){
 x.save();x.translate(cx,cy);x.scale(s,s);
 // legs boots
 x.fillStyle='#264653';x.fillRect(-34,86,28,88);x.fillRect(10,86,28,88);x.fillStyle='#111';x.fillRect(-44,168,46,18);x.fillRect(6,168,46,18);
 // coat vest detailed pockets buttons
 let g=x.createLinearGradient(0,-60,0,110);g.addColorStop(0,'#e76f51');g.addColorStop(1,'#9d0208');x.fillStyle=g;rr(-58,-58,116,158,26);x.fill();x.lineWidth=4;x.strokeStyle='#431407';x.stroke();
 x.fillStyle='#f4a261';rr(-48,-34,38,44,8);x.fill();rr(12,-34,38,44,8);x.fill();rr(-48,34,38,40,8);x.fill();rr(12,34,38,40,8);x.fill();
 x.fillStyle='#ffd166';[-18,8,34,60].forEach(py=>{x.beginPath();x.arc(0,py,6,0,7);x.fill()});
 // scarf, face, beard, hat with lure
 x.fillStyle='#ffd166';x.beginPath();x.ellipse(0,-66,42,18,0,0,7);x.fill();x.fillRect(24,-62,18,58);
 x.fillStyle='#f1c27d';x.beginPath();x.arc(0,-104,42,0,7);x.fill();x.fillStyle='#6d4c41';x.beginPath();x.arc(0,-82,34,.15,Math.PI-.15);x.fill();
 x.fillStyle='#111';x.beginPath();x.arc(-15,-112,5,0,7);x.arc(16,-112,5,0,7);x.fill();x.strokeStyle='#7f1d1d';x.lineWidth=4;x.beginPath();x.arc(0,-96,15,.25,Math.PI-.25);x.stroke();
 x.fillStyle='#2a9d8f';x.beginPath();x.ellipse(0,-140,72,18,0,0,7);x.fill();rr(-42,-196,84,62,18);x.fill();x.fillStyle='#e9c46a';x.fillRect(-42,-148,84,14);
 sparkle(48,-168,13,'#ef476f');x.fillStyle='#ffd166';x.beginPath();x.arc(-48,-160,9,0,7);x.fill();
 // arms to rod
 x.strokeStyle='#e76f51';x.lineWidth=26;x.lineCap='round';x.beginPath();x.moveTo(42,-30);x.lineTo(112,8);x.moveTo(-42,-24);x.lineTo(72,38);x.stroke();
 x.fillStyle='#f1c27d';x.beginPath();x.arc(114,10,15,0,7);x.arc(74,40,15,0,7);x.fill();
 x.restore();
}
function boat(cx,cy,s){
 x.save();x.translate(cx,cy);x.scale(s,s);
 x.fillStyle='#7f4f24';x.beginPath();x.moveTo(-230,-10);x.lineTo(235,-10);x.lineTo(175,78);x.lineTo(-165,78);x.fill();x.lineWidth=5;x.strokeStyle='#3f2205';x.stroke();
 for(let i=0;i<5;i++){x.strokeStyle=i%2?'#bc6c25':'#dda15e';x.lineWidth=7;x.beginPath();x.moveTo(-215+i*12,4+i*15);x.lineTo(218-i*14,4+i*15);x.stroke()}
 x.fillStyle='#fefae0';rr(-205,-48,96,42,10);x.fill();txt('INKLAKE',-157,-20,20,'#7f4f24','center');
 // lantern, crate, net, bucket fish
 x.strokeStyle='#3f2205';x.lineWidth=6;x.beginPath();x.moveTo(185,-10);x.lineTo(185,-118);x.stroke();x.fillStyle='#ffd166';rr(164,-142,42,48,10);x.fill();x.strokeRect(164,-142,42,48);sparkle(185,-118,17);
 x.fillStyle='#bc6c25';x.fillRect(-120,-58,72,50);x.strokeRect(-120,-58,72,50);x.beginPath();x.moveTo(-120,-58);x.lineTo(-48,-8);x.moveTo(-48,-58);x.lineTo(-120,-8);x.stroke();
 x.fillStyle='#4361ee';x.beginPath();x.moveTo(92,-52);x.lineTo(150,-52);x.lineTo(140,4);x.lineTo(102,4);x.fill();fish(121,-58,.16,1,'#06d6a0','#118ab2');
 x.restore();
}
function rod(x0,y0,x1,y1,bend){
 x.strokeStyle='#3f2205';x.lineWidth=9;x.lineCap='round';x.beginPath();x.moveTo(x0,y0);x.quadraticCurveTo((x0+x1)/2,(y0+y1)/2-bend,x1,y1);x.stroke();
 x.strokeStyle='#e9c46a';x.lineWidth=3;x.beginPath();x.moveTo(x0,y0);x.quadraticCurveTo((x0+x1)/2,(y0+y1)/2-bend,x1,y1);x.stroke();
 for(let i=1;i<6;i++){const u=i/6,px=(1-u)*(1-u)*x0+2*(1-u)*u*(x0+x1)/2+u*u*x1,py=(1-u)*(1-u)*y0+2*(1-u)*u*((y0+y1)/2-bend)+u*u*y1;x.fillStyle='#ffd166';x.beginPath();x.arc(px,py,7,0,7);x.fill()}
 // reel
 x.fillStyle='#adb5bd';x.beginPath();x.arc(x0+42,y0+26,24,0,7);x.fill();x.fillStyle='#212529';x.beginPath();x.arc(x0+42,y0+26,11,0,7);x.fill();
}
function icon(kind,cx,cy,s){
 x.save();x.translate(cx,cy);x.scale(s,s);
 if(kind==='coin'){let g=x.createRadialGradient(-8,-8,2,0,0,30);g.addColorStop(0,'#fff3b0');g.addColorStop(1,'#f59e0b');x.fillStyle=g;x.beginPath();x.arc(0,0,29,0,7);x.fill();x.lineWidth=4;x.strokeStyle='#92400e';x.stroke();txt('¢',0,13,36,'#92400e','center')}
 if(kind==='gem'){x.fillStyle='#4cc9f0';x.beginPath();x.moveTo(0,32);x.lineTo(-28,-8);x.lineTo(-12,-28);x.lineTo(14,-28);x.lineTo(29,-8);x.fill();x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.moveTo(-28,-8);x.lineTo(29,-8);x.moveTo(0,32);x.lineTo(-12,-28);x.moveTo(0,32);x.lineTo(14,-28);x.stroke();sparkle(18,-22,11,'#fff')}
 if(kind==='hook'){x.strokeStyle='#e5e7eb';x.lineWidth=8;x.lineCap='round';x.beginPath();x.arc(0,-20,11,0,7);x.moveTo(0,-9);x.lineTo(0,18);x.arc(-13,18,14,0,Math.PI*1.25);x.stroke();x.fillStyle='#ef476f';x.beginPath();x.moveTo(-27,4);x.lineTo(-12,16);x.lineTo(-30,20);x.fill()}
 if(kind==='worm'){x.strokeStyle='#ff8fab';x.lineWidth=13;x.lineCap='round';x.beginPath();x.moveTo(-28,18);x.quadraticCurveTo(-8,-24,8,8);x.quadraticCurveTo(20,30,30,-12);x.stroke();x.fillStyle='#111';x.beginPath();x.arc(31,-14,4,0,7);x.fill()}
 if(kind==='star'){sparkle(0,0,32,'#ffd166');sparkle(0,0,17,'#fff3b0')}
 if(kind==='map'){x.fillStyle='#fefae0';rr(-32,-24,64,48,6);x.fill();x.strokeStyle='#bc6c25';x.strokeRect(-32,-24,64,48);x.strokeStyle='#2a9d8f';x.lineWidth=4;x.beginPath();x.moveTo(-24,14);x.quadraticCurveTo(-4,-18,10,2);x.quadraticCurveTo(18,14,26,-12);x.stroke();txt('✕',22,-8,24,'#d00000','center')}
 if(kind==='trophy'){x.fillStyle='#ffd166';x.beginPath();x.moveTo(-24,-28);x.lineTo(24,-28);x.lineTo(18,12);x.quadraticCurveTo(0,28,-18,12);x.fill();x.strokeStyle='#b45309';x.lineWidth=6;x.beginPath();x.arc(-27,-14,15,Math.PI*.5,Math.PI*1.5);x.arc(27,-14,15,-Math.PI*.5,Math.PI*.5);x.stroke();x.fillRect(-7,24,14,14);x.fillRect(-22,38,44,8);sparkle(0,-8,13,'#fff')}
 if(kind==='bait'){x.fillStyle='#7209b7';rr(-26,-26,52,58,12);x.fill();x.fillStyle='#ffd166';x.fillRect(-26,-26,52,13);fish(0,8,.11,1,'#ffafcc','#ef476f')}
 x.restore();
}
function hud(){
 panel(18,16,1244,92,'rgba(7,59,76,.92)','#ffd166');
 txt('INKLAKE FISHING',38,58,40,'#ffd166');txt('CATCH 24 SPECIES · REVEAL 100% LAKE · LAND 3 LEGENDS',40,90,19,'#caf0f8');
 icon('coin',760,58,.85);txt('9,850',800,70,34,'#fff');
 icon('gem',940,58,.8);txt('127',978,70,34,'#fff');
 icon('trophy',1075,54,.75);txt('18/24',1112,70,32,'#fff');
 // quest ribbon + lake map progress
 panel(18,118,430,86,'rgba(255,248,220,.94)');
 icon('map',58,160,.85);txt('LAKE REVEALED 67%',102,152,27,'#073b4c');txt('NODE 8/12 · NEXT: PEARL FALLS',102,184,19,'#7f4f24');
 rr(102,190,300,10,5);x.fillStyle='#ddd';x.fill();rr(102,190,201,10,5);x.fillStyle='#06d6a0';x.fill();
 panel(862,118,400,86,'rgba(255,248,220,.94)');
 icon('star',902,160,.85);txt('QUEST: GILDED KOI',942,152,26,'#073b4c');txt('REWARD +9,850 COINS · 42.6 KG',942,184,19,'#9d0208');
}
function popup(big,small,cx,cy){
 x.save();x.translate(cx,cy);x.rotate(-.05);
 x.fillStyle='#ffd60a';x.strokeStyle='#d00000';x.lineWidth=8;x.beginPath();
 for(let i=0;i<28;i++){const a=i*Math.PI/14,r=i%2?118:205;x.lineTo(Math.cos(a)*r*1.28,Math.sin(a)*r*.72)}x.closePath();x.fill();x.stroke();
 x.fillStyle='#fff3b0';x.beginPath();x.ellipse(0,0,205,92,0,0,7);x.fill();x.strokeStyle='#fb8500';x.stroke();
 txt(small,0,-28,34,'#9d0208','center');txt(big,0,58,92,'#d00000','center');
 x.restore();
}
function tensionBar(){
 panel(505,760,755,88,'rgba(7,59,76,.94)','#ffd166');
 txt('LINE TENSION',530,795,24,'#caf0f8');txt(tension+'%',1235,798,34,tension>85?'#ff5964':'#ffd166','right');
 rr(530,810,705,24,12);let g=x.createLinearGradient(530,0,1235,0);g.addColorStop(0,'#06d6a0');g.addColorStop(.65,'#ffd166');g.addColorStop(1,'#ef476f');x.fillStyle='#123';x.fill();rr(530,810,705*tension/100,24,12);x.fillStyle=g;x.fill();
 txt('◀ SAFE        PERFECT ZONE        SNAP! ▶',882,862,18,'#fff','center');
}
function baitBar(){
 const kinds=['worm','hook','bait','gem','star'];
 kinds.forEach((k,i)=>{const px=52+i*86;panel(px,742,74,104,i===1?'rgba(255,209,102,.96)':'rgba(255,248,220,.92)');icon(k,px+37,786,.9);txt(['WORM','GOLD HOOK','INK BAIT','PEARL','LUCK'][i],px+37,838,13,'#073b4c','center')});
}
function splash(cx,cy,s){
 for(let i=0;i<42;i++){const a=-Math.PI*(i/42),r=(70+((i*37)%130))*s;x.fillStyle=i%3?'rgba(255,255,255,.9)':'rgba(144,224,239,.95)';x.beginPath();x.arc(cx+Math.cos(a)*r*1.5,cy+Math.sin(a)*r*.55,4+(i%5)*2.4,0,7);x.fill()}
 x.strokeStyle='rgba(255,255,255,.85)';for(let i=0;i<4;i++){x.lineWidth=4-i*.6;x.beginPath();x.ellipse(cx,cy+8,150*s+i*55*s,28*s+i*10*s,0,0,7);x.stroke()}
}
function lineToMouth(tx,ty,mx,my){
 // taut line rod-tip -> fish mouth, dark casing + bright core so it reads over popup/fish
 const cx=(tx+mx)/2+55,cy=(ty+my)/2+38;
 x.lineCap='round';
 x.strokeStyle='rgba(20,10,0,.9)';x.lineWidth=7;x.beginPath();x.moveTo(tx,ty);x.quadraticCurveTo(cx,cy,mx,my);x.stroke();
 x.strokeStyle='#ffffff';x.lineWidth=3.4;x.beginPath();x.moveTo(tx,ty);x.quadraticCurveTo(cx,cy,mx,my);x.stroke();
 // hook + lure ring exactly on the mouth
 x.strokeStyle='#e5e7eb';x.lineWidth=5;x.beginPath();x.arc(mx,my,13,Math.PI*.15,Math.PI*1.55);x.stroke();
 x.fillStyle='#ef476f';x.beginPath();x.arc(mx,my,7,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(mx-2,my-2,2.6,0,7);x.fill();
 sparkle(mx-20,my-24,12,'#ffffff');
}
// --- CEO pattern (top roguelike covers): rule banner -> action -> PLAN strip -> footer counts
function ruleBanner(){
 panel(10,8,1260,66,'rgba(157,2,8,.96)','#ffd166');
 txt('EVERY CATCH INKS THE LAKE — SNAP THE LINE, LOSE THE INK',640,54,37,'#ffd166','center');
}
function miniHud(coinsTxt,speciesTxt){
 panel(10,82,1260,50,'rgba(7,59,76,.92)','#ffd166');
 txt('INKLAKE FISHING',28,118,30,'#ffd166');
 txt('LAKE 67% · NODE 8/12',430,118,24,'#caf0f8');
 icon('coin',800,107,.7);txt(coinsTxt,832,120,28,'#fff');
 icon('gem',985,107,.65);txt('127',1018,120,28,'#fff');
 icon('trophy',1105,104,.6);txt(speciesTxt,1138,120,28,'#fff');
}
function planStrip(eq){
 panel(10,648,1260,66,'rgba(255,248,220,.97)','#d00000');
 txt('PLAN',86,694,34,'#d00000','center');
 txt(eq,700,694,36,'#073b4c','center');
}
function tensionStrip(){
 panel(10,722,1260,62,'rgba(7,59,76,.94)','#ffd166');
 txt('LINE TENSION',28,762,24,'#caf0f8');
 rr(250,740,820,26,13);let g=x.createLinearGradient(250,0,1070,0);g.addColorStop(0,'#06d6a0');g.addColorStop(.65,'#ffd166');g.addColorStop(1,'#ef476f');x.fillStyle='#123';x.fill();rr(250,740,820*tension/100,26,13);x.fillStyle=g;x.fill();
 txt(tension+'%',1252,764,36,tension>85?'#ff5964':'#ffd166','right');
}
function footerCounts(){
 panel(10,792,1260,72,'rgba(16,0,43,.96)','#ffd166');
 txt('24 SPECIES · 3 BOSSES · 12 SPOTS · 9 BAITS · 7 DAYS',640,843,44,'#ffd166','center');
}
function intentTag(cx,cy,next,then){
 panel(cx-215,cy-34,430,68,'rgba(16,0,43,.94)','#c77dff');
 txt('NEXT '+next+'  →  THEN '+then,cx,cy+11,27,'#e0aaff','center');
}
function giantOnFish(cx,cy,big,small){
 x.save();x.translate(cx,cy);x.rotate(-.1);
 txt(big,0,26,104,'#ffffff','center');
 txt(small,0,82,44,'#ffd60a','center');
 x.restore();
}
function scene1(){
 bg();ruleBanner();miniHud('9,850','18/24');
 boat(285,575,1.0);angler(270,400,.9);rod(380,412,820,235,90);
 splash(855,625,1.2);fish(855,435,1.3,-1,FISH[0][1],FISH[0][2]);
 fish(150,610,.4,1,FISH[2][1],FISH[2][2]);
 giantOnFish(855,430,'42.6 KG','+9,850 COINS');
 intentTag(1010,205,'SURGE','DIVE');
 popup('+9,850','LEGENDARY CATCH!',520,275);
 lineToMouth(820,235,595,444);
 planStrip('42.6 KG × 231 = BANK +9,850 · TENSION 72% · SNAP = LOSE 0');
 tension=72;tensionStrip();footerCounts();
}
function scene2(){
 bg();hud();
 panel(90,225,1100,560,'rgba(255,248,220,.97)','#8a5a12');
 txt('CHOOSE YOUR BAIT — DRAFT 1 OF 3',640,292,44,'#073b4c','center');
 const cards=[['worm','GOLDEN WORM','+40% RARE FISH','LV 5','#ffb703'],['bait','INK LURE','LEGENDS BITE FIRST','LV 7','#7209b7'],['gem','PEARL CHARM','+9,850 COIN BONUS','LV 6','#0096c7']];
 cards.forEach((c,i)=>{const px=165+i*350;panel(px,330,300,360,i===1?'#fff3b0':'#ffffff',c[4]);icon(c[0],px+150,455,2.1);txt(c[1],px+150,575,32,'#073b4c','center');txt(c[2],px+150,618,22,'#9d0208','center');txt(c[3]+'  ★★★★★',px+150,655,24,'#b45309','center');sparkle(px+42,365,17);sparkle(px+258,365,17)});
 popup('PICK 1','DRAFT!',640,215);
}
function scene3(){
 bg();ruleBanner();miniHud('9,850','21/24');
 boat(270,585,.95);angler(255,415,.85);rod(360,425,780,240,125);
 splash(850,630,1.4);fish(850,440,1.5,-1,'#7209b7','#10002b');
 giantOnFish(850,435,'88.8 KG','+48,250 COINS');
 intentTag(1010,205,'SNAP','DIVE');
 popup('88.8 KG','⚠ LEGEND 3/3 BOSS!',500,300);
 lineToMouth(780,240,548,452);
 planStrip('88.8 KG × 543 = BANK +48,250 · TENSION 91% · SNAP = LOSE 0');
 tension=91;tensionStrip();footerCounts();
}
function scene4(){
 bg();hud();
 boat(360,670,1);angler(345,490,.9);
 fish(835,470,1.18,-1,FISH[0][1],FISH[0][2],'GILDED KOI');splash(835,675,1.1);
 panel(120,240,560,330,'rgba(255,248,220,.97)');
 icon('trophy',205,330,1.5);txt('100% LAKE INKED!',300,318,42,'#073b4c');txt('24/24 SPECIES · 3/3 LEGENDS',300,362,25,'#9d0208');
 txt('TOTAL CATCH        1,248.6 KG',165,430,28,'#073b4c');txt('COINS EARNED       +48,250',165,478,28,'#073b4c');txt('BEST FISH          88.8 KG',165,526,28,'#073b4c');
 for(let i=0;i<7;i++){const f=FISH[i%6];fish(185+i*72,640,.22,i%2?-1:1,f[1],f[2])}
 popup('+48,250','CHAMPION!',900,285);
 for(let i=0;i<50;i++)sparkle((i*173)%W,130+(i*97)%620,8+(i%4)*4,i%2?'#ffd166':'#ffafcc');
}
function draw(){t++;x.clearRect(0,0,W,H);[scene1,scene2,scene3,scene4][scene-1]();
 if(msg)txt(msg,640,720,34,'#ffd166','center');}
addEventListener('keydown',e=>{
 if(e.key>='1'&&e.key<='4')scene=+e.key;
 if(e.code==='Space'){e.preventDefault();tension=Math.min(99,tension+9);if(tension>92){msg='LINE SNAPPED! -1 BAIT';tension=38}else msg='REELING… '+tension+'%'}
 if(e.key==='ArrowLeft')tension=Math.max(5,tension-6);
 if(e.key==='ArrowRight')tension=Math.min(99,tension+4);
 if(e.key.toLowerCase()==='r'){scene=1;tension=55;msg='NEW LAKE!'}
 draw();
});
cv.addEventListener('click',()=>{scene=scene%4+1;draw()});
draw();setInterval(()=>{if(!qs.get('s'))draw()},120);
