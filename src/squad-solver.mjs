import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATASET = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../data/classes.json'), 'utf8')
);

const TIER_SCORE = { S: 4, A: 3, B: 2, C: 1 };
const REQUIRED_CAPS = [
  { key: 'heal', label: 'Healing', fallback: 'medic' },
  { key: 'fuel', label: 'Fuel / Truck Economy', fallback: 'trucker' },
  { key: 'alien', label: 'Alien Detection / Defense', fallback: 'tinfoil' },
  { key: 'loot', label: 'Loot / Economy', fallback: 'scavenger' },
];

export const CLASSES = DATASET.classes;
export const VERIFIED_DATE = DATASET.verified_date;

export function getClass(id) {
  return CLASSES.find((c) => c.id === id) || null;
}

/**
 * Group all 13 classes into S/A/B/C buckets for a given mode.
 * @param {'overall'|'solo'|'squad_4p'} mode
 */
export function rankByMode(mode = 'overall') {
  const buckets = { S: [], A: [], B: [], C: [] };
  for (const c of CLASSES) {
    const tier = c.tiers[mode] || c.tiers.overall;
    buckets[tier].push(c);
  }
  return buckets;
}

/**
 * Evaluate a 1-4 player Road to Area 51 convoy truck squad.
 * @param {string[]} squadIds - Up to 4 class IDs
 */
export function evaluateSquad(squadIds = []) {
  const uniqueIds = [...new Set(squadIds)].slice(0, 4);
  const members = uniqueIds.map(getClass).filter(Boolean);
  const totalStamps = members.reduce((sum, c) => sum + (c.stamp_cost || 0), 0);

  const coverage = {};
  const missing = [];
  for (const cap of REQUIRED_CAPS) {
    const providers = members
      .filter((m) => m.capabilities.includes(cap.key))
      .map((m) => m.id);
    coverage[cap.key] = providers;
    if (providers.length === 0) {
      missing.push({ capability: cap.key, label: cap.label, recommended: cap.fallback });
    }
  }

  const avgSquadScore = members.length
    ? Number(
        (
          members.reduce((sum, m) => sum + (TIER_SCORE[m.tiers.squad_4p] || 1), 0) /
          members.length
        ).toFixed(2)
      )
    : 0;

  return {
    seatsFilled: members.length,
    totalStamps,
    avgSquadScore,
    coverage,
    missing,
    isBalanced: members.length === 4 && missing.length === 0,
    shareUrl:
      'https://bylab.app/road-to-area-51-tier-list/?squad=' +
      encodeURIComponent(members.map((m) => m.id).join(',')) +
      '&mode=squad',
  };
}

/**
 * Recommend the best purchasable classes within a given Stamp budget.
 * @param {number} stamps
 * @param {'overall'|'solo'|'squad_4p'} mode
 */
export function recommendUnlocks(stamps = 75, mode = 'overall') {
  return CLASSES.filter(
    (c) => typeof c.stamp_cost === 'number' && c.stamp_cost > 0 && c.stamp_cost <= stamps
  ).sort((a, b) => {
    const tierDiff = (TIER_SCORE[b.tiers[mode]] || 0) - (TIER_SCORE[a.tiers[mode]] || 0);
    if (tierDiff !== 0) return tierDiff;
    return a.stamp_cost - b.stamp_cost;
  });
}
