'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, ShoppingCart, Globe, Store, ShieldCheck, Briefcase, Truck } from 'lucide-react';
import { getDictionary, type Locale } from '@/lib/i18n/dictionaries';
import { DEMO_LOCATIONS } from '@/lib/demo-data';

interface NavbarProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  selectedCity: string;
  onCityChange: (city: string) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({
  locale,
  onLocaleChange,
  selectedCity,
  onCityChange,
  cartCount,
  onOpenCart,
}: NavbarProps) {
  const t = getDictionary(locale);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <img
            src="/logo.jpg"
            alt={t.brand.name}
            className="h-10 w-10 rounded-xl object-cover shadow-sm"
          />
          <div>
            <div className="text-lg font-bold tracking-tight text-slate-900 leading-none">
              {t.brand.name}
            </div>
            <div className="text-[9px] sm:text-[11px] font-medium text-slate-600 mt-0.5 whitespace-nowrap">
              {t.brand.tagline}
            </div>
          </div>
        </Link>

        {/* Dynamic Location Selector */}
        <div className="hidden md:flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5">
          <MapPin className="h-4 w-4 text-amber-600 shrink-0" />
          <select
            aria-label={t.nav.selectLocation}
            value={selectedCity}
            onChange={(e) => onCityChange(e.target.value)}
            className="bg-transparent text-sm font-medium text-slate-800 focus:outline-none"
          >
            <option value="All">{locale === 'hi' ? 'सभी क्षेत्र' : 'All Service Areas'}</option>
            {DEMO_LOCATIONS.map((loc) => (
              <option key={loc.id} value={loc.city}>
                {loc.city} ({loc.postalCode}) — {loc.district}
              </option>
            ))}
          </select>
        </div>

        {/* Role Portals & Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <nav className="hidden lg:flex items-center gap-1 text-xs font-medium text-slate-600">
            <Link href="/seller" className="flex items-center gap-1 rounded-md px-2.5 py-1.5 hover:bg-slate-100">
              <Store className="h-3.5 w-3.5" />
              {t.nav.sellerPortal}
            </Link>
            <Link href="/executive" className="flex items-center gap-1 rounded-md px-2.5 py-1.5 hover:bg-slate-100">
              <Briefcase className="h-3.5 w-3.5" />
              {t.nav.executivePortal}
            </Link>
            <Link href="/delivery" className="flex items-center gap-1 rounded-md px-2.5 py-1.5 hover:bg-slate-100">
              <Truck className="h-3.5 w-3.5" />
              {t.nav.deliveryPortal}
            </Link>
            <Link href="/admin" className="flex items-center gap-1 rounded-md px-2.5 py-1.5 hover:bg-slate-100">
              <ShieldCheck className="h-3.5 w-3.5" />
              {t.nav.adminPortal}
            </Link>
          </nav>

          {/* Language Switcher */}
          <button
            type="button"
            onClick={() => onLocaleChange(locale === 'en' ? 'hi' : 'en')}
            className="flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Globe className="h-3.5 w-3.5 text-slate-500" />
            {locale === 'en' ? 'हिन्दी' : 'EN'}
          </button>

          {/* Cart Button */}
          <button
            type="button"
            onClick={onOpenCart}
            className="relative flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>{t.nav.cart}</span>
            {cartCount > 0 && (
              <span className="ml-0.5 rounded-full bg-amber-500 px-1.5 py-0.5 text-[10px] font-bold text-slate-950">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
