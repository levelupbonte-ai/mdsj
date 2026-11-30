/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { Product, ProductVariant } from '../types';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, variant: ProductVariant, quantity: number) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, onClose, onAddToCart }) => {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    product.variants[1] || product.variants[0]
  );
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        className="relative z-10 w-full sm:max-w-2xl bg-white rounded-t-xl sm:rounded-xl overflow-hidden shadow-2xl border border-zinc-200 max-h-[88vh] flex flex-col md:flex-row"
      >
        <div className="relative md:w-5/12 bg-zinc-100 shrink-0">
          <img
            src={product.imageUrl}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-56 md:h-full object-cover object-center"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="md:hidden absolute top-3 right-3 p-1.5 bg-white/90 backdrop-blur-sm rounded-full text-zinc-700 hover:bg-white shadow-sm"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 md:w-7/12 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex justify-between items-start gap-3">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-zinc-400">
                  {product.category} · {product.origin}
                </p>
                <h2
                  id="product-modal-title"
                  className="text-base sm:text-lg font-medium text-zinc-900 mt-0.5"
                >
                  {product.name}
                </h2>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-base font-medium text-zinc-900 tabular-nums">
                  ${selectedVariant.price}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="hidden md:flex p-1.5 hover:bg-zinc-100 rounded-full text-zinc-500 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <p className="mt-3 text-xs sm:text-sm text-zinc-600 leading-relaxed">
              {product.description}
            </p>

            <div className="mt-4 pt-4 border-t border-zinc-100 space-y-3">
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-zinc-400">SKU</span>
                  <p className="text-zinc-800 font-mono text-[11px]">{product.sku}</p>
                </div>
                <div>
                  <span className="text-zinc-400">Stock</span>
                  <p className="text-zinc-800">{product.inStock ? 'Available · San Diego' : 'Allocated'}</p>
                </div>
              </div>

              <div>
                <span className="block text-xs text-zinc-500 mb-1.5">Format &amp; Weight</span>
                <div className="flex flex-wrap gap-1.5">
                  {product.variants.map((variant) => {
                    const active = selectedVariant.label === variant.label;
                    return (
                      <button
                        type="button"
                        key={variant.label}
                        onClick={() => setSelectedVariant(variant)}
                        className={`px-2.5 py-1.5 text-xs rounded-md border transition-colors ${
                          active
                            ? 'bg-zinc-900 text-white border-zinc-900'
                            : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400'
                        }`}
                      >
                        {variant.label} · {variant.weight}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-xs text-zinc-500">Quantity</span>
                <div className="flex items-center border border-zinc-200 rounded-md">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-1.5 text-zinc-600 hover:text-zinc-900"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 text-xs font-medium text-zinc-900 tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="p-1.5 text-zinc-600 hover:text-zinc-900"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onAddToCart(product, selectedVariant, quantity)}
            className="w-full mt-5 py-2.5 bg-zinc-900 text-white text-xs font-medium rounded-md hover:bg-zinc-800 transition-colors tabular-nums"
          >
            Add to Cart — ${(selectedVariant.price * quantity).toFixed(0)}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
