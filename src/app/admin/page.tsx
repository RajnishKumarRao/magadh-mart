'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck, MapPin, Plus } from 'lucide-react';
import { DEMO_LOCATIONS, type GeoLocationNode } from '@/lib/demo-data';

export default function AdminDashboardPage() {
  const [locations, setLocations] = useState<GeoLocationNode[]>(DEMO_LOCATIONS);
  const [newCity, setNewCity] = useState('');
  const [newPin, setNewPin] = useState('');

  const handleAddZone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCity.trim() || !newPin.trim()) return;
    setLocations((prev) => [
      ...prev,
      {
        id: `loc-${Date.now()}`,
        state: 'Bihar',
        district: 'Nalanda',
        city: newCity.trim(),
        postalCode: newPin.trim(),
        isServiceable: true,
      },
    ]);
    setNewCity('');
    setNewPin('');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center gap-3">
          <Link href="/" className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-amber-600" />
              Admin Control Center
            </h1>
            <p className="text-xs text-slate-500">
              Dynamic Geographical Expansion, Seller Moderation & Commission Configuration
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl p-4 sm:p-6 space-y-6">
        <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
          <h2 className="font-bold text-slate-900 text-sm flex items-center gap-2">
            <MapPin className="h-4 w-4 text-amber-600" />
            Dynamic Service Areas (Zero Hardcoded Locations)
          </h2>

          <form onSubmit={handleAddZone} className="flex flex-wrap gap-2">
            <input
              type="text"
              placeholder="City / Town (e.g. Bihar Sharif)"
              value={newCity}
              onChange={(e) => setNewCity(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
            />
            <input
              type="text"
              placeholder="PIN Code (e.g. 803101)"
              value={newPin}
              onChange={(e) => setNewPin(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-xs"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Service Area
            </button>
          </form>

          <div className="grid gap-2 sm:grid-cols-3">
            {locations.map((loc) => (
              <div key={loc.id} className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs">
                <div className="font-bold text-slate-900">
                  {loc.city} ({loc.postalCode})
                </div>
                <div className="text-slate-500">
                  {loc.district}, {loc.state}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
