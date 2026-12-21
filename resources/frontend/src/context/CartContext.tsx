'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { FREE_SHIPPING_THRESHOLD } from '@/utils/shipping';
import { CartItem, Product } from '@/types';
import { api } from '@/services/api';
import { isPurchasable, minimumQuantity } from '@/utils/stock';

interface AppliedVoucher {
  code: string;
  title: string;
  discount: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number, flashPrice?: number) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  subtotal: number;
  freeShippingThreshold: number;
  freeShippingRemaining: number;
  appliedVoucher: AppliedVoucher | null;
  voucherDiscount: number;
  total: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  applyVoucherCode: (code: string) => Promise<{ success: boolean; message: string }>;
  removeVoucher: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  repriceItems: (flashOffers: FlashOffers) => void;
  /** Re-reads live stock for the cart, e.g. after checkout reports something ran out. */
  refreshStock: () => Promise<void>;
  /** Some cart lines can't be bought as they stand (sold out, hidden, or more than is left). */
  hasUnavailableItems: boolean;
}

/** Why a cart line can't be ordered as it stands, or null when it can. */
export function cartLineProblem(item: CartItem): string | null {
  if (!isPurchasable(item.product)) {
    return 'Out of stock';
  }
  if (item.quantity > item.product.stock_quantity) {
    return `Only ${item.product.stock_quantity} left`;
  }
  if (item.quantity < minimumQuantity(item.product)) {
    return `Buy at least ${minimumQuantity(item.product)}`;
  }
  return null;
}

/** Running flash-sale offers by product id: the flash price and how many units are left at it. */
export type FlashOffers = Record<number, { price: number; remaining: number }>;

function normalPrice(product: Product): number {
  return product.sale_price ? Number(product.sale_price) : Number(product.regular_price);
}

/**
 * Matches the server: the flash price covers up to the units the sale has left, the rest are
 * charged at the normal price. The unit price shown is the average, so the line total is right.
 */
function priceFor(product: Product, quantity: number, flashOffers: FlashOffers): { unitPrice: number; isFlashDeal: boolean } {
  const regular = normalPrice(product);
  const offer = flashOffers[product.id];

  if (!offer || offer.remaining <= 0 || quantity <= 0) {
    return { unitPrice: regular, isFlashDeal: false };
  }

  const flashUnits = Math.min(quantity, offer.remaining);
  const lineTotal = offer.price * flashUnits + regular * (quantity - flashUnits);

  return { unitPrice: Math.round((lineTotal / quantity) * 100) / 100, isFlashDeal: true };
}

const CartContext = createContext<CartContextType | undefined>(undefined);


