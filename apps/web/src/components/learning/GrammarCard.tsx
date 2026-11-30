'use client';

import React from 'react';
import { GrammarPoint, GrammarExample } from '../../types';
import { BookOpen } from 'lucide-react';

export interface GrammarCardProps {
  grammar: GrammarPoint;
}

export const GrammarCard = ({ grammar }: GrammarCardProps) => {
  let examples: GrammarExample[] = [];
  if (Array.isArray(grammar.examples)) {
    examples = grammar.examples;
  } else if (typeof grammar.examples === 'string') {
    try {
      examples = JSON.parse(grammar.examples);
    } catch {
      examples = [];
    }
  }

  return (
    <div className="bg-white rounded-3xl border-2 border-gray-200 p-6 hover:border-blue-400 hover:shadow-md transition-all">
      {/* Pattern Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-2xl bg-blue-500 text-white flex items-center justify-center font-bold text-sm shadow-duo-blue shrink-0">
          <BookOpen className="w-5 h-5" />
        </div>
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-500">
            Pola Kalimat
          </span>
          <h3 className="text-xl font-black text-gray-900 leading-tight">
            {grammar.pattern}
          </h3>
        </div>
      </div>

      {/* Explanation */}
      <div className="bg-blue-50/50 rounded-2xl p-4 border border-blue-100 mb-4">
        <p className="text-sm text-gray-700 leading-relaxed font-medium">
          {grammar.explanation}
        </p>
      </div>

      {/* Examples List */}
      {examples.length > 0 && (
        <div className="space-y-2.5">
          <h4 className="text-xs font-black uppercase tracking-wider text-gray-400">
            Contoh Penggunaan (Reibun):
          </h4>
          {examples.map((eg, idx) => (
            <div
              key={idx}
              className="bg-gray-50 rounded-2xl p-3.5 border border-gray-100 text-sm"
            >
              <p className="font-extrabold text-gray-900 mb-0.5">{eg.japanese}</p>
              {eg.romaji && (
                <p className="text-xs text-blue-600 font-semibold mb-1">{eg.romaji}</p>
              )}
              <p className="text-xs text-gray-600 italic">{eg.indonesian}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default GrammarCard;
