'use strict';
/* INKTIDE ATLAS — Release 60 Species · Paint 5 Layers · Bank +18,370 · 720 Lure Forms
   Every release paints its depth layer. Bank a full layer to double prices.
   Snap the line and that layer washes blank: the catch pays 0.
   All content counts below are generated from real data in this file and
   asserted at load; the footer and title read the same numbers. */

// ---------- generated content (the counts on screen come from here) ----------
const LAYERS = ['SKY', 'SURFACE', 'SHALLOWS', 'MID', 'DEEP'];
const FAMILIES = ['Koi', 'Pike', 'Eel', 'Trout', 'Bream', 'Catfish',
  'Perch', 'Sturgeon', 'Minnow', 'Gar', 'Loach', 'Moonfish'];
const EPITHETS = ['Gilded', 'Ember', 'Velvet', 'Storm', 'Pearl'];
const SPECIES = [];
FAMILIES.forEach((fam, fi) => EPITHETS.forEach((ep, ei) => {
  SPECIES.push({
    name: ep + ' ' + fam,
    layer: LAYERS[(fi + ei) % LAYERS.length],
    baseKg: 2 + ((fi * 7 + ei * 3) % 40),
    price: 40 + ((fi * 31 + ei * 17) % 260),
  });
})); // 12 families x 5 epithets = 60 species

const LURE_PATTERNS = ['Inkdrop', 'Lantern', 'Mothwing', 'Bell', 'Reed', 'Prism',
  'Hookless', 'Drift', 'Emberfly', 'Tidebell', 'Glassminnow', 'Nightjar'];
const LURE_FORMS = [];
for (const sp of SPECIES) for (const pat of LURE_PATTERNS)
  LURE_FORMS.push(pat + ' for ' + sp.name); // 60 x 12 = 720 forms

const CHARM_MATERIALS = ['Brass', 'Jade', 'Obsidian', 'Pearl', 'Cedar', 'Iron',
  'Amber', 'Bone', 'Glass', 'Copper', 'Slate', 'Ivory', 'Coral', 'Tin', 'Oak', 'Opal'];
const CHARM_EFFECTS = ['+8% price', 'tension -6', 'ink +40', 'surge guard',
  'deep lure', 'sky lure', 'double ink', 'calm water', 'boss scent', 'second chance'];
const CHARMS = [];
for (const m of CHARM_MATERIALS) for (const e of CHARM_EFFECTS)
  CHARMS.push(m + ' charm: ' + e); // 16 x 10 = 160 charms

const REGIONS = ['Reed Fen', 'Lantern Bay', 'Inkfall', 'Glass Shoal',
  'Ember Delta', 'Moonmere', 'Storm Reeds', 'Velvet Deep'];
const SPOTS = [];
REGIONS.forEach(r => { for (let i = 1; i <= 12; i++) SPOTS.push(r + ' spot ' + i); }); // 96

const BOSSES = ['OLD BELLBACK', 'THE LANTERN EATER', 'MOTHER OF TIDES', 'INKWHALE',
  'THE DROWNED KING', 'GLASS LEVIATHAN', 'EMBER SERPENT', 'THE LAST KOI',
  'STORM GAR', 'PEARL TYRANT', 'THE BLANK ONE', 'ATLAS ITSELF']; // 12

const BAIT_BASES = ['Worm', 'Moth', 'Shrimp', 'Berry', 'Minnow', 'Cricket'];
const BAIT_INFUSIONS = ['ink', 'honey', 'ember', 'mint', 'smoke', 'moonwater'];
const BAITS = [];
for (const b of BAIT_BASES) for (const i of BAIT_INFUSIONS) BAITS.push(i + ' ' + b); // 36

const INK_RULES = ['Release paints its layer', 'Full layer doubles prices',
  'Snap washes the layer blank', 'Boss ink paints two layers',
  'Sky fish paint at dawn only', 'Deep ink never fades',
  'A blank layer halves ink bonus', 'Paint all five: Atlas opens']; // 8

const CASTS_PER_RUN = 51;
const COUNTS = {
  species: SPECIES.length, lureForms: LURE_FORMS.length, charms: CHARMS.length,
  spots: SPOTS.length, bosses: BOSSES.length, baits: BAITS.length,
  inkRules: INK_RULES.length, casts: CASTS_PER_RUN, layers: LAYERS.length,
};
const EXPECTED = { species: 60, lureForms: 720, charms: 160, spots: 96,
  bosses: 12, baits: 36, inkRules: 8, casts: 51, layers: 5 };
for (const k in EXPECTED)
  if (COUNTS[k] !== EXPECTED[k]) throw new Error('count drift: ' + k);