export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [appliedVoucher, setAppliedVoucher] = useState<AppliedVoucher | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('thyaga_mall_cart');
      if (stored) {
        setItems(JSON.parse(stored));
      }
      const storedVoucher = localStorage.getItem('thyaga_mall_voucher');
      if (storedVoucher) {
        setAppliedVoucher(JSON.parse(storedVoucher));
      }
    } catch {
      // ignore parsing error
    }
    setIsLoaded(true);
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem('thyaga_mall_cart', JSON.stringify(items));
    } catch {
      // ignore storage error
    }
  }, [items, isLoaded]);

  // Save voucher to localStorage
  useEffect(() => {
    if (!isLoaded) return;
    try {
      if (appliedVoucher) {
        localStorage.setItem('thyaga_mall_voucher', JSON.stringify(appliedVoucher));
      } else {
        localStorage.removeItem('thyaga_mall_voucher');
      }
    } catch {
      // ignore
    }
  }, [appliedVoucher, isLoaded]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const addToCart = (product: Product, quantity = 1, flashPrice?: number) => {
    const shortName = product.name.length > 30 ? `${product.name.slice(0, 30)}...` : product.name;
    if (!isPurchasable(product)) {
      showToast(`Sorry, "${shortName}" is out of stock.`);
      return;
    }

    const existing = items.find((item) => item.product.id === product.id);
    const alreadyInCart = existing?.quantity ?? 0;
    // At least the product's minimum, and never more than the stock left.
    const wanted = Math.max(alreadyInCart + quantity, minimumQuantity(product));
    const newQuantity = Math.min(wanted, product.stock_quantity);

    if (newQuantity <= alreadyInCart) {
      showToast(`Only ${product.stock_quantity} of "${shortName}" in stock, and they're all in your cart.`);
      setIsDrawerOpen(true);
      return;
    }

    const unitPrice = flashPrice !== undefined ? flashPrice : normalPrice(product);
    setItems((prev) =>
      existing
        ? prev.map((item) => (item.product.id === product.id ? { ...item, product, quantity: newQuantity, unitPrice } : item))
        : [...prev, { product, quantity: newQuantity, unitPrice, isFlashDeal: flashPrice !== undefined }]
    );

    if (newQuantity < wanted) {
      showToast(`Only ${product.stock_quantity} of "${shortName}" in stock: your cart has all of them.`);
    } else if (newQuantity - alreadyInCart > quantity) {
      showToast(`"${shortName}" is sold in quantities of at least ${minimumQuantity(product)}, so ${newQuantity} were added.`);
    } else {
      showToast(`Added "${shortName}" to your cart!`);
    }
    setIsDrawerOpen(true);
  };

  // Stable identity: CartPriceSync calls it from an effect whenever the flash sale or cart changes.
  const repriceItems = useCallback((flashOffers: FlashOffers) => {
    setItems((prev) => {
      let changed = false;
      const next = prev.map((item) => {
        const { unitPrice, isFlashDeal } = priceFor(item.product, item.quantity, flashOffers);
        if (unitPrice === item.unitPrice && Boolean(item.isFlashDeal) === isFlashDeal) {
          return item;
        }
        changed = true;
        return { ...item, unitPrice, isFlashDeal };
      });
      return changed ? next : prev;
    });
  }, []);

  const removeFromCart = (productId: number) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    // Kept between the product's minimum and the stock left (when there is enough stock at all).
    setItems((prev) =>
      prev.map((item) => {
        if (item.product.id !== productId) return item;
        const lowest = minimumQuantity(item.product);
        const highest = Math.max(lowest, item.product.stock_quantity);
        return { ...item, quantity: Math.min(Math.max(quantity, lowest), highest) };
      })
    );
  };

  // Cart lines carry a copy of each product from when it was added, so check live stock.
  const refreshStock = useCallback(async () => {
    const ids = items.map((item) => item.product.id);
    if (ids.length === 0) return;
    try {
      const res = await api.getCartStock(ids);
      if (!res.success) return;
      const live = new Map(res.data.map((row) => [row.id, row]));
      setItems((prev) => {
        let changed = false;
        const next = prev.map((item) => {
          const row = live.get(item.product.id);
          if (!row) return item;
          const stock = row.available ? row.stock_quantity : 0;
          if (stock === item.product.stock_quantity && row.min_order_quantity === minimumQuantity(item.product)) {
            return item;
          }
          changed = true;
          return { ...item, product: { ...item.product, stock_quantity: stock, min_order_quantity: row.min_order_quantity } };
        });
        return changed ? next : prev;
      });
    } catch {
      // Offline or server busy: checkout still re-checks stock when the order is placed.
    }
  }, [items]);

  const cartProductIds = items.map((item) => item.product.id).join(',');
  useEffect(() => {
    if (isLoaded && cartProductIds) {
      void refreshStock();
    }
    // Only when the set of products changes, not on every quantity change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoaded, cartProductIds]);

  const hasUnavailableItems = items.some((item) => cartLineProblem(item) !== null);

  // Stable identity: the order-success page clears the cart from an effect that depends on it.
  const clearCart = useCallback(() => {
    setItems([]);
    setAppliedVoucher(null);
    localStorage.removeItem('thyaga_mall_cart');
    localStorage.removeItem('thyaga_mall_voucher');
  }, []);

  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);

  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const voucherDiscount = appliedVoucher ? appliedVoucher.discount : 0;
  // Delivery depends on the address, so it is added at checkout.
  const total = Math.max(0, subtotal - voucherDiscount);

  const applyVoucherCode = async (code: string): Promise<{ success: boolean; message: string }> => {
    try {
      const res = await api.applyVoucher(code, subtotal);
      if (res.success && res.data) {
        setAppliedVoucher({
          code: res.data.code,
          title: res.data.title,
          discount: res.data.discount,
        });
        showToast(res.message);
        return { success: true, message: res.message };
      }
      return { success: false, message: 'Invalid voucher' };
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Could not apply voucher';
      return { success: false, message: msg };
    }
  };

  const removeVoucher = () => {
    setAppliedVoucher(null);
    showToast('Thyaga voucher removed');
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        subtotal,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        freeShippingRemaining,
        appliedVoucher,
        voucherDiscount,
        total,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        applyVoucherCode,
        removeVoucher,
        toastMessage,
        showToast,
        repriceItems,
        refreshStock,
        hasUnavailableItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
