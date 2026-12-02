// Sunny Patch v4 — plants: growth math and harvest rules.
// Growth per day stacks season bonus, compost, soil fertility and
// the watering streak; dry beds stall, winter only lets hardy crops grow.
import {
  COMPOST_GROWTH, CROP_BY_ID, SEASON_GROWTH, SEASON_YIELD_BONUS,
  STAGE_CUTS, STAGE_NAMES, STREAK_CAP, STREAK_STEP,
} from './config.js';
import { seasonOf } from './state.js';
import { fertilityGrowth, moistEnough } from './soil.js';

export function stageOf(growth) {
  for (let i = STAGE_CUTS.length - 1; i >= 0; i--) {
    if (growth >= STAGE_CUTS[i]) return i;
  }
  return 0;
}

export function stageName(growth) {
  return STAGE_NAMES[stageOf(growth)];
}

export function isRipe(bed) {
  return bed.crop !== null && bed.growth >= 100;
}

export function isInSeason(crop, day) {
  return CROP_BY_ID[crop].seasons.includes(seasonOf(day));
}

export function canGrowHere(crop, day) {
  if (seasonOf(day) === 'Winter') return CROP_BY_ID[crop].hardy;
  return true;
}

export function growthPerDay(state, bed) {
  const crop = CROP_BY_ID[bed.crop];
  if (!crop) return 0;
  if (!moistEnough(bed)) return 0;
  if (!canGrowHere(bed.crop, state.day)) return 0;
  let g = 100 / crop.days;
  if (isInSeason(bed.crop, state.day)) g *= SEASON_GROWTH;
  if (bed.composted) g *= COMPOST_GROWTH;
  g *= fertilityGrowth(bed);
  const streak = Math.min(state.waterStreak, 5);
  g *= 1 + Math.min(streak * STREAK_STEP, STREAK_CAP);
  return g;
}

export function harvestYield(state, bed) {
  let n = 1;
  if (isInSeason(bed.crop, state.day)) n += SEASON_YIELD_BONUS;
  return n;
}
