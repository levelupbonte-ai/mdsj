/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useEffect, useState } from 'react';
import TopBar from './components/TopBar';
import ProductGrid from './components/ProductGrid';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import TastingsView from './components/TastingsView';
import ConciergeView from './components/ConciergeView';
import JournalView from './components/JournalView';
import Checkout from './components/Checkout';
import {
  CartItem,
  PageRoute,
  Product,
  ProductVariant,
  ShopCategory,
  TastingReservation
} from './types';
import { BRAND_CITY, BRAND_NAME, PRODUCTS, SHOP_CATEGORIES } from './constants';

function parseLocation(): { route: PageRoute; category: ShopCategory } {
  const path = window.location.pathname.toLowerCase().replace(/^\/+|\/+$/g, '');
  if (path === 'tastings') return { route: 'tastings', category: 'All' };
  if (path === 'concierge') return { route: 'concierge', category: 'All' };
  if (path === 'journal') return { route: 'journal', category: 'All' };
  if (path === 'checkout') return { route: 'checkout', category: 'All' };

  const matchedCat = SHOP_CATEGORIES.find((c) => c.toLowerCase() === path);
  return { route: 'shop', category: matchedCat || 'All' };
}

function App() {
  const initial = parseLocation();
  const [activeRoute, setActiveRoute] = useState<PageRoute>(initial.route);
  const [selectedCategory, setSelectedCategory] = useState<ShopCategory>(initial.category);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [reservations, setReservations] = useState<TastingReservation[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      const next = parseLocation();
      setActiveRoute(next.route);
      setSelectedCategory(next.category);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const pushCleanUrl = (path: string) => {
    try {
      window.history.pushState(null, '', path);
    } catch {
      // Ignore SecurityError in sandboxed environments
    }
  };

  const handleSelectCategory = (category: ShopCategory) => {
    setActiveRoute('shop');
    setSelectedCategory(category);
    pushCleanUrl(category === 'All' ? '/' : `/${category.toLowerCase()}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateRoute = (route: PageRoute) => {
    setActiveRoute(route);
    pushCleanUrl(route === 'shop' ? '/' : `/${route}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (product: Product, variant: ProductVariant, quantity: number = 1) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.variant.label === variant.label
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity
        };
        return updated;
      }
      return [...prev, { product, variant, quantity }];
    });
    setSelectedProduct(null);
    setIsCartOpen(true);
  };

  const updateCartQuantity = (index: number, delta: number) => {
    setCartItems((prev) => {
      const updated = [...prev];
      const nextQty = updated[index].quantity + delta;
      if (nextQty <= 0) {
        updated.splice(index, 1);
      } else {
        updated[index] = { ...updated[index], quantity: nextQty };
      }
      return updated;
    });
  };

  const removeFromCart = (index: number) => {
    setCartItems((prev) => {
      const updated = [...prev];
      updated.splice(index, 1);
      return updated;
    });
  };

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      product.name.toLowerCase().includes(q) ||
      product.category.toLowerCase().includes(q) ||
      product.origin.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 flex flex-col">
      {activeRoute !== 'checkout' && (
        <TopBar
          activeRoute={activeRoute}
          selectedCategory={selectedCategory}
          cartItemCount={cartItemCount}
          searchQuery={searchQuery}
          onSelectCategory={handleSelectCategory}
          onNavigateRoute={handleNavigateRoute}
          onCartClick={() => setIsCartOpen(true)}
          onSearch={setSearchQuery}
        />
      )}

      <main className="flex-1">
        {activeRoute === 'shop' && (
          <div className="mx-auto max-w-[1440px] px-3 sm:px-5 pt-6 sm:pt-8 pb-16">
            <ProductGrid
              products={filteredProducts}
              onProductSelect={setSelectedProduct}
              onResetFilters={() => {
                setSearchQuery('');
                handleSelectCategory('All');
              }}
            />
          </div>
        )}

        {activeRoute === 'tastings' && (
          <TastingsView
            onBackToShop={() => handleSelectCategory('All')}
            onReservationCreated={(res) => setReservations((prev) => [res, ...prev])}
          />
        )}

        {activeRoute === 'concierge' && (
          <ConciergeView onBackToShop={() => handleSelectCategory('All')} />
        )}

        {activeRoute === 'journal' && (
          <JournalView onBackToShop={() => handleSelectCategory('All')} />
        )}

        {activeRoute === 'checkout' && (
          <Checkout
            items={cartItems}
            onBack={() => handleSelectCategory('All')}
            onOrderComplete={() => setCartItems([])}
          />
        )}
      </main>

      {activeRoute !== 'checkout' && (
        <footer className="border-t border-zinc-200 bg-white py-4 px-3 sm:px-5">
          <div className="mx-auto max-w-[1440px] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-400">
            <span>
              {BRAND_NAME} · {BRAND_CITY} ·{' '}
              <a href="https://levelup-ecosystem.com/?ref=site" target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-zinc-900 transition-colors">
                <svg width="10" height="10" viewBox="0 0 24 24" aria-hidden="true" style={{ display: 'inline', verticalAlign: '-1px', marginRight: '5px' }}><path fill="currentColor" d="M12 2l2.9 6.9L22 12l-7.1 3.1L12 22l-2.9-6.9L2 12l7.1-3.1z" /></svg>
                Made with LevelUp
              </a>
            </span>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => handleNavigateRoute('tastings')}
                className="hover:text-zinc-900 transition-colors"
              >
                Private Tastings
              </button>
              <button
                type="button"
                onClick={() => handleNavigateRoute('concierge')}
                className="hover:text-zinc-900 transition-colors"
              >
                Concierge
              </button>
              <button
                type="button"
                onClick={() => handleNavigateRoute('journal')}
                className="hover:text-zinc-900 transition-colors"
              >
                Journal
              </button>
            </div>
          </div>
        </footer>
      )}

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={addToCart}
        />
      )}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        reservations={reservations}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={removeFromCart}
        onCheckout={() => {
          setIsCartOpen(false);
          handleNavigateRoute('checkout');
        }}
      />
    </div>
  );
}

export default App;
