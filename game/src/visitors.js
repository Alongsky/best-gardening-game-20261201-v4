// Sunny Patch v4 — visitors: garden guests that show up in the morning.
// A bee pollinates (+growth when clicked), a ladybug eats every pest
// when clicked, a bird steals a ripe crop at night unless the
// scarecrow stands guard.
import { daySeed, mulberry32 } from './rng.js';

export function visitorForDay(state) {
  const rng = mulberry32(daySeed(state.day, 53));
  const roll = rng();
  const planted = state.beds.map((b, i) => (b.crop ? i : -1)).filter((i) => i >= 0);
  const ripe = state.beds.map((b, i) => (b.crop && b.growth >= 100 ? i : -1)).filter((i) => i >= 0);
  if (planted.length === 0) return;
  if (roll < 0.4) {
    const bed = planted[Math.floor(rng() * planted.length)];
    state.beds[bed].visitor = 'bee';
  } else if (roll < 0.65) {
    const bed = planted[Math.floor(rng() * planted.length)];
    state.beds[bed].visitor = 'ladybug';
  } else if (roll < 0.85 && ripe.length > 0) {
    const bed = ripe[Math.floor(rng() * ripe.length)];
    state.beds[bed].visitor = 'bird';
  }
}

// Clicking a visitor: bee pollinates, ladybug clears pests.
export function clickVisitor(state, bed, log) {
  if (bed.visitor === 'bee') {
    bed.growth = Math.min(100, bed.growth + 12);
    bed.visitor = null;
    log('🐝 Bee pollinated! +12 growth.');
    return true;
  }
  if (bed.visitor === 'ladybug') {
    let cleared = 0;
    for (const b of state.beds) if (b.pest) { b.pest = false; cleared++; }
    bed.visitor = null;
    log(`🐞 Ladybug ate ${cleared} pest${cleared === 1 ? '' : 's'}!`);
    return true;
  }
  return false; // birds are not clickable away
}

// At night a bird steals one ripe crop — unless the scarecrow guards.
export function birdAtNight(state, log) {
  for (const bed of state.beds) {
    if (bed.visitor !== 'bird') continue;
    bed.visitor = null;
    if (state.scarecrow) {
      state.coins += 2;
      log('🕊️ Scarecrow scared the bird off! +2 coins.');
    } else if (bed.crop && bed.growth >= 100) {
      const name = bed.crop;
      bed.crop = null;
      bed.growth = 0;
      log(`🐦 A bird stole your ripe ${name}!`);
    } else {
      log('🐦 A bird circled and left — nothing ripe to steal.');
    }
  }
}
