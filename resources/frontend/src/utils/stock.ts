import type { Product } from '@/types';

type StockFields = Pick<Product, 'stock_quantity' | 'min_order_quantity'>;

/** Fewest units a customer must buy of a product in one order (1 = no minimum). */
export function minimumQuantity(product: Pick<Product, 'min_order_quantity'>): number {
  return Math.max(1, Math.floor(Number(product.min_order_quantity) || 1));
}

/** Enough stock to buy at least the minimum quantity. Matches the server's is_in_stock. */
export function isPurchasable(product: StockFields): boolean {
  return Number(product.stock_quantity) >= minimumQuantity(product);
}
