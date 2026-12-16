import React, { useState } from 'react';
import { Award, CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/economyData';
import { calculateQuizResult } from '../utils/simulation';

interface QuizViewProps {
  bestQuizScore: number | null;
  onCompleteQuiz: (scorePercent: number) => void;
  onJumpToSimulation: (year: number) => void;
}

export const QuizView: React.FC<QuizViewProps> = ({
  bestQuizScore,
  onCompleteQuiz,
  onJumpToSimulation,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showHint, setShowHint] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const chosenIndex = selectedAnswers[currentQuestion.id];
  const hasAnsweredCurrent = chosenIndex !== undefined;
  const isCorrectCurrent = chosenIndex === currentQuestion.correctIndex;

  const handleChooseOption = (optIndex: number) => {
    if (hasAnsweredCurrent) return;
    const nextAnswers = { ...selectedAnswers, [currentQuestion.id]: optIndex };
    setSelectedAnswers(nextAnswers);
  };

  const handleNext = () => {
    setShowHint(false);
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      const summary = calculateQuizResult(selectedAnswers);
      onCompleteQuiz(summary.scorePercent);
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswers({});
    setShowHint(false);
    setIsFinished(false);
  };

  if (isFinished) {
    const summary = calculateQuizResult(selectedAnswers);
    return (
      <section className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6" aria-label="경제 박사 퀴즈 결과">
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
            <Award className="w-9 h-9" />
          </div>
          <div className="text-sm font-semibold text-blue-700">퀴즈 완료!</div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{summary.rankTitle}</h1>
          <p className="text-base text-slate-700 max-w-lg leading-relaxed">{summary.feedback}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-center">
            <div className="text-xs text-slate-500">맞힌 문제</div>
            <div className="text-2xl font-bold text-slate-900 tabular-nums mt-1">
              {summary.correct} / {summary.total}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-center">
            <div className="text-xs text-slate-500">이번 점수</div>
            <div className="text-2xl font-bold text-blue-700 tabular-nums mt-1">{summary.scorePercent}점</div>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-center">
            <div className="text-xs text-slate-500">내 최고 기록</div>
            <div className="text-2xl font-bold text-emerald-700 tabular-nums mt-1">
              {Math.max(summary.scorePercent, bestQuizScore ?? 0)}점
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleRestart}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>퀴즈 다시 풀기</span>
          </button>
          <button
            type="button"
            onClick={() => onJumpToSimulation(1960)}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold cursor-pointer"
          >
            도시 시뮬레이션으로 돌아가기
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-3xl mx-auto space-y-5" aria-label="경제 박사 퀴즈">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 space-y-6">
        {/* Progress Header */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-bold text-blue-700 tabular-nums">
              문제 {currentIndex + 1} / {QUIZ_QUESTIONS.length}
            </span>
            <span className="text-slate-500">
              {bestQuizScore !== null ? `최고 점수 ${bestQuizScore}점` : '초등 6학년 사회 핵심 확인'}
            </span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full bg-blue-600 rounded-full transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <div className="space-y-3">
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
            {currentQuestion.question}
          </h1>

          {!hasAnsweredCurrent && (
            <div>
              <button
                type="button"
                onClick={() => setShowHint((prev) => !prev)}
                className="min-h-[40px] px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <HelpCircle className="w-4 h-4" />
                <span>{showHint ? '힌트 숨기기' : '힌트 보기'}</span>
              </button>
              {showHint && (
                <p className="mt-2 rounded-xl bg-amber-50 border border-amber-200 p-3 text-sm text-amber-950">
                  힌트: {currentQuestion.hint}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Options */}
        <div className="space-y-3">
          {currentQuestion.options.map((opt, idx) => {
            const isChosen = chosenIndex === idx;
            const isCorrectOption = idx === currentQuestion.correctIndex;

            let optionStyle =
              'bg-slate-50 border-slate-200 text-slate-900 hover:bg-blue-50 hover:border-blue-400';

            if (hasAnsweredCurrent) {
              if (isCorrectOption) {
                optionStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950';
              } else if (isChosen && !isCorrectOption) {
                optionStyle = 'bg-red-50 border-red-400 text-red-950';
              } else {
                optionStyle = 'bg-slate-50 border-slate-200 text-slate-500 opacity-75';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={hasAnsweredCurrent}
                onClick={() => handleChooseOption(idx)}
                className={`w-full min-h-[54px] px-4 py-3 rounded-xl border text-left text-sm sm:text-base font-medium flex items-center justify-between gap-3 transition-colors cursor-pointer disabled:cursor-default ${optionStyle}`}
              >
                <span className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-xs font-bold tabular-nums shrink-0">
                    {idx + 1}
                  </span>
                  <span>{opt}</span>
                </span>

                {hasAnsweredCurrent && isCorrectOption && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                    정답
                  </span>
                )}
                {hasAnsweredCurrent && isChosen && !isCorrectOption && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-red-700 shrink-0">
                    <XCircle className="w-4 h-4" />
                    오답
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Immediate Feedback & Next Button */}
        {hasAnsweredCurrent && (
          <div
            className={`rounded-xl border p-4 space-y-3 ${
              isCorrectCurrent ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'
            }`}
          >
            <div className="flex items-center gap-2 font-bold text-slate-900">
              {isCorrectCurrent ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>정답이에요! 아주 잘했어요.</span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-red-600" />
                  <span>아쉬워요! 정답은 {currentQuestion.correctIndex + 1}번이에요.</span>
                </>
              )}
            </div>
            <p className="text-sm text-slate-800 leading-relaxed">{currentQuestion.explanation}</p>
            <div className="pt-1 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold cursor-pointer"
              >
                {currentIndex + 1 < QUIZ_QUESTIONS.length ? '다음 문제 풀기' : '결과 확인하기'}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
