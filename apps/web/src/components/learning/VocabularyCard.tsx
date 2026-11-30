'use client';

import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { Vocabulary } from '../../types';

export interface VocabularyCardProps {
  vocabulary: Vocabulary;
}

export const VocabularyCard = ({ vocabulary }: VocabularyCardProps) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const speakJapanese = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ja-JP';
      utterance.rate = 0.85;
      utterance.onstart = () => setIsPlaying(true);
      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => setIsPlaying(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="bg-white rounded-3xl border-2 border-gray-200 p-5 hover:border-[#58cc02] hover:shadow-md transition-all">
      <div className="flex items-start justify-between mb-3">
        <div>
          <span className="text-xs font-bold text-emerald-600 block mb-0.5">
            {vocabulary.reading}
          </span>
          <h4 className="text-2xl font-black text-gray-800 tracking-wide">
            {vocabulary.word}
          </h4>
        </div>

        <button
          onClick={() => speakJapanese(vocabulary.reading || vocabulary.word)}
          className={`p-2.5 rounded-2xl border-2 transition-all ${
            isPlaying
              ? 'bg-emerald-100 border-emerald-400 text-emerald-700 scale-105'
              : 'bg-gray-50 border-gray-200 text-gray-500 hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-200'
          }`}
          title="Dengarkan pengucapan audio"
        >
          <Volume2 className="w-5 h-5" />
        </button>
      </div>

      <div className="pt-2 border-t border-gray-100">
        <p className="text-sm font-bold text-gray-700">
          {vocabulary.meaning}
        </p>
      </div>

      {vocabulary.example && (
        <div className="mt-3 bg-gray-50 rounded-2xl p-3 border border-gray-100 text-xs">
          <p className="font-semibold text-gray-800 mb-0.5">{vocabulary.example}</p>
          {vocabulary.exampleMeaning && (
            <p className="text-gray-500 italic">{vocabulary.exampleMeaning}</p>
          )}
        </div>
      )}
    </div>
  );
};

export default VocabularyCard;
