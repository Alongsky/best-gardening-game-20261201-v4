// Sunny Patch v4 — actions: everything the player can do, and the
// day cycle. Plant, water, harvest, sell, buy seeds, buy the
// scarecrow, spread compost, shoo pests, end the day.
import {
  CROP_BY_ID, NIGHT_DRY, SCARECROW_COST, SEASON_LENGTH, WATER_BOOST,
} from './config.js';
import { seasonOf } from './state.js';
import { applyCompost, dryOvernight, rotateOnHarvest, waterBed } from './soil.js';
import { applyMorningWeather, weatherForDay } from './weather.js';
import { favouriteForDay, pricesForDay, sellPrice } from './market.js';
import { maybeSpawnPest, pestDamageOvernight } from './pests.js';
import { birdAtNight, visitorForDay } from './visitors.js';
import { awardHarvestXp, goalForDay } from './progress.js';
import { canGrowHere, growthPerDay, harvestYield, isInSeason, isRipe } from './plants.js';

function log(state, msg) {
  state.log.unshift(msg);
  if (state.log.length > 4) state.log.length = 4;
}

export function startMorning(state) {
  state.weather = weatherForDay(state.day);
  state.prices = pricesForDay(state.day);
  state.favourite = favouriteForDay(state.day);
  state.goal = goalForDay(state);
  state.wateredToday = false;
  applyMorningWeather(state);
  maybeSpawnPest(state);
  visitorForDay(state);
  const w = state.weather;
  if (w === 'rain') log(state, '🌧️ Rain waters every bed free today.');
  if (w === 'storm') log(state, '⛈️ Storm! Beds soaked, +1 compost blown in.');
  if (w === 'snow') log(state, '❄️ Snow dusts the garden (+20 moisture).');
}

export function selectSeed(state, cropId) {
  const crop = CROP_BY_ID[cropId];
  if (!crop) return;
  if ((state.seeds[cropId] ?? 0) <= 0) {
    log(state, `No ${crop.label} seeds — buy some first!`);
    return;
  }
  state.hand = `seed:${cropId}`;
}

export function buySeed(state, cropId) {
  const crop = CROP_BY_ID[cropId];
  if (!crop || state.coins < crop.seedCost) return;
  state.coins -= crop.seedCost;
  state.seeds[cropId] = (state.seeds[cropId] ?? 0) + 1;
  log(state, `Bought 1 ${crop.label} seed (-${crop.seedCost} coins).`);
}

export function buyScarecrow(state) {
  if (state.scarecrow || state.coins < SCARECROW_COST) return;
  state.coins -= SCARECROW_COST;
  state.scarecrow = true;
  log(state, '🎃 Scarecrow built! Birds can no longer steal ripe crops.');
}

export function plantSeed(state, bed) {
  if (!state.hand || !state.hand.startsWith('seed:')) return;
  const cropId = state.hand.slice(5);
  if (bed.crop) { log(state, 'That bed is already planted.'); return; }
  if (!canGrowHere(cropId, state.day)) {
    log(state, `${CROP_BY_ID[cropId].label} cannot grow in Winter — try carrot or pumpkin.`);
    return;
  }
  if ((state.seeds[cropId] ?? 0) <= 0) { log(state, 'Out of those seeds!'); return; }
  state.seeds[cropId]--;
  bed.crop = cropId;
  bed.growth = 0;
  bed.composted = false;
  state.hand = 'can';
  log(state, `Planted ${CROP_BY_ID[cropId].label}. Water it!`);
}

export function waterBedAction(state, bed, x, y) {
  waterBed(bed, WATER_BOOST);
  state.wateredToday = true;
  spawnDrops(state, x, y);
  if (bed.crop && bed.moisture >= 100) log(state, '💧 Bed soaked to 100%.');
}

export function compostBedAction(state, bed) {
  if (state.compost <= 0) { log(state, 'No compost left — harvest crops to make more.'); return; }
  if (!bed.crop) { log(state, 'Compost only helps a planted bed.'); return; }
  state.compost--;
  applyCompost(bed);
  log(state, '🌿 Compost spread: +1 fertility, 1.5× growth today.');
}

