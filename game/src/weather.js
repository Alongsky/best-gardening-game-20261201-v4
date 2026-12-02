// Sunny Patch v4 — weather: one deterministic roll per day.
// Rain waters free, a storm soaks everything and blows in compost,
// winter snow adds a little moisture.
import { daySeed, mulberry32 } from './rng.js';
import { seasonOf } from './state.js';
import { RAIN_SOAK, SNOW_SOAK, STORM_SOAK } from './config.js';

export function weatherForDay(day) {
  const rng = mulberry32(daySeed(day, 11));
  const roll = rng();
  if (seasonOf(day) === 'Winter') {
    if (roll < 0.3) return 'snow';
    if (roll < 0.6) return 'cloudy';
    return 'sunny';
  }
  if (roll < 0.5) return 'sunny';
  if (roll < 0.65) return 'cloudy';
  if (roll < 0.9) return 'rain';
  return 'storm';
}

// What the weather does to every bed at dawn.
export function applyMorningWeather(state) {
  const w = state.weather;
  for (const bed of state.beds) {
    if (w === 'rain') bed.moisture = Math.min(100, bed.moisture + RAIN_SOAK);
    if (w === 'storm') bed.moisture = STORM_SOAK;
    if (w === 'snow') bed.moisture = Math.min(100, bed.moisture + SNOW_SOAK);
  }
  if (w === 'storm') state.compost += 1;
}
