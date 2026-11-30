/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../constants';
import { JournalArticle } from '../types';

interface JournalViewProps {
  onBackToShop: () => void;
}

const JournalView: React.FC<JournalViewProps> = ({ onBackToShop }) => {
  const [selectedArticle, setSelectedArticle] = useState<JournalArticle | null>(null);

  if (selectedArticle) {
    return (
      <div className="mx-auto max-w-3xl px-3 sm:px-5 pt-6 pb-16">
        <button
          type="button"
          onClick={() => setSelectedArticle(null)}
          className="inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          All Dispatches
        </button>

        <div className="bg-white border border-zinc-200 rounded-lg overflow-hidden">
          <div className="aspect-[16/9] bg-zinc-100">
            <img
              src={selectedArticle.image}
              alt={selectedArticle.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs text-zinc-400 mb-2">
              <span>{selectedArticle.category}</span>
              <span>·</span>
              <span>{selectedArticle.date}</span>
              <span>·</span>
              <span>{selectedArticle.readTime}</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-medium text-zinc-900">
              {selectedArticle.title}
            </h1>
            <p className="text-sm text-zinc-500 mt-2 mb-6 pb-6 border-b border-zinc-100">
              {selectedArticle.subtitle}
            </p>
            <div>{selectedArticle.content}</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-3 sm:px-5 pt-6 pb-16">
      <div className="mb-6 pb-4 border-b border-zinc-200">
        <button
          type="button"
          onClick={onBackToShop}
          className="inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-900 mb-2 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Shop
        </button>
        <h1 className="text-xl sm:text-2xl font-medium text-zinc-900 tracking-tight">
          Gastronomic Journal
        </h1>
        <p className="text-xs sm:text-sm text-zinc-500 mt-1">
          Notes on provenance, curing rituals, and private coastal dining from San Diego.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {JOURNAL_ARTICLES.map((article) => (
          <div
            key={article.id}
            onClick={() => setSelectedArticle(article)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedArticle(article);
              }
            }}
            className="group cursor-pointer bg-white border border-zinc-200 rounded-lg overflow-hidden hover:border-zinc-300 transition-colors flex flex-col"
          >
            <div className="aspect-[4/3] bg-zinc-100 overflow-hidden">
              <img
                src={article.image}
                alt={article.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1.5 text-[11px] text-zinc-400 mb-1.5">
                  <span>{article.category}</span>
                  <span>·</span>
                  <span>{article.readTime}</span>
                </div>
                <h2 className="text-sm font-medium text-zinc-900 leading-snug">
                  {article.title}
                </h2>
                <p className="text-xs text-zinc-500 mt-2 line-clamp-2">{article.excerpt}</p>
              </div>
              <span className="mt-4 text-xs font-medium text-zinc-900">Read dispatch →</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JournalView;
