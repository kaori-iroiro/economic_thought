import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeEquilibrium,
  computeUtilitySchedule,
  computeScrollProgress,
} from './economicsMath';

test('computeEquilibrium calculates baseline Marshallian equilibrium correctly', () => {
  const eq = computeEquilibrium({ demandShift: 0, supplyShift: 0 });
  // P = 100 - Q and P = 20 + Q => 2Q = 80 => Q* = 40, P* = 60
  assert.equal(eq.qStar, 40);
  assert.equal(eq.pStar, 60);
  assert.equal(eq.consumerSurplus, 800); // 0.5 * (100 - 60) * 40
  assert.equal(eq.producerSurplus, 800); // 0.5 * (60 - 20) * 40
  assert.equal(eq.totalSurplus, 1600);
  assert.equal(eq.demandElasticityAtEq, 1.5); // (1/1) * (60/40)
});

test('computeEquilibrium responds properly to positive demand shift', () => {
  const eq = computeEquilibrium({ demandShift: 20, supplyShift: 0 });
  // P = 120 - Q and P = 20 + Q => Q* = 50, P* = 70
  assert.equal(eq.qStar, 50);
  assert.equal(eq.pStar, 70);
  assert.ok(eq.consumerSurplus > 800);
  assert.ok(eq.producerSurplus > 800);
});

test('computeEquilibrium responds properly to positive supply expansion', () => {
  const eq = computeEquilibrium({ demandShift: 0, supplyShift: 16 });
  // P = 100 - Q and P = 4 + Q => 2Q = 96 => Q* = 48, P* = 52
  assert.equal(eq.qStar, 48);
  assert.equal(eq.pStar, 52);
});

test('computeUtilitySchedule enforces diminishing marginal utility', () => {
  const schedule = computeUtilitySchedule(6);
  assert.equal(schedule.length, 6);
  for (let i = 1; i < schedule.length; i++) {
    assert.ok(
      schedule[i].marginalUtility < schedule[i - 1].marginalUtility,
      `MU at Q=${i + 1} should be less than MU at Q=${i}`
    );
  }
});

test('computeScrollProgress clamps between 0 and 100', () => {
  assert.equal(computeScrollProgress(0, 2000, 1000), 0);
  assert.equal(computeScrollProgress(500, 2000, 1000), 50);
  assert.equal(computeScrollProgress(1500, 2000, 1000), 100);
  assert.equal(computeScrollProgress(0, 800, 1000), 0);
});
