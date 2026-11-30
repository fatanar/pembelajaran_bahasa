'use client';

import React from 'react';
import { Exercise } from '../../types';

export interface ExerciseTranslationProps {
  exercise: Exercise;
  selectedAnswer: string;
  isAnswerChecked: boolean;
  isCorrect: boolean | null;
  correctAnswer: string;
  onSelectAnswer: (ans: string) => void;
}

export const ExerciseTranslation = ({
  exercise,
  selectedAnswer,
  isAnswerChecked,
  isCorrect,
  correctAnswer,
  onSelectAnswer,
}: ExerciseTranslationProps) => {
  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="text-center mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-purple-600 bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
          Terjemahan Kalimat
        </span>
        <h2 className="text-2xl font-black text-gray-800 mt-4 mb-2">
          {exercise.question}
        </h2>
        {exercise.questionJa && (
          <p className="text-2xl font-bold text-gray-700 font-mono mt-2 bg-gray-50 py-3 px-4 rounded-2xl border border-gray-200 inline-block">
            {exercise.questionJa}
          </p>
        )}
      </div>

      <div className="max-w-md mx-auto">
        <textarea
          rows={3}
          disabled={isAnswerChecked}
          value={selectedAnswer}
          onChange={(e) => onSelectAnswer(e.target.value)}
          placeholder="Tuliskan terjemahanmu..."
          className={`w-full p-4 rounded-2xl border-2 text-base font-semibold outline-none transition resize-none ${
            isAnswerChecked
              ? isCorrect
                ? 'bg-emerald-50 border-emerald-500 text-emerald-700'
                : 'bg-rose-50 border-rose-500 text-rose-700'
              : 'border-gray-300 focus:border-[#58cc02] focus:ring-4 focus:ring-emerald-100'
          }`}
        />
        {isAnswerChecked && !isCorrect && (
          <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-center">
            <span className="text-xs uppercase font-bold text-emerald-600 block">
              Jawaban yang diharapkan:
            </span>
            <p className="text-sm font-bold text-emerald-800">{correctAnswer}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExerciseTranslation;
