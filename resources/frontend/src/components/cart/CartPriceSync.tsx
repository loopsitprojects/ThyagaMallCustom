'use client';

import { useEffect, useMemo } from 'react';
import { useCart, type FlashOffers } from '@/context/CartContext';
import { useFlashSale } from '@/context/FlashSaleContext';

/**
 * Keeps cart prices in line with the running flash sale, so a cart saved during a sale (or holding
 * more units than the sale has left) shows what checkout will actually charge.
 */
export default function CartPriceSync() {
  const { items, repriceItems } = useCart();
  const { flashSale, isActive, isLoading } = useFlashSale();

  const flashOffers = useMemo<FlashOffers>(() => {
    const offers: FlashOffers = {};
    if (!isActive || !flashSale?.items) {
      return offers;
    }
    for (const item of flashSale.items) {
      const remaining = item.stock_remaining ?? Math.max(0, item.quantity_limit - item.quantity_sold);
      offers[item.product_id] = { price: Number(item.flash_price), remaining };
    }
    return offers;
  }, [flashSale, isActive]);

  // Reprice when the sale or the cart's products and quantities change.
  const cartKey = items.map((item) => `${item.product.id}:${item.quantity}`).join(',');

  useEffect(() => {
    if (!isLoading) {
      repriceItems(flashOffers);
    }
  }, [cartKey, flashOffers, isLoading, repriceItems]);

  return null;
}
