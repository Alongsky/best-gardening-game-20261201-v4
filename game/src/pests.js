// Sunny Patch v4 — pests: on about one morning in three a bug settles
// on a planted bed and eats growth every night until clicked away.
import { daySeed, mulberry32 } from './rng.js';
import { PEST_CHANCE, PEST_EAT } from './config.js';

export function maybeSpawnPest(state) {
  const rng = mulberry32(daySeed(state.day, 71));
  if (rng() >= PEST_CHANCE) return;
  const planted = state.beds.map((b, i) => (b.crop && !b.pest ? i : -1)).filter((i) => i >= 0);
  if (planted.length === 0) return;
  const bed = planted[Math.floor(rng() * planted.length)];
  state.beds[bed].pest = true;
}

export function pestDamageOvernight(state, log) {
  for (const bed of state.beds) {
    if (!bed.pest || !bed.crop) continue;
    bed.growth = Math.max(0, bed.growth - PEST_EAT);
    log(`🐛 A pest nibbled a ${bed.crop} (-${PEST_EAT} growth). Click it to shoo!`);
  }
}
