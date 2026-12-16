import React, { useEffect, useState } from 'react';
import { CitySimulationView } from './components/CitySimulationView';
import { EconomyChartsView } from './components/EconomyChartsView';
import { NotebookModal } from './components/NotebookModal';
import { QuizView } from './components/QuizView';
import { TextbookExplorerView } from './components/TextbookExplorerView';
import { CITY_HOTSPOTS, type EraId } from './data/economyData';
import { getEraForYear } from './utils/simulation';

type ActiveTab = 'simulation' | 'textbook' | 'charts' | 'quiz';

const STORAGE_DISCOVERED_KEY = 'kr_econ_discovered_hotspots_v1';
const STORAGE_QUIZ_BEST_KEY = 'kr_econ_quiz_best_v1';

const NAV_ITEMS: { id: ActiveTab; label: string }[] = [
  { id: 'simulation', label: '도시 시뮬레이션' },
  { id: 'textbook', label: '교과서 탐험' },
  { id: 'charts', label: '경제 그래프' },
  { id: 'quiz', label: '경제 퀴즈' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('simulation');
  const [simulationYear, setSimulationYear] = useState<number>(1970);
  const [textbookEraId, setTextbookEraId] = useState<EraId>('1960s');
  const [isNotebookOpen, setIsNotebookOpen] = useState(false);

  const [discoveredHotspotIds, setDiscoveredHotspotIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_DISCOVERED_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [bestQuizScore, setBestQuizScore] = useState<number | null>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_QUIZ_BEST_KEY);
      return saved !== null ? Number(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_DISCOVERED_KEY, JSON.stringify(discoveredHotspotIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [discoveredHotspotIds]);

  useEffect(() => {
    if (bestQuizScore === null) return;
    try {
      window.localStorage.setItem(STORAGE_QUIZ_BEST_KEY, String(bestQuizScore));
    } catch {
      // Ignore storage quota errors
    }
  }, [bestQuizScore]);

  const handleDiscoverHotspot = (hotspotId: string) => {
    setDiscoveredHotspotIds((prev) => (prev.includes(hotspotId) ? prev : [...prev, hotspotId]));
  };

  const handleJumpToSimulation = (targetYear: number) => {
    setSimulationYear(targetYear);
    setTextbookEraId(getEraForYear(targetYear).id);
    setActiveTab('simulation');
  };

  const handleCompleteQuiz = (scorePercent: number) => {
    setBestQuizScore((prev) => (prev === null ? scorePercent : Math.max(prev, scorePercent)));
  };

  const handleResetProgress = () => {
    setDiscoveredHotspotIds([]);
    setBestQuizScore(null);
    try {
      window.localStorage.removeItem(STORAGE_DISCOVERED_KEY);
      window.localStorage.removeItem(STORAGE_QUIZ_BEST_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FC] text-slate-900">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('simulation')}
            className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            대한민국 경제 타임머신
          </button>

          {/* Zone 2: 4 clean single-line navigation links */}
          <nav
            aria-label="주요 학습 메뉴"
            className="hidden md:flex items-center gap-6 text-sm font-semibold"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.id === 'textbook') {
                      setTextbookEraId(getEraForYear(simulationYear).id);
                    }
                    setActiveTab(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-2 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-blue-700 text-blue-700'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action button */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setIsNotebookOpen(true)}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
            >
              탐험 노트 ({discoveredHotspotIds.length}/{CITY_HOTSPOTS.length})
            </button>
          </div>
        </div>

        {/* Compact single-row tablet/mobile navigation strip for <768px */}
        <nav
          aria-label="모바일 학습 메뉴"
          className="md:hidden border-t border-slate-100 px-3 py-1.5 flex items-center justify-between gap-1 overflow-x-auto"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.id === 'textbook') {
                    setTextbookEraId(getEraForYear(simulationYear).id);
                  }
                  setActiveTab(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive ? 'bg-blue-700 text-white' : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-[1380px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
        {activeTab === 'simulation' && (
          <CitySimulationView
            year={simulationYear}
            onChangeYear={setSimulationYear}
            discoveredHotspotIds={discoveredHotspotIds}
            onDiscoverHotspot={handleDiscoverHotspot}
          />
        )}

        {activeTab === 'textbook' && (
          <TextbookExplorerView
            selectedEraId={textbookEraId}
            onSelectEraId={setTextbookEraId}
            onJumpToSimulation={handleJumpToSimulation}
          />
        )}

        {activeTab === 'charts' && (
          <EconomyChartsView onJumpToSimulation={handleJumpToSimulation} />
        )}

        {activeTab === 'quiz' && (
          <QuizView
            bestQuizScore={bestQuizScore}
            onCompleteQuiz={handleCompleteQuiz}
            onJumpToSimulation={handleJumpToSimulation}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-8">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>2022 개정 교육과정 초등학교 6학년 사회 · 우리나라의 경제 발전과 사회 변화 학습 자료</span>
          <span>1960년대 ~ 2020년대 도시 변화 체험</span>
        </div>
      </footer>

      <NotebookModal
        isOpen={isNotebookOpen}
        onClose={() => setIsNotebookOpen(false)}
        discoveredHotspotIds={discoveredHotspotIds}
        bestQuizScore={bestQuizScore}
        onJumpToEra={handleJumpToSimulation}
        onResetProgress={handleResetProgress}
      />
    </div>
  );
}
