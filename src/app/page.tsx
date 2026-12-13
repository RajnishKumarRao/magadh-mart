'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Search, Star, Clock, CheckCircle2, X, ShoppingBag, Truck, Store } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { getDictionary, type Locale } from '@/lib/i18n/dictionaries';
import { formatINR, formatIST, getFreshnessLevel } from '@/lib/format';
import {
  DEMO_CATEGORIES,
  DEMO_CENTRAL_PRODUCTS,
  DEMO_SHOPS,
  type DemoCentralProduct,
  type DemoSellerOffer,
} from '@/lib/demo-data';
import {
  buildMultiShopOrderPreview,
  type CartLineItem,
  type FulfillmentMethod,
} from '@/lib/cart-engine';

export default function HomePage() {
  const [locale, setLocale] = useState<Locale>('en');
  const [selectedCity, setSelectedCity] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [cart, setCart] = useState<CartLineItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [fulfillmentByShop, setFulfillmentByShop] = useState<Record<string, FulfillmentMethod>>({});
  const [checkoutSuccess, setCheckoutSuccess] = useState<string | null>(null);
  const [nowMs, setNowMs] = useState<number | undefined>(undefined);
  const [categories, setCategories] = useState(DEMO_CATEGORIES);
  const [shops, setShops] = useState(DEMO_SHOPS);

  useEffect(() => {
    setNowMs(Date.now());
    fetch('/api/catalog')
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data.categories) && data.categories.length > 0) {
          setCategories(data.categories);
        }
        if (Array.isArray(data.shops) && data.shops.length > 0) {
          setShops(data.shops);
        }
      })
      .catch(() => {});
  }, []);

  const t = getDictionary(locale);

  const filteredShops = useMemo(() => {
    return shops.filter((s) => {
      if (selectedCity !== 'All' && s.city !== selectedCity) return false;
      if (selectedCategory !== 'all' && s.category !== selectedCategory) return false;
      return true;
    });
  }, [shops, selectedCity, selectedCategory]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DEMO_CENTRAL_PRODUCTS.filter((p) => {
      if (selectedCategory !== 'all' && p.categorySlug !== selectedCategory) return false;
      if (q && !p.name.toLowerCase().includes(q) && !p.brand.toLowerCase().includes(q)) {
        return false;
      }
      if (selectedCity !== 'All') {
        return p.offers.some((o) => o.shopCity === selectedCity);
      }
      return true;
    });
  }, [selectedCategory, searchQuery, selectedCity]);

  const handleAddToCart = (product: DemoCentralProduct, offer: DemoSellerOffer) => {
    setCheckoutSuccess(null);
    setCart((prev) => {
      const existing = prev.find((i) => i.sellerProductId === offer.sellerProductId);
      if (existing) {
        return prev.map((i) =>
          i.sellerProductId === offer.sellerProductId ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          sellerProductId: offer.sellerProductId,
          productId: product.id,
          productName: `${product.brand} ${product.name} (${product.packageSize} ${product.unit})`,
          shopId: offer.shopId,
          shopName: offer.shopName,
          unitPrice: offer.sellingPrice,
          quantity: 1,
          shopkeeperDeliveryFee: offer.shopkeeperDeliveryFee,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const orderPreview = useMemo(
    () => buildMultiShopOrderPreview(cart, fulfillmentByShop, 5, 0),
    [cart, fulfillmentByShop]
  );

  const handlePlaceDemoOrder = async () => {
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: cart, fulfillmentByShop }),
      });
      const data = await res.json();
      if (res.ok) {
        const parentId = `MM-${Date.now().toString().slice(-6)}`;
        setCheckoutSuccess(
          `Parent Order ${parentId} created with ${data.parentOrder.suborderCount} independent seller suborder(s) totaling ${formatINR(data.parentOrder.grandTotal)}.`
        );
        setCart([]);
      }
    } catch {
      setCheckoutSuccess('Could not reach order server. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar
        locale={locale}
        onLocaleChange={setLocale}
        selectedCity={selectedCity}
        onCityChange={setSelectedCity}
        cartCount={cart.reduce((s, i) => s + i.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Hero & Search */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
              {t.hero.badge}
            </span>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {t.hero.title}
            </h1>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">{t.hero.subtitle}</p>

            <div className="mt-5 flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.hero.searchPlaceholder}
                  className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
                />
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                selectedCategory === 'all'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {locale === 'hi' ? 'सभी श्रेणियाँ' : 'All Categories'}
            </button>
            {categories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                  selectedCategory === cat.slug
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat.icon} {locale === 'hi' ? cat.nameHi : cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6">
        {/* Featured Local Shops */}
        <section>
          <h2 className="text-lg font-bold text-slate-900">
            {locale === 'hi' ? 'प्रमुख स्थानीय दुकानें' : 'Featured Local Shops'}
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredShops.map((shop) => (
              <div
                key={shop.id}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-amber-300"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-semibold text-slate-900 text-sm">{shop.name}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {shop.city} ({shop.postalCode})
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                    <Star className="h-3 w-3 fill-emerald-600 text-emerald-600" />
                    {shop.rating}
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-600 line-clamp-2">{shop.address}</p>
                <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] font-medium">
                  {shop.supportsShopkeeperDelivery && (
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-700">
                      Shop Delivery ({formatINR(shop.shopkeeperDeliveryFee)})
                    </span>
                  )}
                  {shop.supportsCustomerPickup && (
                    <span className="rounded bg-amber-50 px-2 py-0.5 text-amber-800">
                      Store Pickup
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Central Products with Multi-Seller Price Comparison */}
        <section>
          <h2 className="text-lg font-bold text-slate-900">
            {locale === 'hi' ? 'प्रोडक्ट्स और दुकानों के दामों की तुलना' : 'Products & Multi-Shop Price Comparison'}
          </h2>
          <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const bestPrice = Math.min(...product.offers.map((o) => o.sellingPrice));
              return (
                <div
                  key={product.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="font-semibold uppercase tracking-wide text-amber-700">
                        {product.brand}
                      </span>
                      <span>
                        {product.packageSize} {product.unit}
                      </span>
                    </div>
                    <h3 className="mt-1 text-base font-bold text-slate-900">
                      {locale === 'hi' ? product.nameHi : product.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600">{product.description}</p>

                    {/* Seller Offers Comparison */}
                    <div className="mt-4 space-y-2.5">
                      <div className="text-xs font-semibold text-slate-700">
                        {t.product.compareOffers} ({product.offers.length})
                      </div>
                      {product.offers.map((offer) => {
                        const freshness = getFreshnessLevel(offer.stockUpdatedAt, 3, 14, nowMs);
                        return (
                          <div
                            key={offer.sellerProductId}
                            className="rounded-lg border border-slate-200 bg-slate-50 p-3"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div>
                                <div className="text-xs font-semibold text-slate-900">
                                  {offer.shopName}
                                </div>
                                <div className="text-[11px] text-slate-500">{offer.shopCity}</div>
                              </div>
                              <div className="text-right">
                                <div className="text-sm font-bold text-slate-900">
                                  {formatINR(offer.sellingPrice)}
                                  {offer.sellingPrice === bestPrice && product.offers.length > 1 && (
                                    <span className="ml-1.5 rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800">
                                      {t.product.bestPrice}
                                    </span>
                                  )}
                                </div>
                                <div className="text-[11px] text-slate-400 line-through">
                                  {formatINR(offer.mrp)}
                                </div>
                              </div>
                            </div>

                            {/* Independent Price & Stock Timestamps */}
                            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-2 text-[10px] text-slate-500">
                              <span className="inline-flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {t.product.stockUpdated}: {formatIST(offer.stockUpdatedAt, locale)}
                              </span>
                              <span
                                className={`font-semibold ${
                                  freshness === 'recent'
                                    ? 'text-emerald-700'
                                    : freshness === 'days_ago'
                                      ? 'text-amber-700'
                                      : 'text-rose-700'
                                }`}
                              >
                                {freshness === 'recent'
                                  ? t.product.freshnessRecent
                                  : freshness === 'days_ago'
                                    ? t.product.freshnessDays
                                    : t.product.freshnessOutdated}
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleAddToCart(product, offer)}
                              className="mt-2.5 w-full rounded-lg bg-slate-900 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                            >
                              {t.product.addToCart}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Multi-Shop Cart & Suborder Split Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/40 backdrop-blur-xs">
          <div className="flex h-full w-full max-w-md flex-col bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div className="flex items-center gap-2 font-bold text-slate-900">
                <ShoppingBag className="h-5 w-5 text-amber-600" />
                {t.nav.cart} ({cart.reduce((s, i) => s + i.quantity, 0)})
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {checkoutSuccess && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900">
                  <div className="flex items-center gap-1.5 font-bold">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    Order Placed (Demo)
                  </div>
                  <p className="mt-1">{checkoutSuccess}</p>
                </div>
              )}

              {cart.length === 0 ? (
                <p className="text-center text-sm text-slate-500 py-12">
                  Your multi-shop cart is empty. Add items from any local shop.
                </p>
              ) : (
                orderPreview.suborders.map((sub) => (
                  <div
                    key={sub.shopId}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                        <Store className="h-4 w-4 text-amber-600" />
                        {sub.shopName}
                      </div>
                      <span className="text-[11px] font-medium text-slate-500">
                        Suborder
                      </span>
                    </div>

                    {sub.items.map((item) => (
                      <div key={item.sellerProductId} className="flex justify-between text-xs">
                        <span className="text-slate-700">
                          {item.productName} × {item.quantity}
                        </span>
                        <span className="font-semibold text-slate-900">
                          {formatINR(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    ))}

                    <div className="border-t border-slate-200 pt-2">
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        <Truck className="inline h-3 w-3 mr-1" />
                        Fulfillment Method
                      </label>
                      <select
                        value={sub.fulfillmentMethod}
                        onChange={(e) =>
                          setFulfillmentByShop((prev) => ({
                            ...prev,
                            [sub.shopId]: e.target.value as FulfillmentMethod,
                          }))
                        }
                        className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs"
                      >
                        <option value="shopkeeper_delivery">{t.fulfillment.shopkeeper_delivery}</option>
                        <option value="customer_pickup">{t.fulfillment.customer_pickup}</option>
                        <option value="platform_delivery">{t.fulfillment.platform_delivery}</option>
                      </select>
                    </div>

                    <div className="flex justify-between text-xs font-semibold text-slate-800 pt-1">
                      <span>Delivery: {formatINR(sub.deliveryCharge)}</span>
                      <span>Suborder Total: {formatINR(sub.total)}</span>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-slate-200 p-5 space-y-3 bg-white">
                <div className="flex justify-between text-sm font-bold text-slate-900">
                  <span>Parent Order Total ({orderPreview.suborders.length} shops)</span>
                  <span>{formatINR(orderPreview.grandTotal)}</span>
                </div>
                <button
                  type="button"
                  onClick={handlePlaceDemoOrder}
                  className="w-full rounded-xl bg-amber-600 py-3 text-sm font-bold text-white hover:bg-amber-700"
                >
                  Confirm Multi-Shop Order
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
