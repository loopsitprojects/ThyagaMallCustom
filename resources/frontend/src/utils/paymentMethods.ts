/**
 * Whether shoppers are offered Cash / Bank Transfer (checkout option and footer logo).
 * Set to true to bring it back. Past orders paid this way are always shown normally.
 */
export const SHOW_BANK_TRANSFER: boolean = false;

/**
 * Whether shoppers are offered Cash on Delivery (Pay at Store for pickup) at checkout and in the footer.
 * Keep in step with THYAGA_CASH_ON_DELIVERY on the server, which refuses cash orders when off.
 */
export const SHOW_CASH_ON_DELIVERY: boolean = false;
