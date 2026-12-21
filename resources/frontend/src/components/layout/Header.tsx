'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, Heart, User, ChevronDown, Package, LogOut } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useAuth } from '@/context/AuthContext';
import { getAssetUrl } from '@/utils/assets';
import { useChristmasEffects } from '@/hooks/useChristmasEffects';
import ChristmasHat from '@/components/common/ChristmasHat';
import SearchSuggest from '@/components/layout/SearchSuggest';

export default function Header() {
  const { cartCount, openDrawer } = useCart();
  const { wishlistCount } = useWishlist();
  const { user, isAuthenticated, logout } = useAuth();
  const { logo_hat: logoHat } = useChristmasEffects();

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-xs">
      <div className="max-w-site mx-auto px-4 lg:px-6 py-3 flex items-center justify-between gap-4 md:gap-8">
        {/* Official Thyaga Mall Logo */}
        <Link href="/" className="shrink-0 flex items-center group relative">
          {logoHat && (
            <ChristmasHat className="absolute pointer-events-none z-10 w-[30%] -left-[7%] -top-[30%] -rotate-[18deg] drop-shadow-sm transition-transform group-hover:scale-[1.02]" />
          )}
          <Image
            src={getAssetUrl('/logo.png')}
            alt="thyāga mall"
            width={170}
            height={86}
            className="h-10 sm:h-12 w-auto object-contain transition-transform group-hover:scale-[1.02]"
            priority
          />
        </Link>

        {/* Central Search Bar with quick search suggestions */}
        <SearchSuggest variant="desktop" />

        {/* Right Navigation Icons */}
        <div className="flex items-center gap-5 md:gap-7 shrink-0 text-gray-700">
          {/* Sign In / Account */}
          {isAuthenticated && user ? (
            <div className="relative group py-2">
              <Link
                href="/account"
                className="flex items-center gap-2 hover:text-[#36135d] transition"
              >
                <div className="w-8 h-8 rounded-full bg-purple-100 border border-purple-200 text-[#36135d] font-bold text-xs flex items-center justify-center shrink-0">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="hidden lg:flex flex-col text-left leading-tight">
                  <span className="text-[10px] text-gray-400">Hi, {user.name.split(' ')[0]}</span>
                  <span className="text-xs font-bold text-gray-800 group-hover:text-[#36135d] flex items-center gap-0.5">
                    My Account <ChevronDown className="w-3 h-3 text-gray-400" />
                  </span>
                </div>
              </Link>

              {/* Dropdown Menu on Hover */}
              <div className="absolute right-0 top-full -mt-1 w-52 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 hidden group-hover:block z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                <div className="px-4 py-2 border-b border-gray-100">
                  <p className="text-xs font-bold text-gray-900 truncate">{user.name}</p>
                  <p className="text-[10px] text-gray-400 truncate">{user.email}</p>
                </div>
                <Link
                  href="/account"
                  className="flex items-center gap-2.5 px-4 py-2 text-xs text-gray-700 hover:bg-purple-50 hover:text-[#36135d] transition font-medium"
                >
                  <User className="w-3.5 h-3.5 text-gray-400" />
                  <span>Account Dashboard</span>
                </Link>
                <Link
                  href="/account"
                  className="flex items-center gap-2.5 px-4 py-2 text-xs text-gray-700 hover:bg-purple-50 hover:text-[#36135d] transition font-medium"
                >
                  <Package className="w-3.5 h-3.5 text-gray-400" />
                  <span>My Orders</span>
                </Link>
                <button
                  onClick={() => logout()}
                  className="w-full flex items-center gap-2.5 px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 transition border-t border-gray-100 cursor-pointer text-left font-medium"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          ) : (
            <Link
              href="/login"
              className="flex items-center gap-2 hover:text-[#36135d] transition group"
            >
              <User className="w-5 h-5 text-gray-700 group-hover:text-[#36135d] transition" />
              <div className="hidden lg:flex flex-col text-left leading-tight">
                <span className="text-[10px] text-gray-400">Sign In</span>
                <span className="text-xs font-bold text-gray-800 group-hover:text-[#36135d]">Account</span>
              </div>
            </Link>
          )}

          {/* Wishlist */}
          <Link
            href="/wishlist"
            className="flex items-center gap-2 hover:text-[#36135d] transition group"
          >
            <div className="relative">
              <Heart className="w-5 h-5 text-gray-700 group-hover:text-[#e11d48] transition" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-[#e11d48] text-white font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                  {wishlistCount}
                </span>
              )}
            </div>
            <div className="hidden lg:flex flex-col text-left leading-tight">
              <span className="text-[10px] text-gray-400">Wishlist</span>
              <span className="text-xs font-bold text-gray-800">My Items</span>
            </div>
          </Link>

          {/* My Cart */}
          <button
            onClick={openDrawer}
            className="flex items-center gap-2 hover:text-[#36135d] transition group cursor-pointer"
            aria-label="Shopping Cart"
          >
            <div className="relative">
              <ShoppingBag className="w-5 h-5 text-gray-700 group-hover:text-[#36135d] transition" />
              <span className="absolute -top-1.5 -right-2 bg-[#e11d48] text-white font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                {cartCount}
              </span>
            </div>
            <div className="hidden lg:flex flex-col text-left leading-tight">
              <span className="text-[10px] text-gray-400">Shopping</span>
              <span className="text-xs font-bold text-gray-800 group-hover:text-[#36135d]">My Cart</span>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="sm:hidden px-4 pb-3">
        <SearchSuggest variant="mobile" />
      </div>
    </header>
  );
}
