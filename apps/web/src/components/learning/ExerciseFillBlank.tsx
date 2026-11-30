'use client';

import React from 'react';
import { Exercise } from '../../types';

export interface ExerciseFillBlankProps {
  exercise: Exercise;
  selectedAnswer: string;
  isAnswerChecked: boolean;
  isCorrect: boolean | null;
  correctAnswer: string;
  onSelectAnswer: (ans: string) => void;
}

export const ExerciseFillBlank = ({
  exercise,
  selectedAnswer,
  isAnswerChecked,
  isCorrect,
  correctAnswer,
  onSelectAnswer,
}: ExerciseFillBlankProps) => {
  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="text-center mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
          Isi Titik-Titik
        </span>
        <h2 className="text-2xl font-black text-gray-800 mt-4 mb-2">
          {exercise.question}
        </h2>
        {exercise.questionJa && (
          <p className="text-2xl font-bold text-gray-700 tracking-wider">
            {exercise.questionJa}
          </p>
        )}
      </div>

      <div className="max-w-md mx-auto">
        <input
          type="text"
          disabled={isAnswerChecked}
          value={selectedAnswer}
          onChange={(e) => onSelectAnswer(e.target.value)}
          placeholder="Ketik jawaban di sini..."
          className={`w-full px-5 py-4 rounded-2xl border-2 text-lg font-bold outline-none transition text-center ${
            isAnswerChecked
              ? isCorrect
                ? 'bg-emerald-50 border-emerald-500 text-emerald-700'
                : 'bg-rose-50 border-rose-500 text-rose-700'
              : 'border-gray-300 focus:border-[#58cc02] focus:ring-4 focus:ring-emerald-100'
          }`}
        />
        {isAnswerChecked && !isCorrect && (
          <p className="mt-3 text-center text-sm font-bold text-emerald-600">
            Jawaban benar: {correctAnswer}
          </p>
        )}
      </div>
    </div>
  );
};

export default ExerciseFillBlank;
