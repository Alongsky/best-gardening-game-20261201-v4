// Sunny Patch v4 — config: every number the game balances on.
// Crops, seasons, prices, levels and costs live here so a balance
// tweak never touches game logic.
export const GAME_NAME = 'Sunny Patch';
export const SEASON_LENGTH = 28;
export const BED_COUNT = 12;
export const BED_COLS = 4;
export const START_COINS = 30;
export const START_COMPOST = 2;
export const SCARECROW_COST = 40;
export const WATER_BOOST = 40; // moisture gained from one watering
export const MOISTURE_NEED = 25; // growth stalls below this
export const NIGHT_DRY = 20; // moisture lost overnight
export const RAIN_SOAK = 60;
export const STORM_SOAK = 100;
export const SNOW_SOAK = 20;
export const PEST_EAT = 15; // growth a pest eats each night
export const PEST_CHANCE = 0.33; // mornings a pest settles
export const COMPOST_GROWTH = 1.5;
export const SEASON_GROWTH = 1.5;
export const SEASON_YIELD_BONUS = 1;
export const XP_PER_HARVEST = 10;
export const XP_SEASON_BONUS = 5;
export const LEVEL_XP = [0, 60, 150, 300, 500, 750]; // cumulative XP to reach level i+1
export const LEVEL_UP_COINS = 20;
export const STREAK_STEP = 0.05; // +5% growth per streak day
export const STREAK_CAP = 0.25;
export const BEE_GROWTH = 12;

// Growth-stage cutoffs (growth 0..100): seed, sprout, young, growing, ripe.
export const STAGE_CUTS = [0, 20, 40, 70, 100];
export const STAGE_NAMES = ['seed', 'sprout', 'young', 'growing', 'ripe'];

// Fertility stars per bed (0..3) scale growth: 3 full, 0 half speed.
export const FERTILITY_GROWTH = [0.5, 0.75, 0.9, 1.0];

export const SEASONS = [
  { name: 'Spring', from: 1, to: 7, sky: '#bfe8ff', grass: '#7ec850' },
  { name: 'Summer', from: 8, to: 14, sky: '#ffe9a8', grass: '#69b84a' },
  { name: 'Autumn', from: 15, to: 21, sky: '#ffd9a0', grass: '#c98f3d' },
  { name: 'Winter', from: 22, to: 28, sky: '#dfe9f5', grass: '#a8b8a0' },
];

// crop: id, label, family (rotation group), days to ripe, seed cost,
// base sell price, seasons it loves, hardy in winter, unlock level, palette.
export const CROPS = [
  { id: 'lettuce', label: 'Lettuce', family: 'leaf', days: 2, seedCost: 2, price: 3, seasons: ['Spring'], hardy: false, level: 1, leaf: '#58b368', fruit: '#8fd694' },
  { id: 'strawberry', label: 'Strawberry', family: 'berry', days: 3, seedCost: 4, price: 5, seasons: ['Spring', 'Summer'], hardy: false, level: 1, leaf: '#3f9e4d', fruit: '#e33e5a' },
  { id: 'carrot', label: 'Carrot', family: 'root', days: 3, seedCost: 3, price: 4, seasons: ['Spring', 'Autumn'], hardy: true, level: 1, leaf: '#4da34d', fruit: '#ff7f2a' },
  { id: 'tomato', label: 'Tomato', family: 'fruit', days: 4, seedCost: 5, price: 6, seasons: ['Summer'], hardy: false, level: 1, leaf: '#3d8b40', fruit: '#e23b2e' },
  { id: 'sunflower', label: 'Sunflower', family: 'flower', days: 4, seedCost: 6, price: 7, seasons: ['Summer'], hardy: false, level: 1, leaf: '#4a8f3c', fruit: '#ffc93c' },
  { id: 'corn', label: 'Corn', family: 'grain', days: 5, seedCost: 7, price: 8, seasons: ['Summer', 'Autumn'], hardy: false, level: 2, leaf: '#5da244', fruit: '#ffd94d' },
  { id: 'pumpkin', label: 'Pumpkin', family: 'vine', days: 6, seedCost: 8, price: 10, seasons: ['Autumn'], hardy: true, level: 1, leaf: '#4c8a3f', fruit: '#ff8c1a' },
  { id: 'blueberry', label: 'Blueberry', family: 'berry', days: 5, seedCost: 9, price: 9, seasons: ['Summer', 'Autumn'], hardy: false, level: 3, leaf: '#3c7a45', fruit: '#4a5fd5' },
];

export const CROP_BY_ID = Object.fromEntries(CROPS.map((c) => [c.id, c]));
export const WEATHERS = ['sunny', 'cloudy', 'rain', 'storm', 'snow'];
export const WEATHER_LABEL = { sunny: 'Sunny', cloudy: 'Cloudy', rain: 'Rain', storm: 'Storm', snow: 'Snow' };
export const START_SEEDS = { lettuce: 3, strawberry: 2, carrot: 2, tomato: 1, sunflower: 1, corn: 0, pumpkin: 1, blueberry: 0 };
