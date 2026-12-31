import {
  Brand,
  BrandInput,
  Category,
  Product,
  FlashSale,
  FlashSaleItem,
  Order,
  OrderMerchantDispatch,
  Admin,
  ManagedUser,
  Merchant,
  NewsletterSubscriber,
  ActivityLogItem,
  CustomerAuthUser,
  CustomerAuthResponse,
  ThyagaVoucherDetails,
  ThyagaRedemption,
  HeroSlide,
  HeroSlideInput,
  HeroMode,
  HeroBannerImage,
  HeroBannerConfig,
  HomeSection,
  ProductWithRestockRequests,
  OnboardingAd,
  OnboardingAdInput,
  StorePickup,
  CardPayments,
  SearchInsights,
  CustomerProfileInput,
  SnowEffect,
  MaintenanceMode,
  CategoryInput,
  ProductReview,
  ReviewSummary,
  OrderEmailRecipient,
  OrderNumberSettings,
  MerchantWaybill,
  DeliveryNote,
  CourierTracking,
  AdminPermissionKey,
  RolePermissionsData,
  AdminReportSummary,
  MerchantPaymentScheduleOverview,
  SearchSuggestions,
} from '@/types';
import { getRecaptchaToken } from '@/utils/recaptcha';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8001/api';

/** Fired on window when the server says the store is closed for maintenance (see useMaintenanceMode). */
export const MAINTENANCE_EVENT = 'thyaga:maintenance';

/** A failed API call, keeping the server's machine-readable error_code (e.g. "VOUCHER_NOT_FOUND"). */
export class ApiError extends Error {
  constructor(message: string, public code: string | null = null, public status: number = 0) {
    super(message);
    this.name = 'ApiError';
  }
}

type FetcherOptions = RequestInit & {
  /** Sends a reCAPTCHA v3 token for this action; the server route checks it with recaptcha:{action}. */
  recaptchaAction?: string;
};

