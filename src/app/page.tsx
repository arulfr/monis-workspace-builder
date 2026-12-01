'use client';

import { useState } from 'react';
import { Sparkles, Check, ShoppingBag } from 'lucide-react';
import { DESKS, CHAIRS, ACCESSORIES } from '@/data/catalog';
import { useWorkspaceStore } from '@/store/useWorkspaceStore';
import WorkspaceCanvas from '@/components/WorkspaceCanvas';
import CheckoutModal from '@/components/CheckoutModal';

export default function HomePage() {
  const {
    selectedDeskId,
    selectedChairId,
    selectedAccessoryIds,
    setDesk,
    setChair,
    toggleAccessory,
    applyPreset,
  } = useWorkspaceStore();

  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const desk = DESKS.find((d) => d.id === selectedDeskId)!;
  const chair = CHAIRS.find((c) => c.id === selectedChairId)!;
  const weeklyTotal =
    desk.weeklyPrice +
    chair.weeklyPrice +
    ACCESSORIES.filter((a) => selectedAccessoryIds.includes(a.id)).reduce(
      (sum, item) => sum + item.weeklyPrice,
      0
    );

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div>
            <span className="text-lg font-extrabold tracking-tight text-slate-900">
              monis<span className="text-amber-500">.rent</span>
            </span>
            <p className="text-xs text-slate-500">Visual Bali Workspace Configurator</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => applyPreset('nomad')}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              Light Nomad Preset
            </button>
            <button
              onClick={() => applyPreset('pro-dev')}
              className="flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-400" /> Pro Dev Setup
            </button>
          </div>
        </div>
      </header>

      {/* Main Builder Grid */}
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 lg:grid-cols-12">
        {/* Left: Interactive Visual Preview */}
        <div className="space-y-4 lg:col-span-7">
          <WorkspaceCanvas />

          {/* Sticky Summary Bar */}
          <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div>
              <p className="text-xs font-medium text-slate-500">Estimated Weekly Rental</p>
              <p className="text-2xl font-extrabold text-slate-900">
                ${weeklyTotal} <span className="text-sm font-normal text-slate-500">/ week</span>
              </p>
            </div>
            <button
              onClick={() => setCheckoutOpen(true)}
              className="flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-slate-950 shadow-sm transition hover:bg-amber-400"
            >
              <ShoppingBag className="h-4 w-4" /> Rent This Setup
            </button>
          </div>
        </div>

        {/* Right: Configurator Controls */}
        <div className="space-y-6 lg:col-span-5">
          {/* 1. Desk Selection */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-500">
              1. Choose Your Desk
            </h2>
            <div className="space-y-2.5">
              {DESKS.map((item) => {
                const active = item.id === selectedDeskId;
                return (
                  <button
                    key={item.id}
                    onClick={() => setDesk(item.id)}
                    className={`flex w-full items-center justify-between rounded-xl border p-3.5 text-left transition ${
                      active
                        ? 'border-amber-500 bg-amber-50/70 ring-1 ring-amber-500'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{item.name}</p>
                      <p className="text-xs text-slate-500">{item.dimensions}</p>
                    </div>
                    <span className="text-sm font-bold text-slate-900">${item.weeklyPrice}/wk</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 2. Chair Selection */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-500">
              2. Choose Your Chair
            </h2>
            <div className="space-y-2.5">
              {CHAIRS.map((item) => {
                const active = item.id === selectedChairId;
                return (
                  <button
                    key={item.id}
                    onClick={() => setChair(item.id)}
                    className={`flex w-full items-center justify-between rounded-xl border p-3.5 text-left transition ${
                      active
                        ? 'border-amber-500 bg-amber-50/70 ring-1 ring-amber-500'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{item.name}</p>
                      <p className="text-xs text-slate-500">{item.tagline}</p>
                    </div>
                    <span className="text-sm font-bold text-slate-900">${item.weeklyPrice}/wk</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 3. Accessories */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-500">
              3. Add Workspace Gear
            </h2>
            <div className="grid grid-cols-1 gap-2">
              {ACCESSORIES.map((item) => {
                const selected = selectedAccessoryIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    onClick={() => toggleAccessory(item.id)}
                    className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition ${
                      selected
                        ? 'border-emerald-500 bg-emerald-50/60 text-slate-900'
                        : 'border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-md border ${
                          selected
                            ? 'border-emerald-600 bg-emerald-600 text-white'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {selected && <Check className="h-3.5 w-3.5" />}
                      </span>
                      <span className="text-sm font-medium">{item.name}</span>
                    </div>
                    <span className="text-xs font-semibold text-slate-600">+${item.weeklyPrice}/wk</span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      <CheckoutModal isOpen={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    </main>
  );
}