import React from 'react';
import { Award, CheckCircle2, Compass, RotateCcw, X } from 'lucide-react';
import { CITY_HOTSPOTS, ERAS } from '../data/economyData';
import { getDiscoveredEraProgress } from '../utils/simulation';

interface NotebookModalProps {
  isOpen: boolean;
  onClose: () => void;
  discoveredHotspotIds: string[];
  bestQuizScore: number | null;
  onJumpToEra: (year: number) => void;
  onResetProgress: () => void;
}

export const NotebookModal: React.FC<NotebookModalProps> = ({
  isOpen,
  onClose,
  discoveredHotspotIds,
  bestQuizScore,
  onJumpToEra,
  onResetProgress,
}) => {
  if (!isOpen) return null;

  const progressByEra = getDiscoveredEraProgress(discoveredHotspotIds);
  const totalHotspots = CITY_HOTSPOTS.length;
  const discoveredCount = discoveredHotspotIds.length;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notebook-title"
    >
      <div className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6 space-y-5 shadow-xl">
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-2.5">
            <Award className="w-6 h-6 text-blue-700" />
            <h2 id="notebook-title" className="text-xl font-bold text-slate-900">
              내 경제 탐험 노트
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="탐험 노트 닫기"
            className="min-h-[44px] min-w-[44px] rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-xl bg-blue-50 border border-blue-200 p-4">
            <div className="text-xs font-medium text-blue-800">도시 속 발견한 장소</div>
            <div className="text-2xl font-bold text-blue-950 tabular-nums mt-1">
              {discoveredCount} / {totalHotspots} 곳
            </div>
          </div>
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4">
            <div className="text-xs font-medium text-emerald-800">경제 박사 퀴즈 최고 점수</div>
            <div className="text-2xl font-bold text-emerald-950 tabular-nums mt-1">
              {bestQuizScore !== null ? `${bestQuizScore}점` : '아직 풀지 않았어요'}
            </div>
          </div>
        </div>

        {/* Per-Era Checklist */}
        <div className="space-y-2.5">
          <h3 className="text-sm font-bold text-slate-900">시대별 도시 탐험 기록</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {ERAS.map((era) => {
              const prog = progressByEra[era.id];
              const isComplete = prog.found === prog.total;
              return (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => {
                    onJumpToEra(era.representativeYear);
                    onClose();
                  }}
                  className="min-h-[52px] rounded-xl border border-slate-200 bg-slate-50 hover:bg-blue-50 hover:border-blue-300 p-3 flex items-center justify-between text-left transition-colors cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-bold text-slate-900">{era.decadeLabel}</div>
                    <div className="text-xs text-slate-600">{era.title}</div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-bold tabular-nums shrink-0">
                    {isComplete ? (
                      <span className="text-emerald-700 flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" />
                        완료
                      </span>
                    ) : (
                      <span className="text-slate-600 flex items-center gap-1">
                        <Compass className="w-4 h-4 text-blue-600" />
                        {prog.found}/{prog.total}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
          <button
            type="button"
            onClick={onResetProgress}
            className="min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>기록 초기화</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold cursor-pointer"
          >
            계속 탐험하기
          </button>
        </div>
      </div>
    </div>
  );
};
