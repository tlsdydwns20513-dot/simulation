import React, { useState } from 'react';
import { BarChart3, Building2, PlayCircle, TrendingUp, Users } from 'lucide-react';
import { ERAS, type EraId } from '../data/economyData';
import { getYearSnapshot } from '../utils/simulation';

interface EconomyChartsViewProps {
  onJumpToSimulation: (year: number) => void;
}

type ChartMetric = 'gni' | 'urban' | 'sector';

export const EconomyChartsView: React.FC<EconomyChartsViewProps> = ({ onJumpToSimulation }) => {
  const [activeMetric, setActiveMetric] = useState<ChartMetric>('gni');
  const [selectedEraId, setSelectedEraId] = useState<EraId>('1970s');

  const points = ERAS.map((era) => {
    const snap = getYearSnapshot(era.representativeYear);
    return {
      era,
      year: era.representativeYear,
      metrics: snap.metrics,
    };
  });

  const activePoint = points.find((p) => p.era.id === selectedEraId) ?? points[1];

  return (
    <section className="space-y-6" aria-label="한눈에 보는 대한민국 경제 그래프">
      {/* Header + Metric Switcher */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">한눈에 보는 대한민국 경제 변화 그래프</h1>
          <p className="text-sm text-slate-600 mt-1">
            막대를 누르면 그 시대에 그래프가 왜 그렇게 변했는지 쉽게 알 수 있어요.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="그래프 종류 선택">
          <button
            type="button"
            onClick={() => setActiveMetric('gni')}
            aria-pressed={activeMetric === 'gni'}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeMetric === 'gni' ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>1인당 국민소득</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveMetric('urban')}
            aria-pressed={activeMetric === 'urban'}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeMetric === 'urban' ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>도시 인구 비율</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveMetric('sector')}
            aria-pressed={activeMetric === 'sector'}
            className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 whitespace-nowrap cursor-pointer ${
              activeMetric === 'sector' ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>산업 구조 변화</span>
          </button>
        </div>
      </div>

      {/* Main Chart + Explanation Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive Bar Chart Panel */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-600" />
              <span>
                {activeMetric === 'gni' && '1960~2020년대 1인당 국민소득(달러) 변화'}
                {activeMetric === 'urban' && '1960~2020년대 도시 거주 인구 비율(%) 변화'}
                {activeMetric === 'sector' && '1960~2020년대 산업별 일자리·생산 비중(%)'}
              </span>
            </h2>
            {activeMetric === 'sector' && (
              <div className="flex items-center gap-3 text-xs text-slate-600">
                <span className="flex items-center gap-1">
                  <span className="inline-block w-2.5 h-2.5 rounded-sm bg-amber-500" /> 농어업
                </span>
                <span className="flex items-center gap-1">
                  <span className="inline-block w-2.5 h-2.5 rounded-sm bg-blue-600" /> 광공업
                </span>
                <span className="flex items-center gap-1">
                  <span className="inline-block w-2.5 h-2.5 rounded-sm bg-emerald-500" /> 서비스·IT
                </span>
              </div>
            )}
          </div>

          {/* Accessible Interactive Column Chart */}
          <div className="grid grid-cols-7 gap-2 sm:gap-4 items-end pt-6 pb-2 border-b border-slate-200 min-h-[300px]">
            {points.map((pt) => {
              const isSelected = pt.era.id === selectedEraId;

              if (activeMetric === 'sector') {
                return (
                  <button
                    key={pt.era.id}
                    type="button"
                    onClick={() => setSelectedEraId(pt.era.id)}
                    aria-pressed={isSelected}
                    className={`flex flex-col items-center gap-2 group cursor-pointer rounded-xl p-1.5 transition-colors ${
                      isSelected ? 'bg-blue-50 ring-2 ring-blue-600' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="w-full max-w-[54px] h-[220px] rounded-lg overflow-hidden flex flex-col-reverse border border-slate-200">
                      <div
                        className="bg-amber-500 transition-all duration-300 flex items-center justify-center text-[10px] font-bold text-white tabular-nums"
                        style={{ height: `${pt.metrics.agriculturePct}%` }}
                      >
                        {pt.metrics.agriculturePct >= 10 ? `${pt.metrics.agriculturePct}%` : ''}
                      </div>
                      <div
                        className="bg-blue-600 transition-all duration-300 flex items-center justify-center text-[10px] font-bold text-white tabular-nums"
                        style={{ height: `${pt.metrics.manufacturingPct}%` }}
                      >
                        {pt.metrics.manufacturingPct}%
                      </div>
                      <div
                        className="bg-emerald-500 transition-all duration-300 flex items-center justify-center text-[10px] font-bold text-white tabular-nums"
                        style={{ height: `${pt.metrics.servicePct}%` }}
                      >
                        {pt.metrics.servicePct}%
                      </div>
                    </div>
                    <span className={`text-xs sm:text-sm font-semibold whitespace-nowrap ${isSelected ? 'text-blue-700' : 'text-slate-700'}`}>
                      {pt.era.decadeLabel}
                    </span>
                  </button>
                );
              }

              const value = activeMetric === 'gni' ? pt.metrics.gniUsd : pt.metrics.urbanizationPct;
              const maxValue = activeMetric === 'gni' ? 37000 : 100;
              const heightPct = Math.max(4, Math.round((value / maxValue) * 100));
              const displayValue =
                activeMetric === 'gni'
                  ? `$${value.toLocaleString('ko-KR')}`
                  : `${value}%`;

              return (
                <button
                  key={pt.era.id}
                  type="button"
                  onClick={() => setSelectedEraId(pt.era.id)}
                  aria-pressed={isSelected}
                  className={`flex flex-col items-center justify-end gap-2 group cursor-pointer rounded-xl p-1.5 transition-colors ${
                    isSelected ? 'bg-blue-50 ring-2 ring-blue-600' : 'hover:bg-slate-50'
                  }`}
                >
                  <span className="text-[11px] sm:text-xs font-bold text-slate-800 tabular-nums whitespace-nowrap">
                    {displayValue}
                  </span>
                  <div className="w-full max-w-[52px] h-[200px] flex items-end justify-center">
                    <div
                      className={`w-full rounded-t-lg transition-all duration-300 ${
                        activeMetric === 'gni'
                          ? isSelected
                            ? 'bg-blue-700'
                            : 'bg-blue-500 group-hover:bg-blue-600'
                          : isSelected
                            ? 'bg-emerald-700'
                            : 'bg-emerald-500 group-hover:bg-emerald-600'
                      }`}
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span className={`text-xs sm:text-sm font-semibold whitespace-nowrap ${isSelected ? 'text-blue-700' : 'text-slate-700'}`}>
                    {pt.era.decadeLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Detail Panel */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          <div>
            <div className="text-xs font-medium text-slate-500">선택한 시기 · {activePoint.year}년 기준</div>
            <h3 className="text-xl font-bold text-slate-900 mt-1">
              {activePoint.era.decadeLabel} — {activePoint.era.title}
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <div className="text-xs text-slate-500">1인당 국민소득</div>
              <div className="text-lg font-bold text-blue-700 tabular-nums mt-0.5">
                ${activePoint.metrics.gniUsd.toLocaleString('ko-KR')}
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <div className="text-xs text-slate-500">도시 거주 비율</div>
              <div className="text-lg font-bold text-emerald-700 tabular-nums mt-0.5">
                {activePoint.metrics.urbanizationPct}%
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2">
            <div className="text-sm font-bold text-slate-900">왜 이렇게 변했을까요?</div>
            <p className="text-sm text-slate-700 leading-relaxed">{activePoint.era.summary}</p>
            <p className="text-xs text-slate-600 leading-relaxed pt-1 border-t border-slate-200">
              {activePoint.era.textbookPoint}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onJumpToSimulation(activePoint.year)}
            className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <PlayCircle className="w-4 h-4" />
            <span>{activePoint.year}년 도시 모습 시뮬레이션 보기</span>
          </button>
        </div>
      </div>
    </section>
  );
};
