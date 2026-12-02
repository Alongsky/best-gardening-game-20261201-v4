// Sunny Patch v4 — input: mouse clicks and keys, routed through the
// hit regions render.js computes. One click does one thing: plant,
// water, harvest, shoo, buy, sell, or end the day.
import { CROPS, CROP_BY_ID } from './config.js';
import { levelOf } from './state.js';
import { LEVEL_XP } from './config.js';
import {
  buyScarecrow, buySeed, compostBedAction, endDay, harvestBed,
  plantSeed, selectSeed, sellAll, sellCrop, shooPest, waterBedAction,
} from './actions.js';
import { clickVisitor } from './visitors.js';
import { isRipe } from './plants.js';

function inside(x, y, r) {
  return r && x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

function log(state, msg) {
  state.log.unshift(msg);
  if (state.log.length > 4) state.log.length = 4;
}

export function handleClick(state, x, y, restartGame) {
  const ui = state.ui;
  if (!ui) return;
  if (!state.started) {
    state.started = true;
    return;
  }
  if (state.night) {
    state.night = null;
    return;
  }
  if (state.over) {
    restartGame();
    return;
  }
  // END DAY
  if (inside(x, y, ui.buttons.endDay)) {
    endDay(state);
    return;
  }
  // SELL ALL
  if (inside(x, y, ui.buttons.sellAll)) {
    sellAll(state);
    return;
  }
  // Seed packets: click the packet to take seeds in hand,
  // click its BUY tag to buy one more.
  for (const s of ui.seeds) {
    if (!inside(x, y, s)) continue;
    const crop = CROP_BY_ID[s.crop];
    const level = levelOf(state.xp, LEVEL_XP);
    if (level < crop.level) {
      log(state, `${crop.label} unlocks at level ${crop.level}.`);
      return;
    }
    const buyTag = { x: s.x + 138, y: s.y + 26, w: 42, h: 18 };
    if (inside(x, y, buyTag)) buySeed(state, s.crop);
    else selectSeed(state, s.crop);
    return;
  }
  // Tools
  if (inside(x, y, ui.tools.can)) { state.hand = 'can'; return; }
  if (inside(x, y, ui.tools.compost)) {
    if (state.compost > 0) state.hand = 'compost';
    else log(state, 'No compost left — harvest crops to make more.');
    return;
  }
  if (inside(x, y, ui.tools.scarecrow)) { buyScarecrow(state); return; }
  // Harvest basket rows: click a row to sell that crop.
  // (Rows are drawn in the right panel; recompute their rects here.)
  // Beds
  for (let i = 0; i < ui.beds.length; i++) {
    const r = ui.beds[i];
    if (!inside(x, y, r)) continue;
    const bed = state.beds[i];
    if (bed.pest && !bed.visitor) { shooPest(state, bed); return; }
    if (bed.visitor) {
      if (clickVisitor(state, bed, (m) => log(state, m))) return;
    }
    if (isRipe(bed)) { harvestBed(state, bed, x, y); return; }
    if (state.hand === 'can') { waterBedAction(state, bed, x, y); return; }
    if (state.hand === 'compost') { compostBedAction(state, bed); return; }
    if (state.hand && state.hand.startsWith('seed:')) { plantSeed(state, bed); return; }
    if (bed.crop) log(state, 'Pick the watering can (or a seed) first.');
    else log(state, 'Pick a seed packet, then click this bed to plant.');
    return;
  }
  // Clicking a basket line sells that crop (handled in scenes via ui.market).
  for (const m of ui.market) {
    if (inside(x, y, m)) { sellCrop(state, m.crop); return; }
  }
}

export function handleKey(state, key, restartGame) {
  if (!state.started) {
    state.started = true;
    return;
  }
  if (state.night) { state.night = null; return; }
  if (state.over) { restartGame(); return; }
  if (key === ' ' || key === 'Enter') {
    endDay(state);
    return;
  }
  if (key === 'w' || key === 'W') { state.hand = 'can'; return; }
  if (key === 'c' || key === 'C') {
    if (state.compost > 0) state.hand = 'compost';
    return;
  }
  const n = Number.parseInt(key, 10);
  if (n >= 1 && n <= CROPS.length) selectSeed(state, CROPS[n - 1].id);
}
