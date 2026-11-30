/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { ArrowLeft, Calendar, Check, Users } from 'lucide-react';
import { SALON_IMAGE, TASTING_PACKAGES } from '../constants';
import { TastingPackage, TastingReservation } from '../types';

interface TastingsViewProps {
  onBackToShop: () => void;
  onReservationCreated: (reservation: TastingReservation) => void;
}

const TIME_SLOTS = ['5:30 PM · Sunset', '7:30 PM · Evening Salon', '8:30 PM · Late Sommelier'];

const TastingsView: React.FC<TastingsViewProps> = ({
  onBackToShop,
  onReservationCreated
}) => {
  const [selectedPackage, setSelectedPackage] = useState<TastingPackage>(TASTING_PACKAGES[0]);
  const [date, setDate] = useState('2026-12-05');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [guests, setGuests] = useState(4);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [dietaryNotes, setDietaryNotes] = useState('');
  const [confirmed, setConfirmed] = useState<TastingReservation | null>(null);

  const totalEstimate = selectedPackage.pricePerGuest * guests;

  const handleSelectPackage = (pkg: TastingPackage) => {
    setSelectedPackage(pkg);
    if (guests < pkg.minGuests) setGuests(pkg.minGuests);
    if (guests > pkg.maxGuests) setGuests(pkg.maxGuests);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerEmail.trim()) return;

    const reservation: TastingReservation = {
      id: `MDSJ-T-${Math.floor(1000 + Math.random() * 9000)}`,
      packageTitle: selectedPackage.title,
      date,
      timeSlot,
      guests,
      venue: selectedPackage.locationType,
      dietaryNotes: dietaryNotes.trim() || 'Standard pairing',
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      customerPhone: customerPhone.trim() || 'Upon confirmation',
      totalEstimate
    };

    setConfirmed(reservation);
    onReservationCreated(reservation);
  };

  return (
    <div className="mx-auto max-w-6xl px-3 sm:px-5 pt-6 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-zinc-200">
        <div>
          <button
            type="button"
            onClick={onBackToShop}
            className="inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-900 mb-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Shop
          </button>
          <h1 className="text-xl sm:text-2xl font-medium text-zinc-900 tracking-tight">
            Private Tastings · San Diego
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 mt-1">
            Intimate caviar, truffle, and sommelier pairings at our La Jolla salon, your residence, or private yacht.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
        {TASTING_PACKAGES.map((pkg) => {
          const isActive = selectedPackage.id === pkg.id;
          return (
            <button
              type="button"
              key={pkg.id}
              onClick={() => handleSelectPackage(pkg)}
              className={`text-left p-5 rounded-lg bg-white border transition-all flex flex-col justify-between ${
                isActive
                  ? 'border-zinc-900 ring-1 ring-[#E5B84B]'
                  : 'border-zinc-200 hover:border-zinc-300'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-[11px] text-zinc-500 mb-2">
                  <span>{pkg.locationType}</span>
                  <span>{pkg.duration}</span>
                </div>
                <h2 className="text-sm font-medium text-zinc-900">{pkg.title}</h2>
                <p className="text-xs text-zinc-500 mt-1.5 leading-relaxed">{pkg.description}</p>
                <ul className="mt-4 space-y-1.5 border-t border-zinc-100 pt-3">
                  {pkg.courses.map((course, idx) => (
                    <li key={idx} className="text-[11px] text-zinc-600 flex items-start gap-1.5">
                      <span className="text-[#C79A2B] font-bold">·</span>
                      <span>{course}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 pt-3 border-t border-zinc-100 flex items-baseline justify-between">
                <span className="text-sm font-medium text-zinc-900 tabular-nums">
                  ${pkg.pricePerGuest} <span className="text-xs font-normal text-zinc-500">/ guest</span>
                </span>
                <span className="text-[11px] text-zinc-400">
                  {pkg.minGuests}–{pkg.maxGuests} guests
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="bg-white border border-zinc-200 rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 bg-zinc-50 p-5 sm:p-6 border-b lg:border-b-0 lg:border-r border-zinc-200 flex flex-col justify-between">
          <div>
            <div className="aspect-[16/9] rounded-md overflow-hidden bg-zinc-200 mb-4">
              <img
                src={SALON_IMAGE}
                alt="MDSJ Private Tasting Salon in La Jolla"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-[11px] uppercase tracking-wider text-zinc-400">Selected Format</p>
            <h3 className="text-base font-medium text-zinc-900 mt-0.5">{selectedPackage.title}</h3>
            <p className="text-xs text-zinc-500 mt-1.5 leading-relaxed">
              Includes mother-of-pearl service ware, dedicated sommelier stewardship, and tailored pairing sheets.
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-zinc-200 space-y-1.5 text-xs">
            <div className="flex justify-between text-zinc-500">
              <span>Party Size</span>
              <span className="text-zinc-900 tabular-nums">
                {guests} × ${selectedPackage.pricePerGuest}
              </span>
            </div>
            <div className="flex justify-between text-sm font-medium text-zinc-900 pt-1">
              <span>Estimated Total</span>
              <span className="tabular-nums">${totalEstimate}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 p-5 sm:p-6">
          {confirmed ? (
            <div className="h-full flex flex-col justify-center py-6">
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-900 mb-2">
                <Check className="w-4 h-4 text-[#C79A2B]" />
                <span>Reservation Request Logged · {confirmed.id}</span>
              </div>
              <h3 className="text-lg font-medium text-zinc-900">
                Thank you, {confirmed.customerName}.
              </h3>
              <p className="text-xs sm:text-sm text-zinc-600 mt-2 leading-relaxed">
                Our San Diego tasting director will confirm availability for {confirmed.date} ({confirmed.timeSlot}) to{' '}
                <span className="font-medium text-zinc-900">{confirmed.customerEmail}</span> within 4 hours.
              </p>
              <button
                type="button"
                onClick={() => setConfirmed(null)}
                className="mt-6 self-start px-4 py-2 text-xs font-medium border border-zinc-300 rounded-md hover:border-zinc-900 transition-colors"
              >
                Book Another Date
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="text-sm font-medium text-zinc-900">Request Private Seating</h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] text-zinc-500 mb-1 flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> Date
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    min="2026-11-05"
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-zinc-50 border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-zinc-500 mb-1">Seating</label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-zinc-50 border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] text-zinc-500 mb-1 flex items-center gap-1">
                    <Users className="w-3 h-3" /> Guests ({selectedPackage.minGuests}–{selectedPackage.maxGuests})
                  </label>
                  <div className="flex items-center justify-between px-3 py-1.5 bg-zinc-50 border border-zinc-200 rounded-md">
                    <button
                      type="button"
                      onClick={() => setGuests(Math.max(selectedPackage.minGuests, guests - 1))}
                      className="text-sm text-zinc-600 hover:text-zinc-900 px-1"
                    >
                      −
                    </button>
                    <span className="text-xs font-medium text-zinc-900 tabular-nums">{guests}</span>
                    <button
                      type="button"
                      onClick={() => setGuests(Math.min(selectedPackage.maxGuests, guests + 1))}
                      className="text-sm text-zinc-600 hover:text-zinc-900 px-1"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Full name *"
                  className="w-full px-3 py-2 text-xs bg-zinc-50 border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
                />
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="Email address *"
                  className="w-full px-3 py-2 text-xs bg-zinc-50 border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="Phone (optional)"
                  className="w-full px-3 py-2 text-xs bg-zinc-50 border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
                />
                <input
                  type="text"
                  value={dietaryNotes}
                  onChange={(e) => setDietaryNotes(e.target.value)}
                  placeholder="Dietary preferences or venue address"
                  className="w-full px-3 py-2 text-xs bg-zinc-50 border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-[11px] text-zinc-400">
                  No immediate charge. San Diego concierge confirms within 4 hours.
                </span>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-zinc-900 text-white text-xs font-medium rounded-md hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  Request Tasting — ${totalEstimate}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default TastingsView;
