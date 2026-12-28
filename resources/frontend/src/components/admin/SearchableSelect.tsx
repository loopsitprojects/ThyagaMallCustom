'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Search, X } from 'lucide-react';

export interface SearchableSelectOption {
  value: string;
  label: string;
  searchText?: string;
  depth?: number;
  badge?: string;
}

interface SearchableSelectProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: SearchableSelectOption[];
  placeholder?: string;
  searchPlaceholder?: string;
  emptyMessage?: string;
  allowClear?: boolean;
  compact?: boolean;
  disabled?: boolean;
  className?: string;
  /** Called with the typed search text, so the options can be fetched from the server. */
  onSearchChange?: (query: string) => void;
  /** Shown while options for the typed text are being fetched. */
  loading?: boolean;
}

export default function SearchableSelect({
  id,
  value,
  onChange,
  options,
  placeholder = 'Select an option',
  searchPlaceholder = 'Type to search...',
  emptyMessage = 'No matching options',
  allowClear = true,
  compact = false,
  disabled = false,
  className = '',
  onSearchChange,
  loading = false,
}: SearchableSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const wasOpenRef = useRef(false);

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === value) ?? null,
    [options, value]
  );

  const filteredOptions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((opt) => {
      const haystack = (opt.searchText ?? opt.label).toLowerCase();
      return haystack.includes(q);
    });
  }, [options, query]);

  // Prepend empty/reset option when not filtering so user can explicitly pick default
  const listItems = useMemo(() => {
    const q = query.trim();
    if (!allowClear || q !== '') return filteredOptions;
    return [{ value: '', label: placeholder, depth: 0 } as SearchableSelectOption, ...filteredOptions];
  }, [allowClear, filteredOptions, placeholder, query]);

  useEffect(() => {
    onSearchChange?.(query);
  }, [query, onSearchChange]);

  useEffect(() => {
    // Reset only when the list opens, so options fetched while typing keep the search text.
    if (!isOpen) {
      wasOpenRef.current = false;
      return;
    }
    if (wasOpenRef.current) return;
    wasOpenRef.current = true;
    setQuery('');
    const currentIdx = options.findIndex((o) => o.value === value);
    setHighlightedIndex(currentIdx >= 0 ? (allowClear ? currentIdx + 1 : currentIdx) : 0);
    const raf = requestAnimationFrame(() => {
      searchInputRef.current?.focus();
    });
    return () => cancelAnimationFrame(raf);
  }, [isOpen, options, value, allowClear]);

  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [isOpen]);

  const handleSelect = (nextValue: string) => {
    onChange(nextValue);
    setIsOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (!disabled) setIsOpen(true);
      }
      return;
    }

    if (e.key === 'Escape') {
      e.preventDefault();
      setIsOpen(false);
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((prev) => (listItems.length > 0 ? (prev + 1) % listItems.length : 0));
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        listItems.length > 0 ? (prev - 1 + listItems.length) % listItems.length : 0
      );
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      const target = listItems[highlightedIndex];
      if (target) {
        handleSelect(target.value);
      }
    }
  };

  return (
    <div ref={containerRef} className={`relative ${className}`} onKeyDown={handleKeyDown}>
      <button
        id={id}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => !disabled && setIsOpen((prev) => !prev)}
        className={`w-full flex items-center justify-between gap-2 text-left text-xs transition border rounded-lg cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
          compact
            ? 'bg-gray-50 border-gray-200 px-2.5 py-1.5 min-w-[160px]'
            : 'bg-white border-gray-300 px-3 py-2'
        } ${isOpen ? 'border-[#36135d] ring-2 ring-[#36135d]/15' : 'hover:border-gray-400'}`}
      >
        <span className={`truncate ${selectedOption ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <span className="flex items-center gap-1 shrink-0">
          {allowClear && selectedOption && !disabled && (
            <span
              role="button"
              tabIndex={-1}
              aria-label={`Clear ${placeholder}`}
              onClick={(e) => {
                e.stopPropagation();
                onChange('');
              }}
              className="p-0.5 rounded hover:bg-gray-200/80 text-gray-400 hover:text-gray-700"
            >
              <X className="w-3 h-3" />
            </span>
          )}
          <ChevronDown
            className={`w-3.5 h-3.5 text-gray-400 transition-transform ${isOpen ? 'rotate-180 text-[#36135d]' : ''}`}
          />
        </span>
      </button>

      {isOpen && (
        <div
          role="listbox"
          className="absolute left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-xl z-50 overflow-hidden min-w-[210px]"
        >
          <div className="p-2 border-b border-gray-100 bg-gray-50/70">
            <div className="relative flex items-center">
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setHighlightedIndex(0);
                }}
                placeholder={searchPlaceholder}
                className="w-full pl-8 pr-7 py-1.5 text-xs bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#36135d]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setHighlightedIndex(0);
                    searchInputRef.current?.focus();
                  }}
                  className="absolute right-2 text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          <div className="max-h-52 overflow-y-auto py-1">
            {listItems.length === 0 ? (
              <div className="px-3 py-4 text-center text-[11px] text-gray-400">{loading ? 'Searching...' : emptyMessage}</div>
            ) : (
              listItems.map((opt, idx) => {
                const isSelected = opt.value === value;
                const isHighlighted = idx === highlightedIndex;
                const indentPx = opt.depth ? 12 + opt.depth * 14 : 12;

                return (
                  <button
                    key={`${opt.value}-${idx}`}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setHighlightedIndex(idx)}
                    onClick={() => handleSelect(opt.value)}
                    style={{ paddingLeft: `${indentPx}px` }}
                    className={`w-full pr-3 py-2 text-left text-xs flex items-center justify-between gap-2 transition cursor-pointer ${
                      isSelected
                        ? 'bg-purple-50 text-[#36135d] font-bold'
                        : isHighlighted
                        ? 'bg-gray-100 text-gray-900'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <span className="flex items-center gap-1.5 min-w-0">
                      {opt.depth ? <span className="text-gray-300 select-none">└</span> : null}
                      <span className="truncate">{opt.label}</span>
                      {opt.badge && (
                        <span className="text-[9px] font-semibold uppercase px-1.5 py-0.5 rounded bg-gray-100 text-gray-500 shrink-0">
                          {opt.badge}
                        </span>
                      )}
                    </span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#36135d] shrink-0" />}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
