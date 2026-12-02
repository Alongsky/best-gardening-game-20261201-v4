// Sunny Patch v4 — progress: XP and levels. Harvesting earns XP;
// level-ups pay coins and unlock new seeds (corn at Lv 2, blueberry
// at Lv 3). Goals only ever name a crop the player can plant.
import { CROPS, LEVEL_UP_COINS, LEVEL_XP, XP_PER_HARVEST, XP_SEASON_BONUS } from './config.js';
import { daySeed, mulberry32, pick } from './rng.js';
import { seasonOf, levelOf } from './state.js';

export function xpForLevel(level) {
  return LEVEL_XP[level - 1] ?? LEVEL_XP[LEVEL_XP.length - 1];
}

export function awardHarvestXp(state, crop, inSeason, log) {
  const before = levelOf(state.xp, LEVEL_XP);
  state.xp += XP_PER_HARVEST + (inSeason ? XP_SEASON_BONUS : 0);
  const after = levelOf(state.xp, LEVEL_XP);
  if (after > before) {
    state.coins += LEVEL_UP_COINS;
    log(`⭐ Level ${after}! +${LEVEL_UP_COINS} coins.`);
    const unlocked = CROPS.filter((c) => c.level === after);
    for (const c of unlocked) log(`🌱 ${c.label} seeds unlocked!`);
  }
}

export function unlockedCropIds(state) {
  const level = levelOf(state.xp, LEVEL_XP);
  return CROPS.filter((c) => c.level <= level).map((c) => c.id);
}

// Daily harvest goal: "Harvest N of <crop>" for coins. Only crops the
// player can plant today (unlocked, and favoured this season — or
// hardy in winter, when nothing is favoured).
export function goalForDay(state) {
  const season = seasonOf(state.day);
  const level = levelOf(state.xp, LEVEL_XP);
  let pool = CROPS.filter((c) => c.level <= level && c.seasons.includes(season));
  if (pool.length === 0) pool = CROPS.filter((c) => c.level <= level && c.hardy);
  if (pool.length === 0) pool = CROPS.filter((c) => c.level <= level);
  const rng = mulberry32(daySeed(state.day, 97));
  const crop = pick(rng, pool).id;
  const count = 2 + Math.floor(rng() * 3); // 2..4
  return { crop, count, got: 0, reward: 15 + 5 * count, done: false };
}
