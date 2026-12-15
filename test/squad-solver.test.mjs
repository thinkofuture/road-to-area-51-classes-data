import test from 'node:test';
import assert from 'node:assert/strict';
import { CLASSES, evaluateSquad, rankByMode, recommendUnlocks } from '../src/squad-solver.mjs';

test('dataset includes all 15 verified Road to Area 51 classes', () => {
  assert.equal(CLASSES.length, 15);
  const ids = new Set(CLASSES.map((c) => c.id));
  assert.ok(ids.has('grey'));
  assert.ok(ids.has('medic'));
  assert.ok(ids.has('trucker'));
  assert.ok(ids.has('tinfoil'));
});

test('evaluateSquad verifies balanced 4P meta convoy', () => {
  const res = evaluateSquad(['trucker', 'medic', 'tinfoil', 'scavenger']);
  assert.equal(res.seatsFilled, 4);
  assert.equal(res.totalStamps, 750);
  assert.equal(res.isBalanced, true);
  assert.equal(res.missing.length, 0);
  assert.match(res.shareUrl, /^https:\/\/bylab\.app\/road-to-area-51-tier-list\/\?squad=/);
});

test('evaluateSquad detects missing healing and recommends Medic', () => {
  const res = evaluateSquad(['trucker', 'tinfoil', 'scavenger']);
  assert.equal(res.isBalanced, false);
  assert.ok(res.missing.some((m) => m.capability === 'heal' && m.recommended === 'medic'));
});

test('recommendUnlocks prioritizes Mechanic for Solo 75-Stamp budget and Medic for Squad', () => {
  const solo75 = recommendUnlocks(75, 'solo');
  const squad75 = recommendUnlocks(75, 'squad_4p');
  assert.equal(solo75[0].id, 'mechanic');
  assert.equal(squad75[0].id, 'medic');
});

test('rankByMode splits overall S-Tier cleanly', () => {
  const overall = rankByMode('overall');
  assert.deepEqual(
    overall.S.map((c) => c.id),
    ['grey', 'medic', 'trucker', 'tinfoil', 'rocket_scientist', 'speedster', 'vampire']
  );
});
