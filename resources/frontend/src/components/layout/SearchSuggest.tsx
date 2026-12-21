'use client';

import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Clock, LayoutGrid, Search, Tag, X } from 'lucide-react';
import { api } from '@/services/api';
import type { SearchSuggestions } from '@/types';
import { getAssetUrl } from '@/utils/assets';
import Spinner from '@/components/common/Spinner';

const RECENT_KEY = 'thyaga_recent_searches';
const MAX_RECENT = 6;
const MIN_QUERY = 1;
const DEBOUNCE_MS = 200;

type Option = { key: string; href: string; search?: string };

function readRecent(): string[] {
  try {
    const stored = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
    return Array.isArray(stored) ? stored.filter((item): item is string => typeof item === 'string').slice(0, MAX_RECENT) : [];
  } catch {
    return [];
  }
}

function saveRecent(term: string): string[] {
  const next = [term, ...readRecent().filter((item) => item.toLowerCase() !== term.toLowerCase())].slice(0, MAX_RECENT);
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    // Storage full or blocked: recent searches are a nicety.
  }
  return next;
}

/** Bold the parts of a product name that match the typed words. */
function Highlight({ text, query }: { text: string; query: string }) {
  const words = query.trim().split(/\s+/).filter((word) => word.length > 0);
  if (words.length === 0) return <>{text}</>;
  const pattern = new RegExp(`(${words.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
  return (
    <>
      {text.split(pattern).map((part, index) =>
        index % 2 === 1 ? (
          <strong key={index} className="font-bold text-[#36135d]">{part}</strong>
        ) : (
          <React.Fragment key={index}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

const rupees = (amount: number) => `Rs. ${amount.toLocaleString('en-US', { maximumFractionDigits: 2 })}`;

/**
 * Header search box with search-as-you-type suggestions: matching products (with photo and price),
 * categories and brands to search within, and the shopper's recent searches.
 */
export default function SearchSuggest({ variant }: { variant: 'desktop' | 'mobile' }) {
  const router = useRouter();
  const listId = useId();
  const containerRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [term, setTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [recent, setRecent] = useState<string[]>([]);
  const [results, setResults] = useState<{ query: string; data: SearchSuggestions } | null>(null);
  const [failedQuery, setFailedQuery] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(-1);

  const query = term.trim();
  const isTyping = query.length >= MIN_QUERY;
  const current = results && results.query === query ? results.data : null;
  const isLoading = isTyping && !current && failedQuery !== query;

  // Fetch suggestions a moment after typing stops; answers for older text are ignored.
  useEffect(() => {
    if (!isTyping) return;
    let ignore = false;
    const timer = window.setTimeout(() => {
      api.getSearchSuggestions(query)
        .then((res) => {
          if (!ignore && res.success) setResults({ query, data: res.data });
        })
        .catch(() => {
          if (!ignore) setFailedQuery(query);
        });
    }, DEBOUNCE_MS);
    return () => {
      ignore = true;
      window.clearTimeout(timer);
    };
  }, [query, isTyping]);

  // Close when clicking anywhere else on the page.
  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [isOpen]);

  const searchHref = (value: string) => `/shop?${new URLSearchParams({ search: value }).toString()}`;

  // Every row the arrow keys can move through, in display order.
  const options = useMemo<Option[]>(() => {
    if (!isTyping) {
      return recent.map((item) => ({ key: `recent:${item}`, href: searchHref(item), search: item }));
    }
    if (!current) return [];
    return [
      ...current.categories.map((category) => ({ key: `category:${category.slug}`, href: `/shop?category=${encodeURIComponent(category.slug)}` })),
      ...current.brands.map((brand) => ({ key: `brand:${brand.slug}`, href: `/shop?brand=${encodeURIComponent(brand.slug)}` })),
      ...current.products.map((product) => ({ key: `product:${product.id}`, href: `/product/${product.slug}` })),
      { key: 'all', href: searchHref(query), search: query },
    ];
  }, [isTyping, recent, current, query]);

  const go = (option: Option | null) => {
    const target = option ?? (query ? { key: 'all', href: searchHref(query), search: query } : { key: 'shop', href: '/shop' });
    if (target.search) setRecent(saveRecent(target.search));
    else if (query) setRecent(saveRecent(query));
    setIsOpen(false);
    setActiveIndex(-1);
    // Closes the phone keyboard after choosing a suggestion.
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    router.push(target.href);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (options.length === 0) return;
      event.preventDefault();
      setIsOpen(true);
      const step = event.key === 'ArrowDown' ? 1 : -1;
      // -1 is the text box itself; moving past either end wraps around.
      setActiveIndex((index) => {
        const next = index + step;
        if (next > options.length - 1) return -1;
        if (next < -1) return options.length - 1;
        return next;
      });
    } else if (event.key === 'Escape') {
      setIsOpen(false);
      setActiveIndex(-1);
    }
  };

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    go(activeIndex >= 0 && activeIndex < options.length ? options[activeIndex] : null);
  };

  const optionProps = (key: string) => {
    const index = options.findIndex((option) => option.key === key);
    return {
      id: `${listId}-${index}`,
      role: 'option' as const,
      'aria-selected': index === activeIndex,
      onMouseEnter: () => setActiveIndex(index),
      onMouseDown: (event: React.MouseEvent) => event.preventDefault(),
      onClick: () => go(options[index]),
      className: `w-full text-left flex items-center gap-3 px-3 py-2 cursor-pointer transition ${
        index === activeIndex ? 'bg-purple-50' : 'hover:bg-gray-50'
      }`,
    };
  };

  const showPanel = isOpen && (isTyping || recent.length > 0);
  const hasResults = !!current && (current.products.length + current.categories.length + current.brands.length > 0);

  const isDesktop = variant === 'desktop';

  return (
    <form
      ref={containerRef}
      onSubmit={onSubmit}
      role="search"
      className={
        isDesktop
          ? 'flex-1 max-w-2xl relative hidden sm:flex items-center rounded-lg border border-gray-300 focus-within:border-[#36135d] focus-within:ring-1 focus-within:ring-[#36135d] bg-white transition p-0.5'
          : 'relative flex items-center rounded-lg border border-gray-300 p-1 bg-white'
      }
    >
      <input
        ref={inputRef}
        type="search"
        enterKeyHint="search"
        autoComplete="off"
        placeholder="Search for products, brands and more..."
        value={term}
        onChange={(event) => {
          setTerm(event.target.value);
          setIsOpen(true);
          setActiveIndex(-1);
        }}
        onFocus={() => {
          setRecent(readRecent());
          setIsOpen(true);
        }}
        onKeyDown={onKeyDown}
        role="combobox"
        aria-expanded={showPanel}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined}
        aria-label="Search products"
        className={
          isDesktop
            ? 'flex-1 px-4 py-2 text-xs sm:text-sm text-gray-800 placeholder:text-gray-400 focus:outline-hidden bg-transparent [&::-webkit-search-cancel-button]:hidden'
            : 'flex-1 px-3 py-1.5 text-xs text-gray-800 focus:outline-hidden [&::-webkit-search-cancel-button]:hidden'
        }
      />
      {term && (
        <button
          type="button"
          onClick={() => {
            setTerm('');
            setActiveIndex(-1);
            inputRef.current?.focus();
          }}
          className="p-1.5 text-gray-400 hover:text-gray-700 cursor-pointer"
          aria-label="Clear search"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
      <button
        type="submit"
        className={
          isDesktop
            ? 'bg-[#4a127a] hover:bg-[#36135d] text-white px-4 py-2.5 rounded-md transition flex items-center justify-center cursor-pointer shadow-xs'
            : 'bg-[#4a127a] text-white p-2 rounded-md'
        }
        aria-label="Search"
      >
        <Search className={isDesktop ? 'w-4 h-4' : 'w-3.5 h-3.5'} />
      </button>

      {showPanel && (
        <div
          id={listId}
          role="listbox"
          className="absolute left-0 right-0 top-full mt-1.5 z-50 bg-white rounded-xl border border-gray-200 shadow-[0_16px_40px_-12px_rgba(54,19,93,0.35)] overflow-hidden text-xs"
        >
          {!isTyping ? (
            <div className="py-2">
              <div className="flex items-center justify-between px-3 pb-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400">Recent searches</span>
                <button
                  type="button"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    try {
                      localStorage.removeItem(RECENT_KEY);
                    } catch {
                      // ignore
                    }
                    setRecent([]);
                  }}
                  className="text-[11px] font-semibold text-gray-500 hover:text-[#a7144c] cursor-pointer"
                >
                  Clear
                </button>
              </div>
              {recent.map((item) => (
                <div key={item} {...optionProps(`recent:${item}`)}>
                  <Clock className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                  <span className="flex-1 truncate text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          ) : isLoading ? (
            <div className="flex items-center gap-2 px-4 py-4 text-gray-500">
              <Spinner className="w-4 h-4" /> Searching...
            </div>
          ) : !hasResults ? (
            <div className="px-4 py-4 text-gray-600">
              {failedQuery === query ? (
                <>Suggestions aren&apos;t available right now. Press Enter to search.</>
              ) : (
                <>
                  No products match <strong className="text-gray-900">&ldquo;{query}&rdquo;</strong>. Try fewer or different words.
                </>
              )}
            </div>
          ) : (
            <div className="max-h-[70vh] overflow-y-auto">
              {current && (current.categories.length > 0 || current.brands.length > 0) && (
                <div className="py-1.5 border-b border-gray-100">
                  {current.categories.map((category) => (
                    <div key={category.slug} {...optionProps(`category:${category.slug}`)}>
                      <LayoutGrid className="w-3.5 h-3.5 text-[#a7144c] shrink-0" />
                      <span className="flex-1 truncate text-gray-700">
                        <Highlight text={category.name} query={query} />
                        <span className="text-gray-400"> · Category</span>
                      </span>
                    </div>
                  ))}
                  {current.brands.map((brand) => (
                    <div key={brand.slug} {...optionProps(`brand:${brand.slug}`)}>
                      <Tag className="w-3.5 h-3.5 text-[#a7144c] shrink-0" />
                      <span className="flex-1 truncate text-gray-700">
                        <Highlight text={brand.name} query={query} />
                        <span className="text-gray-400"> · Brand</span>
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {current && current.products.length > 0 && (
                <div className="py-1.5">
                  <div className="px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-gray-400">Products</div>
                  {current.products.map((product) => (
                    <div key={product.id} {...optionProps(`product:${product.id}`)}>
                      <div className="relative w-10 h-10 rounded-md overflow-hidden bg-gray-50 border border-gray-100 shrink-0">
                        <Image
                          src={getAssetUrl(product.image || 'https://placehold.co/80x80/f3f4f6/36135d?text=Item')}
                          alt=""
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="truncate text-gray-800">
                          <Highlight text={product.name} query={query} />
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-[#36135d]">{rupees(product.price)}</span>
                          {product.regular_price > product.price && (
                            <span className="text-[11px] text-gray-400 line-through">{rupees(product.regular_price)}</span>
                          )}
                          {!product.in_stock && (
                            <span className="text-[10px] font-bold uppercase text-red-600">Out of stock</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div {...optionProps('all')}>
                <Search className="w-3.5 h-3.5 text-[#36135d] shrink-0" />
                <span className="flex-1 font-semibold text-[#36135d]">
                  See all results for &ldquo;{query}&rdquo;
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </form>
  );
}
