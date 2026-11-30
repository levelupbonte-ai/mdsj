/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { CartItem, TastingReservation } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  reservations: TastingReservation[];
  onUpdateQuantity: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onCheckout: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  reservations,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout
}) => {
  if (!isOpen) return null;

  const total = items.reduce((sum, item) => sum + item.variant.price * item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <aside
        aria-label="Shopping Cart"
        className="fixed right-0 top-0 h-full w-full sm:w-[400px] bg-white shadow-xl flex flex-col justify-between z-10 border-l border-zinc-200"
      >
        <div className="flex items-center justify-between p-4 border-b border-zinc-200">
          <h2 className="text-base font-medium text-zinc-900">Shopping Cart</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="p-2 hover:bg-zinc-100 rounded-full text-zinc-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 && reservations.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
              <p className="text-sm font-medium text-zinc-900">Your cart is empty</p>
              <p className="text-xs text-zinc-500 mt-1">
                Select any provision from the shop to begin your order.
              </p>
            </div>
          ) : (
            <>
              {items.map((item, idx) => (
                <div
                  key={`${item.product.id}-${item.variant.label}`}
                  className="flex gap-3 p-3 bg-zinc-50 rounded-lg border border-zinc-200/60"
                >
                  <img
                    src={item.product.imageUrl}
                    alt={item.product.name}
                    referrerPolicy="no-referrer"
                    className="w-20 h-20 object-cover rounded-md bg-white shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex justify-between items-start gap-2">
                      <div className="min-w-0">
                        <h3 className="text-sm font-medium text-zinc-900 truncate">
                          {item.product.name}
                        </h3>
                        <p className="text-xs text-zinc-500">
                          {item.variant.label} · {item.variant.weight}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${item.product.name}`}
                        onClick={() => onRemoveItem(idx)}
                        className="p-1 hover:bg-zinc-200 rounded-full text-zinc-400 hover:text-zinc-700 shrink-0"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-zinc-200 bg-white rounded-md">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => onUpdateQuantity(idx, -1)}
                          className="p-1 text-zinc-600 hover:text-zinc-900"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-medium text-zinc-900 tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => onUpdateQuantity(idx, 1)}
                          className="p-1 text-zinc-600 hover:text-zinc-900"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <p className="text-sm font-medium text-zinc-900 tabular-nums">
                        ${item.variant.price * item.quantity}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {reservations.length > 0 && (
                <div className="pt-2">
                  <p className="text-xs font-medium text-zinc-500 mb-2">
                    Private Tasting Requests ({reservations.length})
                  </p>
                  {reservations.map((res) => (
                    <div
                      key={res.id}
                      className="p-3 bg-zinc-50 rounded-lg border border-zinc-200/80 text-xs space-y-1 mb-2"
                    >
                      <div className="flex justify-between font-medium text-zinc-900">
                        <span className="truncate">{res.packageTitle}</span>
                        <span className="tabular-nums shrink-0 ml-2">${res.totalEstimate}</span>
                      </div>
                      <p className="text-zinc-500">
                        {res.date} · {res.timeSlot} · {res.guests} guests
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        <div className="p-4 border-t border-zinc-200 bg-white">
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm text-zinc-600">Total</span>
            <span className="text-base font-medium text-zinc-900 tabular-nums">${total}</span>
          </div>
          <p className="text-[11px] text-zinc-400 mb-4">
            Complimentary San Diego cold-chain delivery on orders over $250.
          </p>
          <button
            type="button"
            disabled={items.length === 0}
            onClick={onCheckout}
            className="w-full py-2.5 bg-zinc-900 text-white text-sm font-medium rounded-lg hover:bg-zinc-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Checkout
          </button>
        </div>
      </aside>
    </div>
  );
};

export default CartDrawer;
