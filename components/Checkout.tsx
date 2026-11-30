/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { CartItem } from '../types';
import { BRAND_EMAIL, BRAND_PHONE } from '../constants';

interface CheckoutProps {
  items: CartItem[];
  onBack: () => void;
  onOrderComplete: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ items, onBack, onOrderComplete }) => {
  const [deliveryMethod, setDeliveryMethod] = useState<'courier' | 'pickup' | 'air'>('courier');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'concierge'>('card');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('San Diego');
  const [postalCode, setPostalCode] = useState('92037');
  const [giftNote, setGiftNote] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);
  const [orderSnapshot, setOrderSnapshot] = useState<{ items: CartItem[]; total: number } | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.variant.price * item.quantity, 0);
  const shippingCost = subtotal >= 250 || deliveryMethod === 'pickup' ? 0 : 35;
  const total = subtotal + shippingCost;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !email.trim()) return;

    const generatedId = `MDSJ-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderSnapshot({ items: [...items], total });
    setConfirmedOrderId(generatedId);
    onOrderComplete();
  };

  if (confirmedOrderId && orderSnapshot) {
    return (
      <div className="mx-auto max-w-2xl px-3 sm:px-5 pt-8 pb-16">
        <div className="bg-white border border-zinc-200 rounded-lg p-6 sm:p-8">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-900 mb-3">
            <Check className="w-4 h-4 text-[#C79A2B]" />
            <span>Order #{confirmedOrderId} Confirmed</span>
          </div>

          <h1 className="text-xl font-medium text-zinc-900">
            Thank you for your order, {firstName}.
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 mt-1.5">
            Your cold-chain courier confirmation has been prepared for{' '}
            <span className="text-zinc-900 font-medium">{email}</span>.
          </p>

          <div className="mt-6 p-4 bg-zinc-50 rounded-md border border-zinc-200/70 space-y-3">
            {orderSnapshot.items.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center text-xs">
                <div>
                  <span className="font-medium text-zinc-900">{item.product.name}</span>
                  <span className="block text-zinc-500">
                    {item.variant.label} ({item.variant.weight}) × {item.quantity}
                  </span>
                </div>
                <span className="font-medium text-zinc-900 tabular-nums">
                  ${item.variant.price * item.quantity}
                </span>
              </div>
            ))}
            <div className="pt-3 border-t border-zinc-200 flex justify-between text-sm font-medium text-zinc-900">
              <span>Total Paid</span>
              <span className="tabular-nums">${orderSnapshot.total} USD</span>
            </div>
          </div>

          {giftNote && (
            <div className="mt-4 p-3 bg-zinc-50 border border-zinc-200/70 rounded-md text-xs text-zinc-600">
              <span className="font-medium text-zinc-900">Enclosure Note: </span>“{giftNote}”
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-zinc-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-[11px] text-zinc-400">
              Concierge: {BRAND_EMAIL} · {BRAND_PHONE}
            </span>
            <button
              type="button"
              onClick={onBack}
              className="px-5 py-2.5 bg-zinc-900 text-white text-xs font-medium rounded-md hover:bg-zinc-800 transition-colors"
            >
              Return to Shop
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-3 sm:px-5 pt-6 pb-16">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-900 mb-6 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Shop
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form onSubmit={handleSubmitOrder} className="lg:col-span-7 bg-white border border-zinc-200 rounded-lg p-5 sm:p-6 space-y-6">
          <h1 className="text-lg font-medium text-zinc-900">Checkout</h1>

          <div>
            <p className="text-xs font-medium text-zinc-700 mb-2">Delivery Method</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {[
                { id: 'courier' as const, label: 'San Diego Courier', sub: 'Same-day chilled' },
                { id: 'pickup' as const, label: 'La Jolla Salon', sub: 'Private pickup' },
                { id: 'air' as const, label: 'Priority Overnight', sub: 'Insulated air' }
              ].map((opt) => (
                <button
                  type="button"
                  key={opt.id}
                  onClick={() => setDeliveryMethod(opt.id)}
                  className={`p-3 text-left rounded-md border transition-colors ${
                    deliveryMethod === opt.id
                      ? 'border-zinc-900 bg-zinc-50'
                      : 'border-zinc-200 hover:border-zinc-300'
                  }`}
                >
                  <span className="block text-xs font-medium text-zinc-900">{opt.label}</span>
                  <span className="block text-[11px] text-zinc-500">{opt.sub}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-medium text-zinc-700">Contact &amp; Address</p>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="First name *"
                className="w-full px-3 py-2 text-xs bg-zinc-50 border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
              />
              <input
                type="text"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Last name *"
                className="w-full px-3 py-2 text-xs bg-zinc-50 border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email *"
                className="w-full px-3 py-2 text-xs bg-zinc-50 border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
              />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone for courier *"
                className="w-full px-3 py-2 text-xs bg-zinc-50 border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
              />
            </div>

            <input
              type="text"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Street address or marina slip *"
              className="w-full px-3 py-2 text-xs bg-zinc-50 border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
            />

            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="City *"
                className="w-full px-3 py-2 text-xs bg-zinc-50 border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
              />
              <input
                type="text"
                required
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                placeholder="Postal code *"
                className="w-full px-3 py-2 text-xs bg-zinc-50 border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
              />
            </div>

            <input
              type="text"
              value={giftNote}
              onChange={(e) => setGiftNote(e.target.value)}
              placeholder="Gift card message (optional)"
              className="w-full px-3 py-2 text-xs bg-zinc-50 border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900"
            />
          </div>

          <div className="space-y-3">
            <p className="text-xs font-medium text-zinc-700">Payment</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`p-2.5 text-xs rounded-md border ${
                  paymentMethod === 'card'
                    ? 'border-zinc-900 bg-zinc-50 font-medium text-zinc-900'
                    : 'border-zinc-200 text-zinc-500'
                }`}
              >
                Credit Card
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('concierge')}
                className={`p-2.5 text-xs rounded-md border ${
                  paymentMethod === 'concierge'
                    ? 'border-zinc-900 bg-zinc-50 font-medium text-zinc-900'
                    : 'border-zinc-200 text-zinc-500'
                }`}
              >
                Concierge Invoice / Wire
              </button>
            </div>

            {paymentMethod === 'card' ? (
              <div className="space-y-3 pt-1">
                <input
                  type="text"
                  required
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  placeholder="Card number"
                  className="w-full px-3 py-2 text-xs bg-zinc-50 border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900 font-mono"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                    placeholder="MM / YY"
                    className="w-full px-3 py-2 text-xs bg-zinc-50 border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900 font-mono"
                  />
                  <input
                    type="text"
                    required
                    value={cvc}
                    onChange={(e) => setCvc(e.target.value)}
                    placeholder="CVC"
                    className="w-full px-3 py-2 text-xs bg-zinc-50 border border-zinc-200 rounded-md focus:outline-none focus:border-zinc-900 font-mono"
                  />
                </div>
              </div>
            ) : (
              <p className="text-xs text-zinc-500 p-3 bg-zinc-50 border border-zinc-200 rounded-md">
                Our San Diego desk will confirm your courier window and settle via wire or card upon arrival.
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={items.length === 0}
            className="w-full py-2.5 bg-zinc-900 text-white text-xs font-medium rounded-md hover:bg-zinc-800 transition-colors disabled:opacity-40 tabular-nums"
          >
            Complete Order — ${total}
          </button>
        </form>

        <div className="lg:col-span-5">
          <div className="bg-white border border-zinc-200 rounded-lg p-5 sm:p-6 sticky top-20">
            <h2 className="text-sm font-medium text-zinc-900 mb-4">Order Summary</h2>
            <div className="space-y-3 mb-5">
              {items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <img
                    src={item.product.imageUrl}
                    alt={item.product.name}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-md object-cover bg-zinc-100 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-zinc-900 truncate">{item.product.name}</p>
                    <p className="text-[11px] text-zinc-500">
                      {item.variant.label} × {item.quantity}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-zinc-900 tabular-nums">
                    ${item.variant.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-zinc-100 pt-3 space-y-2 text-xs">
              <div className="flex justify-between text-zinc-500">
                <span>Subtotal</span>
                <span className="text-zinc-900 tabular-nums">${subtotal}</span>
              </div>
              <div className="flex justify-between text-zinc-500">
                <span>Cold-Chain Courier</span>
                <span className="text-zinc-900 tabular-nums">
                  {shippingCost === 0 ? 'Complimentary' : `$${shippingCost}`}
                </span>
              </div>
              <div className="flex justify-between text-sm font-medium text-zinc-900 pt-2 border-t border-zinc-100">
                <span>Total</span>
                <span className="tabular-nums">${total} USD</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;