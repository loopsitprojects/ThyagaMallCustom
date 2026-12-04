'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Lock,
  ShoppingBag,
  Headphones,
  Layers,
  CreditCard,
} from 'lucide-react';
import { getAssetUrl } from '@/utils/assets';
import { useFlashSale } from '@/context/FlashSaleContext';
import { useCategories, categoryHref } from '@/hooks/useCategories';

export default function Footer() {
  const { isActive } = useFlashSale();
  const { categories } = useCategories();
  const menuCategories = categories.filter((c) => c.show_in_menu);

  return (
    <footer className="hidden md:block relative overflow-hidden bg-gradient-to-br from-[#1b0736] via-[#2f0f5c] to-[#210844] text-purple-100 mt-10">
      {/* Top luminous accent line */}
      <div
        className="h-[2px] w-full bg-gradient-to-r from-[#36135d] via-[#d946ef]/70 to-[#36135d]"
        aria-hidden="true"
      />

      {/* Ambient glow orbs & full-bleed flowing waves */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-28 -left-24 w-[28rem] h-[28rem] rounded-full bg-[#7c3aed]/30 blur-3xl" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[34rem] h-64 rounded-full bg-[#6d28d9]/15 blur-3xl" />
        <div className="absolute -bottom-24 -right-16 w-[30rem] h-[30rem] rounded-full bg-[#be185d]/25 blur-3xl" />

        <svg
          className="absolute inset-0 w-full h-full opacity-35"
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="footerWaveTop" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9333ea" stopOpacity="0.22" />
              <stop offset="50%" stopColor="#c084fc" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#ec4899" stopOpacity="0.24" />
            </linearGradient>
            <linearGradient id="footerWaveBottom" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.32" />
              <stop offset="55%" stopColor="#a7144c" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#c026d3" stopOpacity="0.35" />
            </linearGradient>
          </defs>
          <path
            fill="url(#footerWaveTop)"
            d="M0,130 C240,20 560,25 880,95 C1140,152 1320,85 1440,35 L1440,0 L0,0 Z"
          />
          <path
            fill="url(#footerWaveBottom)"
            d="M0,360 C280,295 540,395 860,335 C1120,285 1300,320 1440,270 L1440,420 L0,420 Z"
          />
        </svg>
      </div>

      {/* Main 5-Column Layout */}
      <div className="relative z-10 max-w-site mx-auto px-4 lg:px-6 pt-10 pb-8 md:pt-12 md:pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_0.85fr_1.15fr] gap-8 lg:gap-0">
          {/* Col 1: Brand Info, Contact & Social Icons */}
          <div className="lg:pr-7 relative space-y-3.5">
            <div className="bg-white px-3.5 py-2 rounded-xl w-fit shadow-[0_8px_24px_rgba(0,0,0,0.28)]">
              <Image
                src={getAssetUrl('/logo.png')}
                alt="thyāga mall"
                width={140}
                height={71}
                className="h-9 w-auto object-contain"
              />
            </div>

            <p className="text-[15px] font-bold text-white tracking-wide pt-0.5">
              Shop More. Live Better.
            </p>

            <p className="text-xs text-purple-100/80 leading-relaxed max-w-sm">
              Sri Lanka&apos;s premium online shopping destination. Original products, great prices and a better shopping experience &mdash; only at mall.thyaga.lk.
            </p>

            <div className="pt-1 space-y-2 text-xs text-purple-100/90">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-purple-300 shrink-0 mt-0.5" />
                <span>2A, Suleiman Terrace, Colombo 05</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-purple-300 shrink-0" />
                <a href="tel:+94706850414" className="hover:text-white transition">
                  +94 70 685 0414
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-purple-300 shrink-0" />
                <a href="mailto:mall@thyaga.lk" className="hover:text-white transition">
                  mall@thyaga.lk
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-2 flex items-center gap-2.5">
              <a
                href="https://www.facebook.com/mall.thyaga"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#a7144c] border border-white/20 hover:border-transparent flex items-center justify-center text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>

              <a
                href="https://www.instagram.com/thyaga.lk/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#a7144c] border border-white/20 hover:border-transparent flex items-center justify-center text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              <a
                href="https://www.youtube.com/@thyaga"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#a7144c] border border-white/20 hover:border-transparent flex items-center justify-center text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/company/thyaga/posts/?feedView=all"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#a7144c] border border-white/20 hover:border-transparent flex items-center justify-center text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>

            <div className="hidden lg:block absolute right-0 top-1 bottom-1 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />
          </div>

          {/* Col 2: Shop */}
          <div className="lg:px-6 relative space-y-3.5">
            <h4 className="text-[13px] font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-white/10 border border-white/10 flex items-center justify-center text-purple-200 shrink-0">
                <ShoppingBag className="w-3.5 h-3.5" />
              </span>
              <span>Shop</span>
            </h4>
            <ul className="space-y-2 text-xs text-purple-100/80">
              <li>
                <Link href="/shop" className="inline-block hover:text-white hover:translate-x-0.5 transition-all">
                  All Categories
                </Link>
              </li>
              <li>
                <Link href="/shop?sort=popular" className="inline-block hover:text-white hover:translate-x-0.5 transition-all">
                  Trending Products
                </Link>
              </li>
              {isActive ? (
                <li>
                  <Link href="/flash-deals" className="inline-block hover:text-white hover:translate-x-0.5 transition-all">
                    Today&apos;s Deals
                  </Link>
                </li>
              ) : (
                <li>
                  <Link href="/shop?sort=popular" className="inline-block hover:text-white hover:translate-x-0.5 transition-all">
                    Popular Offers
                  </Link>
                </li>
              )}
              <li>
                <Link href="/shop?sort=newest" className="inline-block hover:text-white hover:translate-x-0.5 transition-all">
                  New Arrivals
                </Link>
              </li>
              {menuCategories.map((cat) => (
                <li key={cat.id}>
                  <Link href={categoryHref(cat)} className="inline-block hover:text-white hover:translate-x-0.5 transition-all">
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/shop?view=brands" className="inline-block hover:text-white hover:translate-x-0.5 transition-all">
                  Brand Store
                </Link>
              </li>
            </ul>
            <div className="hidden lg:block absolute right-0 top-1 bottom-1 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />
          </div>

          {/* Col 3: Customer Care */}
          <div className="lg:px-6 relative space-y-3.5">
            <h4 className="text-[13px] font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-white/10 border border-white/10 flex items-center justify-center text-purple-200 shrink-0">
                <Headphones className="w-3.5 h-3.5" />
              </span>
              <span>Customer Care</span>
            </h4>
            <ul className="space-y-2 text-xs text-purple-100/80">
              <li>
                <Link href="/track-order" className="inline-block hover:text-white hover:translate-x-0.5 transition-all">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link href="/returns" className="inline-block hover:text-white hover:translate-x-0.5 transition-all">
                  Returns &amp; Refunds
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="inline-block hover:text-white hover:translate-x-0.5 transition-all">
                  Shipping Information
                </Link>
              </li>
              <li>
                <Link href="/faq" className="inline-block hover:text-white hover:translate-x-0.5 transition-all">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="inline-block hover:text-white hover:translate-x-0.5 transition-all">
                  Contact Us
                </Link>
              </li>
            </ul>
            <div className="hidden lg:block absolute right-0 top-1 bottom-1 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />
          </div>

          {/* Col 4: About Us */}
          <div className="lg:px-6 relative space-y-3.5">
            <h4 className="text-[13px] font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-white/10 border border-white/10 flex items-center justify-center text-purple-200 shrink-0">
                <Layers className="w-3.5 h-3.5" />
              </span>
              <span>About Us</span>
            </h4>
            <ul className="space-y-2 text-xs text-purple-100/80">
              <li>
                <Link href="/about" className="inline-block hover:text-white hover:translate-x-0.5 transition-all">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/terms" className="inline-block hover:text-white hover:translate-x-0.5 transition-all">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="inline-block hover:text-white hover:translate-x-0.5 transition-all">
                  Privacy Policy
                </Link>
              </li>
            </ul>
            <div className="hidden lg:block absolute right-0 top-1 bottom-1 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />
          </div>

          {/* Col 5: Payment Methods */}
          <div className="lg:pl-6 space-y-3.5">
            <h4 className="text-[13px] font-bold text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-white/10 border border-white/10 flex items-center justify-center text-purple-200 shrink-0">
                <CreditCard className="w-3.5 h-3.5" />
              </span>
              <span>Payment Methods</span>
            </h4>

            <div className="grid grid-cols-2 gap-2 text-center max-w-[260px]">
              <div className="bg-white rounded-lg px-2 py-1.5 flex items-center justify-center h-9 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 group" title="Visa">
                <img src={getAssetUrl('/payments/visa.svg')} alt="Visa" className="max-h-5 max-w-full object-contain group-hover:scale-105 transition-transform" />
              </div>
              <div className="bg-white rounded-lg px-2 py-1.5 flex items-center justify-center h-9 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 group" title="Mastercard">
                <img src={getAssetUrl('/payments/mastercard.svg')} alt="Mastercard" className="max-h-6 max-w-full object-contain group-hover:scale-105 transition-transform" />
              </div>
              <div className="bg-white rounded-lg px-2 py-1.5 flex items-center justify-center h-9 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 group" title="American Express">
                <img src={getAssetUrl('/payments/amex.svg')} alt="AMEX" className="max-h-5 max-w-full object-contain group-hover:scale-105 transition-transform" />
              </div>
              <div className="bg-white rounded-lg px-2 py-1.5 flex items-center justify-center h-9 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 group" title="Koko Buy Now Pay Later">
                <img src={getAssetUrl('/payments/koko.png')} alt="Koko" className="max-h-5 max-w-full object-contain group-hover:scale-105 transition-transform" />
              </div>
              <div className="bg-white rounded-lg px-2 py-1.5 flex items-center justify-center h-9 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 group" title="FriMi Digital Banking">
                <img src={getAssetUrl('/payments/frimi.png')} alt="FriMi" className="max-h-5 max-w-full object-contain group-hover:scale-105 transition-transform" />
              </div>
              <div className="bg-white rounded-lg px-2 py-1.5 flex items-center justify-center h-9 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 group" title="Dialog Genie">
                <img src={getAssetUrl('/payments/genie.svg')} alt="Genie" className="max-h-5 max-w-full object-contain group-hover:scale-105 transition-transform" />
              </div>
              <div className="bg-white rounded-lg px-2 py-1.5 flex items-center justify-center h-9 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 group" title="Bank Transfer">
                <img src={getAssetUrl('/payments/bank-transfer.svg')} alt="Bank Transfer" className="max-h-6 max-w-full object-contain group-hover:scale-105 transition-transform" />
              </div>
              <div className="bg-white rounded-lg px-2 py-1.5 flex items-center justify-center h-9 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 group" title="Cash on Delivery (COD)">
                <img src={getAssetUrl('/payments/cod.svg')} alt="Cash on Delivery" className="max-h-6 max-w-full object-contain group-hover:scale-105 transition-transform" />
              </div>
            </div>

            <div className="bg-white/[0.06] border border-white/10 rounded-xl p-2.5 space-y-1.5 text-[11px] max-w-[260px]">
              <div className="flex items-center gap-2 text-emerald-300 font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% Secure Checkout</span>
              </div>
              <div className="flex items-center gap-2 text-purple-100/80">
                <Lock className="w-3.5 h-3.5 text-purple-300 shrink-0" />
                <span>256-bit SSL Encryption</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="relative z-10 border-t border-white/15 py-4 text-purple-100/80 text-xs">
        <div className="max-w-site mx-auto px-4 lg:px-6 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-center sm:text-left">
          <span>&copy; {new Date().getFullYear()} mall.thyaga.lk. All rights reserved.</span>
          <div className="flex items-center gap-3.5">
            <Link href="/privacy" className="hover:text-white transition">
              Privacy Policy
            </Link>
            <span className="text-white/30">&bull;</span>
            <Link href="/terms" className="hover:text-white transition">
              Terms of Service
            </Link>
            <span className="text-white/30">&bull;</span>
            <Link href="/faq" className="hover:text-white transition">
              FAQs
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
