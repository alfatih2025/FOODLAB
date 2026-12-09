import { ArrowRight, CheckCircle2, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { useState } from 'react';
import { QUIZ_QUESTIONS } from '../data/quizQuestions';
import { calculateQuizScore } from '../utils/foodLabLogic';

export function FoodQuizSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>(
    {}
  );
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const selectedOption = selectedAnswers[currentQuestion.id];
  const hasAnsweredCurrent = selectedOption !== undefined;
  const isCurrentCorrect = selectedOption === currentQuestion.correctIndex;

  const scoreSummary = calculateQuizScore(QUIZ_QUESTIONS, selectedAnswers);

  const handleSelectOption = (optionIdx: number) => {
    if (hasAnsweredCurrent) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIdx,
    }));
  };

  const handleNext = () => {
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handlePlayAgain = () => {
    setSelectedAnswers({});
    setCurrentIndex(0);
    setIsFinished(false);
  };

  const getRankLabel = (percentage: number) => {
    if (percentage >= 85) return 'Junior Food Technologist';
    if (percentage >= 60) return 'Food Lab Explorer';
    return 'Curious Market Day Visitor';
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#059669]">
          Mini-Game Edukasi Teknologi Pangan
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#0F172A]">
          Food Quiz
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Uji pengetahuanmu tentang nutrisi, teknologi pengolahan, bahan pangan,
          dan keamanan pangan melalui {QUIZ_QUESTIONS.length} pertanyaan pilihan
          ganda.
        </p>
      </div>

      {isFinished ? (
        <div
          data-testid="quiz-result-card"
          className="mt-8 rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-[#059669]">
            <Trophy className="h-7 w-7" aria-hidden="true" />
          </div>

          <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#059669]">
            Hasil Akhir Kuis · {getRankLabel(scoreSummary.percentage)}
          </p>

          <h2 className="mt-2 font-display text-4xl font-extrabold text-[#0F172A] tabular-nums">
            {scoreSummary.correctCount} / {scoreSummary.totalQuestions}
          </h2>
          <p className="mt-1 font-mono text-sm font-semibold text-[#064E3B] tabular-nums">
            Skor: {scoreSummary.percentage}%
          </p>

          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600">
            {scoreSummary.percentage >= 75
              ? 'Luar biasa! Pemahamanmu mengenai sains pengolahan pangan dan transparansi nutrisi sudah sangat kuat.'
              : 'Terima kasih sudah bermain! Kamu bisa membaca ringkasan di Food Science Corner lalu mencoba kuis ini lagi.'}
          </p>

          {/* Answer Review List */}
          <div className="mt-8 space-y-2 text-left">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Ringkasan Jawaban
            </h3>
            <div className="divide-y divide-slate-100 rounded-xl border border-slate-200">
              {QUIZ_QUESTIONS.map((q, idx) => {
                const picked = selectedAnswers[q.id];
                const correct = picked === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className="flex items-start justify-between gap-3 px-4 py-3 text-xs"
                  >
                    <div>
                      <span className="font-mono font-semibold text-slate-500">
                        {idx + 1}. [{q.topic}]
                      </span>{' '}
                      <span className="font-medium text-[#0F172A]">
                        {q.question}
                      </span>
                    </div>
                    <span
                      className={`shrink-0 font-semibold ${
                        correct ? 'text-[#059669]' : 'text-rose-600'
                      }`}
                    >
                      {correct ? 'Benar' : 'Kurang Tepat'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={handlePlayAgain}
            className="btn-interactive mt-8 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#059669] px-6 py-3 text-sm font-semibold text-white hover:bg-[#064E3B]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Play Again</span>
          </button>
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          {/* Progress Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-mono font-semibold text-[#064E3B] tabular-nums">
              Pertanyaan {currentIndex + 1} dari {QUIZ_QUESTIONS.length} ·{' '}
              {currentQuestion.topic}
            </span>
            <span className="font-mono text-slate-500 tabular-nums">
              Skor Sementara: {scoreSummary.correctCount} benar
            </span>
          </div>

          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-[#059669] transition-all duration-300"
              style={{
                width: `${((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100}%`,
              }}
            />
          </div>

          {/* Question */}
          <h2 className="mt-6 font-display text-xl font-bold leading-snug text-[#0F172A]">
            {currentQuestion.question}
          </h2>

          {/* Options */}
          <div className="mt-6 space-y-3">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrectOption = idx === currentQuestion.correctIndex;

              let buttonClasses =
                'border-slate-200 bg-[#F8FAFC] text-[#0F172A] hover:border-[#059669]';
              if (hasAnsweredCurrent) {
                if (isCorrectOption) {
                  buttonClasses =
                    'border-[#059669] bg-emerald-50 text-[#064E3B] font-semibold';
                } else if (isSelected && !isCorrectOption) {
                  buttonClasses =
                    'border-rose-400 bg-rose-50 text-rose-900 font-semibold';
                } else {
                  buttonClasses = 'border-slate-200 bg-slate-50 text-slate-500';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={hasAnsweredCurrent}
                  onClick={() => handleSelectOption(idx)}
                  className={`btn-interactive flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm ${buttonClasses}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current/20 font-mono text-xs font-semibold">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{option}</span>
                  </div>

                  {hasAnsweredCurrent && isCorrectOption && (
                    <CheckCircle2
                      className="h-5 w-5 shrink-0 text-[#059669]"
                      aria-hidden="true"
                    />
                  )}
                  {hasAnsweredCurrent && isSelected && !isCorrectOption && (
                    <XCircle
                      className="h-5 w-5 shrink-0 text-rose-600"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Feedback & Explanation */}
          {hasAnsweredCurrent && (
            <div
              data-testid="quiz-feedback-box"
              className={`mt-6 rounded-xl border p-4 ${
                isCurrentCorrect
                  ? 'border-emerald-200 bg-emerald-50/70'
                  : 'border-rose-200 bg-rose-50/70'
              }`}
            >
              <p
                className={`text-sm font-bold ${
                  isCurrentCorrect ? 'text-[#064E3B]' : 'text-rose-900'
                }`}
              >
                {isCurrentCorrect
                  ? 'Jawaban Benar!'
                  : 'Kurang Tepat — Lihat Penjelasannya'}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                {currentQuestion.explanation}
              </p>

              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="btn-interactive inline-flex min-h-10 items-center gap-2 rounded-xl bg-[#059669] px-5 py-2 text-xs font-semibold text-white hover:bg-[#064E3B]"
                >
                  <span>
                    {currentIndex + 1 < QUIZ_QUESTIONS.length
                      ? 'Pertanyaan Berikutnya'
                      : 'Lihat Skor Akhir'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
