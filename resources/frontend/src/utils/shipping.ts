// Delivery pricing (as in the FAQ) — shared by the cart, checkout, and Shipping Information page.
// Keep in sync with App\Services\ShippingCalculator on the backend.
export const FREE_SHIPPING_THRESHOLD = 2999;
/** Colombo region (Colombo 1–15). Free from FREE_SHIPPING_THRESHOLD. */
export const COLOMBO_SHIPPING_FEE = 400;
/** Everywhere else in Sri Lanka. */
export const OUTSTATION_SHIPPING_FEE = 500;

export type DeliveryMethod = 'delivery' | 'pickup';

export const COLOMBO_1_TO_15_ZONES = [
  { city: 'Colombo 01', area: 'Fort', postalCode: '00100' },
  { city: 'Colombo 02', area: 'Slave Island', postalCode: '00200' },
  { city: 'Colombo 03', area: 'Kollupitiya', postalCode: '00300' },
  { city: 'Colombo 04', area: 'Bambalapitiya', postalCode: '00400' },
  { city: 'Colombo 05', area: 'Havelock Town / Kirulapone', postalCode: '00500' },
  { city: 'Colombo 06', area: 'Wellawatte / Pamankada', postalCode: '00600' },
  { city: 'Colombo 07', area: 'Cinnamon Gardens', postalCode: '00700' },
  { city: 'Colombo 08', area: 'Borella', postalCode: '00800' },
  { city: 'Colombo 09', area: 'Dematagoda', postalCode: '00900' },
  { city: 'Colombo 10', area: 'Maradana', postalCode: '01000' },
  { city: 'Colombo 11', area: 'Pettah', postalCode: '01100' },
  { city: 'Colombo 12', area: 'Hulftsdorp', postalCode: '01200' },
  { city: 'Colombo 13', area: 'Kotahena', postalCode: '01300' },
  { city: 'Colombo 14', area: 'Grandpass', postalCode: '01400' },
  { city: 'Colombo 15', area: 'Modara / Mutwal', postalCode: '01500' },
] as const;

export function isColombo1To15(city?: string | null, postalCode?: string | null): boolean {
  const digits = (postalCode ?? '').replace(/\D/g, '');
  if (/^0(?:0[1-9]|1[0-5])\d{2}$/.test(digits)) {
    return true;
  }

  const normalizedCity = (city ?? '').trim();
  if (!normalizedCity) {
    return false;
  }

  return /\bcolombo[\s\-\/]*(?:0?[1-9]|1[0-5])\b/i.test(normalizedCity);
}

export function calculateShippingFee(params: {
  subtotal: number;
  deliveryMethod: DeliveryMethod;
  shippingCity?: string | null;
  shippingPostalCode?: string | null;
}): number {
  if (params.deliveryMethod === 'pickup' || params.subtotal <= 0) {
    return 0;
  }

  if (!isColombo1To15(params.shippingCity, params.shippingPostalCode)) {
    return OUTSTATION_SHIPPING_FEE;
  }

  return params.subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : COLOMBO_SHIPPING_FEE;
}
