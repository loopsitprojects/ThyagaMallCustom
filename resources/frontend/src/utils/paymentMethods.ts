/**
 * Whether shoppers are offered Cash / Bank Transfer (checkout option and footer logo).
 * Set to true to bring it back. Past orders paid this way are always shown normally.
 */
export const SHOW_BANK_TRANSFER: boolean = false;

/**
 * Whether shoppers are offered Cash on Delivery for home delivery at checkout and in the footer.
 * Pay at Store is always offered for store pickup.
 * Keep in step with THYAGA_CASH_ON_DELIVERY on the server, which refuses cash orders when off.
 */
export const SHOW_CASH_ON_DELIVERY: boolean = false;

/**
 * How an order's payment method is named in the admin: cash on a store pickup order is paid at the store.
 */
export function paymentMethodLabel(order: { payment_method: string; delivery_method?: string | null }): string {
  if (order.payment_method === 'cod' && order.delivery_method === 'pickup') {
    return 'Pay at Store';
  }

  return order.payment_method;
}
