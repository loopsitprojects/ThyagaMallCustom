const STORAGE_KEY = 'thyaga_last_order';

/** Remembers the order just placed, so its pages open in this browser (also after paying on WebXpay). */
export function rememberLastOrder(orderNumber: string, accessKey: string | null): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ order_number: orderNumber, access_key: accessKey }));
  } catch {
    // Storage unavailable: the link in the confirmation email still works
  }
}

/** The private key of an order placed in this browser, if it is the last one. */
export function lastOrderKey(orderNumber: string): string | undefined {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    return saved?.order_number === orderNumber ? saved.access_key || undefined : undefined;
  } catch {
    return undefined;
  }
}