// ---------- core rule: release paints, full layer doubles, snap washes ----------
const PAINT_TO_FILL = 4;
function newAtlas() {
  const painted = {}; LAYERS.forEach(l => painted[l] = 0);
  return { painted, coins: 12480, cast: 28, released: 0, banked: 0, snapped: 0 };
}
function layerFull(atlas, layer) { return atlas.painted[layer] >= PAINT_TO_FILL; }
function releaseFish(atlas, fish) {
  atlas.painted[fish.layer] = Math.min(PAINT_TO_FILL, atlas.painted[fish.layer] + 1);
  atlas.released++;
  return { painted: atlas.painted[fish.layer], full: layerFull(atlas, fish.layer) };
}
function bankValue(atlas, fish) {
  const mult = layerFull(atlas, fish.layer) ? 2 : 1;
  return Math.round(fish.kg * fish.price * mult) + fish.ink;
}
function bankFish(atlas, fish) {
  const v = bankValue(atlas, fish);
  atlas.coins += v; atlas.banked++;
  return v;
}
function snapLine(atlas, fish) {
  atlas.painted[fish.layer] = 0; // the layer washes blank, catch pays 0
  atlas.snapped++;
  return 0;
}
// The cover catch, priced by the same code the PLAN strip prints:
const COVER_ATLAS = newAtlas();
COVER_ATLAS.painted.SHALLOWS = PAINT_TO_FILL; // shallows already painted full
const COVER_FISH = { name: 'Gilded Koi', layer: 'SHALLOWS', kg: 42.6, price: 200, ink: 1330 };
const COVER_BANK = bankValue(COVER_ATLAS, COVER_FISH); // 42.6*200*2 + 1330 = 18370
const BOSS_FISH = { name: 'OLD BELLBACK', layer: 'DEEP', kg: 88.8, price: 500, ink: 3850 };
const BOSS_ATLAS = newAtlas(); BOSS_ATLAS.painted.DEEP = PAINT_TO_FILL;
const BOSS_BANK = bankValue(BOSS_ATLAS, BOSS_FISH); // 88.8*500*2 + 3850 = 92650
if (COVER_BANK !== 18370 || BOSS_BANK !== 92650) throw new Error('plan math drift');

function simulate() {
  const a = newAtlas();
  const f = { name: 'Ember Pike', layer: 'MID', kg: 10, price: 100, ink: 50 };
  for (let i = 0; i < PAINT_TO_FILL; i++) releaseFish(a, f);
  const doubled = bankFish(a, f);           // full layer: 10*100*2+50 = 2050
  const paid = snapLine(a, f);              // snap: pays 0, layer blank
  const after = bankValue(a, f);            // blank again: 10*100+50 = 1050
  return { doubled, paid, after, paintedMid: a.painted.MID, coins: a.coins };
}
if (typeof module !== 'undefined') module.exports = { COUNTS, simulate, COVER_BANK, BOSS_BANK };

