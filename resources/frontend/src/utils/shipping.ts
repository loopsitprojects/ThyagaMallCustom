// Colombo 1–15 areas offered as quick picks for the delivery city at checkout.
// Delivery itself is free everywhere.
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
