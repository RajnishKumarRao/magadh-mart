'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Store, Package, Upload, ClipboardList, ShieldAlert } from 'lucide-react';
import { formatINR } from '@/lib/format';

export default function SellerDashboardPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'import' | 'orders'>('overview');
  const [importSummary, setImportSummary] = useState<{
    total: number;
    success: number;
    failed: number;
  } | null>(null);

  const handleDemoCsvImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    // Simulates partial-success row-level validation
    setImportSummary({ total: 25, success: 23, failed: 2 });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Store className="h-5 w-5 text-amber-600" />
                Seller Dashboard — Magadh Kirana & General Store
              </h1>
              <p className="text-xs text-slate-500">Status: Approved • Rajgir (803116)</p>
            </div>
          </div>
          <div className="flex gap-2">
            {(['overview', 'products', 'import', 'orders'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize ${
                  activeTab === tab
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl p-4 sm:p-6 space-y-6">
        {activeTab === 'overview' && (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: 'Total Sales (Demo)', value: formatINR(48250) },
                { label: 'Pending Suborders', value: '4' },
                { label: 'Completed Orders', value: '142' },
                { label: 'Platform Commission (5%)', value: formatINR(2412.5) },
              ].map((kpi) => (
                <div key={kpi.label} className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="text-xs font-medium text-slate-500">{kpi.label}</div>
                  <div className="mt-1 text-2xl font-bold text-slate-900">{kpi.value}</div>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900 flex items-start gap-2.5">
              <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold">Team-Assisted Management Transparency</div>
                <p className="mt-0.5">
                  Field Executive <strong>Ravi Kumar (FE-102)</strong> is authorized for{' '}
                  <code>can_add_products</code> and <code>can_upload_images</code>. All changes are
                  logged in your shop audit history.
                </p>
              </div>
            </div>
          </>
        )}

        {activeTab === 'products' && (
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-slate-900 flex items-center gap-2">
                <Package className="h-4 w-4 text-amber-600" />
                Active Listings (Independent Price & Stock Timestamps)
              </h2>
            </div>
            <p className="text-xs text-slate-600">
              You are never forced to update prices or stock daily. Update anytime; customers see
              when your price and stock were last updated.
            </p>
          </div>
        )}

        {activeTab === 'import' && (
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <h2 className="font-bold text-slate-900 flex items-center gap-2">
              <Upload className="h-4 w-4 text-amber-600" />
              Bulk CSV/Excel Catalogue Import
            </h2>
            <p className="text-xs text-slate-600">
              Valid rows are imported immediately while invalid rows receive clear row-level error
              messages (partial success supported).
            </p>
            <input
              type="file"
              accept=".csv,.xlsx"
              onChange={handleDemoCsvImport}
              className="block text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-slate-900 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white"
            />
            {importSummary && (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
                Import Complete: {importSummary.success}/{importSummary.total} rows imported,{' '}
                {importSummary.failed} rows flagged for correction.
              </div>
            )}
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-bold text-slate-900 flex items-center gap-2">
              <ClipboardList className="h-4 w-4 text-amber-600" />
              Seller Suborders
            </h2>
            <p className="mt-2 text-xs text-slate-600">
              Manage your shop&apos;s independent suborders: Accept, Prepare, Mark Ready for Pickup,
              or Dispatch.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
