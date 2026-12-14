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
    ink: 50 + ((fi * 13 + ei * 29) % 400),
    sizeMult: 1,
  });
})); // 12 families x 5 epithets = 60 species
// Cover specimen, IN the species table (audit fix): Gilded Koi lives in
// SHALLOWS, base 14.2 kg, price 200/kg, ink 1,330. The cover fish is a
// legend-size specimen: 14.2 kg x sizeMult 3.0 = 42.6 kg on screen.
Object.assign(SPECIES.find(s => s.name === 'Gilded Koi'),
  { layer: 'SHALLOWS', baseKg: 14.2, price: 200, ink: 1330, sizeMult: 3.0, legend: true });
function speciesByName(name) { return SPECIES.find(s => s.name === name); }
function specimen(sp, mult) { // a caught fish, priced from its table row
  const m = mult == null ? sp.sizeMult : mult;
  return { name: sp.name, layer: sp.layer, kg: Math.round(sp.baseKg * m * 10) / 10,
    price: sp.price, ink: sp.ink, sizeMult: m, baseKg: sp.baseKg };
}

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

// 8 ink rules, each with a measurable effect in the functions below:
// 1 release +1 paint | 2 full layer bank x2 | 3 snap washes layer to 0
// 4 boss release paints its layer + the neighbouring layer
// 5 SKY release paints only at dawn | 6 DEEP paint survives a snap
// 7 banking from a blank (0-paint) layer halves the ink bonus
// 8 all five layers full: Atlas opens, every bank +25%
const INK_RULES = ['Release paints its layer', 'Full layer doubles prices',
  'Snap washes the layer blank', 'Boss ink paints two layers',
  'Sky fish paint at dawn only', 'Deep ink never fades',
  'A blank layer halves ink bonus', 'Paint all five: Atlas opens']; // 8
// Boss table (cover boss priced from here, not a preset):
const BOSS_STATS = { 'OLD BELLBACK': { layer: 'DEEP', kg: 88.8, price: 500, ink: 3850, boss: true } };
function bossFish(name) {
  const b = BOSS_STATS[name] || { layer: 'DEEP', kg: 60, price: 400, ink: 2000, boss: true };
  return Object.assign({ name }, b);
}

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

// ---------- core rules (all 8 implemented, see INK_RULES) ----------
const PAINT_TO_FILL = 4;
function newAtlas() {
  const painted = {}; LAYERS.forEach(l => painted[l] = 0);
  return { painted, coins: 12480, cast: 28, released: 0, banked: 0, snapped: 0 };
}
function layerFull(atlas, layer) { return atlas.painted[layer] >= PAINT_TO_FILL; }
function atlasOpen(atlas) { return LAYERS.every(l => layerFull(atlas, l)); } // rule 8
function releaseFish(atlas, fish, opts) {
  opts = opts || {};
  atlas.released++;
  if (fish.layer === 'SKY' && opts.timeOfDay && opts.timeOfDay !== 'dawn')
    return { painted: atlas.painted.SKY, full: layerFull(atlas, 'SKY'), blocked: 'sky-dawn' }; // rule 5
  atlas.painted[fish.layer] = Math.min(PAINT_TO_FILL, atlas.painted[fish.layer] + 1); // rule 1
  let also = null;
  if (fish.boss) { // rule 4: boss ink paints a second, neighbouring layer
    const i = LAYERS.indexOf(fish.layer);
    also = LAYERS[i < LAYERS.length - 1 ? i + 1 : i - 1];
    atlas.painted[also] = Math.min(PAINT_TO_FILL, atlas.painted[also] + 1);
  }
  return { painted: atlas.painted[fish.layer], full: layerFull(atlas, fish.layer), also };
}
function bankValue(atlas, fish, mods) {
  mods = mods || {};
  const mult = (layerFull(atlas, fish.layer) ? 2 : 1)          // rule 2
    * (atlasOpen(atlas) ? 1.25 : 1)                            // rule 8: Atlas +25%
    * (1 + (mods.pricePct || 0) / 100)                         // Brass Charm card
    * (mods.netDouble ? 2 : 1);                                // Atlas Net card
  const ink = atlas.painted[fish.layer] === 0 ? Math.floor(fish.ink / 2) : fish.ink; // rule 7
  return Math.round(fish.kg * fish.price * mult) + ink + (mods.inkBonus || 0);
}
function bankFish(atlas, fish, mods) {
  const v = bankValue(atlas, fish, mods);
  atlas.coins += v; atlas.banked++;
  return v;
}
function snapLine(atlas, fish) {
  if (fish.layer !== 'DEEP') atlas.painted[fish.layer] = 0; // rule 3; rule 6: DEEP never fades
  atlas.snapped++;
  return 0; // a snapped catch always pays 0
}
// The cover catch, derived from the species table + priced by the PLAN code:
const COVER_ATLAS = newAtlas();
COVER_ATLAS.painted.SHALLOWS = PAINT_TO_FILL; // shallows already painted full
const COVER_FISH = specimen(speciesByName('Gilded Koi')); // 14.2 x 3.0 = 42.6 kg
const COVER_BANK = bankValue(COVER_ATLAS, COVER_FISH); // 42.6*200*2 + 1330 = 18370
const BOSS_FISH = bossFish('OLD BELLBACK');
const BOSS_ATLAS = newAtlas(); BOSS_ATLAS.painted.DEEP = PAINT_TO_FILL;
const BOSS_BANK = bankValue(BOSS_ATLAS, BOSS_FISH); // 88.8*500*2 + 3850 = 92650
if (COVER_FISH.kg !== 42.6 || COVER_BANK !== 18370 || BOSS_BANK !== 92650)
  throw new Error('plan math drift');

