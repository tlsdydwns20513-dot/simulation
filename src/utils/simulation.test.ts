import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateQuizResult,
  clampYear,
  compareYearSnapshots,
  formatExportAmount,
  getCityVisualState,
  getDiscoveredEraProgress,
  getEraForYear,
  getYearSnapshot,
  interpolateMetrics,
} from './simulation';
import { QUIZ_QUESTIONS } from '../data/economyData';

test('clampYear keeps years strictly between 1960 and 2025', () => {
  assert.equal(clampYear(1950), 1960);
  assert.equal(clampYear(2035), 2025);
  assert.equal(clampYear(1988.4), 1988);
});

test('getEraForYear maps years to the right 2022 curriculum decade', () => {
  assert.equal(getEraForYear(1960).id, '1960s');
  assert.equal(getEraForYear(1974).id, '1970s');
  assert.equal(getEraForYear(1988).id, '1980s');
  assert.equal(getEraForYear(1997).id, '1990s');
  assert.equal(getEraForYear(2005).id, '2000s');
  assert.equal(getEraForYear(2017).id, '2010s');
  assert.equal(getEraForYear(2024).id, '2020s');
});

test('interpolateMetrics captures IMF dip in 1998 and sector totals equal 100', () => {
  const m1995 = interpolateMetrics(1995);
  const m1998 = interpolateMetrics(1998);
  const m2025 = interpolateMetrics(2025);

  assert.ok(m1998.gniUsd < m1995.gniUsd, '1998 GNI should dip due to 1997 IMF crisis');
  assert.ok(m2025.gniUsd > 35000);
  assert.equal(m1995.agriculturePct + m1995.manufacturingPct + m1995.servicePct, 100);
  assert.equal(m2025.agriculturePct + m2025.manufacturingPct + m2025.servicePct, 100);
});

test('getCityVisualState unlocks historical landmarks in accurate chronological order', () => {
  const v1962 = getCityVisualState(1962);
  assert.equal(v1962.roadPaved, false);
  assert.ok(v1962.thatchRoofCount > 0);
  assert.equal(v1962.has63Building, false);
  assert.equal(v1962.hasKtx, false);

  const v1988 = getCityVisualState(1988);
  assert.equal(v1988.roadPaved, true);
  assert.equal(v1988.thatchRoofCount, 0);
  assert.equal(v1988.has63Building, true);
  assert.equal(v1988.hasOlympicStadium, true);
  assert.equal(v1988.hasKtx, false);

  const v2024 = getCityVisualState(2024);
  assert.equal(v2024.hasKtx, true);
  assert.equal(v2024.hasLotteTower, true);
  assert.equal(v2024.hasSolarPanels, true);
  assert.equal(v2024.hasUamDrone, true);
  assert.equal(v2024.skyMode, 'eco_clear');
});

test('compareYearSnapshots calculates growth multiples accurately', () => {
  const cmp = compareYearSnapshots(1960, 2025);
  assert.ok(cmp.gniMultiplier > 400);
  assert.equal(cmp.urbanDeltaPct, 54);
  assert.ok(cmp.summaryText.includes('2025년'));
});

test('formatExportAmount formats small and large export figures clearly in Korean', () => {
  assert.equal(formatExportAmount(0.03), '약 3,000만 달러');
  assert.equal(formatExportAmount(0.84), '약 8억 4,000만 달러');
  assert.equal(formatExportAmount(555.2), '약 5,552억 달러');
});

test('calculateQuizResult computes score and rank accurately', () => {
  const allCorrect: Record<string, number> = {};
  for (const q of QUIZ_QUESTIONS) {
    allCorrect[q.id] = q.correctIndex;
  }
  const summary = calculateQuizResult(allCorrect);
  assert.equal(summary.correct, QUIZ_QUESTIONS.length);
  assert.equal(summary.scorePercent, 100);
  assert.equal(summary.rankTitle, '대한민국 경제 박사');
});

test('getYearSnapshot returns matching hotspots for the selected era', () => {
  const snap = getYearSnapshot(2005);
  assert.equal(snap.era.id, '2000s');
  assert.ok(snap.hotspots.some((h) => h.id === 'hs-2000-ktx'));
});

test('getDiscoveredEraProgress tracks found hotspots per decade', () => {
  const prog = getDiscoveredEraProgress(['hs-1960-thatch', 'hs-1960-textile']);
  assert.equal(prog['1960s'].found, 2);
  assert.equal(prog['1960s'].total, 3);
  assert.equal(prog['1970s'].found, 0);
});
