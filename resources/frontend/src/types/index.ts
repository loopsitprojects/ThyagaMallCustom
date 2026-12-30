export interface Category {
  id: number;
  parent_id: number | null;
  name: string;
  slug: string;
  image: string | null;
  icon: string | null;
  description: string | null;
  subtitle?: string | null;
  color_from?: string | null;
  color_to?: string | null;
  sort_order: number;
  is_featured: boolean;
  show_in_menu?: boolean;
  is_active: boolean;
  products_count?: number;
  /** Products in this category plus all of its sub-categories */
  total_products_count?: number;
  children_count?: number;
  children?: Category[];
}

export type CategoryInput = Partial<Pick<Category,
  'name' | 'slug' | 'parent_id' | 'subtitle' | 'description' | 'icon' | 'color_from' | 'color_to' |
  'image' | 'sort_order' | 'is_active' | 'is_featured' | 'show_in_menu'>>;

export interface Brand {
  id: number;
  name: string;
  slug: string;
  logo?: string | null;
  website_url?: string | null;
  description?: string | null;
  is_featured: boolean;
  is_active: boolean;
  sort_order: number;
  products_count?: number;
  created_at?: string;
  updated_at?: string;
}

export type BrandInput = Partial<Pick<Brand,
  'name' | 'slug' | 'logo' | 'website_url' | 'description' | 'is_featured' | 'is_active' | 'sort_order'>>;

export interface ProductImage {
  id: number;
  product_id: number;
  image_url: string;
  is_primary: boolean;
  sort_order: number;
}

export interface Product {
  id: number;
  category_id: number | null;
  brand_id: number | null;
  name: string;
  slug: string;
  sku: string | null;
  short_description: string | null;
  description: string | null;
  regular_price: number | string;
  sale_price: number | string | null;
  /** Admin product endpoints only. */
  cost_price?: number | string | null;
  stock_quantity: number;
  /** Fewest units a customer must buy in one order; 1 means no minimum. */
  min_order_quantity?: number;
  low_stock_threshold: number;
  rating_avg: number | string;
  reviews_count: number;
  is_featured: boolean;
  is_active: boolean;
  primary_image?: string;
  discount_percentage?: number | null;
  merchant_id?: number | null;
  merchant?: Merchant;
  category?: Category;
  /** Extra categories the product also shows in, besides its main category. */
  extra_categories?: Category[];
  /** Sent when saving a product: replaces its extra categories. */
  extra_category_ids?: number[];
  brand?: Brand;
  images?: ProductImage[];
}

export interface Merchant {
  id: number;
  name: string;
  slug: string;
  code: string | null;
  business_type: string | null;
  contact_person: string | null;
  email: string | null;
  phone: string | null;
  city: string | null;
  address: string | null;
  commission_rate: number | string;
  logo_url: string | null;
  banner_url: string | null;
  website: string | null;
  description: string | null;
  status: 'active' | 'pending' | 'inactive';
  is_featured: boolean;
  products_count?: number;
  products?: Product[];
  created_at?: string;
  updated_at?: string;
}

export interface FlashSaleItem {
  id: number;
  flash_sale_id: number;
  product_id: number;
  flash_price: number | string;
  quantity_limit: number;
  quantity_sold: number;
  sort_order: number;
  discount_percentage?: number;
  stock_remaining?: number;
  percentage_sold?: number;
  product: Product;
}

export interface FlashSale {
  id: number;
  title: string;
  banner_url: string | null;
  start_time: string;
  end_time: string;
  is_active: boolean;
  is_currently_active?: boolean;
  items: FlashSaleItem[];
}

export interface Voucher {
  id: number;
  code: string;
  title: string;
  discount_amount: number | string;
  discount_type: 'fixed' | 'percentage';
  min_order_amount: number | string;
  max_discount: number | string | null;
  expires_at: string | null;
  usage_limit: number | null;
  times_used: number;
  is_active: boolean;
}