// ---------- playable loop: cast -> bite -> reel -> bank/release/snap ----------
const CARD_DEFS = [
  { id: 'inkdrop', cost: 1, name: 'Inkdrop Lure' },   // hook +9
  { id: 'moth', cost: 2, name: 'Lantern Moth' },      // surge guard + ink +40
  { id: 'charm', cost: 1, name: 'Brass Charm' },      // bank price +8%
  { id: 'tonic', cost: 0, name: 'Calm Water' },       // tension -18
  { id: 'net', cost: 2, name: 'Atlas Net' },          // bank x2
];
function newGame(seed) {
  return { atlas: newAtlas(), phase: 'idle', cast: 0, coins: 12480, energy: 3,
    hand: CARD_DEFS.map(c => c.id), tension: 0, hook: 0, pricePct: 0, inkBonus: 0,
    surgeGuard: false, netDouble: false, timeOfDay: 'dawn', fish: null,
    progress: 0, rng: seed || 12345, log: [] };
}
function rnd(game) {
  game.rng = (game.rng * 1103515245 + 12345) % 2147483648;
  return game.rng / 2147483648;
}
function castLine(game) {
  if (game.phase !== 'idle' || game.cast >= CASTS_PER_RUN) return game.phase;
  game.cast++; game.phase = 'cast'; game.tension = 0; game.progress = 0;
  game.log.push('cast ' + game.cast);
  return game.phase;
}
function bite(game, speciesName) {
  if (game.phase !== 'cast') return game.phase;
  const sp = speciesName ? speciesByName(speciesName)
    : SPECIES[Math.floor(rnd(game) * SPECIES.length)];
  const mult = speciesName ? sp.sizeMult : Math.round((0.8 + rnd(game) * 0.9) * 10) / 10;
  game.fish = specimen(sp, mult);
  game.fish.surge = 12 + Math.floor(rnd(game) * 9); // NEXT surge +12..20
  game.tension = 38; game.phase = 'hooked';
  game.log.push('bite ' + game.fish.name + ' ' + game.fish.kg + 'kg');
  return game.phase;
}
function endCast(game) {
  game.phase = 'idle'; game.fish = null; game.tension = 0; game.progress = 0;
  game.hook = 0; game.pricePct = 0; game.inkBonus = 0;
  game.surgeGuard = false; game.netDouble = false; game.energy = 3;
  game.timeOfDay = { dawn: 'day', day: 'dusk', dusk: 'dawn' }[game.timeOfDay];
}
function reel(game) {
  if (game.phase !== 'hooked') return game.phase;
  let surge = game.fish.surge;
  if (game.surgeGuard) { surge = Math.ceil(surge / 2); game.surgeGuard = false; }
  game.tension += surge - game.hook;
  game.progress += 34 + game.hook;
  if (game.tension >= 100) { snapLine(game.atlas, game.fish); game.log.push('snap pays 0'); endCast(game); return 'snapped'; }
  if (game.progress >= 100) game.phase = 'landed';
  game.log.push('reel tension ' + game.tension + ' progress ' + game.progress);
  return game.phase;
}
function playCard(game, id) {
  const i = game.hand.indexOf(id), def = CARD_DEFS.find(c => c.id === id);
  if (i < 0 || !def || game.energy < def.cost) return false;
  game.hand.splice(i, 1); game.energy -= def.cost; // card is spent
  if (id === 'inkdrop') game.hook += 9;
  if (id === 'moth') { game.surgeGuard = true; game.inkBonus += 40; }
  if (id === 'charm') game.pricePct += 8;
  if (id === 'tonic') game.tension = Math.max(0, game.tension - 18);
  if (id === 'net') game.netDouble = true;
  game.log.push('card ' + id);
  return true;
}
function modsOf(game) {
  return { pricePct: game.pricePct, inkBonus: game.inkBonus, netDouble: game.netDouble };
}
function bankCatch(game) {
  if (game.phase !== 'landed') return 0;
  const v = bankValue(game.atlas, game.fish, modsOf(game));
  game.coins += v; game.atlas.banked++;
  game.log.push('bank +' + v); endCast(game);
  return v;
}
function releaseCatch(game) {
  if (game.phase !== 'landed' && game.phase !== 'hooked') return null;
  const r = releaseFish(game.atlas, game.fish, { timeOfDay: game.timeOfDay });
  game.log.push('release ' + game.fish.layer + ' paint ' + r.painted);
  endCast(game);
  return r;
}

