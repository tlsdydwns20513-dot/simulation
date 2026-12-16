import { CITY_HOTSPOTS, ERAS, QUIZ_QUESTIONS, type CityHotspot, type EraData, type EraId } from '../data/economyData';

export interface EconomicMetrics {
  gniUsd: number;
  urbanizationPct: number;
  exportBillionUsd: number;
  agriculturePct: number;
  manufacturingPct: number;
  servicePct: number;
}

export interface CityVisualState {
  skyMode: 'rural_clear' | 'industrial_haze' | 'urban_bright' | 'eco_clear';
  airClarity: number;
  thatchRoofCount: number;
  lowHouseCount: number;
  apartmentFloors: number; // 0 to 40 visual tiers
  apartmentBlockCount: number;
  roadPaved: boolean;
  highwayLanes: number;
  bridgeCount: number;
  hasFactorySmoke: boolean;
  hasSteelMill: boolean;
  hasSubway: boolean;
  hasNamsanTower: boolean;
  has63Building: boolean;
  hasOlympicStadium: boolean;
  hasGlassSkyscrapers: boolean;
  hasCheonggyecheon: boolean;
  hasKtx: boolean;
  hasLotteTower: boolean;
  hasSolarPanels: boolean;
  hasWindTurbines: boolean;
  hasGreenRoofs: boolean;
  hasAutonomousShuttle: boolean;
  hasUamDrone: boolean;
}

export interface YearSnapshot {
  year: number;
  era: EraData;
  metrics: EconomicMetrics;
  visual: CityVisualState;
  hotspots: CityHotspot[];
}

export interface YearComparison {
  baseYear: number;
  targetYear: number;
  gniMultiplier: number;
  urbanDeltaPct: number;
  exportMultiplier: number;
  summaryText: string;
}

export interface QuizSummary {
  total: number;
  correct: number;
  scorePercent: number;
  rankTitle: string;
  feedback: string;
}

interface MetricAnchor {
  year: number;
  gniUsd: number;
  urbanizationPct: number;
  exportBillionUsd: number;
  agriculturePct: number;
  manufacturingPct: number;
  servicePct: number;
}

// Historical reference anchors based on Korean national statistics & elementary social studies textbook figures
const METRIC_ANCHORS: MetricAnchor[] = [
  { year: 1960, gniUsd: 79, urbanizationPct: 28, exportBillionUsd: 0.03, agriculturePct: 37, manufacturingPct: 16, servicePct: 47 },
  { year: 1965, gniUsd: 105, urbanizationPct: 33, exportBillionUsd: 0.18, agriculturePct: 38, manufacturingPct: 20, servicePct: 42 },
  { year: 1970, gniUsd: 255, urbanizationPct: 41, exportBillionUsd: 0.84, agriculturePct: 29, manufacturingPct: 26, servicePct: 45 },
  { year: 1977, gniUsd: 1008, urbanizationPct: 52, exportBillionUsd: 10.0, agriculturePct: 23, manufacturingPct: 31, servicePct: 46 },
  { year: 1980, gniUsd: 1645, urbanizationPct: 57, exportBillionUsd: 17.5, agriculturePct: 16, manufacturingPct: 33, servicePct: 51 },
  { year: 1988, gniUsd: 4548, urbanizationPct: 70, exportBillionUsd: 60.7, agriculturePct: 10, manufacturingPct: 36, servicePct: 54 },
  { year: 1995, gniUsd: 11432, urbanizationPct: 78, exportBillionUsd: 125.1, agriculturePct: 6, manufacturingPct: 33, servicePct: 61 },
  { year: 1998, gniUsd: 7355, urbanizationPct: 79, exportBillionUsd: 132.3, agriculturePct: 5, manufacturingPct: 32, servicePct: 63 },
  { year: 2000, gniUsd: 11865, urbanizationPct: 80, exportBillionUsd: 172.3, agriculturePct: 4, manufacturingPct: 31, servicePct: 65 },
  { year: 2005, gniUsd: 18657, urbanizationPct: 81, exportBillionUsd: 284.4, agriculturePct: 3, manufacturingPct: 30, servicePct: 67 },
  { year: 2011, gniUsd: 25390, urbanizationPct: 81, exportBillionUsd: 555.2, agriculturePct: 3, manufacturingPct: 31, servicePct: 66 },
  { year: 2018, gniUsd: 33564, urbanizationPct: 81, exportBillionUsd: 604.9, agriculturePct: 2, manufacturingPct: 29, servicePct: 69 },
  { year: 2025, gniUsd: 36200, urbanizationPct: 82, exportBillionUsd: 683.0, agriculturePct: 2, manufacturingPct: 27, servicePct: 71 },
];