export interface ThyagaVoucherDetails {
  id: string;
  code: string;
  ownerName: string;
  ownerMobile: string;
  maskedPhone: string;
  amount: number;
  expiryDate: string | null;
  status: string;
}

export interface ThyagaRedemption {
  redemptionId: string;
  voucherId: string;
  voucherCode: string;
  amount: number;
  ownerName: string;
  maskedPhone?: string;
}

export interface OrderItem {
  id?: number;
  product_id: number;
  product_name: string;
  product_image?: string;
  unit_price: number;
  quantity: number;
  total_price: number;
  product?: Product;
}

export interface MerchantWaybillItem {
  id: number;
  product_id: number;
  product_name: string;
  sku: string;
  quantity: number;
  unit_price: number;
  total_price: number;
}

export interface MerchantWaybill {
  merchant: {
    id: number | null;
    name: string;
    code: string;
    phone: string;
    contact_person?: string;
    email?: string;
    address?: string;
    city?: string;
  };
  order_no: string;
  order_id: number;
  date: string;
  delivery_date: string;
  delivery_address: string;
  items: MerchantWaybillItem[];
  subtotal: number;
  delivery_charges: number;
  grand_total: number;
  store_address: string;
  dispatch_contact: string;
  pickup_label: string;
  delivery_label: string;
}

export interface DeliveryNoteItem {
  id: number;
  product_id: number;
  product_name: string;
  sku: string;
  merchant_name: string;
  quantity: number;
  unit_price: number;
  total_price: number;
}

export interface DeliveryNote {
  delivery_note_number: string;
  order_id: number;
  order_number: string;
  order_date: string;
  dispatch_date: string;
  order_status: string;
  delivery_method: 'delivery' | 'pickup';
  courier_name: string;
  tracking_number: string;
  recipient: {
    name: string;
    phone: string;
    email: string | null;
    address: string;
    city: string;
    postal_code: string | null;
    notes: string;
  };
  sender: {
    name: string;
    address: string;
    phone?: string;
    dispatch_contact: string;
  };
  items: DeliveryNoteItem[];
  total_quantity: number;
  totals: {
    subtotal: number;
    discount: number;
    voucher_code: string | null;
    shipping_fee: number;
    total: number;
    payment_method: string;
    payment_status: string;
    is_paid: boolean;
    amount_to_collect: number;
  };
}

/** Admin → Orders → Order numbers */
export interface OrderNumberSettings {
  enabled: boolean;
  prefix: string;
  /** Shorter numbers are padded with zeros */
  digits: number;
  next_number: number;
}

export interface OrderMerchantDispatch {
  id: number;
  order_id: number;
  merchant_id: number | null;
  merchant_name: string;
  recipient_email: string;
  sent_by_admin_id: number | null;
  sent_at: string;
  items_count: number;
  cost_total: number | string;
}

export interface ThyagaVoucherHoldSummary {
  id: number;
  redemption_id: string;
  voucher_code: string | null;
  amount: number | string;
  status: 'held' | 'used' | 'releasing' | 'released' | 'release_failed';
  released_at: string | null;
}

export interface Order {
  id: number;
  order_number: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  shipping_address: string;
  shipping_city: string;
  shipping_postal_code?: string;
  delivery_method?: 'delivery' | 'pickup';
  subtotal: number | string;
  discount: number | string;
  shipping_fee: number | string;
  total: number | string;
  voucher_code?: string | null;
  voucher_redemption_id?: string | null;
  voucher_owner_name?: string | null;
  voucher_hold?: ThyagaVoucherHoldSummary | null;
  payment_method: string;
  payment_status: 'pending' | 'paid' | 'failed' | 'refunded';
  order_status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  notes?: string | null;
  created_at: string;
  items?: OrderItem[];
  merchant_dispatches?: OrderMerchantDispatch[];
}

export interface CourierTrackingEvent {
  status: string;
  branch_name: string;
  /** ISO timestamp with Sri Lanka offset, e.g. "2026-11-14T12:40:28+05:30" */
  status_date: string | null;
}

