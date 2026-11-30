/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';

export type ShopCategory = 'All' | 'Caviar' | 'Truffles' | 'Pantry' | 'Cellar' | 'Objects';

export interface ProductVariant {
  label: string;
  weight: string;
  price: number;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  description: string;
  origin: string;
  tastingNotes: string[];
  price: number;
  category: Exclude<ShopCategory, 'All'>;
  inStock: boolean;
  imageUrl: string;
  variants: ProductVariant[];
}

export interface CartItem {
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

export interface TastingPackage {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  locationType: string;
  pricePerGuest: number;
  minGuests: number;
  maxGuests: number;
  courses: string[];
  description: string;
}

export interface TastingReservation {
  id: string;
  packageTitle: string;
  date: string;
  timeSlot: string;
  guests: number;
  venue: string;
  dietaryNotes: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  totalEstimate: number;
}

export interface JournalArticle {
  id: number;
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  category: string;
  excerpt: string;
  image: string;
  content: React.ReactNode;
}

export type PageRoute = 'shop' | 'tastings' | 'concierge' | 'journal' | 'checkout';