async function fetcher<T>(endpoint: string, options: FetcherOptions = {}): Promise<T> {
  const { recaptchaAction, ...requestOptions } = options;
  const url = `${API_BASE}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    ...(requestOptions.headers as Record<string, string> || {}),
  };

  if (recaptchaAction) {
    const token = await getRecaptchaToken(recaptchaAction);
    if (token) {
      headers['X-Recaptcha-Token'] = token;
    }
  }

  const res = await fetch(url, {
    ...requestOptions,
    headers,
    cache: 'no-store', // dynamic for ecommerce freshness
  });

  const json = await res.json();
  if (res.status === 503 && json.error_code === 'MAINTENANCE_MODE' && typeof window !== 'undefined') {
    window.dispatchEvent(new Event(MAINTENANCE_EVENT));
  }
  if (!res.ok || json.success === false) {
    throw new ApiError(json.message || `Request failed with status ${res.status}`, json.error_code ?? null, res.status);
  }

  return json;
}

// Public API
/** Sends one photo to an admin upload endpoint; the reply carries the saved path as data.image_url. */
async function uploadAdminImage(path: string, token: string, file: File): Promise<{ success: boolean; message: string; data: { image_url: string } }> {
  const formData = new FormData();
  formData.append('image', file);

  const res = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    },
    body: formData,
  });
  const json = await res.json();
  if (!res.ok || json.success === false) {
    const firstError = json.errors ? (Object.values(json.errors)[0] as string[])?.[0] : undefined;
    throw new Error(firstError || json.message || 'Image upload failed');
  }
  return json;
}

/** The list filters a bulk product action applies to when every matching product is selected. */
type AdminProductBulkFilters = {
  search?: string;
  category_id?: number;
  merchant_id?: number;
  brand_id?: number;
  stock_status?: string;
  missing_cost?: boolean;
  hidden_only?: boolean;
};

export const api = {
  // Customer Authentication APIs
  async customerRegister(data: {
    first_name: string;
    last_name: string;
    name?: string;
    email: string;
    phone: string;
    password: string;
    password_confirmation: string;
  }): Promise<CustomerAuthResponse> {
    return fetcher('/auth/register', {
      method: 'POST',
      recaptchaAction: 'register',
      body: JSON.stringify(data),
    });
  },

  async customerLogin(data: {
    email: string;
    password: string;
  }): Promise<CustomerAuthResponse> {
    return fetcher('/auth/login', {
      method: 'POST',
      recaptchaAction: 'login',
      body: JSON.stringify(data),
    });
  },

  async getGoogleAuthUrl(redirect = '/account'): Promise<{
    success: boolean;
    url?: string;
    message?: string;
  }> {
    const query = new URLSearchParams({ redirect }).toString();
    return fetcher(`/auth/google/url?${query}`);
  },

  async exchangeGoogleAuthCode(code: string): Promise<CustomerAuthResponse> {
    return fetcher('/auth/google/exchange', {
      method: 'POST',
      body: JSON.stringify({ code }),
    });
  },

  async customerForgotPassword(email: string): Promise<{ success: boolean; message: string }> {
    return fetcher('/auth/forgot-password', {
      method: 'POST',
      recaptchaAction: 'forgot_password',
      body: JSON.stringify({ email }),
    });
  },

  async customerResetPassword(data: {
    email: string;
    token: string;
    password: string;
    password_confirmation: string;
  }): Promise<{ success: boolean; message: string }> {
    return fetcher('/auth/reset-password', {
      method: 'POST',
      recaptchaAction: 'reset_password',
      body: JSON.stringify(data),
    });
  },

  async customerUpdateProfile(token: string, data: CustomerProfileInput): Promise<{ success: boolean; message: string; user: CustomerAuthUser }> {
    return fetcher('/user/profile', {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },

  async customerGetMe(token: string): Promise<{ success: boolean; user: CustomerAuthUser }> {
    return fetcher('/user/me', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async customerGetOrders(token: string): Promise<{
    success: boolean;
    data: Order[];
    pagination: {
      current_page: number;
      last_page: number;
      per_page: number;
      total: number;
    };
  }> {
    return fetcher('/user/orders', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async customerLogout(token: string): Promise<{ success: boolean; message: string }> {
    return fetcher('/user/logout', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
  },
  // Brands
  async getBrands(params?: { featured?: boolean; category?: string; hasProducts?: boolean }): Promise<{ success: boolean; data: Brand[] }> {
    const query = new URLSearchParams();
    if (params?.featured) query.set('featured', '1');
    if (params?.hasProducts) query.set('has_products', '1');
    if (params?.category) query.set('category', params.category);
    const qs = query.toString();
    return fetcher(`/brands${qs ? `?${qs}` : ''}`);
  },

  async getBrand(slug: string): Promise<{ success: boolean; data: { brand: Brand; products: { data: Product[] } } }> {
    return fetcher(`/brands/${slug}`);
  },

  // Categories
  async getCategories(): Promise<{ success: boolean; data: Category[] }> {
    return fetcher('/categories');
  },

  async getCategory(slug: string): Promise<{ success: boolean; data: Category }> {
    return fetcher(`/categories/${slug}`);
  },

  // Product reviews (customers write one per product; published after admin approval)
  async getProductReviews(slug: string, page: number = 1): Promise<{
    success: boolean;
    data: ProductReview[];
    summary: ReviewSummary;
    pagination: { current_page: number; last_page: number; total: number };
  }> {
    return fetcher(`/products/${encodeURIComponent(slug)}/reviews?page=${page}`);
  },

  async getMyReview(token: string, slug: string): Promise<{ success: boolean; data: ProductReview | null }> {
    return fetcher(`/products/${encodeURIComponent(slug)}/reviews/mine`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async submitReview(token: string, slug: string, data: { rating: number; title?: string; comment: string }): Promise<{ success: boolean; message: string; data: ProductReview }> {
    return fetcher(`/products/${encodeURIComponent(slug)}/reviews`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },

  async deleteMyReview(token: string, slug: string): Promise<{ success: boolean; message: string }> {
    return fetcher(`/products/${encodeURIComponent(slug)}/reviews/mine`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  // Admin review moderation
  async getAdminReviews(token: string, params: { status?: 'pending' | 'approved' | 'all'; search?: string; page?: number } = {}): Promise<{
    success: boolean;
    data: ProductReview[];
    counts: { pending: number; approved: number; all: number };
    pagination: { current_page: number; last_page: number; total: number };
  }> {
    const qs = new URLSearchParams();
    if (params.status) qs.set('status', params.status);
    if (params.search) qs.set('search', params.search);
    if (params.page) qs.set('page', String(params.page));
    return fetcher(`/admin/reviews?${qs.toString()}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async setAdminReviewStatus(token: string, id: number, isApproved: boolean): Promise<{ success: boolean; message: string; data: ProductReview }> {
    return fetcher(`/admin/reviews/${id}/status`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ is_approved: isApproved }),
    });
  },

  async deleteAdminReview(token: string, id: number): Promise<{ success: boolean; message: string }> {
    return fetcher(`/admin/reviews/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  // Admin email settings: new-order notification recipients (super admins only)
  async getEmailSettings(token: string): Promise<{ success: boolean; data: OrderEmailRecipient[] }> {
    return fetcher('/admin/email-settings', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async addOrderEmailRecipient(token: string, data: { email: string; name?: string }): Promise<{ success: boolean; message: string; data: OrderEmailRecipient }> {
    return fetcher('/admin/email-settings/recipients', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },

  async setOrderEmailRecipientActive(token: string, id: number, isActive: boolean): Promise<{ success: boolean; message: string; data: OrderEmailRecipient }> {
    return fetcher(`/admin/email-settings/recipients/${id}`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ is_active: isActive }),
    });
  },

  async deleteOrderEmailRecipient(token: string, id: number): Promise<{ success: boolean; message: string }> {
    return fetcher(`/admin/email-settings/recipients/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  // Admin category management (flat list incl. inactive; the UI builds the tree)
  async getAdminCategories(token: string): Promise<{ success: boolean; data: Category[]; icons: string[] }> {
    return fetcher('/admin/categories', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async createAdminCategory(token: string, data: CategoryInput): Promise<{ success: boolean; message: string; data: Category }> {
    return fetcher('/admin/categories', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },

  async updateAdminCategory(token: string, id: number, data: CategoryInput): Promise<{ success: boolean; message: string; data: Category }> {
    return fetcher(`/admin/categories/${id}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },

  async deleteAdminCategory(token: string, id: number): Promise<{ success: boolean; message: string }> {
    return fetcher(`/admin/categories/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async reorderAdminCategories(token: string, ids: number[]): Promise<{ success: boolean; message: string }> {
    return fetcher('/admin/categories/reorder', {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ ids }),
    });
  },

  // Admin Brands Management
  async getAdminBrands(token: string, params?: { search?: string; status?: string; featured?: boolean }): Promise<{
    success: boolean;
    data: Brand[];
    stats: { total: number; featured: number; active: number; inactive: number };
  }> {
    const query = new URLSearchParams();
    if (params?.search) query.set('search', params.search);
    if (params?.status) query.set('status', params.status);
    if (params?.featured !== undefined) query.set('featured', params.featured ? '1' : '0');
    const qs = query.toString() ? `?${query.toString()}` : '';

    return fetcher(`/admin/brands${qs}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async createAdminBrand(token: string, data: BrandInput): Promise<{ success: boolean; message: string; data: Brand }> {
    return fetcher('/admin/brands', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },

  async updateAdminBrand(token: string, id: number, data: BrandInput): Promise<{ success: boolean; message: string; data: Brand }> {
    return fetcher(`/admin/brands/${id}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },

  async toggleAdminBrandFeatured(token: string, id: number): Promise<{ success: boolean; message: string; data: Brand }> {
    return fetcher(`/admin/brands/${id}/toggle-featured`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async toggleAdminBrandStatus(token: string, id: number): Promise<{ success: boolean; message: string; data: Brand }> {
    return fetcher(`/admin/brands/${id}/toggle-status`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async deleteAdminBrand(token: string, id: number): Promise<{ success: boolean; message: string }> {
    return fetcher(`/admin/brands/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async reorderAdminBrands(token: string, ids: number[]): Promise<{ success: boolean; message: string; data: Brand[] }> {
    return fetcher('/admin/brands/reorder', {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ ids }),
    });
  },

  // Products
  async getProducts(params: {
    search?: string;
    category?: string;
    brand?: string;
    min_price?: number;
    max_price?: number;
    sort?: string;
    page?: number;
    per_page?: number;
    featured?: boolean;
  } = {}): Promise<{
    success: boolean;
    data: Product[];
    pagination: {
      current_page: number;
      last_page: number;
      per_page: number;
      total: number;
    };
  }> {
    const query = new URLSearchParams();
    if (params.search) query.append('search', params.search);
    if (params.category) query.append('category', params.category);
    if (params.brand) query.append('brand', params.brand);
    if (params.min_price) query.append('min_price', params.min_price.toString());
    if (params.max_price) query.append('max_price', params.max_price.toString());
    if (params.sort) query.append('sort', params.sort);
    if (params.page) query.append('page', params.page.toString());
    if (params.per_page) query.append('per_page', params.per_page.toString());
    if (params.featured) query.append('featured', '1');

    const qs = query.toString();
    return fetcher(`/products${qs ? `?${qs}` : ''}`);
  },

  /** Search-as-you-type suggestions for the header search box. */
  async getSearchSuggestions(query: string): Promise<{ success: boolean; data: SearchSuggestions }> {
    return fetcher(`/products/suggest?q=${encodeURIComponent(query)}`);
  },

  /** Live stock for the products in the cart. Hidden or deleted products come back as unavailable. */
  async getCartStock(ids: number[]): Promise<{
    success: boolean;
    data: { id: number; available: boolean; stock_quantity: number; min_order_quantity: number }[];
  }> {
    const query = ids.map((id) => `ids[]=${encodeURIComponent(id)}`).join('&');
    return fetcher(`/products/stock?${query}`);
  },

  async getFeaturedProducts(): Promise<{ success: boolean; data: Product[] }> {
    return fetcher('/products/featured');
  },

  async getProduct(slug: string): Promise<{
    success: boolean;
    data: {
      product: Product;
      related: Product[];
    };
  }> {
    return fetcher(`/products/${slug}`);
  },

  // Flash Sale
  async getActiveFlashSale(): Promise<{ success: boolean; data: FlashSale | null }> {
    return fetcher('/flash-sale/active');
  },

  // Voucher
  async applyVoucher(code: string, subtotal: number): Promise<{
    success: boolean;
    data: {
      code: string;
      title: string;
      discount: number;
      new_total: number;
    };
    message: string;
  }> {
    return fetcher('/vouchers/apply', {
      method: 'POST',
      body: JSON.stringify({ code, subtotal }),
    });
  },

  // Thyāga (GYF) Gift Voucher API
  async getThyagaVoucherDetails(code: string): Promise<{
    success: boolean;
    data?: ThyagaVoucherDetails;
    message: string;
    error_code?: string;
  }> {
    return fetcher(`/vouchers/thyaga/details/${encodeURIComponent(code)}`, { recaptchaAction: 'voucher_lookup' });
  },

  async initiateThyagaRedemption(voucherId: string, amount: number): Promise<{
    success: boolean;
    data?: { redemptionId: string; status: string };
    message: string;
    error_code?: string;
  }> {
    return fetcher('/vouchers/thyaga/initiate', {
      method: 'POST',
      recaptchaAction: 'voucher_otp',
      body: JSON.stringify({ voucher_id: voucherId, amount }),
    });
  },

  async verifyThyagaOtp(redemptionId: string, amount: number, otp: string, voucherCode?: string): Promise<{
    success: boolean;
    data?: { redemptionId: string; status: string; amount: number };
    message: string;
    error_code?: string;
  }> {
    return fetcher('/vouchers/thyaga/verify-otp', {
      method: 'POST',
      body: JSON.stringify({ redemption_id: redemptionId, amount, otp, voucher_code: voucherCode }),
    });
  },

  // A verified voucher hold that is still usable (to restore checkout after a refresh)
  async getThyagaHold(redemptionId: string): Promise<{
    success: boolean;
    data: { redemption_id: string; voucher_code: string | null; amount: number; expires_at: string };
  }> {
    return fetcher(`/vouchers/thyaga/hold/${encodeURIComponent(redemptionId)}`);
  },

  async cancelThyagaRedemption(redemptionId: string): Promise<{
    success: boolean;
    message: string;
  }> {
    return fetcher('/vouchers/thyaga/cancel', {
      method: 'POST',
      body: JSON.stringify({ redemption_id: redemptionId }),
    });
  },

  // Homepage hero slides
  async getHeroSlides(): Promise<{ success: boolean; data: HeroSlide[] }> {
    return fetcher('/hero-slides');
  },

  async getAdminHeroSlides(token: string): Promise<{ success: boolean; data: HeroSlide[] }> {
    return fetcher('/admin/hero-slides', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async createAdminHeroSlide(token: string, data: HeroSlideInput): Promise<{ success: boolean; message: string; data: HeroSlide }> {
    return fetcher('/admin/hero-slides', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },

  async updateAdminHeroSlide(token: string, id: number, data: Partial<HeroSlideInput>): Promise<{ success: boolean; message: string; data: HeroSlide }> {
    return fetcher(`/admin/hero-slides/${id}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },

  async deleteAdminHeroSlide(token: string, id: number): Promise<{ success: boolean; message: string }> {
    return fetcher(`/admin/hero-slides/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async reorderAdminHeroSlides(token: string, ids: number[]): Promise<{ success: boolean; message: string; data: HeroSlide[] }> {
    return fetcher('/admin/hero-slides/reorder', {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ ids }),
    });
  },

  // Homepage hero: mode switch (3D / image carousel) + carousel images
  async getHeroBanner(): Promise<{ success: boolean; data: HeroBannerConfig }> {
    return fetcher('/hero-banner');
  },

  async getAdminHeroBanner(token: string): Promise<{ success: boolean; data: { mode: HeroMode; images: HeroBannerImage[] } }> {
    return fetcher('/admin/hero-banner', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async updateAdminHeroMode(token: string, mode: HeroMode): Promise<{ success: boolean; message: string; data: { mode: HeroMode } }> {
    return fetcher('/admin/hero-banner/mode', {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ mode }),
    });
  },

  async uploadAdminHeroImage(
    token: string,
    file: File,
    data: { alt_text?: string; title?: string; subtitle?: string; cta_text?: string; link?: string }
  ): Promise<{ success: boolean; message: string; data: HeroBannerImage }> {
    const formData = new FormData();
    formData.append('image', file);
    Object.entries(data).forEach(([key, value]) => {
      if (value) formData.append(key, value);
    });

    const res = await fetch(`${API_BASE}/admin/hero-banner/images`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
      },
      body: formData,
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      const firstError = json.errors ? (Object.values(json.errors)[0] as string[])?.[0] : undefined;
      throw new Error(firstError || json.message || 'Image upload failed');
    }
    return json;
  },

  async updateAdminHeroImage(
    token: string,
    id: number,
    data: Partial<Pick<HeroBannerImage, 'alt_text' | 'title' | 'subtitle' | 'cta_text' | 'link' | 'is_active'>>
  ): Promise<{ success: boolean; message: string; data: HeroBannerImage }> {
    return fetcher(`/admin/hero-banner/images/${id}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },

  async deleteAdminHeroImage(token: string, id: number): Promise<{ success: boolean; message: string }> {
    return fetcher(`/admin/hero-banner/images/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async reorderAdminHeroImages(token: string, ids: number[]): Promise<{ success: boolean; message: string; data: HeroBannerImage[] }> {
    return fetcher('/admin/hero-banner/images/reorder', {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ ids }),
    });
  },

  // "Notify me when back in stock"
  async requestRestockAlert(productSlug: string, email: string): Promise<{ success: boolean; message: string }> {
    return fetcher(`/products/${encodeURIComponent(productSlug)}/restock-alerts`, {
      method: 'POST',
      recaptchaAction: 'restock_alert',
      body: JSON.stringify({ email }),
    });
  },

  async getAdminRestockRequests(token: string, params: { page?: number; status?: string; search?: string } = {}): Promise<{
    success: boolean;
    data: ProductWithRestockRequests[];
    auto_send: boolean;
    stats: { waiting: number; ready: number; notified: number };
    pagination: { current_page: number; last_page: number; per_page: number; total: number };
  }> {
    const query = new URLSearchParams();
    if (params.page) query.append('page', params.page.toString());
    if (params.status) query.append('status', params.status);
    if (params.search) query.append('search', params.search);
    const qs = query.toString();
    return fetcher(`/admin/restock-requests${qs ? `?${qs}` : ''}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async updateAdminRestockSettings(token: string, autoSend: boolean): Promise<{ success: boolean; message: string; auto_send: boolean }> {
    return fetcher('/admin/restock-requests/settings', {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ auto_send: autoSend }),
    });
  },

  async getAdminRestockPreview(token: string, productId: number): Promise<{
    success: boolean;
    data: { subject: string; html: string; recipients: string[] };
  }> {
    return fetcher(`/admin/restock-requests/products/${productId}/preview`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  // Sends one batch: repeat with next_after_id until it is null.
  async sendAdminRestockEmails(token: string, productId: number, afterId: number): Promise<{
    success: boolean;
    data: { sent: number; failed: number; next_after_id: number | null };
  }> {
    return fetcher(`/admin/restock-requests/products/${productId}/send`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ after_id: afterId }),
    });
  },

  async deleteAdminRestockRequest(token: string, id: number): Promise<{ success: boolean; message: string }> {
    return fetcher(`/admin/restock-requests/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  // Homepage Trending / Best Sellers: the admin's picks, or automatic products when there are none
  async getHomeSection(section: HomeSection, category?: string): Promise<{ success: boolean; data: Product[]; curated: boolean }> {
    const query = category ? `?category=${encodeURIComponent(category)}` : '';
    return fetcher(`/home-sections/${section}${query}`);
  },

  async getAdminHomeSections(token: string): Promise<{ success: boolean; data: Record<HomeSection, Product[]> }> {
    return fetcher('/admin/home-sections', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async addAdminHomeSectionProduct(token: string, section: HomeSection, productId: number): Promise<{ success: boolean; message: string; data: Product[] }> {
    return fetcher(`/admin/home-sections/${section}/products`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ product_id: productId }),
    });
  },

  async removeAdminHomeSectionProduct(token: string, section: HomeSection, productId: number): Promise<{ success: boolean; message: string; data: Product[] }> {
    return fetcher(`/admin/home-sections/${section}/products/${productId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async reorderAdminHomeSection(token: string, section: HomeSection, ids: number[]): Promise<{ success: boolean; message: string; data: Product[] }> {
    return fetcher(`/admin/home-sections/${section}/reorder`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ ids }),
    });
  },

  // Storefront welcome pop-up (onboarding ad)
  async getOnboardingAd(): Promise<{ success: boolean; data: OnboardingAd | null }> {
    return fetcher('/onboarding-ad');
  },

  async getAdminOnboardingAd(token: string): Promise<{ success: boolean; data: OnboardingAd }> {
    return fetcher('/admin/onboarding-ad', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async updateAdminOnboardingAd(token: string, data: Partial<OnboardingAdInput>): Promise<{ success: boolean; message: string; data: OnboardingAd }> {
    return fetcher('/admin/onboarding-ad', {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },

  async uploadAdminOnboardingAdImage(token: string, file: File): Promise<{ success: boolean; message: string; data: OnboardingAd }> {
    const formData = new FormData();
    formData.append('image', file);

    const res = await fetch(`${API_BASE}/admin/onboarding-ad/image`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
      },
      body: formData,
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      const firstError = json.errors ? (Object.values(json.errors)[0] as string[])?.[0] : undefined;
      throw new Error(firstError || json.message || 'Image upload failed');
    }
    return json;
  },

  async removeAdminOnboardingAdImage(token: string): Promise<{ success: boolean; message: string; data: OnboardingAd }> {
    return fetcher('/admin/onboarding-ad/image', {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  // Store maintenance mode
  async getMaintenanceMode(): Promise<{ success: boolean; data: MaintenanceMode }> {
    return fetcher('/maintenance');
  },

  async getAdminMaintenanceMode(token: string): Promise<{ success: boolean; data: MaintenanceMode }> {
    return fetcher('/admin/maintenance', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async updateAdminMaintenanceMode(token: string, data: MaintenanceMode): Promise<{ success: boolean; message: string; data: MaintenanceMode }> {
    return fetcher('/admin/maintenance', {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },

  // Storefront Christmas snowfall
  async getSnowEffect(): Promise<{ success: boolean; data: SnowEffect }> {
    return fetcher('/snow-effect');
  },

  async getAdminSnowEffect(token: string): Promise<{ success: boolean; data: SnowEffect }> {
    return fetcher('/admin/snow-effect', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async updateAdminSnowEffect(token: string, data: SnowEffect): Promise<{ success: boolean; message: string; data: SnowEffect }> {
    return fetcher('/admin/snow-effect', {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },

  // Checkout store pickup location (null when switched off)
  // What shoppers search for
  async getAdminSearchInsights(token: string, days: number): Promise<{ success: boolean; data: SearchInsights }> {
    return fetcher(`/admin/search-insights?days=${days}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  // Card payment (WebXpay) on/off at checkout
  async getCardPayments(): Promise<{ success: boolean; data: CardPayments }> {
    return fetcher('/card-payments');
  },

  async getAdminCardPayments(token: string): Promise<{ success: boolean; data: CardPayments }> {
    return fetcher('/admin/card-payments', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async updateAdminCardPayments(token: string, data: CardPayments): Promise<{ success: boolean; message: string; data: CardPayments }> {
    return fetcher('/admin/card-payments', {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },

  async getStorePickup(): Promise<{ success: boolean; data: StorePickup | null }> {
    return fetcher('/store-pickup');
  },

  async getAdminStorePickup(token: string): Promise<{ success: boolean; data: StorePickup }> {
    return fetcher('/admin/store-pickup', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async updateAdminStorePickup(token: string, data: StorePickup): Promise<{ success: boolean; message: string; data: StorePickup }> {
    return fetcher('/admin/store-pickup', {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },

  // Newsletter
  async subscribeNewsletter(email: string, source: string = 'home_banner'): Promise<{
    success: boolean;
    message: string;
    already_subscribed?: boolean;
  }> {
    return fetcher('/newsletter/subscribe', {
      method: 'POST',
      recaptchaAction: 'newsletter',
      body: JSON.stringify({ email, source }),
    });
  },

  // Orders
  async createOrder(orderData: {
    customer_name: string;
    customer_email: string;
    customer_phone: string;
    delivery_method: 'delivery' | 'pickup';
    shipping_address?: string;
    shipping_city?: string;
    shipping_postal_code?: string;
    items: { product_id: number; quantity: number }[];
    voucher_code?: string;
    voucher_redemption_id?: string;
    voucher_owner_name?: string;
    voucher_amount?: number;
    payment_method: string;
    transfer_reference?: string;
    notes?: string;
  }): Promise<{
    success: boolean;
    message: string;
    data: {
      order_id: number;
      order_number: string;
      /** Set when the number is sequential: needed to open the order later */
      access_key: string | null;
      total: number;
      shipping_fee: number;
      discount: number;
      order_status: string;
      payment_method?: string;
      payment_status?: string;
      payment_url?: string;
      payment_params?: Record<string, string>;
      redirect_required?: boolean;
    };
  }> {
    return fetcher('/orders', {
      method: 'POST',
      recaptchaAction: 'place_order',
      body: JSON.stringify(orderData),
    });
  },

  async getBankTransferDetails(): Promise<{
    success: boolean;
    data: {
      bank_name: string;
      account_name: string;
      account_number: string;
      branch: string;
      whatsapp: string;
      email: string;
    };
  }> {
    return fetcher('/payment/bank-details');
  },

  async getOrder(orderNumber: string, proof: { key?: string; contact?: string } = {}): Promise<{ success: boolean; data: Order }> {
    // Signed-in customers see their own contact details; everyone else gets them masked.
    const token = typeof window !== 'undefined' ? localStorage.getItem('thyaga_customer_token') : null;
    return fetcher('/orders/track', {
      method: 'POST',
      body: JSON.stringify({ order_number: orderNumber, ...proof }),
      ...(token ? { headers: { Authorization: `Bearer ${token}` } } : {}),
    });
  },

  async trackConsignment(trackingNumber: string): Promise<{ success: boolean; data: CourierTracking }> {
    return fetcher(`/tracking/${encodeURIComponent(trackingNumber)}`);
  },

  // Admin APIs
  async adminLogin(email: string, password: string): Promise<{
    success: boolean;
    message: string;
    token: string;
    admin: Admin;
  }> {
    return fetcher('/admin/login', {
      method: 'POST',
      recaptchaAction: 'admin_login',
      body: JSON.stringify({ email, password }),
    });
  },

  async getAdminMe(token: string): Promise<{
    success: boolean;
    admin: Admin;
  }> {
    return fetcher('/admin/me', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async getAdminStats(token: string): Promise<{
    success: boolean;
    data: {
      total_sales: number;
      total_orders: number;
      pending_orders: number;
      total_products: number;
      low_stock_products: number;
      active_flash_sales: number;
      recent_orders: Order[];
      top_categories: Category[];
    };
  }> {
    return fetcher('/admin/stats', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async getAdminProducts(token: string, params: {
    page?: number;
    search?: string;
    category_id?: number;
    brand_id?: number;
    merchant_id?: number;
    stock_status?: string;
    missing_cost?: boolean;
    hidden_only?: boolean;
    per_page?: number;
  } = {}): Promise<{
    success: boolean;
    data: Product[];
    pagination: {
      current_page: number;
      last_page: number;
      per_page: number;
      total: number;
    };
  }> {
    const query = new URLSearchParams();
    if (params.page) query.append('page', params.page.toString());
    if (params.search) query.append('search', params.search);
    if (params.category_id) query.append('category_id', params.category_id.toString());
    if (params.brand_id) query.append('brand_id', params.brand_id.toString());
    if (params.merchant_id) query.append('merchant_id', params.merchant_id.toString());
    if (params.stock_status) query.append('stock_status', params.stock_status);
    if (params.missing_cost) query.append('missing_cost', '1');
    if (params.hidden_only) query.append('hidden_only', '1');
    if (params.per_page) query.append('per_page', params.per_page.toString());

    const qs = query.toString();
    return fetcher(`/admin/products${qs ? `?${qs}` : ''}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  /** Uploads a product photo and returns the path to save as the product's image_url. */
  async uploadAdminProductImage(token: string, file: File): Promise<{ success: boolean; message: string; data: { image_url: string } }> {
    return uploadAdminImage('/admin/products/image', token, file);
  },

  /** Uploads a brand logo and returns the path to save as the brand's logo. */
  async uploadAdminBrandLogo(token: string, file: File): Promise<{ success: boolean; message: string; data: { image_url: string } }> {
    return uploadAdminImage('/admin/brands/logo', token, file);
  },

  /** Uploads a merchant logo and returns the path to save as the merchant's logo_url. */
  async uploadAdminMerchantLogo(token: string, file: File): Promise<{ success: boolean; message: string; data: { image_url: string } }> {
    return uploadAdminImage('/admin/merchants/logo', token, file);
  },

  /** Uploads a category tile photo and returns the path to save as the category's image. */
  async uploadAdminCategoryImage(token: string, file: File): Promise<{ success: boolean; message: string; data: { image_url: string } }> {
    return uploadAdminImage('/admin/categories/image', token, file);
  },

  async createAdminProduct(token: string, data: Omit<Partial<Product>, 'images'> & { image_url?: string; images?: string[] }): Promise<{
    success: boolean;
    message: string;
    data: Product;
  }> {
    return fetcher('/admin/products', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },

  async updateAdminProduct(token: string, id: number, data: Omit<Partial<Product>, 'images'> & { image_url?: string; images?: string[] }): Promise<{
    success: boolean;
    message: string;
    data: Product;
  }> {
    return fetcher(`/admin/products/${id}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },

  async deleteAdminProduct(token: string, id: number): Promise<{ success: boolean; message: string }> {
    return fetcher(`/admin/products/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async bulkPricingAdminProducts(token: string, payload: {
    product_ids?: number[];
    select_all_matching?: boolean;
    filters?: AdminProductBulkFilters;
    target: 'discount' | 'regular_price' | 'both';
    regular_action?: 'increase_percent' | 'decrease_percent' | 'increase_flat' | 'decrease_flat' | 'set_exact';
    regular_value?: number;
    discount_action?: 'set_percent' | 'set_flat_discount' | 'set_sale_price' | 'clear_discount';
    discount_value?: number;
    round_to?: 'none' | '1' | '10' | '50' | '100';
    sale_price_handling?: 'keep_discount_percent' | 'keep_sale_price' | 'remove_sale_price';
  }): Promise<{ success: boolean; message: string; updated_count: number }> {
    return fetcher('/admin/products/bulk-pricing', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
    });
  },

  async bulkMerchantAdminProducts(token: string, payload: {
    product_ids?: number[];
    select_all_matching?: boolean;
    filters?: AdminProductBulkFilters;
    merchant_id: number | null;
  }): Promise<{ success: boolean; message: string; updated_count: number }> {
    return fetcher('/admin/products/bulk-merchant', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
    });
  },

  async exportAdminProductsCsv(token: string, params: {
    category_id?: number;
    merchant_id?: number;
    search?: string;
    missing_cost?: boolean;
  } = {}): Promise<Blob> {
    const query = new URLSearchParams();
    if (params.category_id) query.append('category_id', params.category_id.toString());
    if (params.merchant_id) query.append('merchant_id', params.merchant_id.toString());
    if (params.search) query.append('search', params.search);
    if (params.missing_cost) query.append('missing_cost', '1');
    const qs = query.toString();

    const res = await fetch(`${API_BASE}/admin/products/export${qs ? `?${qs}` : ''}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (!res.ok) {
      throw new Error(`Export failed with status ${res.status}`);
    }
    return res.blob();
  },

  async getAdminProductsSampleTemplate(): Promise<Blob> {
    const res = await fetch(`${API_BASE}/admin/products/template`);
    if (!res.ok) {
      throw new Error(`Template download failed with status ${res.status}`);
    }
    return res.blob();
  },

  async importAdminProducts(token: string, file: File, updateExisting: boolean = false): Promise<{
    success: boolean;
    message: string;
    imported: number;
    updated: number;
    skipped: number;
    errors?: string[];
  }> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('update_existing', updateExisting ? '1' : '0');

    const res = await fetch(`${API_BASE}/admin/products/import`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
      },
      body: formData,
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json.message || 'Product import failed');
    }
    return json;
  },

  async importAdminProductsJson(token: string, products: Record<string, unknown>[], updateExisting: boolean = false): Promise<{
    success: boolean;
    message: string;
    imported: number;
    updated: number;
    skipped: number;
    errors?: string[];
  }> {
    return fetcher('/admin/products/import', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ products, update_existing: updateExisting }),
    });
  },

  // Merchant Management Methods
  async getAdminMerchants(token: string, params: {
    page?: number;
    search?: string;
    status?: string;
    sort_by?: string;
    per_page?: number | string;
    all?: boolean;
  } = {}): Promise<{
    success: boolean;
    stats: {
      total_merchants: number;
      active_merchants: number;
      pending_merchants: number;
      inactive_merchants: number;
      total_assigned_products: number;
    };
    data: Merchant[];
    pagination?: {
      current_page: number;
      last_page: number;
      per_page: number;
      total: number;
    };
  }> {
    const query = new URLSearchParams();
    if (params.page) query.append('page', params.page.toString());
    if (params.search) query.append('search', params.search);
    if (params.status) query.append('status', params.status);
    if (params.sort_by) query.append('sort_by', params.sort_by);
    if (params.per_page) query.append('per_page', params.per_page.toString());
    if (params.all) query.append('all', 'true');

    const qs = query.toString();
    return fetcher(`/admin/merchants${qs ? `?${qs}` : ''}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async getAdminMerchant(token: string, id: number): Promise<{
    success: boolean;
    data: Merchant;
  }> {
    return fetcher(`/admin/merchants/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async createAdminMerchant(token: string, data: Partial<Merchant>): Promise<{
    success: boolean;
    message: string;
    data: Merchant;
  }> {
    return fetcher('/admin/merchants', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },

  async updateAdminMerchant(token: string, id: number, data: Partial<Merchant>): Promise<{
    success: boolean;
    message: string;
    data: Merchant;
  }> {
    return fetcher(`/admin/merchants/${id}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },

  async deleteAdminMerchant(token: string, id: number): Promise<{
    success: boolean;
    message: string;
  }> {
    return fetcher(`/admin/merchants/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async toggleAdminMerchantStatus(token: string, id: number, status?: string): Promise<{
    success: boolean;
    message: string;
    data: Merchant;
  }> {
    return fetcher(`/admin/merchants/${id}/status`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status }),
    });
  },

  async getAdminMerchantProducts(token: string, id: number, params: { page?: number; per_page?: number } = {}): Promise<{
    success: boolean;
    merchant: { id: number; name: string; code: string | null; logo_url: string | null };
    data: Product[];
    pagination: { current_page: number; last_page: number; total: number };
  }> {
    const query = new URLSearchParams();
    if (params.page) query.append('page', params.page.toString());
    if (params.per_page) query.append('per_page', params.per_page.toString());
    const qs = query.toString();
    return fetcher(`/admin/merchants/${id}/products${qs ? `?${qs}` : ''}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async getAdminFlashSales(token: string): Promise<{ success: boolean; data: FlashSale[] }> {
    return fetcher('/admin/flash-sales', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async updateAdminFlashSale(token: string, id: number, data: Partial<FlashSale>): Promise<{
    success: boolean;
    message: string;
    data: FlashSale;
  }> {
    return fetcher(`/admin/flash-sales/${id}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'X-HTTP-Method-Override': 'PUT',
      },
      body: JSON.stringify(data),
    });
  },

  async addAdminFlashSaleItem(token: string, flashSaleId: number, itemData: {
    product_id: number;
    flash_price: number;
    quantity_limit: number;
  }): Promise<{ success: boolean; message: string }> {
    return fetcher(`/admin/flash-sales/${flashSaleId}/items`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(itemData),
    });
  },

  async updateAdminFlashSaleItem(
    token: string,
    flashSaleId: number,
    itemId: number,
    itemData: {
      flash_price: number;
      quantity_limit: number;
      quantity_sold?: number;
    }
  ): Promise<{ success: boolean; message: string; data: FlashSaleItem }> {
    return fetcher(`/admin/flash-sales/${flashSaleId}/items/${itemId}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'X-HTTP-Method-Override': 'PUT',
      },
      body: JSON.stringify(itemData),
    });
  },

  async removeAdminFlashSaleItem(token: string, flashSaleId: number, itemId: number): Promise<{ success: boolean; message: string }> {
    return fetcher(`/admin/flash-sales/${flashSaleId}/items/${itemId}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'X-HTTP-Method-Override': 'DELETE',
      },
    });
  },

  async getAdminOrders(token: string, params: { status?: string; payment_status?: string; search?: string; date_from?: string; date_to?: string; page?: number } = {}): Promise<{
    success: boolean;
    data: Order[];
    pagination: {
      current_page: number;
      last_page: number;
      per_page: number;
      total: number;
    };
  }> {
    const query = new URLSearchParams();
    if (params.status) query.append('status', params.status);
    if (params.payment_status) query.append('payment_status', params.payment_status);
    if (params.search) query.append('search', params.search);
    if (params.date_from) query.append('date_from', params.date_from);
    if (params.date_to) query.append('date_to', params.date_to);
    if (params.page) query.append('page', params.page.toString());

    const qs = query.toString();
    return fetcher(`/admin/orders${qs ? `?${qs}` : ''}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async updateAdminOrderStatus(
    token: string,
    id: number,
    status?: string,
    options?: { payment_status?: Order['payment_status']; reverse_voucher?: boolean }
  ): Promise<{
    success: boolean;
    message: string;
    data: Order;
  }> {
    return fetcher(`/admin/orders/${id}/status`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        ...(status ? { order_status: status } : {}),
        ...(options?.payment_status ? { payment_status: options.payment_status } : {}),
        ...(options?.reverse_voucher ? { reverse_voucher: true } : {}),
      }),
    });
  },

  async reverseAdminOrderVoucher(
    token: string,
    id: number,
    reason?: string
  ): Promise<{
    success: boolean;
    message: string;
    data: Order;
  }> {
    return fetcher(`/admin/orders/${id}/reverse-voucher`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(reason ? { reason } : {}),
    });
  },

  async bulkUpdateAdminOrderStatus(
    token: string,
    orderIds: number[],
    orderStatus: Order['order_status']
  ): Promise<{
    success: boolean;
    message: string;
    data: {
      updated_count: number;
      order_ids: number[];
      order_status: Order['order_status'];
    };
  }> {
    return fetcher('/admin/orders/bulk-status', {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ order_ids: orderIds, order_status: orderStatus }),
    });
  },

  async deleteAdminOrder(
    token: string,
    id: number,
    options?: { reverse_voucher?: boolean }
  ): Promise<{
    success: boolean;
    message: string;
    data: {
      order_id: number;
      order_number: string;
      restored_units: number;
      voucher_reversed?: boolean;
    };
  }> {
    const qs = options?.reverse_voucher ? '?reverse_voucher=1' : '';
    return fetcher(`/admin/orders/${id}${qs}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async getAdminOrderNumbers(token: string): Promise<{ success: boolean; data: OrderNumberSettings }> {
    return fetcher('/admin/order-numbers', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  // Leave next_number out to keep counting: orders may have come in since the form was opened.
  async updateAdminOrderNumbers(
    token: string,
    settings: Omit<OrderNumberSettings, 'next_number'> & { next_number?: number }
  ): Promise<{ success: boolean; message: string; data: OrderNumberSettings }> {
    return fetcher('/admin/order-numbers', {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(settings),
    });
  },

  // merchantId 0 prints the items without a merchant; leave it out for every waybill.
  // Printable waybill page (HTML). Needs the admin token, so it can't be a plain link.
  async getAdminWaybillPrintPage(
    token: string,
    id: number,
    merchantId?: number | null,
    overrides?: {
      delivery_date?: string;
      delivery_address?: string;
      dispatch_contact?: string;
      store_address?: string;
    }
  ): Promise<Blob> {
    const params = new URLSearchParams();
    if (overrides) {
      Object.entries(overrides).forEach(([k, v]) => {
        if (v !== undefined && v !== null && String(v).trim() !== '') {
          params.set(k, String(v));
        }
      });
    }
    const qs = params.toString() ? `?${params.toString()}` : '';
    const res = await fetch(`${API_BASE}/admin/orders/${id}/waybill-print${merchantId != null ? `/${merchantId}` : ''}${qs}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: 'text/html' },
      cache: 'no-store',
    });
    if (!res.ok) throw new ApiError('Could not open the printable waybill.', null, res.status);
    return new Blob([await res.text()], { type: 'text/html;charset=utf-8' });
  },

  async getAdminOrderWaybills(token: string, id: number): Promise<{
    success: boolean;
    data: {
      order: {
        id: number;
        order_number: string;
        customer_name: string;
        customer_phone: string;
        shipping_address: string;
        shipping_city: string;
        created_at: string;
        payment_method: string;
        order_status: string;
      };
      waybills: MerchantWaybill[];
    };
  }> {
    return fetcher(`/admin/orders/${id}/waybills`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async sendAdminOrderToMerchants(
    token: string,
    id: number,
    payload: {
      merchant_keys: string[];
      emails?: Record<string, string>;
    }
  ): Promise<{
    success: boolean;
    message: string;
    data: {
      merchant_dispatches: OrderMerchantDispatch[];
    };
  }> {
    return fetcher(`/admin/orders/${id}/send-to-merchants`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
    });
  },

  async getAdminOrderDeliveryNote(token: string, id: number): Promise<{
    success: boolean;
    data: DeliveryNote;
  }> {
    return fetcher(`/admin/orders/${id}/delivery-note`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async getAdminDeliveryNotePrintPage(
    token: string,
    id: number,
    params?: {
      dispatch_date?: string;
      courier_name?: string;
      tracking_number?: string;
      delivery_notes?: string;
      sender_name?: string;
      sender_address?: string;
      sender_phone?: string;
      label_size?: 'a4' | '4x6';
    }
  ): Promise<Blob> {
    const qs = new URLSearchParams();
    if (params?.dispatch_date) qs.set('dispatch_date', params.dispatch_date);
    if (params?.courier_name) qs.set('courier_name', params.courier_name);
    if (params?.tracking_number) qs.set('tracking_number', params.tracking_number);
    if (params?.delivery_notes !== undefined && params.delivery_notes !== '') {
      qs.set('delivery_notes', params.delivery_notes);
    }
    if (params?.sender_name) qs.set('sender_name', params.sender_name);
    if (params?.sender_address) qs.set('sender_address', params.sender_address);
    if (params?.sender_phone) qs.set('sender_phone', params.sender_phone);
    if (params?.label_size) qs.set('label_size', params.label_size);
    const query = qs.toString() ? `?${qs.toString()}` : '';
    const res = await fetch(`${API_BASE}/admin/orders/${id}/delivery-note-print${query}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: 'text/html' },
      cache: 'no-store',
    });
    if (!res.ok) throw new ApiError('Could not open the printable delivery note.', null, res.status);
    return new Blob([await res.text()], { type: 'text/html;charset=utf-8' });
  },

  async getAdminUsers(token: string, params: {
    page?: number;
    role?: string;
    status?: string;
    search?: string;
  } = {}): Promise<{
    success: boolean;
    data: ManagedUser[];
    stats: {
      total_users: number;
      total_admins: number;
      total_customers: number;
      active_users: number;
    };
    pagination: {
      current_page: number;
      last_page: number;
      per_page: number;
      total: number;
    };
  }> {
    const query = new URLSearchParams();
    if (params.page) query.append('page', params.page.toString());
    if (params.role) query.append('role', params.role);
    if (params.status) query.append('status', params.status);
    if (params.search) query.append('search', params.search);

    const qs = query.toString();
    return fetcher(`/admin/users${qs ? `?${qs}` : ''}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async createAdminUser(token: string, data: {
    name: string;
    email: string;
    phone?: string;
    role: string;
    status: string;
    password?: string;
  }): Promise<{
    success: boolean;
    message: string;
    data: ManagedUser;
  }> {
    return fetcher('/admin/users', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },

  async updateAdminUser(token: string, id: number, data: Partial<ManagedUser> & { password?: string }): Promise<{
    success: boolean;
    message: string;
    data: ManagedUser;
  }> {
    return fetcher(`/admin/users/${id}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },

  async deleteAdminUser(token: string, id: number): Promise<{ success: boolean; message: string }> {
    return fetcher(`/admin/users/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async getAdminStaff(token: string, params: {
    page?: number;
    role?: string;
    status?: string;
    search?: string;
  } = {}): Promise<{
    success: boolean;
    data: Admin[];
    stats: {
      total_admins: number;
      super_admins: number;
      managers: number;
      editors: number;
      active_admins: number;
    };
    pagination: {
      current_page: number;
      last_page: number;
      per_page: number;
      total: number;
    };
  }> {
    const query = new URLSearchParams();
    if (params.page) query.append('page', params.page.toString());
    if (params.role) query.append('role', params.role);
    if (params.status) query.append('status', params.status);
    if (params.search) query.append('search', params.search);

    const qs = query.toString();
    return fetcher(`/admin/admins${qs ? `?${qs}` : ''}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async createAdminStaff(token: string, data: {
    name: string;
    email: string;
    phone?: string;
    role: string;
    permissions?: AdminPermissionKey[] | null;
    status: string;
    password?: string;
  }): Promise<{
    success: boolean;
    message: string;
    data: Admin;
  }> {
    return fetcher('/admin/admins', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },

  async updateAdminStaff(token: string, id: number, data: Partial<Admin> & { password?: string }): Promise<{
    success: boolean;
    message: string;
    data: Admin;
  }> {
    return fetcher(`/admin/admins/${id}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },

  async deleteAdminStaff(token: string, id: number): Promise<{ success: boolean; message: string }> {
    return fetcher(`/admin/admins/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async getAdminRolePermissions(token: string): Promise<{
    success: boolean;
    data: RolePermissionsData;
  }> {
    return fetcher('/admin/role-permissions', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async updateAdminRolePermissions(
    token: string,
    roles: { manager: AdminPermissionKey[]; editor: AdminPermissionKey[] }
  ): Promise<{
    success: boolean;
    message: string;
    data: RolePermissionsData;
  }> {
    return fetcher('/admin/role-permissions', {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ roles }),
    });
  },

  async getAdminReportSummary(token: string, params: {
    start_date?: string;
    end_date?: string;
    order_status?: string;
    payment_status?: string;
    payment_method?: string;
    delivery_method?: string;
    merchant_id?: number;
    category_id?: number;
    stock_state?: string;
  } = {}): Promise<{
    success: boolean;
    data: AdminReportSummary;
  }> {
    const query = new URLSearchParams();
    if (params.start_date) query.append('start_date', params.start_date);
    if (params.end_date) query.append('end_date', params.end_date);
    if (params.order_status) query.append('order_status', params.order_status);
    if (params.payment_status) query.append('payment_status', params.payment_status);
    if (params.payment_method) query.append('payment_method', params.payment_method);
    if (params.delivery_method) query.append('delivery_method', params.delivery_method);
    if (params.merchant_id) query.append('merchant_id', params.merchant_id.toString());
    if (params.category_id) query.append('category_id', params.category_id.toString());
    if (params.stock_state) query.append('stock_state', params.stock_state);

    const qs = query.toString();
    return fetcher(`/admin/reports/summary${qs ? `?${qs}` : ''}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async downloadAdminReportCsv(
    token: string,
    type: 'orders' | 'merchant-sales' | 'inventory' | 'product-sales' | 'vouchers' | 'customers' | 'card-orders' | 'pay-at-store',
    params: {
      start_date?: string;
      end_date?: string;
      order_status?: string;
      payment_status?: string;
      payment_method?: string;
      delivery_method?: string;
      merchant_id?: number;
      category_id?: number;
      stock_state?: string;
    } = {}
  ): Promise<{ blob: Blob; filename: string }> {
    const query = new URLSearchParams();
    if (params.start_date) query.append('start_date', params.start_date);
    if (params.end_date) query.append('end_date', params.end_date);
    if (params.order_status) query.append('order_status', params.order_status);
    if (params.payment_status) query.append('payment_status', params.payment_status);
    if (params.payment_method) query.append('payment_method', params.payment_method);
    if (params.delivery_method) query.append('delivery_method', params.delivery_method);
    if (params.merchant_id) query.append('merchant_id', params.merchant_id.toString());
    if (params.category_id) query.append('category_id', params.category_id.toString());
    if (params.stock_state) query.append('stock_state', params.stock_state);

    const qs = query.toString();
    const res = await fetch(`${API_BASE}/admin/reports/download/${type}${qs ? `?${qs}` : ''}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'text/csv',
      },
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new ApiError(errData.message || 'Failed to download report', null, res.status);
    }

    const disposition = res.headers.get('Content-Disposition') || '';
    const match = disposition.match(/filename="?([^"]+)"?/i);
    const filename = match ? match[1] : `thyaga_${type}_report.csv`;

    return {
      blob: await res.blob(),
      filename,
    };
  },

  async getMerchantPaymentSchedule(token: string): Promise<{
    success: boolean;
    data: MerchantPaymentScheduleOverview;
  }> {
    return fetcher('/admin/reports/merchant-payment-schedule', {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async updateMerchantPaymentSchedule(
    token: string,
    enabled: boolean
  ): Promise<{
    success: boolean;
    message: string;
    data: MerchantPaymentScheduleOverview;
  }> {
    return fetcher('/admin/reports/merchant-payment-schedule', {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ enabled }),
    });
  },

  async sendMerchantPaymentReportNow(
    token: string,
    reportMonday?: string
  ): Promise<{
    success: boolean;
    message: string;
    data: {
      recipients: string[];
      failed_recipients: string[];
      schedule: MerchantPaymentScheduleOverview;
    };
  }> {
    return fetcher('/admin/reports/merchant-payment-schedule/send', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(reportMonday ? { report_monday: reportMonday } : {}),
    });
  },

  async downloadMerchantPaymentScheduleCsv(
    token: string,
    reportMonday?: string
  ): Promise<{ blob: Blob; filename: string }> {
    const qs = reportMonday ? `?report_monday=${encodeURIComponent(reportMonday)}` : '';
    const res = await fetch(`${API_BASE}/admin/reports/merchant-payment-schedule/download${qs}`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'text/csv',
      },
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new ApiError(errData.message || 'Failed to download scheduled report CSV', null, res.status);
    }
    const disposition = res.headers.get('Content-Disposition') || '';
    const match = disposition.match(/filename="?([^"]+)"?/i);
    const filename = match ? match[1] : 'thyaga_merchant_payment_report.csv';
    return { blob: await res.blob(), filename };
  },

  async getAdminActivityLogs(token: string, params: {
    page?: number;
    action?: string;
    search?: string;
  } = {}): Promise<{
    success: boolean;
    data: ActivityLogItem[];
    stats: {
      total_activities: number;
      today_activities: number;
      unique_admins: number;
      auth_events: number;
    };
    pagination: {
      current_page: number;
      last_page: number;
      per_page: number;
      total: number;
    };
  }> {
    const query = new URLSearchParams();
    if (params.page) query.append('page', params.page.toString());
    if (params.action) query.append('action', params.action);
    if (params.search) query.append('search', params.search);

    const qs = query.toString();
    return fetcher(`/admin/activity-logs${qs ? `?${qs}` : ''}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  // Admin Newsletter Subscribers Management
  async getAdminNewsletterSubscribers(token: string, params: {
    page?: number;
    search?: string;
    status?: string;
    source?: string;
    sort_by?: string;
    per_page?: number;
    all?: boolean;
  } = {}): Promise<{
    success: boolean;
    stats: {
      total_subscribers: number;
      active_subscribers: number;
      unsubscribed_subscribers: number;
      recent_subscribers_7d: number;
    };
    data: NewsletterSubscriber[];
    pagination?: {
      current_page: number;
      last_page: number;
      per_page: number;
      total: number;
    };
  }> {
    const query = new URLSearchParams();
    if (params.page) query.append('page', params.page.toString());
    if (params.search) query.append('search', params.search);
    if (params.status) query.append('status', params.status);
    if (params.source) query.append('source', params.source);
    if (params.sort_by) query.append('sort_by', params.sort_by);
    if (params.per_page) query.append('per_page', params.per_page.toString());
    if (params.all) query.append('all', 'true');

    const qs = query.toString();
    return fetcher(`/admin/newsletter-subscribers${qs ? `?${qs}` : ''}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  async createAdminNewsletterSubscriber(token: string, data: {
    email: string;
    status?: 'subscribed' | 'unsubscribed';
    source?: string;
  }): Promise<{
    success: boolean;
    message: string;
    data: NewsletterSubscriber;
  }> {
    return fetcher('/admin/newsletter-subscribers', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },

  async toggleAdminNewsletterSubscriberStatus(token: string, id: number, status?: string): Promise<{
    success: boolean;
    message: string;
    data: NewsletterSubscriber;
  }> {
    return fetcher(`/admin/newsletter-subscribers/${id}/status`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status }),
    });
  },

  async deleteAdminNewsletterSubscriber(token: string, id: number): Promise<{
    success: boolean;
    message: string;
  }> {
    return fetcher(`/admin/newsletter-subscribers/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
  },
};
