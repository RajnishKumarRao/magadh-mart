'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Briefcase, CheckCircle2, Lock } from 'lucide-react';
import { authorizeExecutiveAction, type ExecutiveAssignment } from '@/lib/rbac';

const DEMO_ASSIGNMENT: ExecutiveAssignment = {
  assignmentId: 'assign-1',
  executiveId: 'exec-102',
  shopId: 'shop-1',
  isActive: true,
  permissions: {
    can_view_shop: true,
    can_edit_shop: false,
    can_add_products: true,
    can_edit_products: true,
    can_upload_images: true,
    can_update_prices: false,
    can_update_stock: false,
    can_import_catalogue: false,
    can_view_orders: false,
    can_manage_orders: false,
  },
};

export default function ExecutiveDashboardPage() {
  const [actionResult, setActionResult] = useState<string | null>(null);

  const testPermission = (perm: keyof ExecutiveAssignment['permissions']) => {
    const check = authorizeExecutiveAction(DEMO_ASSIGNMENT, perm);
    setActionResult(
      check.allowed
        ? `Authorized: ${perm} is permitted for this assigned shop.`
        : `Blocked: ${check.reason}`
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-5xl items-center gap-3">
          <Link href="/" className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-amber-600" />
              Field Executive Mobile Dashboard
            </h1>
            <p className="text-xs text-slate-500">
              Assigned Territory: Nalanda District • Zero arbitrary executive limits
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl p-4 sm:p-6 space-y-6">
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <h2 className="font-bold text-slate-900 text-sm">
            Assigned Shop: Magadh Kirana & General Store (Rajgir)
          </h2>
          <p className="text-xs text-slate-600">
            Granular permissions are enforced on the server and database. Test permission
            enforcement below:
          </p>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => testPermission('can_add_products')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Add Product (Allowed)
            </button>
            <button
              type="button"
              onClick={() => testPermission('can_update_prices')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-2 text-xs font-semibold text-white hover:bg-rose-700"
            >
              <Lock className="h-3.5 w-3.5" />
              Update Price (Restricted)
            </button>
          </div>

          {actionResult && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs font-medium text-slate-800">
              {actionResult}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
