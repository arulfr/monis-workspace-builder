'use client';

import { useState } from 'react';
import { CheckCircle2, X, Calendar, Truck } from 'lucide-react';
import { DESKS, CHAIRS, ACCESSORIES } from '@/data/catalog';
import { useWorkspaceStore } from '@/store/useWorkspaceStore';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CheckoutModal({ isOpen, onClose }: CheckoutModalProps) {
  const { selectedDeskId, selectedChairId, selectedAccessoryIds, rentalWeeks, setRentalWeeks } =
    useWorkspaceStore();
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const desk = DESKS.find((d) => d.id === selectedDeskId)!;
  const chair = CHAIRS.find((c) => c.id === selectedChairId)!;
  const accessories = ACCESSORIES.filter((a) => selectedAccessoryIds.includes(a.id));

  const weeklySubtotal =
    desk.weeklyPrice +
    chair.weeklyPrice +
    accessories.reduce((sum, item) => sum + item.weeklyPrice, 0);

  const discountRate = rentalWeeks >= 4 ? 0.15 : 0;
  const totalAmount = Math.round(weeklySubtotal * rentalWeeks * (1 - discountRate));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h2 className="text-lg font-bold text-slate-900">Your Bali Workspace Setup</h2>
          <button
            onClick={() => {
              setSubmitted(false);
              onClose();
            }}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="mx-auto mb-3 h-12 w-12 text-emerald-500" />
            <h3 className="text-xl font-bold text-slate-900">Setup Reserved!</h3>
            <p className="mt-2 text-sm text-slate-600">
              Our Canggu & Ubud delivery team will set up your workspace within 24 hours.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="mt-6 rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Back to Designer
            </button>
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            {/* Duration Picker */}
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <Calendar className="h-3.5 w-3.5" /> Rental Duration
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 4].map((wk) => (
                  <button
                    key={wk}
                    onClick={() => setRentalWeeks(wk)}
                    className={`rounded-xl border py-2 text-sm font-medium transition ${
                      rentalWeeks === wk
                        ? 'border-amber-500 bg-amber-50 text-amber-900'
                        : 'border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {wk} {wk === 1 ? 'Week' : 'Weeks'}
                    {wk === 4 && <span className="block text-[11px] text-emerald-600">Save 15%</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Itemized List */}
            <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm">
              <div className="flex justify-between py-2">
                <span className="font-medium text-slate-800">{desk.name}</span>
                <span className="text-slate-600">${desk.weeklyPrice}/wk</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="font-medium text-slate-800">{chair.name}</span>
                <span className="text-slate-600">${chair.weeklyPrice}/wk</span>
              </div>
              {accessories.map((acc) => (
                <div key={acc.id} className="flex justify-between py-2">
                  <span className="text-slate-700">{acc.name}</span>
                  <span className="text-slate-600">${acc.weeklyPrice}/wk</span>
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="flex items-center justify-between rounded-xl bg-slate-900 p-4 text-white">
              <div>
                <p className="text-xs text-slate-400">
                  Total for {rentalWeeks} {rentalWeeks === 1 ? 'week' : 'weeks'}
                </p>
                <p className="text-2xl font-bold">${totalAmount} USD</p>
              </div>
              <button
                onClick={() => setSubmitted(true)}
                className="flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-amber-400"
              >
                <Truck className="h-4 w-4" /> Confirm Rental
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}