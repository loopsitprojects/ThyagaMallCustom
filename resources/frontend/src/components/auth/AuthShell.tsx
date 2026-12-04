'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShieldCheck, Ticket, Truck, CheckCircle2 } from 'lucide-react';
import { getAssetUrl } from '@/utils/assets';

interface AuthShellProps {
  mode: 'login' | 'register' | 'forgot';
  redirectUrl?: string;
  headline: string;
  subtext: string;
  children: React.ReactNode;
}

const PERKS = [
  {
    icon: Ticket,
    title: 'Instant Thyāga Voucher Checkout',
    desc: 'Redeem physical or digital gift vouchers effortlessly at checkout.',
  },
  {
    icon: Truck,
    title: 'Live Order & Delivery Tracking',
    desc: 'Track islandwide dispatches and view receipts anytime.',
  },
  {
    icon: ShieldCheck,
    title: '100% Protected & Encrypted',
    desc: '256-bit SSL security for your personal details and orders.',
  },
];

/**
 * Shared responsive split-card shell for customer Sign In, Create Account, and Forgot Password pages.
 */
export default function AuthShell({
  mode,
  redirectUrl = '/account',
  headline,
  subtext,
  children,
}: AuthShellProps) {
  const querySuffix =
    redirectUrl && redirectUrl !== '/account'
      ? `?redirect=${encodeURIComponent(redirectUrl)}`
      : '';

  return (
    <div className="py-3 sm:py-10 px-1 sm:px-4">
      <div className="max-w-md md:max-w-4xl mx-auto bg-white rounded-2xl sm:rounded-3xl shadow-[0_18px_45px_-18px_rgba(54,19,93,0.28)] border border-gray-200/80 overflow-hidden grid grid-cols-1 md:grid-cols-12">
        {/* Mobile Brand Header Banner (< md) */}
        <div className="md:hidden relative overflow-hidden bg-gradient-to-br from-[#210a3f] via-[#341164] to-[#1a0833] px-5 pt-5 pb-4 text-white">
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-[#be185d]/30 blur-2xl" />
            <div className="absolute -bottom-12 -left-10 w-36 h-36 rounded-full bg-[#7c3aed]/30 blur-2xl" />
          </div>
          <div className="relative z-10 flex items-center justify-between gap-3">
            <Link href="/" className="inline-flex bg-white px-3 py-1.5 rounded-xl shadow-sm">
              <Image
                src={getAssetUrl('/logo.png')}
                alt="Thyaga Mall"
                width={116}
                height={59}
                className="h-7 w-auto object-contain"
                priority
              />
            </Link>
            <span className="text-[11px] font-semibold text-purple-100/85 text-right">
              Shop More. Live Better.
            </span>
          </div>
        </div>

        {/* Desktop & Tablet Brand Showcase Panel */}
        <div className="hidden md:flex md:col-span-5 relative overflow-hidden bg-gradient-to-br from-[#210a3f] via-[#341164] to-[#1a0833] text-purple-100 p-8 flex-col justify-between">
          {/* Ambient glow waves */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-[#7c3aed]/30 blur-3xl" />
            <div className="absolute -bottom-24 -right-16 w-72 h-72 rounded-full bg-[#be185d]/25 blur-3xl" />
            <svg
              className="absolute inset-x-0 bottom-0 w-full h-28 text-[#a7144c]/20"
              viewBox="0 0 600 140"
              preserveAspectRatio="none"
              fill="currentColor"
            >
              <path d="M0,90 C160,30 340,130 600,50 L600,140 L0,140 Z" />
            </svg>
          </div>

          <div className="relative z-10 space-y-6">
            <Link
              href="/"
              className="inline-flex bg-white px-3.5 py-2 rounded-xl shadow-md hover:scale-[1.02] transition-transform"
            >
              <Image
                src={getAssetUrl('/logo.png')}
                alt="Thyaga Mall"
                width={132}
                height={67}
                className="h-8 w-auto object-contain"
                priority
              />
            </Link>

            <div>
              <h2 className="text-xl lg:text-2xl font-black text-white leading-snug tracking-tight font-poppins">
                {headline}
              </h2>
              <p className="text-xs text-purple-100/80 mt-2 leading-relaxed">
                {subtext}
              </p>
            </div>

            <div className="space-y-4 pt-2">
              {PERKS.map((perk) => {
                const Icon = perk.icon;
                return (
                  <div key={perk.title} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-purple-200 shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">{perk.title}</div>
                      <div className="text-[11px] text-purple-100/75 leading-snug mt-0.5">
                        {perk.desc}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative z-10 pt-6 border-t border-white/15 text-[11px] text-purple-100/75 flex items-center justify-between gap-2">
            <span>Need help?</span>
            <Link href="/contact" className="font-bold text-white hover:underline">
              mall@thyaga.lk
            </Link>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="md:col-span-7 p-5 sm:p-8 lg:p-10 flex flex-col justify-between">
          <div>
            {/* Segmented Mode Switcher for Sign In & Create Account */}
            {mode !== 'forgot' && (
              <div className="grid grid-cols-2 p-1 rounded-xl bg-gray-100 border border-gray-200/70 mb-6">
                <Link
                  href={`/login${querySuffix}`}
                  className={`py-2 text-center rounded-lg text-xs font-bold transition ${
                    mode === 'login'
                      ? 'bg-white text-[#36135d] shadow-xs'
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  Sign In
                </Link>
                <Link
                  href={`/register${querySuffix}`}
                  className={`py-2 text-center rounded-lg text-xs font-bold transition ${
                    mode === 'register'
                      ? 'bg-white text-[#36135d] shadow-xs'
                      : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  Create Account
                </Link>
              </div>
            )}

            {children}
          </div>

          {/* Compact Trust Strip */}
          <div className="mt-6 pt-4 border-t border-gray-100 flex flex-wrap items-center justify-center md:justify-between gap-x-4 gap-y-1.5 text-[10.5px] sm:text-[11px] text-gray-400">
            <span className="inline-flex items-center gap-1 whitespace-nowrap">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>256-bit SSL Encrypted</span>
            </span>
            <span className="inline-flex items-center gap-1 whitespace-nowrap">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Verified Customer Portal</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
