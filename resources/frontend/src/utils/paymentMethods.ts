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
