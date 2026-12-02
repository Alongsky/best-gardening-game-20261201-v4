// Sunny Patch v4 — market: prices wobble every morning (deterministic
// per day), one crop is the day's favourite and pays double. Selling
// is a timing choice: hold a harvest for a good price, or cash in now.
import { CROPS } from './config.js';
import { daySeed, mulberry32 } from './rng.js';

export function pricesForDay(day) {
  const rng = mulberry32(daySeed(day, 23));
  const prices = {};
  for (const c of CROPS) {
    const mult = 0.8 + rng() * 0.5; // 0.8x .. 1.3x
    prices[c.id] = Math.max(1, Math.round(c.price * mult));
  }
  return prices;
}

export function favouriteForDay(day) {
  const rng = mulberry32(daySeed(day, 37));
  return CROPS[Math.floor(rng() * CROPS.length)].id;
}

export function sellPrice(state, cropId) {
  let p = state.prices[cropId] ?? 1;
  if (state.favourite === cropId) p *= 2;
  return p;
}
