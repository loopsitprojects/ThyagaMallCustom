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
    <footer className="hidden md:block relative overflow-hidden bg-gradient-to-br from-[#210a3f] via-[#341164] to-[#1a0833] text-purple-100 mt-12 border-t border-purple-500/20">
      {/* Ambient purple/magenta wave backdrops */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#7c3aed]/25 blur-3xl" />
        <div className="absolute -bottom-32 right-0 w-[28rem] h-[28rem] rounded-full bg-[#a7144c]/25 blur-3xl" />
        <svg
          className="absolute inset-x-0 bottom-0 w-full h-36 text-[#6d28d9]/20"
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0,140 C260,60 520,190 860,120 C1140,65 1300,115 1440,85 L1440,200 L0,200 Z" />
        </svg>
        <svg
          className="absolute inset-x-0 top-0 w-full h-32 text-[#9333ea]/10"
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0,120 C200,20 460,30 780,75 C1080,115 1290,50 1440,15 L1440,0 L0,0 Z" />
        </svg>
      </div>

      {/* Main 5-Column Grid */}
      <div className="relative z-10 max-w-site mx-auto px-4 lg:px-6 pt-12 pb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-8 text-xs">
        {/* Col 1: Brand Info & Contact (span 4) */}
        <div className="lg:col-span-4 lg:pr-7 lg:border-r lg:border-white/15 space-y-3.5">
          <div className="bg-white px-4 py-2 rounded-xl w-fit shadow-md">
            <Image
              src={getAssetUrl('/logo.png')}
              alt="thyāga mall"
              width={140}
              height={71}
              className="h-9 w-auto object-contain"
            />
          </div>

          <p className="text-sm font-bold text-white tracking-wide">
            Shop More. Live Better.
          </p>

          <p className="text-[11.5px] text-purple-100/80 leading-relaxed max-w-xs">
            Sri Lanka&apos;s premium online shopping destination. Original products, great prices and a better shopping experience &mdash; only at mall.thyaga.lk.
          </p>

          <div className="pt-1 space-y-2 text-[11.5px] text-purple-100/90">
            <div className="flex items-center gap-2.5">
              <MapPin className="w-3.5 h-3.5 text-purple-300 shrink-0" />
              <span>2A, Suleiman Terrace, Colombo 05</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-3.5 h-3.5 text-purple-300 shrink-0" />
              <a href="tel:+94706850414" className="hover:text-white transition">
                +94 70 685 0414
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-3.5 h-3.5 text-purple-300 shrink-0" />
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
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/25 border border-white/15 flex items-center justify-center text-white transition hover:scale-105"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>

            <a
              href="https://www.instagram.com/thyaga.lk/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/25 border border-white/15 flex items-center justify-center text-white transition hover:scale-105"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>

            <a
              href="https://www.youtube.com/@thyaga"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/25 border border-white/15 flex items-center justify-center text-white transition hover:scale-105"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>

            <a
              href="https://www.linkedin.com/company/thyaga/posts/?feedView=all"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/25 border border-white/15 flex items-center justify-center text-white transition hover:scale-105"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Col 2: Shop (span 2) */}
        <div className="lg:col-span-2 lg:px-6 lg:border-r lg:border-white/15 space-y-3.5">
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-purple-300 shrink-0" />
            <span>Shop</span>
          </h4>
          <ul className="space-y-2 text-[11.5px] text-purple-100/80">
            <li>
              <Link href="/shop" className="hover:text-white transition">All Categories</Link>
            </li>
            <li>
              <Link href="/shop?sort=popular" className="hover:text-white transition">Trending Products</Link>
            </li>
            {isActive ? (
              <li>
                <Link href="/flash-deals" className="hover:text-white transition">Today&apos;s Deals</Link>
              </li>
            ) : (
              <li>
                <Link href="/shop?sort=popular" className="hover:text-white transition">Popular Offers</Link>
              </li>
            )}
            <li>
              <Link href="/shop?sort=newest" className="hover:text-white transition">New Arrivals</Link>
            </li>
            {menuCategories.map((cat) => (
              <li key={cat.id}>
                <Link href={categoryHref(cat)} className="hover:text-white transition">{cat.name}</Link>
              </li>
            ))}
            <li>
              <Link href="/shop?view=brands" className="hover:text-white transition">Brand Store</Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Customer Care (span 2) */}
        <div className="lg:col-span-2 lg:px-6 lg:border-r lg:border-white/15 space-y-3.5">
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <Headphones className="w-4 h-4 text-purple-300 shrink-0" />
            <span>Customer Care</span>
          </h4>
          <ul className="space-y-2 text-[11.5px] text-purple-100/80">
            <li>
              <Link href="/track-order" className="hover:text-white transition">Track Your Order</Link>
            </li>
            <li>
              <Link href="/returns" className="hover:text-white transition">Returns &amp; Refunds</Link>
            </li>
            <li>
              <Link href="/shipping" className="hover:text-white transition">Shipping Information</Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-white transition">FAQs</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition">Contact Us</Link>
            </li>
          </ul>
        </div>

        {/* Col 4: About Us (span 2) */}
        <div className="lg:col-span-2 lg:px-6 lg:border-r lg:border-white/15 space-y-3.5">
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-purple-300 shrink-0" />
            <span>About Us</span>
          </h4>
          <ul className="space-y-2 text-[11.5px] text-purple-100/80">
            <li>
              <Link href="/about" className="hover:text-white transition">Our Story</Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-white transition">Terms &amp; Conditions</Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-white transition">Privacy Policy</Link>
            </li>
          </ul>
        </div>

        {/* Col 5: Payment Methods (span 2) */}
        <div className="lg:col-span-2 lg:pl-6 space-y-3.5">
          <h4 className="text-sm font-bold text-white flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-purple-300 shrink-0" />
            <span>Payment Methods</span>
          </h4>

          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="bg-white rounded-md px-2 py-1 flex items-center justify-center h-8 shadow-sm hover:shadow transition group" title="Visa">
              <img src={getAssetUrl('/payments/visa.svg')} alt="Visa" className="max-h-5 max-w-full object-contain group-hover:scale-105 transition-transform" />
            </div>
            <div className="bg-white rounded-md px-2 py-1 flex items-center justify-center h-8 shadow-sm hover:shadow transition group" title="Mastercard">
              <img src={getAssetUrl('/payments/mastercard.svg')} alt="Mastercard" className="max-h-6 max-w-full object-contain group-hover:scale-105 transition-transform" />
            </div>
            <div className="bg-white rounded-md px-2 py-1 flex items-center justify-center h-8 shadow-sm hover:shadow transition group" title="American Express">
              <img src={getAssetUrl('/payments/amex.svg')} alt="AMEX" className="max-h-5 max-w-full object-contain group-hover:scale-105 transition-transform" />
            </div>
            <div className="bg-white rounded-md px-2 py-1 flex items-center justify-center h-8 shadow-sm hover:shadow transition group" title="Koko Buy Now Pay Later">
              <img src={getAssetUrl('/payments/koko.png')} alt="Koko" className="max-h-5 max-w-full object-contain group-hover:scale-105 transition-transform" />
            </div>
            <div className="bg-white rounded-md px-2 py-1 flex items-center justify-center h-8 shadow-sm hover:shadow transition group" title="FriMi Digital Banking">
              <img src={getAssetUrl('/payments/frimi.png')} alt="FriMi" className="max-h-5 max-w-full object-contain group-hover:scale-105 transition-transform" />
            </div>
            <div className="bg-white rounded-md px-2 py-1 flex items-center justify-center h-8 shadow-sm hover:shadow transition group" title="Dialog Genie">
              <img src={getAssetUrl('/payments/genie.svg')} alt="Genie" className="max-h-5 max-w-full object-contain group-hover:scale-105 transition-transform" />
            </div>
            <div className="bg-white rounded-md px-2 py-1 flex items-center justify-center h-8 shadow-sm hover:shadow transition group" title="Bank Transfer">
              <img src={getAssetUrl('/payments/bank-transfer.svg')} alt="Bank Transfer" className="max-h-6 max-w-full object-contain group-hover:scale-105 transition-transform" />
            </div>
            <div className="bg-white rounded-md px-2 py-1 flex items-center justify-center h-8 shadow-sm hover:shadow transition group" title="Cash on Delivery (COD)">
              <img src={getAssetUrl('/payments/cod.svg')} alt="Cash on Delivery" className="max-h-6 max-w-full object-contain group-hover:scale-105 transition-transform" />
            </div>
          </div>

          <div className="pt-3 space-y-1.5 border-t border-white/15 text-[11px]">
            <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>100% Secure Checkout</span>
            </div>
            <div className="flex items-center gap-1.5 text-purple-100/80">
              <Lock className="w-3.5 h-3.5 text-purple-300 shrink-0" />
              <span>256-bit SSL Encryption</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 border-t border-white/15 py-4 text-purple-100/75 text-[11px]">
        <div className="max-w-site mx-auto px-4 lg:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <span>&copy; {new Date().getFullYear()} mall.thyaga.lk. All rights reserved.</span>
          <div className="flex items-center gap-3.5 text-[11px]">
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