export function harvestBed(state, bed, x, y) {
  if (!isRipe(bed)) return;
  const cropId = bed.crop;
  const crop = CROP_BY_ID[cropId];
  const n = harvestYield(state, bed);
  state.harvest[cropId] = (state.harvest[cropId] ?? 0) + n;
  state.compost += 1;
  awardHarvestXp(state, cropId, isInSeason(cropId, state.day), (m) => log(state, m));
  rotateOnHarvest(bed, crop.family);
  bed.crop = null;
  bed.growth = 0;
  bed.composted = false;
  spawnSparkles(state, x, y, crop.fruit);
  log(state, `🧺 Harvested ${n}× ${crop.label}! +1 compost.`);
  if (state.goal && !state.goal.done && state.goal.crop === cropId) {
    state.goal.got += n;
    if (state.goal.got >= state.goal.count) {
      state.goal.done = true;
      state.coins += state.goal.reward;
      log(state, `🎯 Daily goal done! +${state.goal.reward} coins.`);
    }
  }
}

export function shooPest(state, bed) {
  if (!bed.pest) return false;
  bed.pest = false;
  log(state, '🐛 Pest shooed away!');
  return true;
}

export function sellCrop(state, cropId) {
  const n = state.harvest[cropId] ?? 0;
  if (n <= 0) return;
  const each = sellPrice(state, cropId);
  const total = n * each;
  state.coins += total;
  state.harvest[cropId] = 0;
  const fav = state.favourite === cropId ? ' (market favourite ×2!)' : '';
  log(state, `💰 Sold ${n}× ${CROP_BY_ID[cropId].label} for ${total} coins${fav}.`);
}

export function sellAll(state) {
  let total = 0;
  let kinds = 0;
  for (const id of Object.keys(state.harvest)) {
    const n = state.harvest[id];
    if (n <= 0) continue;
    total += n * sellPrice(state, id);
    state.harvest[id] = 0;
    kinds++;
  }
  if (kinds === 0) { log(state, 'Basket is empty — harvest something first.'); return; }
  state.coins += total;
  log(state, `💰 Sold the whole basket for ${total} coins!`);
}

export function endDay(state) {
  if (state.over) return;
  const night = [];
  const say = (m) => night.push(m);
  // Streak: watered at least once today?
  if (state.wateredToday) {
    state.waterStreak += 1;
    say(`💧 Watering streak: ${state.waterStreak} day${state.waterStreak === 1 ? '' : 's'} (+${Math.min(state.waterStreak * 5, 25)}% growth).`);
  } else {
    if (state.waterStreak > 0) say('💧 Watering streak broken — water at least one bed a day to keep it.');
    state.waterStreak = 0;
  }
  birdAtNight(state, say);
  pestDamageOvernight(state, say);
  for (const bed of state.beds) {
    if (!bed.crop) continue;
    const before = bed.growth;
    bed.growth = Math.min(100, bed.growth + growthPerDay(state, bed));
    bed.composted = false;
    dryOvernight(bed, NIGHT_DRY);
    if (before < 100 && bed.growth >= 100) say(`🌟 A ${bed.crop} ripened overnight!`);
  }
  if (state.day >= SEASON_LENGTH) {
    state.over = true;
    state.night = [...night, `🏁 Season complete! Final coins: ${state.coins}. Click to play again.`];
    state.day = SEASON_LENGTH;
    return;
  }
  state.day += 1;
  state.night = night;
  startMorning(state);
  state.night.unshift(`🌙 Day ${state.day} — ${seasonOf(state.day)}, ${state.weather}.`);
}

// --- particles (juice, no sound) ---
export function spawnDrops(state, x, y) {
  for (let i = 0; i < 10; i++) {
    state.particles.push({
      x: x + (Math.random() - 0.5) * 30, y, vx: (Math.random() - 0.5) * 40,
      vy: 60 + Math.random() * 80, life: 0.6, max: 0.6, color: '#5db9ff', size: 3,
    });
  }
}

export function spawnSparkles(state, x, y, color) {
  for (let i = 0; i < 14; i++) {
    const a = Math.random() * Math.PI * 2;
    state.particles.push({
      x, y, vx: Math.cos(a) * 70, vy: Math.sin(a) * 70 - 40,
      life: 0.8, max: 0.8, color, size: 3 + Math.random() * 3,
    });
  }
}

export function stepParticles(state, dt) {
  for (const p of state.particles) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 120 * dt;
    p.life -= dt;
  }
  state.particles = state.particles.filter((p) => p.life > 0);
}