export interface CourierTracking {
  tracking_number: string;
  courier: string;
  events: CourierTrackingEvent[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  unitPrice: number;
  isFlashDeal?: boolean;
}

export type AdminPermissionKey =
  | 'dashboard'
  | 'orders'
  | 'reports'
  | 'search-insights'
  | 'payments'
  | 'store-pickup'
  | 'products'
  | 'categories'
  | 'brands'
  | 'merchants'
  | 'flash-sales'
  | 'hero-slides'
  | 'home-sections'
  | 'onboarding-ad'
  | 'snow-effect'
  | 'maintenance'
  | 'reviews'
  | 'restock-alerts'
  | 'users'
  | 'subscribers'
  | 'admins'
  | 'email-settings'
  | 'activity-logs';

export interface AdminPermissionDefinition {
  key: AdminPermissionKey;
  label: string;
  group: string;
  description: string;
}

export interface RolePermissionsData {
  pages: AdminPermissionDefinition[];
  roles: Record<'super_admin' | 'manager' | 'editor', AdminPermissionKey[]>;
  defaults: Record<'super_admin' | 'manager' | 'editor', AdminPermissionKey[]>;
}

export interface AdminReportSummary {
  sales: {
    total_orders: number;
    completed_orders: number;
    cancelled_orders: number;
    gross_revenue: number;
    paid_revenue: number;
    voucher_discounts: number;
    shipping_fees: number;
    voucher_orders_count: number;
  };
  inventory: {
    total_products: number;
    active_products: number;
    total_units: number;
    low_stock_count: number;
    out_of_stock_count: number;
    inventory_value: number;
  };
  customers: {
    total_customers: number;
    active_customers: number;
  };
  merchant_settlements: Array<{
    merchant_id: number | null;
    merchant_code: string;
    merchant_name: string;
    contact_person: string;
    phone: string;
    orders_count: number;
    units_sold: number;
    gross_sales: number;
    commission_rate: number;
    commission_amount: number;
    net_payable: number;
  }>;
  top_products: Array<{
    product_id: number | null;
    sku: string;
    product_name: string;
    category: string;
    brand: string;
    merchant: string;
    current_stock: number;
    unit_price: number;
    units_sold: number;
    revenue: number;
  }>;
  analytics?: {
    kpis: {
      average_order_value: number;
      fulfillment_rate: number;
      cancellation_rate: number;
      total_units_sold: number;
      total_commission_earned: number;
      total_merchant_net_payable: number;
    };
    daily_trend: Array<{
      date: string;
      label: string;
      orders: number;
      revenue: number;
    }>;
    order_status_breakdown: Array<{
      status: string;
      label: string;
      count: number;
      revenue: number;
      share_pct: number;
    }>;
    payment_method_breakdown: Array<{
      method: string;
      label: string;
      count: number;
      revenue: number;
      share_pct: number;
    }>;
    delivery_method_breakdown: Array<{
      method: string;
      label: string;
      count: number;
      revenue: number;
      share_pct: number;
    }>;
    category_breakdown: Array<{
      category: string;
      units_sold: number;
      revenue: number;
      share_pct: number;
    }>;
  };
}

export interface MerchantPaymentScheduleOverview {
  enabled: boolean;
  schedule_label: string;
  timezone: string;
  cutoff_rule: string;
  next_dispatch_monday: string;
  next_dispatch_monday_label: string;
  accumulating_monday: string;
  accumulating_monday_label: string;
  accumulating_period_label: string;
  last_sent_monday: string | null;
  last_sent_at: string | null;
  last_sent_recipients: number;
  recipients: Array<{
    id: number;
    email: string;
    name: string | null;
  }>;
  preview_report: {
    report_monday: string;
    report_monday_label: string;
    period_start: string;
    period_end: string;
    period_label: string;
    cutoff_rule: string;
    summary: {
      merchants_count: number;
      total_orders: number;
      total_units: number;
      gross_sales: number;
      commission_amount: number;
      net_payable: number;
    };
    merchants: Array<{
      merchant_id: number | null;
      merchant_code: string;
      merchant_name: string;
      contact_person: string;
      phone: string;
      email: string;
      orders_count: number;
      order_numbers: string[];
      units_sold: number;
      gross_sales: number;
      commission_rate: number;
      commission_amount: number;
      net_payable: number;
    }>;
  };
}

export interface Admin {
  id: number;
  name: string;
  email: string;
  phone?: string | null;
  role: 'super_admin' | 'manager' | 'editor';
  permissions?: AdminPermissionKey[] | null;
  effective_permissions?: AdminPermissionKey[];
  has_custom_permissions?: boolean;
  status: 'active' | 'suspended' | 'inactive';
  avatar?: string | null;
  last_login_at?: string | null;
  created_at?: string;
}

export interface CustomerUser {
  id: number;
  name: string;
  email: string;
  phone?: string | null;
  role: 'customer';
  status: 'active' | 'suspended' | 'inactive';
  created_at: string;
  orders_count?: number;
  total_spent?: number;
}

export type ManagedUser = CustomerUser;

export interface ActivityLogItem {
  id: number;
  admin_id?: number | null;
  admin_name: string;
  action: string;
  entity_type?: string | null;
  entity_id?: string | null;
  description: string;
  ip_address?: string | null;
  user_agent?: string | null;
  created_at: string;
}

export interface CustomerAuthUser {
  id: number;
  name: string;
  email: string;
  phone?: string | null;
  /** Saved delivery address, used to fill in checkout. */
  address?: string | null;
  city?: string | null;
  postal_code?: string | null;
  /** Whether the mobile number and delivery address have been given. */
  profile_complete?: boolean;
  signed_in_with_google?: boolean;
  role: string;
  status: string;
  created_at?: string;
  orders_count?: number;
}

export interface CustomerProfileInput {
  name: string;
  phone: string;
  address: string;
  city: string;
  postal_code?: string | null;
}

export interface CustomerAuthResponse {
  success: boolean;
  message: string;
  token: string;
  user: CustomerAuthUser;
  redirect?: string;
}

export interface NewsletterSubscriber {
  id: number;
  email: string;
  status: 'subscribed' | 'unsubscribed';
  source?: string | null;
  ip_address?: string | null;
  subscribed_at?: string | null;
  unsubscribed_at?: string | null;
  created_at: string;
  updated_at: string;
}


export interface HeroSlide {
  id: number;
  title_line1: string;
  title_line2?: string | null;
  subtext?: string | null;
  show_badge: boolean;
  badge_top?: string | null;
  badge_value?: string | null;
  badge_bottom?: string | null;
  cta_text: string;
  cta_link: string;
  box_color: string;
  accent_color: string;
  gradient_from: string;
  gradient_via: string;
  gradient_to: string;
  sort_order: number;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export type HeroSlideInput = Omit<HeroSlide, 'id' | 'sort_order' | 'created_at' | 'updated_at'>;

/** '3d' = animated gift-box slides, 'images' = uploaded image carousel */
export type HeroMode = '3d' | 'images';

export interface HeroBannerImage {
  id: number;
  image_path: string;
  /** Site-relative URL, e.g. /uploads/hero/abc.jpg — wrap with getAssetUrl() */
  image_url: string;
  alt_text?: string | null;
  /** Headline shown over the image, e.g. "Electronics" */
  title?: string | null;
  /** Supporting text; line breaks are kept */
  subtitle?: string | null;
  /** Button label, e.g. "Shop Electronics" (shown only when `link` is set) */
  cta_text?: string | null;
  link?: string | null;
  sort_order: number;
  is_active: boolean;
}

/** An email waiting to hear when an out-of-stock product returns */
export interface RestockRequest {
  id: number;
  product_id: number;
  email: string;
  /** When the back-in-stock email was sent; null while still waiting */
  notified_at: string | null;
  created_at: string;
}

export interface ProductWithRestockRequests extends Product {
  restock_requests: RestockRequest[];
  /** Shoppers not emailed yet, whatever the status filter */
  waiting_count: number;
}

/** Homepage product sections whose products are picked in Admin → Homepage Sections */
export type HomeSection = 'trending' | 'best_sellers';

/** Storefront welcome pop-up configured in Admin → Onboarding Ad */
export interface OnboardingAd {
  enabled: boolean;
  /** 'split' = image + text side by side, 'image' = clickable image only */
  layout: 'split' | 'image';
  badge?: string | null;
  title?: string | null;
  body?: string | null;
  coupon_code?: string | null;
  cta_text?: string | null;
  cta_link?: string | null;
  dismiss_text?: string | null;
  accent_color: string;
  /** Site-relative URL — wrap with getAssetUrl() */
  image_url?: string | null;
  delay_seconds: number;
  /** once = until the ad changes, daily = at most once a day, session = once per browser tab session */
  frequency: 'once' | 'daily' | 'session';
  pages: 'all' | 'home';
  /** Increases on every admin save so a changed ad is shown again */
  version: number;
}

export type OnboardingAdInput = Omit<OnboardingAd, 'image_url' | 'version'>;

export interface HeroBannerConfig {
  mode: HeroMode;
  slides: HeroSlide[];
  images: HeroBannerImage[];
}

export interface ProductReview {
  id: number;
  product_id?: number;
  user_name: string;
  /** Only present in admin responses */
  user_email?: string;
  rating: number;
  title?: string | null;
  comment: string;
  is_approved?: boolean;
  is_verified_purchase: boolean;
  created_at: string;
  updated_at?: string;
  product?: { id: number; name: string; slug: string } | null;
}

export interface ReviewSummary {
  average: number;
  count: number;
  /** Number of approved reviews per star rating, keyed "5" … "1" */
  distribution: Record<string, number>;
}

export interface OrderEmailRecipient {
  id: number;
  email: string;
  name: string | null;
  is_active: boolean;
  created_at: string;
}

/** The store customers collect "Store pickup" orders from (Admin → Store Pickup). */
export interface SnowEffect {
  /** Falling snow over the storefront. */
  enabled: boolean;
  /** Santa hat on the header logo. */
  logo_hat: boolean;
  /** Santa and his reindeer sleigh flying across the top of the page now and then. */
  santa_sleigh: boolean;
}

/** Admin → Maintenance Mode: while enabled, shoppers only see the maintenance page. */
/** Admin → Search Insights: what shoppers type in the search bar. */
export interface SearchInsights {
  days: number;
  summary: {
    total_searches: number;
    different_terms: number;
    searches_without_results: number;
  };
  top_searches: Array<{ term: string; searches: number; last_searched_at: string; fewest_results: number; most_results: number }>;
  no_result_searches: Array<{ term: string; searches: number; last_searched_at: string }>;
  recent_searches: Array<{ term: string; results_count: number; created_at: string }>;
}

/** Whether checkout offers card payment (WebXpay), switched in Admin → Card Payments. */
export interface CardPayments {
  enabled: boolean;
}

export interface MaintenanceMode {
  enabled: boolean;
  /** Optional note shown on the maintenance page (falls back to a standard message). */
  message: string | null;
}

export interface StorePickup {
  enabled: boolean;
  /** Whether pickup orders may be paid in cash at the store. */
  pay_at_store: boolean;
  name: string;
  address: string;
  city: string;
  phone: string | null;
  opening_hours: string | null;
  instructions: string | null;
}

/** Header quick-search results: best matching products plus categories and brands to search within. */
export interface SearchSuggestions {
  products: {
    id: number;
    name: string;
    slug: string;
    price: number;
    regular_price: number;
    image: string | null;
    in_stock: boolean;
  }[];
  categories: { name: string; slug: string }[];
  brands: { name: string; slug: string }[];
}
