'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Zap,
  ZapOff,
  Clock,
  Flame,
  ShoppingBag,
  ShieldCheck,
  Truck,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';
import OutOfStockBadge from '@/components/product/OutOfStockBadge';
import { useCart } from '@/context/CartContext';
import { useFlashSale } from '@/context/FlashSaleContext';
import { getAssetUrl } from '@/utils/assets';
import BrandLoader from '@/components/common/BrandLoader';
import { isPurchasable } from '@/utils/stock';

export default function FlashDealsPage() {
  const { addToCart } = useCart();
  const { flashSale, isActive, isLoading } = useFlashSale();
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number; seconds: number } | null>(null);

  useEffect(() => {
    if (!flashSale?.end_time) return;

    const calculateTime = () => {
      const diff = new Date(flashSale.end_time).getTime() - Date.now();
      if (diff <= 0) {
        return { hours: 0, minutes: 0, seconds: 0 };
      }
      return {
        hours: Math.floor(diff / (1000 * 60 * 60)),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      };
    };

    setTimeLeft(calculateTime());
    const timer = setInterval(() => {
      setTimeLeft(calculateTime());
    }, 1000);

    return () => clearInterval(timer);
  }, [flashSale?.end_time]);

  const formatDigit = (num: number) => num.toString().padStart(2, '0');

  if (isLoading) {
    return (
      <div className="py-24 flex flex-col items-center justify-center text-gray-400">
        <BrandLoader className="mb-2" tone="deal" />
        <span className="text-xs font-semibold">Checking active flash sale promotions...</span>
      </div>
    );
  }

  // If flash sale is inactive, turned off in admin, or has no items:
  if (!isActive || !flashSale || !flashSale.items || flashSale.items.length === 0) {
    return (
      <div className="space-y-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-xs text-gray-500">
          <Link href="/" className="hover:text-[#36135d]">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="font-semibold text-gray-800">Flash Deals</span>
        </div>

        {/* Inactive State Banner / Card */}
        <div className="bg-white rounded-2xl border border-gray-200/90 p-8 sm:p-14 text-center shadow-xs max-w-2xl mx-auto my-8">
          <div className="w-16 h-16 rounded-2xl bg-gray-50 border border-gray-200/80 flex items-center justify-center mx-auto mb-5 text-gray-400">
            <ZapOff className="w-8 h-8" />
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-gray-900 mb-2 font-poppins">
            No Active Flash Sale Right Now
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto mb-6 leading-relaxed">
            Our limited-time flash deals are currently paused or being prepared. You can explore our full store catalog with thousands of genuine products and everyday low prices.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/shop"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#36135d] hover:bg-[#280c48] text-white px-6 py-2.5 rounded-xl text-xs font-bold transition shadow-xs"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Browse Store Catalog</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center border border-gray-200 hover:bg-gray-50 text-gray-700 px-6 py-2.5 rounded-xl text-xs font-bold transition"
            >
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Active Flash Sale View
  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-xs text-gray-500">
        <Link href="/" className="hover:text-[#36135d]">Home</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="font-semibold text-gray-800">Flash Deals Center</span>
      </div>

      {/* Hero Header with Animated Countdown */}
      <div className="bg-linear-to-r from-[#dc2626] via-[#b91c1c] to-[#991b1b] rounded-2xl p-4 sm:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-white/20 backdrop-blur-md px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-black uppercase tracking-wider text-amber-300 mb-2.5 sm:mb-3 border border-white/20">
            <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current shrink-0" />
            <span>24H LIMITED TIME PROMOTION</span>
          </div>

          <h1 className="text-xl sm:text-4xl font-black mb-1.5 sm:mb-2 tracking-tight leading-tight">
            {flashSale.title || '⚡ Mega Flash Sale Arena'}
          </h1>
          <p className="text-xs sm:text-sm text-red-100 leading-relaxed mb-4 sm:mb-6">
            Exclusive price drops on authentic Sri Lankan groceries, high-end electronics, home cookware, and beauty essentials. Limited stock available!
          </p>

          {/* Large Countdown Clock */}
          {timeLeft && (
            <div className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-start gap-2.5 sm:gap-3 bg-black/35 backdrop-blur-md px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl border border-white/15">
              <div className="flex items-center gap-2 shrink-0">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300 animate-spin-slow shrink-0" />
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-gray-200 whitespace-nowrap">
                  Deals Expire In:
                </span>
              </div>
              <div className="flex items-center gap-1 sm:gap-1.5 tabular-nums shrink-0">
                <span className="bg-white text-[#dc2626] font-black text-sm sm:text-base px-2 py-1 rounded-md min-w-[2rem] text-center">
                  {formatDigit(timeLeft.hours)}
                </span>
                <span className="font-bold text-white">:</span>
                <span className="bg-white text-[#dc2626] font-black text-sm sm:text-base px-2 py-1 rounded-md min-w-[2rem] text-center">
                  {formatDigit(timeLeft.minutes)}
                </span>
                <span className="font-bold text-white">:</span>
                <span className="bg-white text-[#dc2626] font-black text-sm sm:text-base px-2 py-1 rounded-md min-w-[2rem] text-center">
                  {formatDigit(timeLeft.seconds)}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Decorative Icons in Background */}
        <Zap className="absolute -bottom-6 -right-6 sm:-bottom-10 sm:-right-10 w-36 h-36 sm:w-64 sm:h-64 text-white/10 pointer-events-none" />
      </div>

      {/* Assurance Badges */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 bg-white p-3 sm:p-4 rounded-xl border border-gray-200/80 shadow-xs text-[11px] sm:text-xs leading-snug">
        <div className="flex items-center gap-2 text-gray-700">
          <span className="w-7 h-7 sm:w-auto sm:h-auto rounded-lg bg-emerald-50 sm:bg-transparent flex items-center justify-center shrink-0">
            <Truck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600" />
          </span>
          <span className="font-medium">Free Shipping Over Rs. 2,999 (Colombo 1–15)</span>
        </div>
        <div className="flex items-center gap-2 text-gray-700">
          <span className="w-7 h-7 sm:w-auto sm:h-auto rounded-lg bg-blue-50 sm:bg-transparent flex items-center justify-center shrink-0">
            <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600" />
          </span>
          <span className="font-medium">100% Genuine Products</span>
        </div>
        <div className="flex items-center gap-2 text-gray-700">
          <span className="w-7 h-7 sm:w-auto sm:h-auto rounded-lg bg-amber-50 sm:bg-transparent flex items-center justify-center shrink-0">
            <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500" />
          </span>
          <span className="font-medium">Instant Order Dispatch</span>
        </div>
        <div className="flex items-center gap-2 text-gray-700">
          <span className="w-7 h-7 sm:w-auto sm:h-auto rounded-lg bg-red-50 sm:bg-transparent flex items-center justify-center shrink-0">
            <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-500" />
          </span>
          <span className="font-medium">Up to 45% OFF Retail</span>
        </div>
      </div>

      {/* Flash Deals Catalog */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5 sm:gap-4">
        {flashSale.items.map((item) => {
          const product = item.product;
          if (!product) return null;

          const flashPrice = Number(item.flash_price);
          const regularPrice = Number(product.regular_price || flashPrice);
          const discountPercent =
            item.discount_percentage ||
            (regularPrice > flashPrice
              ? Math.round(((regularPrice - flashPrice) / regularPrice) * 100)
              : 0);
          const soldCount = item.quantity_sold ?? Math.floor(((item.percentage_sold ?? 60) * (item.quantity_limit ?? 50)) / 100);
          const limitCount = item.quantity_limit && item.quantity_limit > 0 ? item.quantity_limit : (soldCount + 20);
          const percentSold = item.percentage_sold ?? Math.min(100, Math.round((soldCount / limitCount) * 100));
          const isOutOfStock = !isPurchasable(product);

          return (
            <div
              key={item.id}
              className="bg-white rounded-xl border border-red-200/90 overflow-hidden shadow-xs hover:shadow-xl hover:border-red-400 transition-all duration-300 flex flex-col justify-between group"
            >
              <Link href={`/product/${product.slug}`} className="flex flex-col flex-1">
                <div className="relative w-full aspect-square bg-[#fffbfa] overflow-hidden">
                  <Image
                    src={getAssetUrl(product.primary_image || (product.images && product.images[0]?.image_url) || 'https://placehold.co/400x400/fff/dc2626?text=Flash+Deal')}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
                    className="object-contain p-2.5 sm:p-4 group-hover:scale-105 transition-transform duration-300"
                  />
                  {isOutOfStock ? (
                    <OutOfStockBadge className="top-2 left-2 text-[9px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 rounded" />
                  ) : discountPercent > 0 && (
                    <div className="absolute top-2 left-2 bg-[#dc2626] text-white font-black text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-md shadow-xs flex items-center gap-0.5 sm:gap-1">
                      <Flame className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current" />
                      <span>-{discountPercent}%</span>
                    </div>
                  )}
                </div>

                <div className="p-2.5 sm:p-3.5 flex flex-col flex-1 justify-between">
                  <div>
                    <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-red-600 block mb-0.5 sm:mb-1 truncate">
                      {product.category?.name || 'Flash Deal'}
                    </span>
                    <h3 className="text-xs font-semibold text-gray-800 line-clamp-2 leading-snug group-hover:text-[#36135d] transition mb-2 min-h-[2.05rem]">
                      {product.name}
                    </h3>
                  </div>

                  <div>
                    <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-baseline gap-0.5 sm:gap-x-2 mb-2">
                      <span className="text-sm sm:text-base font-black text-[#dc2626] whitespace-nowrap tabular-nums">
                        Rs. {flashPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                      {regularPrice > flashPrice && (
                        <span className="text-[11px] sm:text-xs text-gray-400 line-through whitespace-nowrap tabular-nums">
                          Rs. {regularPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      )}
                    </div>

                    {/* Stock Progress Bar */}
                    <div className="space-y-1 mb-2 sm:mb-3">
                      <div className="flex justify-between gap-1 text-[10px] font-bold text-gray-500 tabular-nums">
                        <span className="whitespace-nowrap">{soldCount} Sold</span>
                        <span className="whitespace-nowrap">{percentSold}% Claimed</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-1.5 sm:h-2 overflow-hidden">
                        <div
                          className="bg-linear-to-r from-orange-500 to-red-600 h-1.5 sm:h-2 rounded-full"
                          style={{ width: `${percentSold}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>

              {/* Add to Cart Button */}
              <div className="p-2.5 sm:p-3.5 pt-0">
                <button
                  type="button"
                  disabled={isOutOfStock}
                  onClick={() => addToCart(product, 1, flashPrice)}
                  className="w-full bg-[#dc2626] hover:bg-[#b91c1c] disabled:bg-gray-200 disabled:text-gray-500 disabled:cursor-not-allowed text-white font-bold text-xs py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 shadow-xs transition active:scale-95 cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                  <span>{isOutOfStock ? 'Out of Stock' : 'Claim Deal'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