export const MIN_YEAR = 1960;
export const MAX_YEAR = 2025;

export function clampYear(year: number): number {
  if (!Number.isFinite(year)) return MIN_YEAR;
  return Math.min(MAX_YEAR, Math.max(MIN_YEAR, Math.round(year)));
}

export function getEraForYear(year: number): EraData {
  const y = clampYear(year);
  const found = ERAS.find((era) => y >= era.startYear && y <= era.endYear);
  return found ?? ERAS[ERAS.length - 1];
}

export function interpolateMetrics(year: number): EconomicMetrics {
  const y = clampYear(year);
  let lower = METRIC_ANCHORS[0];
  let upper = METRIC_ANCHORS[METRIC_ANCHORS.length - 1];

  for (let i = 0; i < METRIC_ANCHORS.length - 1; i++) {
    const curr = METRIC_ANCHORS[i];
    const next = METRIC_ANCHORS[i + 1];
    if (y >= curr.year && y <= next.year) {
      lower = curr;
      upper = next;
      break;
    }
  }

  const span = upper.year - lower.year;
  const t = span === 0 ? 0 : (y - lower.year) / span;
  const lerp = (a: number, b: number) => a + (b - a) * t;

  const agriculturePct = Math.round(lerp(lower.agriculturePct, upper.agriculturePct));
  const manufacturingPct = Math.round(lerp(lower.manufacturingPct, upper.manufacturingPct));
  const servicePct = Math.max(0, 100 - agriculturePct - manufacturingPct);

  return {
    gniUsd: Math.round(lerp(lower.gniUsd, upper.gniUsd)),
    urbanizationPct: Math.round(lerp(lower.urbanizationPct, upper.urbanizationPct)),
    exportBillionUsd: Number(lerp(lower.exportBillionUsd, upper.exportBillionUsd).toFixed(2)),
    agriculturePct,
    manufacturingPct,
    servicePct,
  };
}

export function getCityVisualState(year: number): CityVisualState {
  const y = clampYear(year);

  let skyMode: CityVisualState['skyMode'] = 'rural_clear';
  let airClarity = 0.92;

  if (y >= 1970 && y < 1995) {
    skyMode = 'industrial_haze';
    airClarity = 0.65;
  } else if (y >= 1995 && y < 2015) {
    skyMode = 'urban_bright';
    airClarity = 0.8;
  } else if (y >= 2015) {
    skyMode = 'eco_clear';
    airClarity = 0.96;
  }

  const thatchRoofCount = y < 1966 ? 4 : y < 1972 ? 2 : y < 1976 ? 1 : 0;
  const lowHouseCount = y < 1970 ? 4 : y < 1985 ? 3 : y < 2000 ? 2 : 1;

  let apartmentFloors = 0;
  let apartmentBlockCount = 0;
  if (y >= 1968 && y < 1978) {
    apartmentFloors = 5;
    apartmentBlockCount = 2;
  } else if (y >= 1978 && y < 1990) {
    apartmentFloors = 12;
    apartmentBlockCount = 3;
  } else if (y >= 1990 && y < 2005) {
    apartmentFloors = 22;
    apartmentBlockCount = 4;
  } else if (y >= 2005 && y < 2015) {
    apartmentFloors = 28;
    apartmentBlockCount = 4;
  } else if (y >= 2015) {
    apartmentFloors = 34;
    apartmentBlockCount = 4;
  }

  const bridgeCount = y < 1970 ? 1 : y < 1984 ? 2 : y < 2000 ? 3 : 4;
  const highwayLanes = y < 1968 ? 1 : y < 1980 ? 2 : y < 1995 ? 3 : 4;

  return {
    skyMode,
    airClarity,
    thatchRoofCount,
    lowHouseCount,
    apartmentFloors,
    apartmentBlockCount,
    roadPaved: y >= 1968,
    highwayLanes,
    bridgeCount,
    hasFactorySmoke: y >= 1965 && y < 2005,
    hasSteelMill: y >= 1973 && y < 2010,
    hasSubway: y >= 1974,
    hasNamsanTower: y >= 1975,
    has63Building: y >= 1985,
    hasOlympicStadium: y >= 1986,
    hasGlassSkyscrapers: y >= 1992,
    hasCheonggyecheon: y >= 2005,
    hasKtx: y >= 2004,
    hasLotteTower: y >= 2017,
    hasSolarPanels: y >= 2014,
    hasWindTurbines: y >= 2016,
    hasGreenRoofs: y >= 2018,
    hasAutonomousShuttle: y >= 2020,
    hasUamDrone: y >= 2021,
  };
}

