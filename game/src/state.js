// Sunny Patch v4 — state: one plain object holds the whole garden.
// Nothing here touches the DOM or canvas; actions.js mutates it,
// render.js reads it.
import { BED_COUNT, START_COINS, START_COMPOST, START_SEEDS } from './config.js';

export function emptyBed() {
  return {
    crop: null, // crop id or null
    growth: 0, // 0..100
    moisture: 50, // 0..100
    fertility: 2, // 0..3 stars
    composted: false, // compost applied this day
    lastFamily: null, // family of the last harvested crop (rotation)
    pest: false,
    visitor: null, // 'bee' | 'ladybug' | 'bird' | null
  };
}

export function newGame() {
  const beds = [];
  for (let i = 0; i < BED_COUNT; i++) beds.push(emptyBed());
  return {
    day: 1,
    coins: START_COINS,
    xp: 0,
    compost: START_COMPOST,
    scarecrow: false,
    waterStreak: 0,
    wateredToday: false,
    seeds: { ...START_SEEDS },
    harvest: {}, // crop id -> count in the basket
    beds,
    goal: null, // { crop, count, got, reward, done }
    weather: 'sunny',
    prices: {}, // crop id -> coins per unit today
    favourite: null, // crop id paying double today
    log: ['Welcome to Sunny Patch! Plant seeds, water, harvest, sell.'],
    night: null, // night-summary lines, or null
    hand: 'can', // 'can' | 'compost' | 'seed:<id>' | null
    particles: [],
    mouse: { x: -1, y: -1 },
    started: false, // title screen until first click
    over: false, // season over (day 28 ended)
  };
}

export function seasonOf(day) {
  if (day <= 7) return 'Spring';
  if (day <= 14) return 'Summer';
  if (day <= 21) return 'Autumn';
  return 'Winter';
}

export function levelOf(xp, levels) {
  let level = 1;
  for (let i = 1; i < levels.length; i++) {
    if (xp >= levels[i]) level = i + 1;
  }
  return level;
}
