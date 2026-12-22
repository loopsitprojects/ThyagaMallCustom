'use client';

import React, { useEffect, useState } from 'react';
import { useParams, usePathname, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  ShoppingBag,
  Truck,
  ShieldCheck,
  RefreshCw,
  Plus,
  Minus,
  Check,
  Ticket,
  ChevronRight,
  Flame,
  Zap,
  Heart,
} from 'lucide-react';
import OutOfStockBadge from '@/components/product/OutOfStockBadge';
import ProductImageZoom from '@/components/product/ProductImageZoom';
import RestockNotifyForm from '@/components/product/RestockNotifyForm';
import { api } from '@/services/api';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import ProductCard from '@/components/product/ProductCard';
import { sanitizeHtml } from '@/utils/sanitizeHtml';
import StarRating from '@/components/product/StarRating';
import ProductReviews from '@/components/product/ProductReviews';
import { getAssetUrl } from '@/utils/assets';
import { isPurchasable, minimumQuantity } from '@/utils/stock';
import BrandLoader from '@/components/common/BrandLoader';

/** The last part of a path, decoded (left as it is if it isn't valid URL encoding). */
function lastSegment(path: string): string {
  const segment = path.split('/').filter(Boolean).pop() || '';
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

export default function ProductClient() {
  const params = useParams();
  const router = useRouter();

  // Handle static export fallback placeholder
  const isPlaceholderSlug = (value: string) =>
    !value || value === '[slug]' || value === '__fallback__';

  const rawSlug = (params?.slug as string) || '';
  // Products added after the last build are served the placeholder page, whose params say "__fallback__":
  // the real slug then comes from the address, which usePathname keeps current during client navigation.
  const pathname = usePathname();
  const pathSlug = lastSegment(pathname || '');
  const [windowSlug, setWindowSlug] = useState('');
  const slug = !isPlaceholderSlug(rawSlug) ? rawSlug : !isPlaceholderSlug(pathSlug) ? pathSlug : windowSlug;

  useEffect(() => {
    if (!isPlaceholderSlug(slug)) return;
    const extracted = lastSegment(window.location.pathname);
    if (!isPlaceholderSlug(extracted)) setWindowSlug(extracted);
  }, [slug]);

  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [activeImage, setActiveImage] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'reviews'>('desc');
  const [isLoading, setIsLoading] = useState(true);
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    async function loadProduct() {
      if (isPlaceholderSlug(slug)) return;
      setIsLoading(true);
      try {
        const res = await api.getProduct(slug);
        if (res.success && res.data) {
          setProduct(res.data.product);
          setRelated(res.data.related);
          setActiveImage(res.data.product.primary_image || '');
        }
      } catch {
        // error handling
      } finally {
        setIsLoading(false);
      }
    }

    if (!isPlaceholderSlug(slug)) {
      loadProduct();
    }
  }, [slug]);

  if (isLoading && isPlaceholderSlug(slug)) {
    return (
      <div className="py-24 flex flex-col items-center justify-center text-gray-400">
        <BrandLoader className="mb-2" />
        <span className="text-xs font-semibold">Loading product...</span>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="py-24 flex flex-col items-center justify-center text-gray-400">
        <BrandLoader className="mb-2" />
        <span className="text-xs font-semibold">Loading product specifications...</span>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="bg-white rounded-xl p-16 text-center border border-gray-200 my-8">
        <h2 className="text-xl font-bold text-gray-800 mb-2">Product Not Found</h2>
        <p className="text-xs text-gray-500 mb-6">
          The requested item is currently unavailable or has been relocated.
        </p>
        <Link
          href="/shop"
          className="bg-[#36135d] text-white px-6 py-2.5 rounded-lg text-xs font-bold transition"
        >
          Return to Store
        </Link>
      </div>
    );
  }

  const regularPrice = Number(product.regular_price);
  const currentPrice = product.sale_price ? Number(product.sale_price) : regularPrice;
  const discountAmount = regularPrice > currentPrice ? regularPrice - currentPrice : 0;
  const discountPercent = regularPrice > 0 ? Math.round((discountAmount / regularPrice) * 100) : 0;

  const minimum = minimumQuantity(product);
  const inStock = isPurchasable(product);
  // Never below the product's minimum purchase.
  const chosenQuantity = Math.max(quantity, minimum);
  // The price box shows the total for the chosen quantity.
  const formatRs = (amount: number) => amount.toLocaleString('en-US', { minimumFractionDigits: 2 });

  const handleAddToCart = () => {
    addToCart(product, chosenQuantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const showReviews = () => {
    setActiveTab('reviews');
    document.getElementById('product-tabs')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleBuyNow = () => {
    addToCart(product, chosenQuantity);
    router.push('/checkout');
  };

  return (
    <div className="space-y-5 sm:space-y-8">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center gap-1.5 text-xs text-gray-500 overflow-x-auto no-scrollbar whitespace-nowrap">
        <Link href="/" className="hover:text-[#36135d] shrink-0">Home</Link>
        <ChevronRight className="w-3 h-3 shrink-0" />
        {product.category && (
          <>
            <Link href={`/shop?category=${product.category.slug}`} className="hover:text-[#36135d] shrink-0">
              {product.category.name}
            </Link>
            <ChevronRight className="w-3 h-3 shrink-0" />
          </>
        )}
        <span className="font-semibold text-gray-800 truncate">{product.name}</span>
      </div>

      {/* Product Primary Section */}
      <div className="bg-white rounded-2xl border border-gray-200/80 p-4 sm:p-8 shadow-xs grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-8">
        {/* Left: Gallery & Zoom Preview */}
        <div className="md:col-span-6 flex flex-col gap-3 sm:gap-4">
          <ProductImageZoom
            src={getAssetUrl(activeImage || product.primary_image || 'https://placehold.co/600x600/f3f4f6/36135d?text=Thyaga+Mall')}
            alt={product.name}
          >
            {!inStock ? (
              <OutOfStockBadge className="top-4 left-4 text-xs px-2.5 py-1 rounded-md" />
            ) : discountPercent > 0 && (
              <div className="absolute top-4 left-4 bg-[#dc2626] text-white font-black text-xs px-2.5 py-1 rounded-md shadow-xs flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 fill-current" />
                <span>-{discountPercent}% OFF</span>
              </div>
            )}
          </ProductImageZoom>

          {/* Thumbnails */}
          {product.images && product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {product.images.map((img) => (
                <button
                  key={img.id}
                  onClick={() => setActiveImage(img.image_url)}
                  className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-lg border-2 overflow-hidden bg-gray-50 shrink-0 cursor-pointer ${
                    activeImage === img.image_url ? 'border-[#36135d]' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Image src={getAssetUrl(img.image_url)} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Details, Pricing, Actions */}
        <div className="md:col-span-6 flex flex-col justify-between space-y-5">
          <div>
            {/* Category (SKU is internal — shown only in the admin panel) */}
            <div className="text-xs mb-2 font-medium">
              <span className="text-purple-700 font-bold uppercase tracking-wider">
                {product.category?.name || 'General Product'}
              </span>
            </div>

            {/* Product Title */}
            <h1 className="text-xl sm:text-2xl font-black text-gray-900 leading-tight mb-3">
              {product.name}
            </h1>

            {/* Ratings & Stock Status */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs mb-4 pb-3.5 border-b border-gray-100">
              {/* Jumps to the reviews tab */}
              <button type="button" onClick={showReviews} className="flex items-center gap-1.5 hover:underline cursor-pointer whitespace-nowrap">
                {product.reviews_count > 0 ? (
                  <>
                    <StarRating value={Number(product.rating_avg)} />
                    <span className="font-bold text-gray-800">{Number(product.rating_avg).toFixed(1)}</span>
                    <span className="text-gray-400">({product.reviews_count} review{product.reviews_count === 1 ? '' : 's'})</span>
                  </>
                ) : (
                  <span className="font-semibold text-[#6d28d9]">Write a review</span>
                )}
              </button>
              <span className="text-gray-300 hidden sm:inline">|</span>
              <div className="whitespace-nowrap">
                {inStock ? (
                  <span className="text-emerald-700 font-bold flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 shrink-0" />
                    In Stock ({product.stock_quantity} available)
                  </span>
                ) : (
                  <span className="text-red-600 font-bold">Out of Stock</span>
                )}
              </div>
            </div>

            {/* Price Box */}
            <div className="bg-purple-50/60 rounded-xl p-4 border border-purple-100 mb-5">
              <div className="flex items-baseline gap-3">
                <span className="text-2xl sm:text-3xl font-black text-[#36135d]" aria-live="polite">
                  Rs. {formatRs(currentPrice * chosenQuantity)}
                </span>
                {discountAmount > 0 && (
                  <>
                    <span className="text-sm text-gray-400 line-through">
                      Rs. {formatRs(regularPrice * chosenQuantity)}
                    </span>
                    <span className="bg-[#dc2626] text-white text-xs font-bold px-2 py-0.5 rounded">
                      Save Rs. {formatRs(discountAmount * chosenQuantity)}
                    </span>
                  </>
                )}
              </div>
              {chosenQuantity > 1 && (
                <p className="text-xs text-gray-500 mt-1">
                  {chosenQuantity} × Rs. {formatRs(currentPrice)} each
                </p>
              )}
              <div className="flex items-center justify-between gap-2 mt-2 pt-2 border-t border-purple-100/70 flex-wrap">
                <p className="text-[11px] text-gray-500">
                  Inclusive of all taxes & warranty coverage.
                </p>
                <Link
                  href="/terms"
                  className="text-xs text-gray-500 hover:text-[#36135d] underline underline-offset-2 transition"
                >
                  Terms & Conditions Apply
                </Link>
              </div>
            </div>

            {/* Thyaga Voucher Benefit Callout */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 flex items-start gap-3 mb-5">
              <div className="p-2 rounded-lg bg-amber-100 text-amber-800 shrink-0">
                <Ticket className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-amber-900">Thyaga Gift Voucher Compatible</h4>
                <p className="text-[11px] text-amber-800/90 leading-relaxed">
                  You can use your physical or digital Thyaga Gift Voucher code at checkout to claim immediate discounts.
                </p>
              </div>
            </div>

            {/* Out of stock: leave an email to hear when it returns */}
            {!inStock && <RestockNotifyForm key={product.id} productSlug={product.slug} />}

            {/* Quantity Selector */}
            <div className="flex items-center justify-between sm:justify-start gap-4 mb-4 sm:mb-6">
              <span className="text-xs font-bold text-gray-700 uppercase tracking-wider">Quantity:</span>
              <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-white">
                <button
                  onClick={() => setQuantity(Math.max(minimum, chosenQuantity - 1))}
                  className="p-2 hover:bg-gray-100 text-gray-600 transition cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                  disabled={chosenQuantity <= minimum}
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 py-1.5 text-xs font-bold text-gray-800">{chosenQuantity}</span>
                <button
                  onClick={() => setQuantity(chosenQuantity + 1)}
                  className="p-2 hover:bg-gray-100 text-gray-600 transition cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                  disabled={chosenQuantity >= product.stock_quantity}
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
              {minimum > 1 && (
                <span className="text-[11px] font-semibold text-[#a7144c]">Minimum order: {minimum}</span>
              )}
            </div>

            {/* CTA Buttons */}
            <div className="grid grid-cols-[1fr_auto] sm:flex sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 mb-5 sm:mb-6">
              <button
                onClick={handleAddToCart}
                disabled={!inStock}
                className="sm:flex-1 w-full bg-[#36135d] hover:bg-[#250b42] text-white py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 shadow-md cursor-pointer disabled:opacity-50"
              >
                {isAdded ? <Check className="w-4 h-4 text-emerald-400" /> : <ShoppingBag className="w-4 h-4" />}
                <span>{isAdded ? 'Added to Cart!' : 'Add to Cart'}</span>
              </button>

              <button
                onClick={handleBuyNow}
                disabled={!inStock}
                className="col-span-2 sm:col-span-1 order-3 sm:order-2 sm:flex-1 w-full bg-[#a7144c] hover:bg-[#8c0f3f] text-white py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 shadow-md cursor-pointer disabled:opacity-50"
              >
                <Zap className="w-4 h-4" />
                <span>Buy Now</span>
              </button>

              <button
                type="button"
                onClick={() => product && toggleWishlist(product)}
                className={`order-2 sm:order-3 px-4 py-3.5 rounded-xl border transition flex items-center justify-center cursor-pointer shrink-0 ${
                  product && isInWishlist(product.id)
                    ? 'border-rose-200 bg-rose-50 text-rose-600'
                    : 'border-gray-200 text-gray-500 hover:text-rose-600 hover:bg-rose-50/50'
                }`}
                title={product && isInWishlist(product.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
                aria-label="Wishlist"
              >
                <Heart className={`w-5 h-5 ${product && isInWishlist(product.id) ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          {/* Delivery & Service Assurances */}
          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-gray-100 text-center">
            <div className="p-2 bg-gray-50 rounded-lg">
              <Truck className="w-4 h-4 text-emerald-600 mx-auto mb-1" />
              <span className="text-[10px] font-bold text-gray-700 block">Free Shipping</span>
              <span className="text-[9px] text-gray-400">Colombo 1–15 &gt; Rs. 2,999</span>
            </div>
            <div className="p-2 bg-gray-50 rounded-lg">
              <ShieldCheck className="w-4 h-4 text-blue-600 mx-auto mb-1" />
              <span className="text-[10px] font-bold text-gray-700 block">100% Genuine</span>
              <span className="text-[9px] text-gray-400">Direct from Thyaga</span>
            </div>
            <div className="p-2 bg-gray-50 rounded-lg">
              <RefreshCw className="w-4 h-4 text-rose-600 mx-auto mb-1" />
              <span className="text-[10px] font-bold text-gray-700 block">7 Days Return</span>
              <span className="text-[9px] text-gray-400">Easy replacement</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs: Description, Specifications, Reviews */}
      <div id="product-tabs" className="bg-white rounded-2xl border border-gray-200/80 shadow-xs overflow-hidden">
        <div className="flex overflow-x-auto no-scrollbar border-b border-gray-200">
          <button
            onClick={() => setActiveTab('desc')}
            className={`whitespace-nowrap shrink-0 px-4 sm:px-6 py-3 sm:py-3.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider transition border-b-2 cursor-pointer ${
              activeTab === 'desc'
                ? 'border-[#36135d] text-[#36135d] bg-purple-50/50'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            Description
          </button>
          <button
            onClick={() => setActiveTab('specs')}
            className={`whitespace-nowrap shrink-0 px-4 sm:px-6 py-3 sm:py-3.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider transition border-b-2 cursor-pointer ${
              activeTab === 'specs'
                ? 'border-[#36135d] text-[#36135d] bg-purple-50/50'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            <span className="sm:hidden">Details &amp; Specs</span>
            <span className="hidden sm:inline">Product Details &amp; Specs</span>
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`whitespace-nowrap shrink-0 px-4 sm:px-6 py-3 sm:py-3.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider transition border-b-2 cursor-pointer ${
              activeTab === 'reviews'
                ? 'border-[#36135d] text-[#36135d] bg-purple-50/50'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            <span className="sm:hidden">Reviews ({product.reviews_count ?? 0})</span>
            <span className="hidden sm:inline">Customer Reviews ({product.reviews_count ?? 0})</span>
          </button>
        </div>

        <div className="p-4 sm:p-6 text-sm text-gray-700 leading-relaxed break-words [&_table]:w-full [&_img]:max-w-full [&_img]:h-auto">
          {activeTab === 'desc' && (
            <div className="space-y-4">
              {product.short_description || product.description ? (
                <div
                  className="prose prose-xs sm:prose-sm text-gray-600 max-w-none text-xs sm:text-sm"
                  dangerouslySetInnerHTML={{ __html: sanitizeHtml(product.short_description || product.description || '') }}
                />
              ) : (
                <p className="text-xs sm:text-sm text-gray-600">
                  High quality authentic product sourced and distributed by Thyaga Mall.
                </p>
              )}
              {product.short_description && product.description && product.description !== product.short_description && (
                <div
                  className="prose prose-xs sm:prose-sm text-gray-600 max-w-none pt-4 border-t border-gray-100"
                  dangerouslySetInnerHTML={{ __html: sanitizeHtml(product.description) }}
                />
              )}
              <div className="pt-3">
                <Link
                  href="/terms"
                  className="text-xs text-gray-500 hover:text-[#36135d] underline underline-offset-2 transition"
                >
                  Terms & Conditions Apply
                </Link>
              </div>
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="font-semibold text-gray-500">Brand / Origin:</span>
                <span className="font-bold text-gray-900">Thyaga Mall Verified</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="font-semibold text-gray-500">Category:</span>
                <span className="font-bold text-gray-900">{product.category?.name}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="font-semibold text-gray-500">Availability:</span>
                <span className="font-bold text-emerald-700">Immediate Dispatch</span>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <ProductReviews slug={product.slug} />
          )}
        </div>
      </div>

      {/* Related Products Carousel / Grid */}
      {related.length > 0 && (
        <section className="my-8">
          <div className="mb-4">
            <h2 className="text-lg font-black text-gray-900">You May Also Like</h2>
            <p className="text-xs text-gray-500">Similar products from {product.category?.name || 'Thyaga Mall'}</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
            {related.slice(0, 6).map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
