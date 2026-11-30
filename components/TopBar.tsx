/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useEffect, useRef, useState } from 'react';
import { Search, ShoppingBag, X } from 'lucide-react';
import { PageRoute, ShopCategory } from '../types';
import { BRAND_NAME, SHOP_CATEGORIES } from '../constants';

interface TopBarProps {
  activeRoute: PageRoute;
  selectedCategory: ShopCategory;
  cartItemCount: number;
  searchQuery: string;
  onSelectCategory: (category: ShopCategory) => void;
  onNavigateRoute: (route: PageRoute) => void;
  onCartClick: () => void;
  onSearch: (query: string) => void;
}

const SECONDARY_ROUTES: { route: Exclude<PageRoute, 'shop' | 'checkout'>; label: string }[] = [
  { route: 'tastings', label: 'Tastings' },
  { route: 'concierge', label: 'Concierge' },
  { route: 'journal', label: 'Journal' }
];

const TopBar: React.FC<TopBarProps> = ({
  activeRoute,
  selectedCategory,
  cartItemCount,
  searchQuery,
  onSelectCategory,
  onNavigateRoute,
  onCartClick,
  onSearch
}) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isSearchOpen) {
      searchInputRef.current?.focus();
    }
  }, [isSearchOpen]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setIsSearchOpen(false);
      onSearch('');
      searchInputRef.current?.blur();
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 bg-white border-b border-zinc-200 ${
        isScrolled ? 'shadow-sm' : ''
      }`}
    >
      <div className="mx-auto max-w-[1440px] flex items-center justify-between px-3 sm:px-5 h-12 gap-3">
        <button
          type="button"
          onClick={() => onSelectCategory('All')}
          className="text-sm font-semibold tracking-tight text-zinc-900 shrink-0 whitespace-nowrap flex items-center gap-1.5 hover:opacity-80 transition-opacity"
        >
          <span>{BRAND_NAME}</span>
          <span className="hidden sm:inline text-[11px] font-normal text-zinc-400">Shop</span>
        </button>

        <nav
          aria-label="Primary Navigation"
          className="flex-1 px-2 sm:px-6 overflow-x-auto no-scrollbar flex items-center justify-start sm:justify-center gap-5 sm:gap-6"
        >
          {SHOP_CATEGORIES.map((category) => {
            const isActive = activeRoute === 'shop' && selectedCategory === category;
            return (
              <button
                type="button"
                key={category}
                onClick={() => onSelectCategory(category)}
                className={`whitespace-nowrap shrink-0 text-sm transition-colors py-1 relative ${
                  isActive
                    ? 'text-zinc-900 font-medium'
                    : 'text-zinc-500 hover:text-zinc-900 font-normal'
                }`}
              >
                {category}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[9px] h-[1.5px] bg-[#E5B84B]"
                  />
                )}
              </button>
            );
          })}

          <span aria-hidden="true" className="h-3.5 w-px bg-zinc-200 shrink-0" />

          {SECONDARY_ROUTES.map(({ route, label }) => {
            const isActive = activeRoute === route;
            return (
              <button
                type="button"
                key={route}
                onClick={() => onNavigateRoute(route)}
                className={`whitespace-nowrap shrink-0 text-sm transition-colors py-1 relative ${
                  isActive
                    ? 'text-zinc-900 font-medium'
                    : 'text-zinc-500 hover:text-zinc-900 font-normal'
                }`}
              >
                {label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[9px] h-[1.5px] bg-[#E5B84B]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 shrink-0">
          <div
            className={`relative transition-all duration-200 overflow-hidden ${
              isSearchOpen ? 'w-40 sm:w-56 opacity-100' : 'w-0 opacity-0 pointer-events-none'
            }`}
          >
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              placeholder="Search provisions..."
              onChange={(e) => {
                if (activeRoute !== 'shop') {
                  onSelectCategory('All');
                }
                onSearch(e.target.value);
              }}
              onKeyDown={handleKeyDown}
              className="w-full bg-zinc-100 rounded-md text-xs sm:text-sm pl-3 pr-7 py-1.5 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-300"
            />
            {isSearchOpen && searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  onSearch('');
                  searchInputRef.current?.focus();
                }}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 p-0.5 hover:bg-zinc-200 rounded-full text-zinc-500"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            aria-label={isSearchOpen ? 'Close search' : 'Search products'}
            onClick={() => {
              if (isSearchOpen) {
                setIsSearchOpen(false);
                onSearch('');
              } else {
                setIsSearchOpen(true);
              }
            }}
            className={`p-1.5 rounded-md transition-colors text-zinc-700 ${
              isSearchOpen ? 'bg-zinc-100' : 'hover:bg-zinc-100'
            }`}
          >
            {isSearchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
          </button>

          <button
            type="button"
            aria-label="Open shopping cart"
            onClick={onCartClick}
            className="p-1.5 hover:bg-zinc-100 rounded-md relative text-zinc-700 transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            {cartItemCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-zinc-900 text-white text-[10px] font-medium w-4 h-4 flex items-center justify-center rounded-full tabular-nums">
                {cartItemCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
