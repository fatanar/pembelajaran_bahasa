'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useLesson } from '../../../../../../hooks/useLesson';
import ExerciseMultipleChoice from '../../../../../../components/learning/ExerciseMultipleChoice';
import ExerciseFillBlank from '../../../../../../components/learning/ExerciseFillBlank';
import ExerciseTranslation from '../../../../../../components/learning/ExerciseTranslation';
import ExerciseResult from '../../../../../../components/learning/ExerciseResult';
import Progress from '../../../../../../components/ui/Progress';
import Button from '../../../../../../components/ui/Button';
import { X, Heart, Zap, CheckCircle2, XCircle } from 'lucide-react';

export default function LessonPlayPage() {
  const params = useParams();
  const router = useRouter();
  const chapterId = Number(params.id);
  const lessonId = Number(params.lessonId);

  const {
    lesson,
    exercises,
    currentIndex,
    currentExercise,
    totalExercises,
    selectedAnswer,
    isAnswerChecked,
    isCorrect,
    correctAnswer,
    explanation,
    score,
    hearts,
    isFinished,
    isLoading,
    xpGained,
    handleSelectAnswer,
    handleCheckAnswer,
    handleNext,
  } = useLesson(lessonId);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-base font-bold text-gray-500">Menyiapkan latihan...</p>
        </div>
      </div>
    );
  }

  if (isFinished || exercises.length === 0) {
    return (
      <ExerciseResult
        score={score}
        totalQuestions={totalExercises}
        hearts={hearts}
        xpGained={xpGained}
        chapterId={chapterId}
        onRestart={() => window.location.reload()}
      />
    );
  }

  const progressPercent = totalExercises > 0 ? (currentIndex / totalExercises) * 100 : 0;

  return (
    <div className="min-h-screen flex flex-col justify-between max-w-3xl mx-auto px-4 py-6">
      {/* Top Header Bar */}
      <div>
        <div className="flex items-center justify-between gap-4 mb-4">
          <button
            onClick={() => router.push(`/chapters/${chapterId}`)}
            className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full transition"
            title="Keluar dari Latihan"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Progress Bar */}
          <div className="flex-1">
            <Progress value={progressPercent} color="green" size="md" />
          </div>

          {/* Hearts / Nyawa */}
          <div className="flex items-center gap-1.5 px-3 py-1 bg-rose-50 border-2 border-rose-200 rounded-2xl text-rose-600 font-extrabold text-sm">
            <Heart className="w-5 h-5 fill-rose-500 text-rose-500" />
            <span>{hearts}</span>
          </div>

          {/* XP */}
          <div className="flex items-center gap-1 px-3 py-1 bg-amber-50 border-2 border-amber-200 rounded-2xl text-amber-600 font-extrabold text-sm">
            <Zap className="w-4 h-4 fill-amber-500" />
            <span>+{score}</span>
          </div>
        </div>
      </div>

      {/* Main Exercise Area */}
      <div className="my-auto py-8">
        {currentExercise && currentExercise.type === 'FILL_BLANK' ? (
          <ExerciseFillBlank
            exercise={currentExercise}
            selectedAnswer={selectedAnswer}
            isAnswerChecked={isAnswerChecked}
            isCorrect={isCorrect}
            correctAnswer={correctAnswer}
            onSelectAnswer={handleSelectAnswer}
          />
        ) : currentExercise && currentExercise.type === 'TRANSLATION' ? (
          <ExerciseTranslation
            exercise={currentExercise}
            selectedAnswer={selectedAnswer}
            isAnswerChecked={isAnswerChecked}
            isCorrect={isCorrect}
            correctAnswer={correctAnswer}
            onSelectAnswer={handleSelectAnswer}
          />
        ) : (
          <ExerciseMultipleChoice
            exercise={currentExercise!}
            selectedAnswer={selectedAnswer}
            isAnswerChecked={isAnswerChecked}
            isCorrect={isCorrect}
            correctAnswer={correctAnswer}
            onSelectAnswer={handleSelectAnswer}
          />
        )}
      </div>

      {/* Bottom Action Footer (Duolingo style) */}
      <div
        className={`rounded-3xl p-6 transition-all duration-300 border-2 ${
          !isAnswerChecked
            ? 'bg-white border-gray-200'
            : isCorrect
            ? 'bg-emerald-50 border-emerald-300'
            : 'bg-rose-50 border-rose-300'
        }`}
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            {isAnswerChecked ? (
              <div className="flex items-center gap-3">
                {isCorrect ? (
                  <>
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-duo-green">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <div>
                      <h4 className="text-xl font-black text-emerald-800">Luar Biasa! Benar! 🌸</h4>
                      {explanation && (
                        <p className="text-xs text-emerald-700 font-semibold mt-0.5 max-w-md">
                          {explanation}
                        </p>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-12 h-12 rounded-2xl bg-rose-500 text-white flex items-center justify-center shrink-0 shadow-duo-red">
                      <XCircle className="w-7 h-7" />
                    </div>
                    <div>
                      <h4 className="text-xl font-black text-rose-800">Kurang Tepat!</h4>
                      <p className="text-xs text-rose-700 font-semibold mt-0.5">
                        Jawaban benar: <strong>{correctAnswer}</strong>
                      </p>
                      {explanation && (
                        <p className="text-xs text-rose-600 font-medium mt-0.5">
                          {explanation}
                        </p>
                      )}
                    </div>
                  </>
                )}
              </div>
            ) : (
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider hidden sm:block">
                Pilih atau ketik jawabanmu, lalu klik Periksa
              </p>
            )}
          </div>

          <div className="w-full sm:w-auto">
            {!isAnswerChecked ? (
              <Button
                variant="primary"
                size="lg"
                disabled={!selectedAnswer}
                onClick={handleCheckAnswer}
                className="w-full sm:w-44"
              >
                Periksa
              </Button>
            ) : (
              <Button
                variant={isCorrect ? 'primary' : 'danger'}
                size="lg"
                onClick={handleNext}
                className="w-full sm:w-44"
              >
                Lanjutkan
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
