/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { BRAND_CITY, BRAND_EMAIL, BRAND_FOUNDER, BRAND_NAME, BRAND_PHONE } from '../constants';

interface ConciergeViewProps {
  onBackToShop: () => void;
}

const ConciergeView: React.FC<ConciergeViewProps> = ({ onBackToShop }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState('Custom Quote / Event Provisioning');
  const [budget, setBudget] = useState('$1,000 – $3,000');
  const [message, setMessage] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmittedRef(`MDSJ-Q-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <div className="mx-auto max-w-5xl px-3 sm:px-5 pt-6 pb-16">
      <div className="mb-6 pb-4 border-b border-zinc-200">
        <button
          type="button"
          onClick={onBackToShop}
          className="inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-900 mb-2 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Shop
        </button>
        <h1 className="text-xl sm:text-2xl font-medium text-zinc-900 tracking-tight">
          Private Concierge &amp; Custom Quotes
        </h1>
        <p className="text-xs sm:text-sm text-zinc-500 mt-1">
          Personalized culinary sourcing, corporate gifting, and bespoke event provisioning in San Diego.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white border border-zinc-200 rounded-lg p-5 sm:p-6 flex flex-col justify-between space-y-6">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-zinc-400">About the House</p>
            <h2 className="text-base font-medium text-zinc-900 mt-1">
              {BRAND_NAME} · {BRAND_CITY}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed mt-3">
              Founded by {BRAND_FOUNDER}, MDSJ curates rare epicurean provisions—Imperial Osetra caviar, Périgord truffle elixirs, coastal sage saffron honey, and 25-year Modena balsamic—paired with white-glove private hospitality across La Jolla, Del Mar, Rancho Santa Fe, and Coronado.
            </p>
          </div>

          <div className="pt-4 border-t border-zinc-100 space-y-2.5 text-xs">
            <div className="flex justify-between">
              <span className="text-zinc-400">Founder</span>
              <span className="text-zinc-900 font-medium">{BRAND_FOUNDER}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Direct Email</span>
              <a
                href={`mailto:${BRAND_EMAIL}`}
                className="text-zinc-900 hover:underline underline-offset-4"
              >
                {BRAND_EMAIL}
              </a>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Private Line</span>
              <span className="text-zinc-900 tabular-nums">{BRAND_PHONE}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">Cold-Chain Hours</span>
              <span className="text-zinc-900">Tue – Sun · 9 AM – 8 PM</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-lg p-5 sm:p-6">
          {submittedRef ? (
            <div className="py-10">
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-900 mb-2">
                <Check className="w-4 h-4 text-[#C79A2B]" />
                <span>Concierge Dossier Opened · {submittedRef}</span>
              </div>
              <h3 className="text-lg font-medium text-zinc-900">
                Thank you, {name}.
              </h3>
              <p className="text-xs sm:text-sm text-zinc-600 mt-2 leading-relaxed">
                {BRAND_FOUNDER} and the MDSJ Private Client Desk have received your custom quote request for{' '}
                <span className="font-medium text-zinc-900">{inquiryType}</span> and will reply to{' '}
                <span className="font-medium text-zinc-900">{email}</span> shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmittedRef(null);
                  setMessage('');
                }}
                className="mt-6 px-4 py-2 text-xs font-medium border border-zinc-300 rounded-md hover:border-zinc-900 transition-colors"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-sm font-medium text-zinc-900">Request a Custom Quote</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-zinc-500 mb-1">Service Type</label>
                  <select
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-zinc-50 border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
                  >
                    <option>Custom Quote / Event Provisioning</option>
                    <option>Corporate &amp; Executive Gifting</option>
                    <option>Yacht &amp; Private Aviation Galley</option>
                    <option>Rare Caviar / Truffle Allocation</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] text-zinc-500 mb-1">Estimated Scope</label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-zinc-50 border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
                  >
                    <option>$500 – $1,000</option>
                    <option>$1,000 – $3,000</option>
                    <option>$3,000 – $10,000</option>
                    <option>$10,000+ Bespoke Commission</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name *"
                  className="w-full px-3 py-2 text-xs bg-zinc-50 border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address *"
                  className="w-full px-3 py-2 text-xs bg-zinc-50 border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
                />
              </div>

              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone number (optional)"
                className="w-full px-3 py-2 text-xs bg-zinc-50 border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
              />

              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your event date, guest count, preferred caviar/truffle selections, or gifting details..."
                className="w-full px-3 py-2 text-xs bg-zinc-50 border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900 resize-none"
              />

              <button
                type="submit"
                className="w-full py-2.5 bg-zinc-900 text-white text-xs font-medium rounded-md hover:bg-zinc-800 transition-colors"
              >
                Send Concierge Request
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConciergeView;
