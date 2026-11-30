'use client';

import React from 'react';
import { Exercise } from '../../types';
import { Check, X } from 'lucide-react';

export interface ExerciseMultipleChoiceProps {
  exercise: Exercise;
  selectedAnswer: string;
  isAnswerChecked: boolean;
  isCorrect: boolean | null;
  correctAnswer: string;
  onSelectAnswer: (ans: string) => void;
}

export const ExerciseMultipleChoice = ({
  exercise,
  selectedAnswer,
  isAnswerChecked,
  isCorrect,
  correctAnswer,
  onSelectAnswer,
}: ExerciseMultipleChoiceProps) => {
  let options: string[] = [];
  if (Array.isArray(exercise.options)) {
    options = exercise.options;
  } else if (typeof exercise.options === 'string') {
    try {
      options = JSON.parse(exercise.options);
    } catch {
      options = [];
    }
  }

  return (
    <div className="w-full max-w-xl mx-auto">
      {/* Question */}
      <div className="text-center mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-[#1cb0f6] bg-sky-50 px-3 py-1 rounded-full border border-sky-200">
          Pilihan Ganda
        </span>
        <h2 className="text-2xl font-black text-gray-800 mt-4 mb-2">
          {exercise.question}
        </h2>
        {exercise.questionJa && (
          <p className="text-xl font-bold text-gray-600 font-mono">
            {exercise.questionJa}
          </p>
        )}
      </div>

      {/* Options Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {options.map((opt, idx) => {
          const isSelected = selectedAnswer === opt;
          const isTargetCorrect = opt.trim().toLowerCase() === correctAnswer.trim().toLowerCase();

          let optionStyle = 'bg-white border-2 border-gray-200 text-gray-800 hover:border-gray-300 hover:bg-gray-50';

          if (isSelected && !isAnswerChecked) {
            optionStyle = 'bg-sky-50 border-2 border-[#1cb0f6] text-[#1cb0f6] shadow-sm';
          } else if (isAnswerChecked) {
            if (isTargetCorrect) {
              optionStyle = 'bg-emerald-50 border-2 border-emerald-500 text-emerald-700 shadow-sm font-bold';
            } else if (isSelected && !isCorrect) {
              optionStyle = 'bg-rose-50 border-2 border-rose-500 text-rose-700 shadow-sm line-through';
            } else {
              optionStyle = 'bg-gray-100 border-2 border-gray-200 text-gray-400 opacity-60';
            }
          }

          return (
            <button
              key={idx}
              disabled={isAnswerChecked}
              onClick={() => onSelectAnswer(opt)}
              className={`p-4 rounded-2xl text-left font-bold text-base flex items-center justify-between transition-all duration-150 active:scale-95 ${optionStyle}`}
            >
              <span>{opt}</span>
              {isAnswerChecked && isTargetCorrect && (
                <Check className="w-5 h-5 text-emerald-600 shrink-0" />
              )}
              {isAnswerChecked && isSelected && !isCorrect && (
                <X className="w-5 h-5 text-rose-600 shrink-0" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ExerciseMultipleChoice;