export function getYearSnapshot(year: number): YearSnapshot {
  const y = clampYear(year);
  const era = getEraForYear(y);
  const metrics = interpolateMetrics(y);
  const visual = getCityVisualState(y);
  const hotspots = CITY_HOTSPOTS.filter((hs) => hs.eraId === era.id);

  return {
    year: y,
    era,
    metrics,
    visual,
    hotspots,
  };
}

export function compareYearSnapshots(baseYear: number, targetYear: number): YearComparison {
  const base = getYearSnapshot(baseYear);
  const target = getYearSnapshot(targetYear);

  const gniMultiplier = Number((target.metrics.gniUsd / Math.max(1, base.metrics.gniUsd)).toFixed(1));
  const urbanDeltaPct = target.metrics.urbanizationPct - base.metrics.urbanizationPct;
  const exportMultiplier = Number(
    (target.metrics.exportBillionUsd / Math.max(0.01, base.metrics.exportBillionUsd)).toFixed(1)
  );

  let summaryText = `${base.year}년과 ${target.year}년은 같은 시기의 모습을 보여줘요.`;
  if (target.year > base.year) {
    summaryText = `${base.year}년보다 ${target.year}년에는 1인당 국민소득이 약 ${gniMultiplier}배 커졌고, 도시 인구 비율은 ${urbanDeltaPct >= 0 ? `+${urbanDeltaPct}` : urbanDeltaPct}%p 달라졌어요.`;
  } else if (target.year < base.year) {
    summaryText = `${target.year}년은 ${base.year}년보다 ${base.year - target.year}년 전의 모습으로, 도시와 산업이 성장하기 이전 단계를 보여줘요.`;
  }

  return {
    baseYear: base.year,
    targetYear: target.year,
    gniMultiplier,
    urbanDeltaPct,
    exportMultiplier,
    summaryText,
  };
}

export function formatExportAmount(billionUsd: number): string {
  // 1 billion USD = 10억 달러 = 100,000만 달러
  const eok = billionUsd * 10;
  if (eok < 1) {
    const man = Math.round(eok * 10000);
    return `약 ${man.toLocaleString('ko-KR')}만 달러`;
  }
  if (eok < 10) {
    const wholeEok = Math.floor(eok);
    const remMan = Math.round((eok - wholeEok) * 10000);
    if (remMan === 0) return `약 ${wholeEok}억 달러`;
    return `약 ${wholeEok}억 ${remMan.toLocaleString('ko-KR')}만 달러`;
  }
  return `약 ${Math.round(eok).toLocaleString('ko-KR')}억 달러`;
}

export function calculateQuizResult(selectedAnswers: Record<string, number>): QuizSummary {
  const total = QUIZ_QUESTIONS.length;
  let correct = 0;

  for (const q of QUIZ_QUESTIONS) {
    if (selectedAnswers[q.id] === q.correctIndex) {
      correct += 1;
    }
  }

  const scorePercent = total === 0 ? 0 : Math.round((correct / total) * 100);

  let rankTitle = '경제 탐험 새싹';
  let feedback = '시대별 교과서 탐험과 도시 시뮬레이션을 한 번 더 살펴보면 금방 박사가 될 수 있어요!';

  if (scorePercent >= 90) {
    rankTitle = '대한민국 경제 박사';
    feedback = '1960년대부터 2020년대까지 대한민국 경제 변천사를 완벽하게 이해했어요!';
  } else if (scorePercent >= 70) {
    rankTitle = '우수 경제 탐험가';
    feedback = '대부분의 시대 변화를 정확히 알고 있어요. 틀린 문제의 해설만 다시 확인해 보세요!';
  } else if (scorePercent >= 50) {
    rankTitle = '성장하는 경제 연구원';
    feedback = '절반 이상 맞혔어요! 헷갈렸던 시대의 도시 시뮬레이션을 눌러보며 복습해 보세요.';
  }

  return {
    total,
    correct,
    scorePercent,
    rankTitle,
    feedback,
  };
}

export function getDiscoveredEraProgress(discoveredHotspotIds: string[]): Record<EraId, { found: number; total: number }> {
  const result = {} as Record<EraId, { found: number; total: number }>;
  for (const era of ERAS) {
    const eraHotspots = CITY_HOTSPOTS.filter((h) => h.eraId === era.id);
    const found = eraHotspots.filter((h) => discoveredHotspotIds.includes(h.id)).length;
    result[era.id] = { found, total: eraHotspots.length };
  }
  return result;
}
