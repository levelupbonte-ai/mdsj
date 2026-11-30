/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { Product } from '../types';

interface ProductGridProps {
  products: Product[];
  onProductSelect: (product: Product) => void;
  onResetFilters?: () => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  onProductSelect,
  onResetFilters
}) => {
  if (products.length === 0) {
    return (
      <div className="py-24 text-center">
        <p className="text-sm font-medium text-zinc-900">No provisions found</p>
        <p className="text-xs text-zinc-500 mt-1">
          Try clearing your search or selecting another category.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-4 px-4 py-2 text-xs font-medium bg-zinc-900 text-white rounded-md hover:bg-zinc-800 transition-colors"
          >
            Show All Provisions
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5 sm:gap-3">
      {products.map((product) => (
        <div
          key={product.id}
          onClick={() => onProductSelect(product)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onProductSelect(product);
            }
          }}
          className="group cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 focus:outline-none"
        >
          <div className="aspect-[4/5] bg-white rounded-md overflow-hidden border border-zinc-200/70">
            <img
              src={product.imageUrl}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="mt-1.5 space-y-0.5 px-0.5">
            <h3 className="text-xs font-medium text-zinc-900 truncate">{product.name}</h3>
            <div className="flex justify-between items-center gap-2">
              <p className="text-xs text-zinc-500 tabular-nums">${product.price}</p>
              <p className="text-[10px] text-zinc-400 truncate">{product.category}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;
