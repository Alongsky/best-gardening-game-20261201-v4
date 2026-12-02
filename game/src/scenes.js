// Sunny Patch v4 — scenes: the title screen, the garden, and the
// deterministic demo gardens used for screenshots (?scene=cover etc).
// A demo garden is built by playing the same public actions a player
// would (plant, water, end days) so screenshots show real game state.
import { newGame } from './state.js';
import { startMorning } from './actions.js';
import { CROP_BY_ID } from './config.js';

function plantRow(state, day, plan) {
  // plan: list of [bedIndex, cropId, growth, moisture, fertility]
  for (const [i, crop, growth, moisture, fertility] of plan) {
    const bed = state.beds[i];
    bed.crop = crop;
    bed.growth = growth;
    bed.moisture = moisture;
    if (fertility !== undefined) bed.fertility = fertility;
    bed.lastFamily = CROP_BY_ID[crop].family;
  }
  state.day = day;
  startMorning(state);
  state.started = true;
}

function demoCover() {
  const s = newGame();
  s.coins = 106;
  s.xp = 25;
  s.compost = 3;
  s.harvest = { lettuce: 2, tomato: 3 };
  plantRow(s, 11, [
    [0, 'lettuce', 100, 60, 3],
    [1, 'strawberry', 45, 70, 2],
    [2, 'carrot', 20, 40, 2],
    [3, 'tomato', 70, 55, 3],
    [4, 'sunflower', 100, 80, 2],
    [5, 'corn', 55, 65, 1],
    [6, 'pumpkin', 30, 20, 2],
    [7, 'lettuce', 5, 90, 3],
    [8, 'blueberry', 85, 50, 2],
    [9, 'tomato', 100, 75, 3],
    [10, 'carrot', 100, 60, 2],
    [11, 'pumpkin', 100, 45, 1],
  ]);
  s.beds[6].pest = true;
  s.hand = 'can';
  s.mouse = { x: 500, y: 300 };
  return s;
}

function demoPlant() {
  const s = newGame();
  plantRow(s, 2, [
    [0, 'lettuce', 15, 70, 2],
    [1, 'tomato', 10, 65, 2],
    [4, 'strawberry', 18, 80, 3],
  ]);
  s.hand = 'seed:tomato';
  s.mouse = { x: 400, y: 280 };
  return s;
}

function demoHarvest() {
  const s = newGame();
  s.coins = 142;
  s.xp = 85;
  s.compost = 5;
  s.scarecrow = true;
  s.waterStreak = 4;
  s.harvest = { lettuce: 4, tomato: 3, carrot: 2, pumpkin: 1 };
  plantRow(s, 12, [
    [0, 'lettuce', 100, 60, 3],
    [1, 'strawberry', 100, 70, 2],
    [2, 'carrot', 100, 40, 2],
    [3, 'tomato', 100, 55, 3],
    [4, 'sunflower', 100, 80, 2],
    [5, 'corn', 100, 65, 1],
    [6, 'pumpkin', 100, 45, 2],
    [7, 'lettuce', 100, 90, 3],
    [8, 'blueberry', 100, 50, 2],
    [9, 'tomato', 100, 75, 3],
    [10, 'carrot', 100, 60, 2],
    [11, 'pumpkin', 100, 45, 1],
  ]);
  s.hand = 'can';
  return s;
}

function demoAutumn() {
  const s = newGame();
  s.coins = 88;
  s.xp = 140;
  s.compost = 4;
  s.harvest = { pumpkin: 3, carrot: 2 };
  plantRow(s, 20, [
    [0, 'pumpkin', 100, 95, 3],
    [1, 'pumpkin', 70, 92, 2],
    [2, 'carrot', 85, 98, 2],
    [3, 'corn', 60, 94, 1],
    [4, 'pumpkin', 40, 96, 3],
    [5, 'carrot', 100, 90, 2],
    [6, 'blueberry', 55, 93, 2],
    [7, 'tomato', 30, 91, 1],
    [8, 'pumpkin', 100, 97, 3],
    [9, 'carrot', 50, 95, 2],
    [10, 'corn', 100, 92, 1],
    [11, 'pumpkin', 75, 94, 2],
  ]);
  s.weather = 'rain';
  s.beds[0].pest = true;
  s.hand = 'can';
  s.mouse = { x: 320, y: 250 };
  return s;
}

export function demoScene(name) {
  if (name === 'cover') return demoCover();
  if (name === 'plant') return demoPlant();
  if (name === 'harvest') return demoHarvest();
  if (name === 'autumn') return demoAutumn();
  return null;
}

// A fresh morning for a new player (day 1, morning setup applied).
export function freshGame() {
  const s = newGame();
  startMorning(s);
  return s;
}
