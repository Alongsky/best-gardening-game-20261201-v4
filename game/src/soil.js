// Sunny Patch v4 — soil: moisture and fertility per bed.
// Moisture persists across days (dry beds stall); fertility is the
// crop-rotation layer: same family twice in a row drains a star,
// a different family restores one, compost restores one.
import { FERTILITY_GROWTH, MOISTURE_NEED } from './config.js';

export function waterBed(bed, amount) {
  bed.moisture = Math.min(100, bed.moisture + amount);
}

export function dryOvernight(bed, amount) {
  bed.moisture = Math.max(0, bed.moisture - amount);
}

export function moistEnough(bed) {
  return bed.moisture >= MOISTURE_NEED;
}

export function fertilityGrowth(bed) {
  return FERTILITY_GROWTH[Math.max(0, Math.min(3, bed.fertility))];
}

// Rotation: called on harvest. Same family again costs a star,
// rotating to a new family earns one back.
export function rotateOnHarvest(bed, family) {
  if (bed.lastFamily === family) {
    bed.fertility = Math.max(0, bed.fertility - 1);
  } else {
    bed.fertility = Math.min(3, bed.fertility + 1);
  }
  bed.lastFamily = family;
}

export function applyCompost(bed) {
  bed.composted = true;
  bed.fertility = Math.min(3, bed.fertility + 1);
}
