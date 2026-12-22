'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { SearchCheck, Search, SearchX, Hash, AlertCircle, ExternalLink } from 'lucide-react';
import { api } from '@/services/api';
import type { SearchInsights } from '@/types';
import Spinner from '@/components/common/Spinner';

const PERIODS = [
  { days: 7, label: 'Last 7 days' },
  { days: 30, label: 'Last 30 days' },
  { days: 90, label: 'Last 90 days' },
  { days: 365, label: 'Last 12 months' },
];

const formatWhen = (value: string) =>
  new Date(value).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

const shopSearchHref = (term: string) => `/shop?${new URLSearchParams({ search: term }).toString()}`;

function TermLink({ term }: { term: string }) {
  return (
    <Link
      href={shopSearchHref(term)}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-gray-900 hover:text-[#36135d] hover:underline inline-flex items-center gap-1 break-all"
      title="See what shoppers get for this search"
    >
      {term}
      <ExternalLink className="w-3 h-3 text-gray-300 shrink-0" />
    </Link>
  );
}

export default function AdminSearchInsightsPage() {
  const [days, setDays] = useState(30);
  const [insights, setInsights] = useState<SearchInsights | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    api.getAdminSearchInsights(localStorage.getItem('thyaga_admin_token') || '', days)
      .then((res) => {
        if (!cancelled && res.success) {
          setInsights(res.data);
          setError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load search insights');
      });
    return () => {
      cancelled = true;
    };
  }, [days]);

  const loading = !insights || insights.days !== days;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-xs flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-purple-100 text-[#36135d] font-extrabold text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1 uppercase tracking-wider">
              <SearchCheck className="w-3 h-3" />
              <span>Shopper searches</span>
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-gray-900">Search Insights</h1>
          <p className="text-xs text-gray-500 max-w-2xl">
            What shoppers type in the search bar. Repeated searches by the same visitor within 30 minutes count once, and no names or
            contact details are kept. Searches that found nothing show what shoppers want but can&apos;t find.
          </p>
        </div>
        <label className="text-xs font-semibold text-gray-600 flex items-center gap-2 shrink-0">
          Period
          <select
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="px-3 py-2 text-xs border border-gray-300 rounded-lg bg-white focus:outline-hidden focus:border-[#36135d]"
          >
            {PERIODS.map((period) => (
              <option key={period.days} value={period.days}>{period.label}</option>
            ))}
          </select>
        </label>
      </div>

      {error && (
        <div className="p-3.5 rounded-xl border border-red-200 bg-red-50 text-xs font-semibold text-red-800 flex items-center gap-2.5">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {loading && !error ? (
        <div className="py-24 flex items-center justify-center text-gray-400 text-xs gap-2">
          <Spinner className="w-4 h-4" /> Loading search insights...
        </div>
      ) : insights && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: 'Searches', value: insights.summary.total_searches, icon: Search, tone: 'text-[#36135d] bg-purple-50' },
              { label: 'Different words searched', value: insights.summary.different_terms, icon: Hash, tone: 'text-blue-700 bg-blue-50' },
              { label: 'Searches that found nothing', value: insights.summary.searches_without_results, icon: SearchX, tone: 'text-red-700 bg-red-50' },
            ].map((card) => (
              <div key={card.label} className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-xs flex items-center gap-4">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${card.tone}`}>
                  <card.icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-2xl font-black text-gray-900">{card.value.toLocaleString()}</div>
                  <div className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">{card.label}</div>
                </div>
              </div>
            ))}
          </div>

          {insights.summary.total_searches === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-200/80 p-10 text-center text-xs text-gray-500">
              No searches in this period yet. Searches appear here as shoppers use the search bar.
            </div>
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <section className="bg-white rounded-2xl border border-gray-200/80 shadow-xs overflow-hidden">
                <h2 className="px-5 py-4 border-b border-gray-100 text-sm font-black text-gray-900 flex items-center gap-2">
                  <Search className="w-4 h-4 text-[#36135d]" /> Most searched
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead className="bg-gray-50 text-[10px] uppercase tracking-wider text-gray-500">
                      <tr>
                        <th className="text-left font-bold px-5 py-2.5">Search</th>
                        <th className="text-right font-bold px-3 py-2.5">Times</th>
                        <th className="text-right font-bold px-3 py-2.5">Products found</th>
                        <th className="text-right font-bold px-5 py-2.5">Last searched</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {insights.top_searches.map((row) => (
                        <tr key={row.term}>
                          <td className="px-5 py-2.5"><TermLink term={row.term} /></td>
                          <td className="px-3 py-2.5 text-right font-bold text-gray-900">{Number(row.searches).toLocaleString()}</td>
                          <td className={`px-3 py-2.5 text-right ${Number(row.most_results) === 0 ? 'text-red-600 font-bold' : 'text-gray-600'}`}>
                            {Number(row.fewest_results) === Number(row.most_results) ? row.most_results : `${row.fewest_results}–${row.most_results}`}
                          </td>
                          <td className="px-5 py-2.5 text-right text-gray-500 whitespace-nowrap">{formatWhen(row.last_searched_at)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="bg-white rounded-2xl border border-gray-200/80 shadow-xs overflow-hidden">
                <h2 className="px-5 py-4 border-b border-gray-100 text-sm font-black text-gray-900 flex items-center gap-2">
                  <SearchX className="w-4 h-4 text-red-600" /> Searches that found nothing
                </h2>
                {insights.no_result_searches.length === 0 ? (
                  <p className="px-5 py-8 text-center text-xs text-gray-500">Every search in this period found at least one product.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs">
                      <thead className="bg-gray-50 text-[10px] uppercase tracking-wider text-gray-500">
                        <tr>
                          <th className="text-left font-bold px-5 py-2.5">Search</th>
                          <th className="text-right font-bold px-3 py-2.5">Times</th>
                          <th className="text-right font-bold px-5 py-2.5">Last searched</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {insights.no_result_searches.map((row) => (
                          <tr key={row.term}>
                            <td className="px-5 py-2.5"><TermLink term={row.term} /></td>
                            <td className="px-3 py-2.5 text-right font-bold text-gray-900">{Number(row.searches).toLocaleString()}</td>
                            <td className="px-5 py-2.5 text-right text-gray-500 whitespace-nowrap">{formatWhen(row.last_searched_at)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>

              <section className="bg-white rounded-2xl border border-gray-200/80 shadow-xs overflow-hidden xl:col-span-2">
                <h2 className="px-5 py-4 border-b border-gray-100 text-sm font-black text-gray-900">Latest searches</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead className="bg-gray-50 text-[10px] uppercase tracking-wider text-gray-500">
                      <tr>
                        <th className="text-left font-bold px-5 py-2.5">Search</th>
                        <th className="text-right font-bold px-3 py-2.5">Products found</th>
                        <th className="text-right font-bold px-5 py-2.5">When</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {insights.recent_searches.map((row, index) => (
                        <tr key={`${row.term}-${row.created_at}-${index}`}>
                          <td className="px-5 py-2.5"><TermLink term={row.term} /></td>
                          <td className={`px-3 py-2.5 text-right ${row.results_count === 0 ? 'text-red-600 font-bold' : 'text-gray-600'}`}>
                            {row.results_count}
                          </td>
                          <td className="px-5 py-2.5 text-right text-gray-500 whitespace-nowrap">{formatWhen(row.created_at)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}
        </>
      )}
    </div>
  );
}
