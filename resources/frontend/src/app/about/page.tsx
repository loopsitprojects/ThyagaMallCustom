import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Gift, ShoppingBag, Ticket, Truck, HeartHandshake } from 'lucide-react';
import InfoPage, { InfoSection } from '@/components/common/InfoPage';
import { getAssetUrl } from '@/utils/assets';
import { COLOMBO_SHIPPING_FEE, FREE_SHIPPING_THRESHOLD, OUTSTATION_SHIPPING_FEE } from '@/utils/shipping';

export const metadata: Metadata = {
  title: 'Our Story | Thyaga Mall',
  description: 'Thyaga Mall is the online store where you can spend your Thyaga gift vouchers on products delivered across Sri Lanka.',
};

const HIGHLIGHTS = [
  { icon: ShoppingBag, title: 'Curated range', text: 'Lifestyle essentials, gifts, home, electronics, accessories and wellness products.' },
  { icon: Ticket, title: 'Spend your vouchers', text: 'Redeem Thyaga gift vouchers at checkout and pay any balance by card.' },
  { icon: Truck, title: 'Island-wide delivery', text: 'We deliver to every district in Sri Lanka.' },
];

export default function AboutPage() {
  return (
    <InfoPage
      title="Our Story"
      badge="About Thyaga Mall"
      badgeIcon={Gift}
      intro="Thyaga Mall is the online store from Thyaga, Sri Lanka's gift voucher brand — a place to turn your Thyaga vouchers into the things you love."
    >
      <div className="grid sm:grid-cols-3 gap-3">
        {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-xl border border-gray-200/80 bg-gray-50/60 p-4">
            <Icon className="w-5 h-5 text-[#a7144c]" />
            <p className="mt-2 font-bold text-gray-900 text-sm">{title}</p>
            <p className="mt-1 text-xs text-gray-600">{text}</p>
          </div>
        ))}
      </div>

      <section className="rounded-2xl bg-linear-to-br from-[#36135d] via-[#4a1660] to-[#a7144c] p-5 sm:p-8 text-white overflow-hidden">
        <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10">
          <video
            className="w-full max-w-[280px] aspect-[9/16] rounded-[28px] shadow-2xl ring-1 ring-white/20 bg-black object-cover shrink-0"
            src={getAssetUrl('/videos/thyaga-mall-reel.mp4')}
            poster={getAssetUrl('/videos/thyaga-mall-reel-poster.jpg')}
            autoPlay
            muted
            loop
            playsInline
            controls
            preload="metadata"
            aria-label="A 30-second tour of Thyaga Mall on a phone"
          />
          <div className="text-center sm:text-left">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-300">See it in action</p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-black leading-tight">Thyaga Mall in 30 seconds</h2>
            <p className="mt-3 text-sm text-purple-100 leading-relaxed">
              Browse more than 1,200 products, filter by category, brand and price, add to cart in one tap and check out with a Thyaga gift
              voucher or your card.
            </p>
            <Link
              href="/shop"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#36135d] hover:bg-amber-50 transition"
            >
              <ShoppingBag className="w-4 h-4" />
              Start shopping
            </Link>
          </div>
        </div>
      </section>

      <InfoSection title="Who we are">
        <p>
          Thyaga Mall brings together a carefully chosen selection of products from trusted merchants, so that everyone who receives a Thyaga
          gift voucher has a simple, reliable place to use it. You can also shop without a voucher and pay by card.
        </p>
      </InfoSection>

      <InfoSection title="How it works">
        <ol className="list-decimal pl-6 space-y-1.5">
          <li>Browse the store and add the products you like to your cart.</li>
          <li>At checkout, enter your Thyaga voucher to apply its value.</li>
          <li>Pay any remaining balance by credit/debit card.</li>
          <li>
            We deliver your order anywhere in Sri Lanka. Delivery is Rs. {COLOMBO_SHIPPING_FEE.toLocaleString('en-LK')} in Colombo 1–15 (free on
            orders of Rs. {FREE_SHIPPING_THRESHOLD.toLocaleString('en-LK')} or more) and Rs. {OUTSTATION_SHIPPING_FEE.toLocaleString('en-LK')} elsewhere.
          </li>
        </ol>
      </InfoSection>

      <InfoSection title="Our promise">
        <div className="flex gap-3 items-start">
          <HeartHandshake className="w-5 h-5 text-[#36135d] shrink-0 mt-0.5" />
          <p>
            Clear communication, helpful service and fast delivery on every order. Our range of products and categories keeps growing — and if
            you ever need a hand, our <Link href="/contact" className="text-[#36135d] font-semibold hover:underline">customer care team</Link> is
            here to help.
          </p>
        </div>
      </InfoSection>
    </InfoPage>
  );
}
