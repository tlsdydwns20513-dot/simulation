import React, { useState } from 'react';
import { BookOpen, Bus, Compass, Home, Laptop, PlayCircle, Wrench } from 'lucide-react';
import { ERAS, type EraId } from '../data/economyData';

interface TextbookExplorerViewProps {
  selectedEraId: EraId;
  onSelectEraId: (eraId: EraId) => void;
  onJumpToSimulation: (year: number) => void;
}

export const TextbookExplorerView: React.FC<TextbookExplorerViewProps> = ({
  selectedEraId,
  onSelectEraId,
  onJumpToSimulation,
}) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [openGlossaryTerm, setOpenGlossaryTerm] = useState<string | null>(null);

  const era = ERAS.find((e) => e.id === selectedEraId) ?? ERAS[0];

  const handleSelectEra = (id: EraId) => {
    onSelectEraId(id);
    setOpenGlossaryTerm(null);
  };

  return (
    <section className="space-y-6" aria-label="시대별 교과서 탐험">
      {/* Decade Selector Tabs */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">2022 개정 교육과정 시대별 교과서 탐험</h1>
          <span className="text-xs sm:text-sm text-slate-500">시대를 선택해 생활과 경제 변화를 살펴보세요</span>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2" role="tablist" aria-label="시대 선택">
          {ERAS.map((item) => {
            const active = item.id === era.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectEra(item.id)}
                className={`min-h-[44px] px-2 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {item.decadeLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: Textbook Visual + Era Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col">
          <div className="relative aspect-video bg-slate-100 overflow-hidden">
            {!failedImages[era.illustrationUrl] ? (
              <img
                src={era.illustrationUrl}
                alt={era.illustrationAlt}
                referrerPolicy="no-referrer"
                onError={() => setFailedImages((prev) => ({ ...prev, [era.illustrationUrl]: true }))}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-slate-100 p-6 text-center">
                <BookOpen className="w-10 h-10 text-blue-600 mb-2" />
                <p className="text-sm font-semibold text-slate-800">{era.decadeLabel} · {era.title}</p>
              </div>
            )}
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="text-xs font-medium text-slate-500">
                {era.decadeLabel} · {era.curriculumFocus}
              </div>
              <h2 className="text-2xl font-bold text-slate-900">{era.title}</h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{era.summary}</p>
            </div>

            <div className="rounded-xl bg-blue-50 border border-blue-200 p-4 text-sm text-blue-950 leading-relaxed">
              <span className="font-bold text-blue-800">교과서 핵심 정리: </span>
              {era.textbookPoint}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="text-xs sm:text-sm text-slate-600">
                대표 수출 품목: <span className="font-semibold text-slate-900">{era.exports.join(' · ')}</span>
              </div>
              <button
                type="button"
                onClick={() => onJumpToSimulation(era.representativeYear)}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <PlayCircle className="w-4 h-4" />
                <span>{era.representativeYear}년 도시 시뮬레이션 보기</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Daily Life 4 Cards + Glossary */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
            <h3 className="text-lg font-bold text-slate-900">{era.decadeLabel} 사람들의 생활 모습</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <Home className="w-4 h-4 text-blue-600" />
                  <span>사는 집 (주거)</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{era.dailyLife.housing}</p>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <Wrench className="w-4 h-4 text-amber-600" />
                  <span>하는 일 (산업)</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{era.dailyLife.work}</p>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <Bus className="w-4 h-4 text-emerald-600" />
                  <span>이동 수단 (교통)</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{era.dailyLife.transport}</p>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <Laptop className="w-4 h-4 text-indigo-600" />
                  <span>생활 속 물건</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{era.dailyLife.everydayItem}</p>
              </div>
            </div>
          </div>

          {/* Interactive Glossary */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Compass className="w-5 h-5 text-blue-600" />
                <span>꼭 알아둘 교과서 낱말</span>
              </h3>
              <span className="text-xs text-slate-500">낱말을 눌러 뜻을 확인하세요</span>
            </div>

            <div className="space-y-2.5">
              {era.glossary.map((item) => {
                const isOpen = openGlossaryTerm === item.term;
                return (
                  <div key={item.term} className="rounded-xl border border-slate-200 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenGlossaryTerm(isOpen ? null : item.term)}
                      aria-expanded={isOpen}
                      className="w-full min-h-[44px] px-4 py-3 bg-slate-50 hover:bg-slate-100 flex items-center justify-between text-left font-semibold text-slate-900 text-sm sm:text-base transition-colors cursor-pointer"
                    >
                      <span>{item.term}</span>
                      <span className="text-xs font-medium text-blue-700">{isOpen ? '닫기' : '뜻 보기'}</span>
                    </button>
                    {isOpen && (
                      <div className="px-4 py-3 bg-white text-sm text-slate-700 leading-relaxed border-t border-slate-200">
                        {item.meaning}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