function simulate() {
  const assert = (cond, msg) => { if (!cond) throw new Error('simulate: ' + msg); };
  const a = newAtlas();
  const f = { name: 'Ember Pike', layer: 'MID', kg: 10, price: 100, ink: 50 };
  const blankBank = bankValue(a, f);                 // rule 7: 1000 + ink/2 25 = 1025
  for (let i = 0; i < PAINT_TO_FILL; i++) releaseFish(a, f); // rule 1
  const doubled = bankFish(a, f);                    // rule 2: 10*100*2+50 = 2050
  const paid = snapLine(a, f);                       // rule 3: pays 0, MID blank
  const after = bankValue(a, f);
  const sky = newAtlas();
  const skyDay = releaseFish(sky, { layer: 'SKY' }, { timeOfDay: 'day' }).painted;   // rule 5: 0
  const skyDawn = releaseFish(sky, { layer: 'SKY' }, { timeOfDay: 'dawn' }).painted; // rule 5: 1
  const deep = newAtlas(); deep.painted.DEEP = 3;
  snapLine(deep, { layer: 'DEEP' });                // rule 6: paint survives
  const bossA = newAtlas();
  const bossRel = releaseFish(bossA, BOSS_FISH);     // rule 4: DEEP + MID
  const all = newAtlas(); LAYERS.forEach(l => all.painted[l] = PAINT_TO_FILL);
  const atlasBank = bankValue(all, f);               // rule 8: 2000*1.25+50 = 2550
  assert(blankBank === 1025 && doubled === 2050 && paid === 0 && after === 1025, 'rules 1-3,7');
  assert(skyDay === 0 && skyDawn === 1 && deep.painted.DEEP === 3, 'rules 5-6');
  assert(bossRel.also === 'MID' && bossA.painted.DEEP === 1 && bossA.painted.MID === 1, 'rule 4');
  assert(atlasOpen(all) && atlasBank === 2550, 'rule 8');
  // Full playable loop with real cards:
  const game = newGame(2);
  game.atlas.painted.SHALLOWS = PAINT_TO_FILL;
  castLine(game); bite(game, 'Gilded Koi');
  assert(game.phase === 'hooked' && game.fish.kg === 42.6 && game.tension === 38, 'cast/bite');
  playCard(game, 'tonic'); const tensionAfterTonic = game.tension;   // 38-18 = 20
  playCard(game, 'inkdrop'); playCard(game, 'charm');
  const handAfterCards = game.hand.length, energyAfterCards = game.energy;
  while (game.phase === 'hooked') reel(game);
  assert(game.phase === 'landed', 'reel to landed');
  const banked = bankCatch(game); // 42.6*200*2*1.08 + 1330 = 19733 (rounded)
  assert(tensionAfterTonic === 20 && handAfterCards === 2 && energyAfterCards === 1, 'cards spent');
  assert(banked === 19733 && game.coins === 12480 + 19733 && game.phase === 'idle', 'bank loop');
  castLine(game); bite(game);                        // next cast, random species
  while (game.phase === 'hooked') reel(game);
  let releasedPaint = null;
  if (game.phase === 'landed') releasedPaint = releaseCatch(game).painted;
  assert(game.cast === 2 && game.phase === 'idle', 'second cast completes');
  // Remaining cards: Lantern Moth (guard halves surge, ink +40) + Atlas Net (bank x2):
  const g2 = newGame(11); g2.atlas.painted.SHALLOWS = PAINT_TO_FILL;
  castLine(g2); bite(g2, 'Gilded Koi');
  playCard(g2, 'moth'); playCard(g2, 'tonic');
  const surgeBefore = g2.fish.surge, tensionBefore = g2.tension;
  reel(g2);
  const guardedSurge = g2.tension - tensionBefore; // ceil(surge/2), hook 0
  while (g2.phase === 'hooked') reel(g2);
  let netBanked = 0;
  if (g2.phase === 'landed') { g2.energy = 3; playCard(g2, 'net'); netBanked = bankCatch(g2); }
  // net: 42.6*200*2(full)*2(net) = 34080 + ink 1330 + moth inkBonus 40 = 35450
  assert(guardedSurge === Math.ceil(surgeBefore / 2) && netBanked === 35450, 'moth+net cards');
  return { blankBank, doubled, paid, after, skyDay, skyDawn, deepPaint: deep.painted.DEEP,
    bossAlso: bossRel.also, atlasBank, coverBank: COVER_BANK, bossBank: BOSS_BANK,
    tensionAfterTonic, handAfterCards, energyAfterCards, banked, coins: game.coins,
    casts: game.cast, releasedPaint, guardedSurge, netBanked, log: game.log };
}
if (typeof module !== 'undefined')
  module.exports = { COUNTS, SPECIES, INK_RULES, CARD_DEFS, simulate, COVER_FISH,
    COVER_BANK, BOSS_BANK, newGame, castLine, bite, reel, playCard, bankCatch, releaseCatch };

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
  panel(618, 540, 440, 36, 'rgba(10,14,34,.9)', '#ffd166');
  txt('GILDED KOI 14.2 KG ×3.0 LEGEND · SHALLOWS ×2', 838, 559, 17, '#ffe9a8', 'center', 900);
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
    { name: 'Brass Charm', kind: 'CHARM · PRICE', big: '+8%', fx: 'Bank prices +8% this cast', col: '#5b2a86' },
    { name: 'Inkdrop Lure', kind: 'LURE · SHALLOWS', big: '9', fx: 'Hook 9 · paints on release', col: '#b3541e' },
    { name: 'Calm Water', kind: 'TONIC', big: '−18', fx: 'Tension −18 · steady hands', col: '#1d7a8c' }];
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
  planStrip('DRAFT BRASS CHARM → BANK +8% NEXT CAST · DEEP LAYER NEXT', 'CAST 29/51');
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
  planStrip('88.8 KG × 500 ×2 FULL LAYER + INK 3,850 = BANK 92,650', 'SNAP = 0 · DEEP HOLDS');
  handCards(4); footer();
}
const SCENES = [sceneCover, sceneDraft, sceneMap, sceneBoss];
let scene = 0;
// Live playable mode (default; ?scene=1..4 renders the frozen presets):
const live = newGame(20261214);
live.atlas.painted = { SKY: 3, SURFACE: 0, SHALLOWS: 4, MID: 2, DEEP: 1 };
function drawLive() {
  sceneCover();
  panel(196, 124, 888, 58, 'rgba(6,30,24,.94)', '#7bf0c2');
  const fishTxt = live.fish
    ? live.fish.name + ' ' + live.fish.kg + ' KG · ' + live.fish.layer +
      ' · tension ' + live.tension + '% · progress ' + live.progress + '%'
    : 'no fish on the line';
  txt('LIVE · cast ' + live.cast + '/' + CASTS_PER_RUN + ' · ' + live.phase.toUpperCase() +
    ' · coins ' + live.coins.toLocaleString('en-US') + ' · energy ' + live.energy +
    ' · hand ' + live.hand.length + ' · ' + live.timeOfDay, 640, 143, 19, '#d8ffd8', 'center', 900);
  txt(fishTxt + '   [C]ast [B]ite [R]eel [E]bank [X]release [1-5]card', 640, 167, 17, '#ffffff', 'center', 700);
}
function draw() { if (g) SCENES[scene](); }
if (typeof document !== 'undefined') {
  const q = new URLSearchParams(location.search).get('scene');
  const preset = q !== null;
  if (preset) { scene = Math.max(0, Math.min(3, parseInt(q, 10) - 1)); draw(); }
  else drawLive();
  addEventListener('keydown', e => {
    if (preset) {
      if (e.key >= '1' && e.key <= '4') scene = +e.key - 1;
      else if (e.key === ' ') scene = (scene + 1) % 4;
      draw(); return;
    }
    const k = e.key.toLowerCase();
    if (k === 'c') castLine(live);
    else if (k === 'b') bite(live);
    else if (k === 'r') reel(live);
    else if (k === 'e') bankCatch(live);
    else if (k === 'x') releaseCatch(live);
    else if (k >= '1' && k <= '5') playCard(live, CARD_DEFS[+k - 1].id);
    drawLive();
  });
  cv.addEventListener('click', () => {
    if (preset) { scene = (scene + 1) % 4; draw(); return; }
    if (live.phase === 'idle') castLine(live);
    else if (live.phase === 'cast') bite(live);
    else if (live.phase === 'hooked') reel(live);
    else if (live.phase === 'landed') bankCatch(live);
    drawLive();
  });
  window.INKTIDE = { COUNTS, simulate, COVER_BANK, BOSS_BANK, live };
}
