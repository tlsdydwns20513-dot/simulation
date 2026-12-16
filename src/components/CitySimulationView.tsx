import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Building2,
  Bus,
  ChevronLeft,
  ChevronRight,
  GitCompare,
  Home,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { ERAS, type CityHotspot, type CityLayerCategory } from '../data/economyData';
import {
  compareYearSnapshots,
  formatExportAmount,
  getYearSnapshot,
  MAX_YEAR,
  MIN_YEAR,
} from '../utils/simulation';
import { CityStageSvg } from './CityStageSvg';

interface CitySimulationViewProps {
  year: number;
  onChangeYear: (year: number) => void;
  discoveredHotspotIds: string[];
  onDiscoverHotspot: (hotspotId: string) => void;
}

const LAYER_TABS: { id: CityLayerCategory; label: string; icon: React.ReactNode }[] = [
  { id: 'all', label: '전체 보기', icon: <Layers className="w-4 h-4" /> },
  { id: 'housing', label: '집과 생활', icon: <Home className="w-4 h-4" /> },
  { id: 'industry', label: '산업·일자리', icon: <Building2 className="w-4 h-4" /> },
  { id: 'transport', label: '교통·도로', icon: <Bus className="w-4 h-4" /> },
];

export const CitySimulationView: React.FC<CitySimulationViewProps> = ({
  year,
  onChangeYear,
  discoveredHotspotIds,
  onDiscoverHotspot,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [layerFilter, setLayerFilter] = useState<CityLayerCategory>('all');
  const [compareMode, setCompareMode] = useState(false);
  const [selectedHotspot, setSelectedHotspot] = useState<CityHotspot | null>(null);

  const snapshot = getYearSnapshot(year);
  const base1960Snapshot = getYearSnapshot(1960);
  const comparison = compareYearSnapshots(1960, year);

  // Sync selected hotspot when era changes so the detail panel always stays helpful
  useEffect(() => {
    if (!selectedHotspot || selectedHotspot.eraId !== snapshot.era.id) {
      setSelectedHotspot(snapshot.hotspots[0] ?? null);
    }
  }, [snapshot.era.id, snapshot.hotspots, selectedHotspot]);

  // Smooth auto time-travel playback
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      onChangeYear(year >= MAX_YEAR ? MIN_YEAR : year + 1);
    }, 380);
    return () => window.clearInterval(timer);
  }, [isPlaying, year, onChangeYear]);

  const handleSelectHotspot = (hotspot: CityHotspot) => {
    setSelectedHotspot(hotspot);
    onDiscoverHotspot(hotspot.id);
  };

  const handleStepYear = (delta: number) => {
    setIsPlaying(false);
    const next = Math.min(MAX_YEAR, Math.max(MIN_YEAR, year + delta));
    onChangeYear(next);
  };

  const handleTogglePlay = () => {
    if (year >= MAX_YEAR) {
      onChangeYear(MIN_YEAR);
    }
    setIsPlaying((prev) => !prev);
  };

  return (
    <section className="space-y-6" aria-label="년도별 대한민국 도시 변화 시뮬레이션">
      {/* Top Interactive Stage + Concept Deck (Tablet-Optimized Two-Zone Split) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT ZONE (62% -> 7/12 or 8/12): Interactive City Stage & Timeline Controls */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-4">
          {/* Stage Header Bar */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-medium text-slate-500 flex items-center gap-2">
                  <span>{snapshot.era.decadeLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{snapshot.era.curriculumFocus}</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1 flex items-baseline gap-2.5">
                  <span className="tabular-nums text-blue-700">{snapshot.year}년</span>
                  <span>{snapshot.era.title}</span>
                </h1>
              </div>

              <button
                type="button"
                onClick={() => setCompareMode((prev) => !prev)}
                aria-pressed={compareMode}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  compareMode
                    ? 'bg-amber-600 text-white hover:bg-amber-700'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <GitCompare className="w-4 h-4" />
                <span>{compareMode ? '비교 화면 닫기' : '1960년과 비교하기'}</span>
              </button>
            </div>

            {/* Layer Segmented Controls */}
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="도시 살펴보기 분야 선택">
              {LAYER_TABS.map((tab) => {
                const active = layerFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setLayerFilter(tab.id)}
                    aria-pressed={active}
                    className={`min-h-[44px] px-3.5 py-2 rounded-xl text-sm font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-blue-700 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Interactive City Viewport or 1960 Comparison Split */}
            {compareMode ? (
              <div className="space-y-3" data-testid="comparison-panel">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-600 px-1">
                      <span>과거 · 1960년</span>
                      <span className="tabular-nums">소득 ${base1960Snapshot.metrics.gniUsd.toLocaleString('ko-KR')}</span>
                    </div>
                    <CityStageSvg
                      snapshot={base1960Snapshot}
                      layerFilter={layerFilter}
                      selectedHotspotId={null}
                      discoveredIds={[]}
                      onSelectHotspot={() => {}}
                      compact
                    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-semibold text-blue-700 px-1">
                      <span>선택한 연도 · {snapshot.year}년</span>
                      <span className="tabular-nums">소득 ${snapshot.metrics.gniUsd.toLocaleString('ko-KR')}</span>
                    </div>
                    <CityStageSvg
                      snapshot={snapshot}
                      layerFilter={layerFilter}
                      selectedHotspotId={null}
                      discoveredIds={[]}
                      onSelectHotspot={() => {}}
                      compact
                    />
                  </div>
                </div>
                <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-sm text-amber-950">
                  <p className="font-semibold">1960년과 무엇이 달라졌을까요?</p>
                  <p className="mt-1 leading-relaxed">{comparison.summaryText}</p>
                </div>
              </div>
            ) : (
              <CityStageSvg
                snapshot={snapshot}
                layerFilter={layerFilter}
                selectedHotspotId={selectedHotspot?.id ?? null}
                discoveredIds={discoveredHotspotIds}
                onSelectHotspot={handleSelectHotspot}
              />
            )}

            {/* Tablet-Friendly Timeline Playback & Year Scrubber */}
            <div className="pt-2 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    <span>{isPlaying ? '시간 여행 멈춤' : '자동 시간 여행'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleStepYear(-1)}
                    disabled={year <= MIN_YEAR}
                    aria-label="1년 이전으로"
                    className="min-h-[44px] min-w-[44px] px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 text-sm font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>1년</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleStepYear(1)}
                    disabled={year >= MAX_YEAR}
                    aria-label="1년 다음으로"
                    className="min-h-[44px] min-w-[44px] px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 text-sm font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <span>1년</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    onChangeYear(1960);
                  }}
                  className="min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>1960년으로</span>
                </button>
              </div>

              {/* Range Scrubber */}
              <div>
                <div className="flex items-center justify-between text-xs font-medium text-slate-500 mb-2">
                  <label htmlFor="year-slider">연도 막대를 움직여 보세요 ({MIN_YEAR}년 ~ {MAX_YEAR}년)</label>
                  <span className="tabular-nums font-semibold text-blue-700">{year}년</span>
                </div>
                <input
                  id="year-slider"
                  type="range"
                  min={MIN_YEAR}
                  max={MAX_YEAR}
                  value={year}
                  onChange={(e) => {
                    setIsPlaying(false);
                    onChangeYear(Number(e.target.value));
                  }}
                  className="timeline-slider w-full"
                />
              </div>

              {/* 7 Decade Quick-Jump Buttons */}
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-2" role="group" aria-label="시대별 빠른 이동">
                {ERAS.map((era) => {
                  const isCurrentEra = snapshot.era.id === era.id;
                  return (
                    <button
                      key={era.id}
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        onChangeYear(era.representativeYear);
                      }}
                      className={`min-h-[44px] px-2 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        isCurrentEra
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {era.decadeLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT ZONE (38% -> 5/12 or 4/12): Economic Data & Selected Hotspot Story */}
        <div className="lg:col-span-5 xl:col-span-4 space-y-4">
          {/* Era Summary + 4 Metrics */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">이 시대의 경제 이야기</h2>
              <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">{snapshot.era.summary}</p>
            </div>

            {/* 4 Tabular Metrics Grid */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                <div className="text-xs text-slate-500">1인당 국민소득</div>
                <div className="text-lg sm:text-xl font-bold text-slate-900 tabular-nums mt-0.5">
                  ${snapshot.metrics.gniUsd.toLocaleString('ko-KR')}
                </div>
                <div className="mt-2 h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full bg-blue-600 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(100, Math.max(4, (snapshot.metrics.gniUsd / 37000) * 100))}%` }}
                  />
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                <div className="text-xs text-slate-500">도시 거주 비율</div>
                <div className="text-lg sm:text-xl font-bold text-slate-900 tabular-nums mt-0.5">
                  {snapshot.metrics.urbanizationPct}%
                </div>
                <div className="mt-2 h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full bg-emerald-600 rounded-full transition-all duration-300"
                    style={{ width: `${snapshot.metrics.urbanizationPct}%` }}
                  />
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                <div className="text-xs text-slate-500">한 해 수출액</div>
                <div className="text-base sm:text-lg font-bold text-slate-900 tabular-nums mt-0.5">
                  {formatExportAmount(snapshot.metrics.exportBillionUsd)}
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                <div className="text-xs text-slate-500">주요 수출 품목</div>
                <div className="text-sm font-semibold text-slate-900 mt-0.5 leading-snug">
                  {snapshot.era.exports.join(' · ')}
                </div>
              </div>
            </div>

            {/* Industry Structure Mini Bar */}
            <div className="pt-1">
              <div className="flex items-center justify-between text-xs text-slate-600 mb-1.5">
                <span>일자리·산업 구조 비율</span>
                <span className="tabular-nums">
                  농어업 {snapshot.metrics.agriculturePct}% / 공업 {snapshot.metrics.manufacturingPct}% / 서비스·IT{' '}
                  {snapshot.metrics.servicePct}%
                </span>
              </div>
              <div className="h-3 w-full rounded-full overflow-hidden flex bg-slate-100">
                <div
                  className="bg-amber-500 transition-all duration-300"
                  style={{ width: `${snapshot.metrics.agriculturePct}%` }}
                  title={`농림어업 ${snapshot.metrics.agriculturePct}%`}
                />
                <div
                  className="bg-blue-600 transition-all duration-300"
                  style={{ width: `${snapshot.metrics.manufacturingPct}%` }}
                  title={`광공업 ${snapshot.metrics.manufacturingPct}%`}
                />
                <div
                  className="bg-emerald-500 transition-all duration-300"
                  style={{ width: `${snapshot.metrics.servicePct}%` }}
                  title={`서비스·첨단산업 ${snapshot.metrics.servicePct}%`}
                />
              </div>
            </div>
          </div>

          {/* Selected City Hotspot Detail ("현장 돋보기") */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3" data-testid="hotspot-detail">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-600 shrink-0" />
                <span>도시 속 현장 돋보기</span>
              </h2>
              <span className="text-xs text-slate-500">도시 그림의 핀을 눌러보세요</span>
            </div>

            {/* Quick selector buttons for this era's hotspots */}
            <div className="flex flex-wrap gap-1.5">
              {snapshot.hotspots.map((hs) => {
                const active = selectedHotspot?.id === hs.id;
                return (
                  <button
                    key={hs.id}
                    type="button"
                    onClick={() => handleSelectHotspot(hs)}
                    className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      active ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {hs.label}
                  </button>
                );
              })}
            </div>

            {selectedHotspot && (
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2.5 text-sm">
                <div className="font-bold text-slate-900 text-base">{selectedHotspot.label}</div>
                <div>
                  <span className="font-semibold text-blue-700">이게 무엇인가요? </span>
                  <span className="text-slate-700 leading-relaxed">{selectedHotspot.whatIsIt}</span>
                </div>
                <div>
                  <span className="font-semibold text-emerald-700">생활이 어떻게 바뀌었나요? </span>
                  <span className="text-slate-700 leading-relaxed">{selectedHotspot.howItChangedLife}</span>
                </div>
                <div className="pt-1 border-t border-slate-200 text-xs text-slate-600 leading-relaxed">
                  <span className="font-semibold text-slate-800">교과서 핵심 포인트: </span>
                  {selectedHotspot.textbookFact}
                </div>
              </div>
            )}
          </div>

          {/* Era Key Historical Events */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
            <h2 className="text-base font-bold text-slate-900">{snapshot.era.decadeLabel} 주요 역사 사건</h2>
            <ul className="space-y-2.5">
              {snapshot.era.keyEvents.map((ev) => (
                <li key={`${ev.year}-${ev.title}`} className="flex items-start gap-3 text-sm">
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      onChangeYear(ev.year);
                    }}
                    className="min-h-[32px] px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-blue-100 hover:text-blue-800 text-slate-800 font-bold tabular-nums text-xs shrink-0 cursor-pointer flex items-center gap-1"
                    title={`${ev.year}년으로 이동`}
                  >
                    <span>{ev.year}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                  <div>
                    <div className="font-semibold text-slate-900">{ev.title}</div>
                    <div className="text-xs text-slate-600 mt-0.5 leading-relaxed">{ev.detail}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
