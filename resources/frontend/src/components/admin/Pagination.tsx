'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  lastPage: number;
  onPageChange: (page: number) => void;
  /** Text shown on the left, such as "Page 1 of 92 (1373 total items)". */
  summary?: React.ReactNode;
  className?: string;
}

/**
 * The page numbers to show: the first and last page, and two either side of the current one, with gaps between.
 */
function pageNumbers(currentPage: number, lastPage: number): (number | 'gap')[] {
  const pages = new Set<number>([1, lastPage]);
  for (let page = currentPage - 2; page <= currentPage + 2; page++) {
    if (page >= 1 && page <= lastPage) {
      pages.add(page);
    }
  }

  const sorted = [...pages].sort((a, b) => a - b);
  const result: (number | 'gap')[] = [];
  sorted.forEach((page, index) => {
    if (index > 0 && page - sorted[index - 1] > 1) {
      result.push('gap');
    }
    result.push(page);
  });

  return result;
}

/**
 * Admin list pagination: previous / next, numbered pages, and a box to jump straight to any page.
 */
export default function Pagination({ currentPage, lastPage, onPageChange, summary, className = '' }: PaginationProps) {
  const [jumpTo, setJumpTo] = useState('');

  const goTo = (page: number) => {
    const target = Math.min(Math.max(1, page), lastPage);
    if (target !== currentPage) {
      onPageChange(target);
    }
  };

  const handleJump = (e: React.FormEvent) => {
    e.preventDefault();
    const page = parseInt(jumpTo, 10);
    if (!Number.isNaN(page)) {
      goTo(page);
    }
    setJumpTo('');
  };

  const buttonClass =
    'min-w-8 h-8 px-2 rounded-lg border text-xs font-semibold transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed';

  return (
    <div className={`flex flex-wrap items-center justify-between gap-3 text-xs text-gray-500 ${className}`}>
      {summary && <span>{summary}</span>}

      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => goTo(currentPage - 1)}
          disabled={currentPage <= 1}
          aria-label="Previous page"
          className={`${buttonClass} border-gray-200 bg-white text-gray-600 hover:bg-gray-50 flex items-center justify-center`}
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {pageNumbers(currentPage, lastPage).map((page, index) =>
          page === 'gap' ? (
            <span key={`gap-${index}`} className="px-1 text-gray-400">
              …
            </span>
          ) : (
            <button
              key={page}
              type="button"
              onClick={() => goTo(page)}
              aria-label={`Page ${page}`}
              aria-current={page === currentPage ? 'page' : undefined}
              className={`${buttonClass} ${
                page === currentPage
                  ? 'border-[#36135d] bg-[#36135d] text-white'
                  : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              {page}
            </button>
          )
        )}

        <button
          type="button"
          onClick={() => goTo(currentPage + 1)}
          disabled={currentPage >= lastPage}
          aria-label="Next page"
          className={`${buttonClass} border-gray-200 bg-white text-gray-600 hover:bg-gray-50 flex items-center justify-center`}
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {lastPage > 7 && (
          <form onSubmit={handleJump} className="flex items-center gap-1.5 ml-2">
            <label htmlFor="admin-page-jump" className="whitespace-nowrap">
              Go to page
            </label>
            <input
              id="admin-page-jump"
              type="number"
              min={1}
              max={lastPage}
              value={jumpTo}
              onChange={(e) => setJumpTo(e.target.value)}
              placeholder={`1–${lastPage}`}
              className="w-16 h-8 px-2 border border-gray-200 rounded-lg text-xs text-gray-700 focus:outline-hidden focus:border-[#36135d]"
            />
            <button
              type="submit"
              disabled={!jumpTo}
              className={`${buttonClass} border-[#36135d] bg-white text-[#36135d] hover:bg-purple-50 px-3`}
            >
              Go
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
