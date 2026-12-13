'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Truck } from 'lucide-react';

export default function DeliveryPartnerPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-5xl items-center gap-3">
          <Link href="/" className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Truck className="h-5 w-5 text-amber-600" />
              Delivery Partner Portal
            </h1>
            <p className="text-xs text-slate-500">
              Platform-managed delivery assignments, pickup verification, and earnings
            </p>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl p-4 sm:p-6">
        <div className="rounded-xl border border-slate-200 bg-white p-5 text-xs text-slate-600">
          No active delivery assignments in demo mode. When connected to Supabase, assigned
          platform-delivery suborders appear here with pickup instructions, customer drop-off, and
          OTP/photo proof of delivery.
        </div>
      </main>
    </div>
  );
}