// ---------- painted canvas ----------
const cv = typeof document !== 'undefined' ? document.getElementById('c') : null;
const g = cv ? cv.getContext('2d') : null;
const W = 1280, H = 873;
function grad(x0, y0, x1, y1, stops) {
  const gr = g.createLinearGradient(x0, y0, x1, y1);
  stops.forEach(s => gr.addColorStop(s[0], s[1])); return gr;
}
function rr(x, y, w, h, r) {
  g.beginPath(); g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
function panel(x, y, w, h, fill, stroke) {
  rr(x, y, w, h, 12); g.fillStyle = fill; g.fill();
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = 2; g.stroke(); }
}
function txt(s, x, y, size, color, align, weight) {
  g.font = (weight || 700) + ' ' + size + 'px Georgia, "Times New Roman", serif';
  g.fillStyle = color; g.textAlign = align || 'left'; g.textBaseline = 'middle';
  g.fillText(s, x, y);
}
function hill(base, amp, color, seed) {
  g.fillStyle = color; g.beginPath(); g.moveTo(0, base);
  for (let x = 0; x <= W; x += 32)
    g.lineTo(x, base - amp * (0.55 + 0.45 * Math.sin(x / 170 + seed)) - 18 * Math.sin(x / 61 + seed * 2));
  g.lineTo(W, base + 220); g.lineTo(0, base + 220); g.closePath(); g.fill();
}
function reeds(x, y, n, color, tall) {
  g.strokeStyle = color; g.lineWidth = 3; g.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const rx = x + i * 13, sway = Math.sin(i * 1.7) * 14, hgt = tall * (0.7 + (i % 5) / 9);
    g.beginPath(); g.moveTo(rx, y);
    g.quadraticCurveTo(rx + sway * 0.4, y - hgt * 0.6, rx + sway, y - hgt); g.stroke();
    g.fillStyle = color; g.beginPath();
    g.ellipse(rx + sway, y - hgt - 6, 4, 11, sway / 60, 0, 7); g.fill();
  }
}
function backdrop() {
  g.fillStyle = grad(0, 0, 0, 470, [[0, '#2b1055'], [0.42, '#7b2d8b'], [0.72, '#e85d75'], [1, '#ffb35c']]);
  g.fillRect(0, 0, W, 470);
  const sun = g.createRadialGradient(880, 300, 10, 880, 300, 190);
  sun.addColorStop(0, 'rgba(255,236,180,.95)'); sun.addColorStop(0.35, 'rgba(255,190,110,.55)');
  sun.addColorStop(1, 'rgba(255,160,90,0)');
  g.fillStyle = sun; g.fillRect(620, 60, 540, 430);
  g.fillStyle = '#ffe9b8'; g.beginPath(); g.arc(880, 300, 52, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,220,230,.75)';
  [[210, 130, 90], [430, 96, 64], [1080, 120, 78], [660, 150, 54]].forEach(c => {
    g.beginPath(); g.ellipse(c[0], c[1], c[2], c[2] * 0.24, 0, 0, 7); g.fill();
    g.beginPath(); g.ellipse(c[0] + c[2] * 0.5, c[1] + 8, c[2] * 0.62, c[2] * 0.19, 0, 0, 7); g.fill();
  });
  hill(392, 120, '#4a2a72', 1.3); hill(430, 84, '#33204f', 4.1);
  // layered water: one painted band per depth layer
  const bands = [['#f7a56b', 452], ['#2e8fa3', 486], ['#1d6f8e', 528], ['#144e73', 576], ['#0b2f52', 632]];
  bands.forEach((b, i) => {
    g.fillStyle = grad(0, b[1], 0, b[1] + 90, [[0, b[0]], [1, bands[Math.min(4, i + 1)][0]]]);
    g.fillRect(0, b[1], W, 96);
    g.strokeStyle = 'rgba(255,255,255,.28)'; g.lineWidth = 2;
    for (let x = 30 + i * 47; x < W; x += 150) {
      g.beginPath(); g.moveTo(x, b[1] + 16 + (i % 3) * 9);
      g.quadraticCurveTo(x + 26, b[1] + 8 + (i % 3) * 9, x + 54, b[1] + 16 + (i % 3) * 9); g.stroke();
    }
  });
  // sun path glitter
  g.fillStyle = 'rgba(255,214,140,.5)';
  for (let i = 0; i < 26; i++) {
    const y = 462 + i * 7, wdt = 26 + (i % 5) * 16;
    g.fillRect(880 - wdt / 2 + Math.sin(i * 2.4) * 22, y, wdt, 3);
  }
  reeds(18, 560, 7, '#173d2e', 150); reeds(1150, 575, 8, '#122f24', 165);
  reeds(90, 640, 5, '#0d2a33', 110);
}
function layerRail(painted) {
  const names = ['SKY', 'SURFACE', 'SHALLOWS', 'MID', 'DEEP'];
  names.forEach((n, i) => {
    const y = 196 + i * 52, full = painted[i] >= PAINT_TO_FILL;
    panel(14, y, 142, 40, full ? 'rgba(255,196,64,.92)' : 'rgba(10,24,48,.72)', 'rgba(255,255,255,.35)');
    txt(n, 22, y + 21, 13, full ? '#3a2200' : '#eaf6ff');
    for (let d = 0; d < PAINT_TO_FILL; d++) {
      g.fillStyle = d < painted[i] ? (full ? '#7a4a00' : '#ffd166') : 'rgba(255,255,255,.25)';
      g.beginPath(); g.arc(106 + d * 12, y + 21, 4.5, 0, 7); g.fill();
    }
  });
}
function angler(x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s);
  // boat
  g.fillStyle = '#5a3418'; g.beginPath();
  g.moveTo(-118, 96); g.lineTo(128, 96); g.lineTo(88, 138); g.lineTo(-78, 138); g.closePath(); g.fill();
  g.fillStyle = '#7c4a22'; g.fillRect(-118, 88, 246, 14);
  g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 3;
  [-70, -24, 24, 70].forEach(px => { g.beginPath(); g.moveTo(px, 102); g.lineTo(px - 8, 134); g.stroke(); });
  g.fillStyle = '#ffd166'; g.beginPath(); g.arc(104, 74, 10, 0, 7); g.fill(); // lantern
  g.strokeStyle = '#2c1a08'; g.lineWidth = 4;
  g.beginPath(); g.moveTo(104, 88); g.lineTo(104, 64); g.stroke();
  // legs + coat
  g.fillStyle = '#24365e'; g.fillRect(-26, 40, 20, 52); g.fillRect(4, 40, 20, 52);
  g.fillStyle = '#101828'; g.fillRect(-30, 88, 28, 10); g.fillRect(2, 88, 28, 10);
  const coat = grad(-40, -70, 46, 60, [[0, '#c0392b'], [0.6, '#96281b'], [1, '#6e1a10']]);
  g.fillStyle = coat; g.beginPath();
  g.moveTo(-38, 52); g.quadraticCurveTo(-46, -34, -16, -62);
  g.lineTo(26, -62); g.quadraticCurveTo(48, -20, 40, 52); g.closePath(); g.fill();
  g.fillStyle = '#f4d35e'; g.fillRect(-38, 30, 78, 9); // belt
  g.fillStyle = '#fff3d6'; g.beginPath();
  g.moveTo(-12, -62); g.lineTo(14, -62); g.lineTo(1, -26); g.closePath(); g.fill(); // shirt
  // head + hat
  g.fillStyle = '#f2c49b'; g.beginPath(); g.arc(2, -84, 27, 0, 7); g.fill();
  g.fillStyle = '#3a2410'; g.beginPath(); g.arc(-24, -94, 10, 0, 7); g.fill(); // hair bun
  g.fillStyle = '#1d4e5e'; g.beginPath(); g.ellipse(2, -106, 44, 12, -0.08, 0, 7); g.fill();
  g.fillRect(-24, -128, 52, 26);
  g.fillStyle = '#ffd166'; g.fillRect(-24, -108, 52, 7);
  g.fillStyle = '#26221f'; g.beginPath(); g.arc(14, -86, 3.4, 0, 7); g.fill(); // eye
  g.strokeStyle = '#a35b3a'; g.lineWidth = 3;
  g.beginPath(); g.arc(12, -72, 8, 0.15, 1.5); g.stroke(); // smile
  // arms to rod grip
  g.strokeStyle = '#96281b'; g.lineWidth = 17; g.lineCap = 'round';
  g.beginPath(); g.moveTo(24, -44); g.quadraticCurveTo(66, -30, 92, -52); g.stroke();
  g.beginPath(); g.moveTo(18, -18); g.quadraticCurveTo(52, -6, 76, -34); g.stroke();
  g.fillStyle = '#f2c49b';
  g.beginPath(); g.arc(94, -53, 9, 0, 7); g.fill();
  g.beginPath(); g.arc(78, -35, 9, 0, 7); g.fill();
  g.restore();
  return { gripX: x + 94 * s, gripY: y - 53 * s, tipX: x + 330 * s, tipY: y - 215 * s };
}
function rodAndLine(rod, mouthX, mouthY) {
  g.strokeStyle = '#2c1a08'; g.lineWidth = 6; g.lineCap = 'round';
  g.beginPath(); g.moveTo(rod.gripX - 34, rod.gripY + 22);
  g.quadraticCurveTo(rod.gripX + 150, rod.gripY - 130, rod.tipX, rod.tipY); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,.92)'; g.lineWidth = 2.4;
  g.beginPath(); g.moveTo(rod.tipX, rod.tipY);
  g.quadraticCurveTo((rod.tipX + mouthX) / 2 + 26, (rod.tipY + mouthY) / 2 + 44, mouthX, mouthY);
  g.stroke();
  g.strokeStyle = '#ffd166'; g.lineWidth = 4; // hook in the mouth
  g.beginPath(); g.arc(mouthX - 4, mouthY + 8, 9, 2.6, 5.6); g.stroke();
}
function giantFish(cx, cy, s, palette, flip) {
  g.save(); g.translate(cx, cy); g.scale((flip ? -1 : 1) * s * 1.18, s * 0.94);
  // tail
  g.fillStyle = palette.fin; g.beginPath();
  g.moveTo(150, 0); g.quadraticCurveTo(238, -96, 252, -118);
  g.quadraticCurveTo(226, -30, 236, 0); g.quadraticCurveTo(226, 34, 252, 118);
  g.quadraticCurveTo(232, 92, 150, 0); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 3;
  for (let i = -3; i <= 3; i++) {
    g.beginPath(); g.moveTo(158, i * 6); g.quadraticCurveTo(210, i * 26, 240, i * 34); g.stroke();
  }
  // body
  const body = grad(-190, -110, 170, 120, palette.body);
  g.fillStyle = body; g.beginPath();
  g.moveTo(-196, 6);
  g.quadraticCurveTo(-150, -104, -10, -116);
  g.quadraticCurveTo(120, -112, 172, -34);
  g.quadraticCurveTo(188, 0, 172, 38);
  g.quadraticCurveTo(110, 116, -16, 118);
  g.quadraticCurveTo(-150, 112, -196, 6); g.closePath(); g.fill();
  g.save(); g.clip();
  // scale arcs
  g.strokeStyle = palette.scale; g.lineWidth = 3;
  for (let row = 0; row < 7; row++) for (let col = 0; col < 11; col++) {
    const sx = -150 + col * 34 + (row % 2) * 17, sy = -84 + row * 28;
    g.beginPath(); g.arc(sx, sy, 19, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
  }
  // ink blotches (the painted layer on its skin)
  g.fillStyle = palette.blotch;
  [[-96, -52, 34], [-30, 30, 42], [58, -44, 30], [96, 44, 26], [-128, 40, 24]].forEach(b => {
    g.beginPath(); g.ellipse(b[0], b[1], b[2], b[2] * 0.62, 0.4, 0, 7); g.fill();
  });
  g.fillStyle = 'rgba(255,255,255,.34)';
  g.beginPath(); g.ellipse(-40, -78, 130, 26, -0.12, 0, 7); g.fill(); // top light
  g.restore();
  // dorsal + pectoral fins
  g.fillStyle = palette.fin; g.beginPath();
  g.moveTo(-70, -108); g.quadraticCurveTo(10, -162, 84, -104);
  g.quadraticCurveTo(6, -88, -70, -108); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(-64, 34); g.quadraticCurveTo(-6, 96, 34, 108);
  g.quadraticCurveTo(-24, 52, -64, 34); g.closePath(); g.fill();
  // gill + eye + mouth (mouth at local -196,6 : the line lands here)
  g.strokeStyle = 'rgba(60,20,10,.55)'; g.lineWidth = 5;
  g.beginPath(); g.arc(-118, 2, 62, -1.15, 1.15); g.stroke();
  g.fillStyle = '#fff'; g.beginPath(); g.arc(-152, -34, 17, 0, 7); g.fill();
  g.fillStyle = '#1c2430'; g.beginPath(); g.arc(-156, -34, 9, 0, 7); g.fill();
  g.fillStyle = '#fff'; g.beginPath(); g.arc(-159, -38, 3.4, 0, 7); g.fill();
  g.strokeStyle = '#7a2d16'; g.lineWidth = 6; g.lineCap = 'round';
  g.beginPath(); g.arc(-188, 10, 17, 2.2, 4.4); g.stroke();
  g.restore();
  return { mouthX: cx + (flip ? 231 : -231) * s, mouthY: cy + 6 * s };
}

function topBar(coins, cast) {
  g.fillStyle = 'rgba(8,16,38,.88)'; g.fillRect(0, 0, W, 46);
  txt('INKTIDE ATLAS', 18, 24, 25, '#ffd166');
  txt('♥ 65/88', 268, 24, 20, '#ffb3c1');
  txt('◉ ' + coins.toLocaleString('en-US'), 378, 24, 20, '#ffe9a8');
  txt('CAST ' + cast + ' OF ' + COUNTS.casts + ' · REED FEN · SPOT 37/' + COUNTS.spots, 716, 24, 18, '#cfe8ff', 'center');
  panel(1052, 7, 100, 32, '#17365e', '#7fb2e5'); txt('ATLAS [M]', 1102, 24, 17, '#eaf6ff', 'center');
  panel(1162, 7, 100, 32, '#17365e', '#7fb2e5'); txt('CODEX [C]', 1212, 24, 17, '#eaf6ff', 'center');
}
function ruleBanner() {
  panel(196, 56, 888, 62, 'rgba(16,10,44,.9)', '#ffd166');
  txt('EVERY RELEASE PAINTS ITS DEPTH LAYER', 640, 78, 27, '#ffe9a8', 'center', 900);
  txt('Bank a full layer to double prices — snap, and it washes blank', 640, 103, 18, '#f3d9ff', 'center', 600);
}
function ledger(rows, title) {
  panel(1058, 150, 208, 252, 'rgba(8,20,44,.86)', 'rgba(255,255,255,.4)');
  txt(title, 1162, 172, 18, '#ffd166', 'center', 900);
  rows.forEach((r, i) => {
    txt(r[0], 1074, 204 + i * 34, 16, '#cfe8ff');
    txt(r[1], 1250, 204 + i * 34, 16, r[2] || '#ffffff', 'right', 900);
  });
}
function intentChips(x, y, next, then) {
  panel(x, y, 196, 38, '#8e1f1f', '#ffb3a0'); txt('NEXT ' + next, x + 98, y + 20, 19, '#fff', 'center', 900);
  panel(x + 206, y, 196, 38, '#17365e', '#7fb2e5'); txt('THEN ' + then, x + 304, y + 20, 19, '#eaf6ff', 'center', 900);
}
function planStrip(text, right) {
  panel(150, 642, 980, 44, 'rgba(10,14,34,.94)', '#ffd166');
  txt('PLAN', 196, 665, 20, '#0b2f52', 'center', 900);
  g.fillStyle = '#ffd166'; rr(164, 650, 64, 28, 7); g.fill();
  txt('PLAN', 196, 665, 19, '#0b2f52', 'center', 900);
  txt(text, 244, 665, 21, '#ffffff');
  if (right) txt(right, 1114, 665, 19, '#ffb3a0', 'right', 900);
}
const HAND = [
  { cost: 1, name: 'Inkdrop Lure', kind: 'LURE · SHALLOWS', big: '9', fx: 'Hook 9 · paints on release', col: '#1d7a8c', icon: '◐' },
  { cost: 2, name: 'Lantern Moth', kind: 'BAIT · SKY', big: '+6', fx: 'Surge guard · ink +40', col: '#b3541e', icon: '✦' },
  { cost: 1, name: 'Brass Charm', kind: 'CHARM · PRICE', big: '+8%', fx: 'Bank prices +8% this cast', col: '#8a6d1d', icon: '⬢' },
  { cost: 0, name: 'Calm Water', kind: 'TONIC', big: '−18', fx: 'Tension −18 · steady hands', col: '#2e6b34', icon: '≈' },
  { cost: 2, name: 'Atlas Net', kind: 'NET · BANK', big: '×2', fx: 'Full layer pays double', col: '#5b2a86', icon: '▦' },
];
function handCards(highlight) {
  HAND.forEach((c, i) => {
    const x = 252 + i * 162, y = i === highlight ? 682 : 696, w = 150, h = 150;
    panel(x, y, w, h, '#fdf6e3', i === highlight ? '#ffd166' : '#3a2c14');
    if (i === highlight) { g.strokeStyle = '#ffd166'; g.lineWidth = 5; rr(x - 3, y - 3, w + 6, h + 6, 14); g.stroke(); }
    g.fillStyle = c.col; rr(x + 6, y + 6, w - 12, 34, 8); g.fill();
    txt(c.name, x + w / 2 + 8, y + 24, 16, '#fff', 'center', 900);
    g.fillStyle = '#17365e'; g.beginPath(); g.arc(x + 17, y + 23, 14, 0, 7); g.fill();
    txt(String(c.cost), x + 17, y + 24, 17, '#fff', 'center', 900);
    g.fillStyle = grad(x, y + 46, x, y + 104, [[0, c.col], [1, '#101828']]);
    rr(x + 10, y + 46, w - 20, 56, 8); g.fill();
    txt(c.icon, x + 38, y + 75, 34, 'rgba(255,255,255,.85)', 'center');
    txt(c.big, x + w - 38, y + 75, 30, '#ffd166', 'center', 900);
    txt(c.kind, x + w / 2, y + 114, 12, '#6b5a33', 'center', 900);
    txt(c.fx, x + w / 2, y + 133, 12.5, '#33302a', 'center', 600);
  });
  // energy + piles
  g.fillStyle = '#f4a259'; g.beginPath(); g.arc(120, 742, 52, 0, 7); g.fill();
  g.strokeStyle = '#7a3b12'; g.lineWidth = 4; g.stroke();
  txt('2/3', 120, 736, 34, '#3a1c05', 'center', 900);
  txt('ENERGY', 120, 766, 14, '#3a1c05', 'center', 900);
  panel(52, 806, 136, 40, 'rgba(8,20,44,.88)', '#7fb2e5');
  txt('LURE BOX 14', 120, 827, 16, '#eaf6ff', 'center');
  panel(1092, 700, 172, 74, '#1d7a3a', '#b7f0c2');
  txt('BANK IT [E]', 1178, 728, 23, '#fff', 'center', 900);
  txt('or release to paint', 1178, 754, 15, '#d8ffd8', 'center', 600);
  panel(1092, 786, 172, 40, 'rgba(8,20,44,.88)', '#7fb2e5');
  txt('RELEASED 17', 1178, 807, 16, '#eaf6ff', 'center');
}
function footer() {
  g.fillStyle = 'rgba(6,10,26,.95)'; g.fillRect(0, 848, W, 25);
  txt(COUNTS.species + ' SPECIES · ' + COUNTS.lureForms + ' LURE FORMS · ' + COUNTS.charms +
    ' CHARMS · ' + COUNTS.spots + ' SPOTS · ' + COUNTS.bosses + ' BOSSES · ' + COUNTS.baits +
    ' BAITS · ' + COUNTS.inkRules + ' INK RULES · ' + COUNTS.casts + ' CASTS A RUN',
    640, 861, 17, '#ffe9a8', 'center', 900);
}
function tensionBar(pct) {
  panel(150, 606, 470, 28, 'rgba(8,20,44,.88)', 'rgba(255,255,255,.4)');
  g.fillStyle = grad(158, 0, 612, 0, [[0, '#37b24d'], [0.62, '#ffd166'], [1, '#e03131']]);
  rr(158, 613, 454 * pct / 100, 14, 7); g.fill();
  txt('TENSION ' + pct + '%', 385, 621, 16, '#0b2f52', 'center', 900);
}
const KOI = { body: [[0, '#ffb35c'], [0.55, '#f07f3c'], [1, '#c94f2e']], fin: '#e85d75',
  scale: 'rgba(122,45,22,.45)', blotch: 'rgba(255,246,230,.85)' };
const BOSS_PAL = { body: [[0, '#3d5a80'], [0.55, '#274156'], [1, '#14273d']], fin: '#5e8ca8',
  scale: 'rgba(152,193,217,.5)', blotch: 'rgba(255,209,102,.8)' };

function sceneCover() {
  backdrop(); topBar(12480, 28); ruleBanner();
  layerRail([3, 0, 4, 2, 1]);
  const rod = angler(300, 470, 1.12);
  const fish = giantFish(830, 448, 1.06, KOI, false);
  rodAndLine(rod, fish.mouthX, fish.mouthY);
  txt('42.6 KG', 838, 392, 58, '#ffffff', 'center', 900);
  txt('BANK +18,370', 838, 522, 40, '#ffd166', 'center', 900);
  panel(668, 540, 340, 36, 'rgba(10,14,34,.9)', '#ffd166');
  txt('GILDED KOI · SHALLOWS FULL ×2', 838, 559, 18, '#ffe9a8', 'center', 900);
  intentChips(560, 150, 'SURGE +18', 'DIVE');
  ledger([['Layer', 'SHALLOWS 4/4', '#ffd166'], ['Price', '200 ×2'], ['Ink bonus', '+1,330'],
    ['Released', '17'], ['Atlas painted', '10/20'], ['Snap risk', '72%', '#ffb3a0']], 'TIDE LEDGER');
  tensionBar(72);
  planStrip('42.6 KG × 200 ×2 FULL LAYER + INK 1,330 = BANK 18,370', 'SNAP = 0 · LAYER BLANK');
  handCards(4); footer();
}
function sceneDraft() {
  backdrop(); topBar(30850, 29); ruleBanner(); layerRail([3, 1, 4, 2, 1]);
  const rod = angler(268, 478, 1.0);
  const fish = giantFish(790, 470, 0.72, KOI, false);
  rodAndLine(rod, fish.mouthX, fish.mouthY);
  txt('+18,370 BANKED', 640, 168, 44, '#ffd166', 'center', 900);
  txt('Coins 12,480 → 30,850 · shallows stayed painted · draft 1 of 3', 640, 206, 21, '#ffffff', 'center');
  const drafts = [
    { name: 'Opal Charm', kind: 'CHARM · SECOND CHANCE', big: '↺', fx: 'First snap each run is free', col: '#5b2a86' },
    { name: 'Emberfly Lure', kind: 'LURE · DEEP', big: '12', fx: 'Hook 12 · deep fish rise', col: '#b3541e' },
    { name: 'Moonwater Bait', kind: 'BAIT · SKY', big: '+9', fx: 'Sky fish paint twice', col: '#1d7a8c' }];
  drafts.forEach((c, i) => {
    const x = 372 + i * 196, y = 238, w = 180, h = 236;
    panel(x, y, w, h, '#fdf6e3', i === 0 ? '#ffd166' : '#3a2c14');
    if (i === 0) { g.strokeStyle = '#ffd166'; g.lineWidth = 5; rr(x - 3, y - 3, w + 6, h + 6, 14); g.stroke(); }
    g.fillStyle = c.col; rr(x + 8, y + 8, w - 16, 42, 9); g.fill();
    txt(c.name, x + w / 2, y + 30, 19, '#fff', 'center', 900);
    g.fillStyle = grad(x, y + 58, x, y + 150, [[0, c.col], [1, '#101828']]);
    rr(x + 12, y + 58, w - 24, 92, 9); g.fill();
    txt(c.big, x + w / 2, y + 106, 52, '#ffd166', 'center', 900);
    txt(c.kind, x + w / 2, y + 172, 13, '#6b5a33', 'center', 900);
    txt(c.fx, x + w / 2, y + 198, 14.5, '#33302a', 'center', 600);
    txt(i === 0 ? '★ DRAFTED' : 'press ' + (i + 1), x + w / 2, y + 222, 14, i === 0 ? '#8a6d1d' : '#888', 'center', 900);
  });
  ledger([['Coins', '30,850', '#ffd166'], ['Banked', '9'], ['Released', '17'],
    ['Atlas', '11/20'], ['Charms held', '6/' + COUNTS.charms], ['Next spot', '38/' + COUNTS.spots]], 'TIDE LEDGER');
  planStrip('DRAFT OPAL CHARM → FIRST SNAP FREE · DEEP LAYER NEXT', 'CAST 29/51');
  handCards(2); footer();
}
function sceneMap() {
  backdrop(); topBar(30850, 30); ruleBanner(); layerRail([3, 1, 4, 3, 1]);
  panel(196, 150, 846, 452, 'rgba(10,18,44,.92)', '#ffd166');
  txt('THE INKTIDE ATLAS — PAINT ALL FIVE LAYERS', 619, 184, 27, '#ffe9a8', 'center', 900);
  const rows = [['SKY', 3, '#f7a56b'], ['SURFACE', 1, '#2e8fa3'], ['SHALLOWS', 4, '#37b24d'],
    ['MID', 3, '#1d6f8e'], ['DEEP', 1, '#5b2a86']];
  rows.forEach((r, i) => {
    const y = 222 + i * 66;
    txt(r[0], 238, y + 22, 20, '#eaf6ff', 'left', 900);
    for (let d = 0; d < PAINT_TO_FILL; d++) {
      const x = 404 + d * 114;
      panel(x, y, 102, 44, d < r[1] ? r[2] : 'rgba(255,255,255,.1)', 'rgba(255,255,255,.45)');
      txt(d < r[1] ? '✦ PAINTED' : 'blank', x + 52, y + 23, 16, d < r[1] ? '#fff' : '#9db8d2', 'center', 900);
    }
    txt(r[1] >= 4 ? '×2 PRICES' : r[1] + '/4', 986, y + 22, 19, r[1] >= 4 ? '#ffd166' : '#cfe8ff', 'center', 900);
  });
  txt('12/20 painted · 8 regions · 96 spots · boss gate at cast 44', 619, 572, 20, '#cfe8ff', 'center');
  ledger([['Coins', '30,850', '#ffd166'], ['Atlas', '12/20'], ['Full layers', '1/5'],
    ['Regions', '3/8'], ['Bosses seen', '2/' + COUNTS.bosses], ['Casts left', '21']], 'TIDE LEDGER');
  planStrip('RELEASE 1 MID FISH → MID FULL ×2 · THEN DIVE FOR DEEP', 'SNAP WASHES A LAYER');
  handCards(0); footer();
}
function sceneBoss() {
  backdrop(); topBar(30850, 44); ruleBanner(); layerRail([4, 2, 4, 4, 4]);
  const rod = angler(282, 466, 1.12);
  const fish = giantFish(846, 436, 1.18, BOSS_PAL, false);
  rodAndLine(rod, fish.mouthX, fish.mouthY);
  txt('88.8 KG', 856, 372, 62, '#ffffff', 'center', 900);
  txt('BANK +92,650', 856, 520, 42, '#ffd166', 'center', 900);
  panel(662, 540, 388, 36, 'rgba(40,8,8,.92)', '#ff8a7a');
  txt('BOSS · OLD BELLBACK · DEEP FULL ×2', 856, 559, 18, '#ffd9d2', 'center', 900);
  intentChips(560, 150, 'SNAP +9', 'DIVE DEEP');
  ledger([['Layer', 'DEEP 4/4', '#ffd166'], ['Price', '500 ×2'], ['Ink bonus', '+3,850'],
    ['Atlas', '18/20'], ['Boss', '1/' + COUNTS.bosses], ['Snap risk', '81%', '#ffb3a0']], 'BOSS LEDGER');
  tensionBar(81);
  planStrip('88.8 KG × 500 ×2 FULL LAYER + INK 3,850 = BANK 92,650', 'SNAP = 0 · DEEP BLANK');
  handCards(4); footer();
}
const SCENES = [sceneCover, sceneDraft, sceneMap, sceneBoss];
let scene = 0;
function draw() { if (g) SCENES[scene](); }
if (typeof document !== 'undefined') {
  const q = new URLSearchParams(location.search).get('scene');
  if (q) scene = Math.max(0, Math.min(3, parseInt(q, 10) - 1));
  draw();
  addEventListener('keydown', e => {
    if (e.key >= '1' && e.key <= '4') scene = +e.key - 1;
    else if (e.key === ' ') scene = (scene + 1) % 4;
    draw();
  });
  cv.addEventListener('click', () => { scene = (scene + 1) % 4; draw(); });
  window.INKTIDE = { COUNTS, simulate, COVER_BANK, BOSS_BANK };
}
