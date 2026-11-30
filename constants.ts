/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { Product, TastingPackage, JournalArticle, ShopCategory } from './types';

export const BRAND_NAME = 'MDSJ';
export const BRAND_FOUNDER = 'Marah Rosemond';
export const BRAND_CITY = 'San Diego, California';
export const BRAND_EMAIL = 'maraikarosemond68@gmail.com';
export const BRAND_PHONE = '+1 (619) 310-8637';

export const SHOP_CATEGORIES: ShopCategory[] = [
  'All',
  'Caviar',
  'Truffles',
  'Pantry',
  'Cellar',
  'Objects'
];

export const SALON_IMAGE = '/images/salon_private_tasting_1793833831573.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'mdsj-01',
    sku: 'MDSJ-CAV-01',
    name: 'Imperial Golden Osetra Caviar',
    description:
      'Malossol-cured amber pearls of Acipenser gueldenstaedtii sturgeon with a clean toasted hazelnut finish and velvety creaminess.',
    origin: 'Lombardy Spring Sanctuary',
    tastingNotes: ['Toasted Brioche', 'Roasted Hazelnut', 'Sweet Cream'],
    price: 295,
    category: 'Caviar',
    inStock: true,
    imageUrl: '/images/product_imperial_caviar_1793833825706.jpg',
    variants: [
      { label: 'Dégustation Tin', weight: '30g', price: 185 },
      { label: 'Salon Reserve', weight: '50g', price: 295 },
      { label: 'Imperial Master', weight: '125g', price: 680 }
    ]
  },
  {
    id: 'mdsj-02',
    sku: 'MDSJ-TRF-02',
    name: 'Périgord Truffle & 24k Gold Elixir',
    description:
      'Single-estate cold-pressed Arbequina olive oil steeped for six weeks with French winter black truffle and 24-karat edible gold leaf.',
    origin: 'Dordogne · Santa Ynez',
    tastingNotes: ['Forest Floor', 'Black Cocoa', 'Peppery Olive'],
    price: 145,
    category: 'Truffles',
    inStock: true,
    imageUrl: '/images/product_truffle_elixir_1793833826562.jpg',
    variants: [
      { label: 'Apothecary Flacon', weight: '100ml', price: 145 },
      { label: 'Table Decanter', weight: '250ml', price: 290 }
    ]
  },
  {
    id: 'mdsj-03',
    sku: 'MDSJ-PNT-03',
    name: 'Coastal Sage & Saffron Gold Honey',
    description:
      'Unheated San Diego coastal white sage apiary honey hand-infused with Grade-A Sargol saffron threads and delicate gold flake.',
    origin: 'Torrey Pines, San Diego',
    tastingNotes: ['Wild White Sage', 'Warm Saffron', 'Citrus Blossom'],
    price: 115,
    category: 'Pantry',
    inStock: true,
    imageUrl: '/images/product_saffron_honey_1793833828837.jpg',
    variants: [
      { label: 'Faceted Jar', weight: '250g', price: 115 },
      { label: 'Reserve Jar', weight: '350g', price: 155 }
    ]
  },
  {
    id: 'mdsj-04',
    sku: 'MDSJ-CEL-04',
    name: 'Aceto Balsamico 25 Anni',
    description:
      'Quarter-century solera-aged Trebbiano grape must matured in oak, chestnut, cherry, juniper, and mulberry casks in Modena.',
    origin: 'Modena, Emilia-Romagna',
    tastingNotes: ['Black Cherry', 'Dark Molasses', 'Smoked Oak'],
    price: 260,
    category: 'Cellar',
    inStock: true,
    imageUrl: '/images/product_balsamic_reserve_1793833828245.jpg',
    variants: [
      { label: 'Wax-Sealed Flacon', weight: '100ml', price: 260 },
      { label: 'Vault Wood Case', weight: '100ml + Pipette', price: 320 }
    ]
  },
  {
    id: 'mdsj-05',
    sku: 'MDSJ-OBJ-05',
    name: 'Le Coffret Dégustation d’Or',
    description:
      'Handcrafted American black walnut and brushed brass lockbox housing four signature MDSJ gourmet spreads and reserves.',
    origin: 'Curated in San Diego',
    tastingNotes: ['Truffle Honey', 'Caramelized Fig', 'Bronte Pistachio'],
    price: 340,
    category: 'Objects',
    inStock: true,
    imageUrl: '/images/product_tasting_coffret_1793833830603.jpg',
    variants: [
      { label: 'Four-Jar Coffret', weight: '4 × 85g', price: 340 },
      { label: 'Grand Sommelier', weight: '4 × 85g + 30g Osetra', price: 510 }
    ]
  },
  {
    id: 'mdsj-06',
    sku: 'MDSJ-CEL-06',
    name: 'Cuvée Botanique d’Or (0.0%)',
    description:
      'Zero-proof gastronomic sparkling cuvée crafted from early-harvest Sonoma Chardonnay verjus, Fujian white tea, and Meyer lemon blossom.',
    origin: 'Sonoma Coast, California',
    tastingNotes: ['Green Apple', 'White Peach', 'Saline Mineral'],
    price: 95,
    category: 'Cellar',
    inStock: true,
    imageUrl: '/images/product_champagne_cuvee_1793833832411.jpg',
    variants: [
      { label: 'Single Bottle', weight: '750ml', price: 95 },
      { label: 'Salon Duo', weight: '2 × 750ml', price: 180 },
      { label: 'Cellar Case', weight: '6 × 750ml', price: 510 }
    ]
  },
  {
    id: 'mdsj-07',
    sku: 'MDSJ-TRF-07',
    name: 'Cultured Black Truffle Butter Crock',
    description:
      'Small-batch Normandy-style cultured butter whipped with flaky Maldon sea salt and shaved winter Périgord truffle in stoneware.',
    origin: 'Normandy · San Diego',
    tastingNotes: ['Cultured Cream', 'Earthy Truffle', 'Crisp Sea Salt'],
    price: 68,
    category: 'Truffles',
    inStock: true,
    imageUrl: '/images/mdsj_truffle_butter_1796039712054.jpg',
    variants: [
      { label: 'Ceramic Crock', weight: '180g', price: 68 },
      { label: 'Salon Refill Duo', weight: '2 × 180g', price: 128 }
    ]
  },
  {
    id: 'mdsj-08',
    sku: 'MDSJ-OBJ-08',
    name: 'Mother-of-Pearl & Gold Service Set',
    description:
      'Two hand-carved iridescent mother-of-pearl spoons paired with a brushed 24k gold-plated caviar presentation dish.',
    origin: 'Atelier Craft',
    tastingNotes: ['Non-Reactive Pearl', 'Brushed Brass Finish'],
    price: 165,
    category: 'Objects',
    inStock: true,
    imageUrl: '/images/mdsj_pearl_spoon_set_1796039712113.jpg',
    variants: [
      { label: 'Service Set', weight: '2 Spoons + Dish', price: 165 },
      { label: 'Four-Guest Set', weight: '4 Spoons + Dish', price: 245 }
    ]
  },
  {
    id: 'mdsj-09',
    sku: 'MDSJ-CAV-09',
    name: 'Miyazaki A5 Wagyu Reserve',
    description:
      'Delicately air-cured Japanese A5 Miyazaki wagyu bresaola ribbons with snowflake marbling, cracked Tellicherry pepper, and rosemary.',
    origin: 'Miyazaki Prefecture, Japan',
    tastingNotes: ['Velvet Marbling', 'Black Pepper', 'Sweet Umami'],
    price: 210,
    category: 'Caviar',
    inStock: true,
    imageUrl: '/images/mdsj_wagyu_biltong_1796039713061.jpg',
    variants: [
      { label: 'Tasting Tray', weight: '150g', price: 210 },
      { label: 'Estate Platter', weight: '300g', price: 395 }
    ]
  },
  {
    id: 'mdsj-10',
    sku: 'MDSJ-PNT-10',
    name: '24k Gold Dark Ganache Pralines',
    description:
      'Six single-origin 72% Valrhona dark chocolate pralines infused with roasted Piedmont hazelnut and crowned with 24k gold leaf.',
    origin: 'Piedmont · San Diego',
    tastingNotes: ['72% Cacao', 'Toasted Hazelnut', 'Espresso'],
    price: 88,
    category: 'Pantry',
    inStock: true,
    imageUrl: '/images/mdsj_gold_praline_1796039713359.jpg',
    variants: [
      { label: 'Porcelain Six-Piece', weight: '120g', price: 88 },
      { label: 'Twelve-Piece Salon Box', weight: '240g', price: 162 }
    ]
  },
  {
    id: 'mdsj-11',
    sku: 'MDSJ-PNT-11',
    name: 'Tahitian Black Vanilla Bean Caviar',
    description:
      'Pure cold-extracted Tahitian Vanilla tahitensis seeds suspended in natural nectar inside a hand-stoppered apothecary jar.',
    origin: 'Taha’a, French Polynesia',
    tastingNotes: ['Anise Blossom', 'Ripe Fig', 'Warm Caramel'],
    price: 78,
    category: 'Pantry',
    inStock: true,
    imageUrl: '/images/mdsj_vanilla_reserve_1796039713947.jpg',
    variants: [
      { label: 'Apothecary Jar', weight: '100g', price: 78 },
      { label: 'Pastry Chef Reserve', weight: '220g', price: 148 }
    ]
  },
  {
    id: 'mdsj-12',
    sku: 'MDSJ-PNT-12',
    name: 'Uji First-Harvest Ceremonial Matcha',
    description:
      'Shade-grown first-flush Uji tencha stone-milled to order and sealed in a brushed champagne-gold airtight caddy.',
    origin: 'Uji, Kyoto Prefecture',
    tastingNotes: ['Sweet Umami', 'Steamed Clover', 'Creamy Finish'],
    price: 92,
    category: 'Pantry',
    inStock: true,
    imageUrl: '/images/mdsj_matcha_tin_1796039714305.jpg',
    variants: [
      { label: 'Champagne Tin', weight: '40g', price: 92 },
      { label: 'Tin + Bamboo Scoop', weight: '40g + Chashaku', price: 118 }
    ]
  }
];

export const TASTING_PACKAGES: TastingPackage[] = [
  {
    id: 'tasting-salon',
    title: 'La Jolla Twilight Caviar & Truffle Salon',
    subtitle: 'Intimate guided tasting at the MDSJ Coastal Sanctuary',
    duration: '2.5 Hours',
    locationType: 'La Jolla Coastal Salon',
    pricePerGuest: 245,
    minGuests: 2,
    maxGuests: 10,
    courses: [
      'Welcome pour of chilled Cuvée Botanique d’Or or Vintage Champagne',
      'Comparative flight: Imperial Golden Osetra vs. Reserve Kaluga',
      'Warm buckwheat blinis, Normandy cultured butter & chive blossom',
      'Hand-shaved Périgord truffle over stracciatella & 25-year balsamic',
      'Coastal white sage & saffron honey with triple-cream Brie'
    ],
    description:
      'Hosted in our candlelit La Jolla tasting salon, this five-course exploration is led by an MDSJ Gastronomy Director.'
  },
  {
    id: 'tasting-estate',
    title: 'Private Residence & Estate Service',
    subtitle: 'Bespoke chef & sommelier tasting at your dining room',
    duration: '3.5 Hours',
    locationType: 'Private Residence',
    pricePerGuest: 390,
    minGuests: 4,
    maxGuests: 16,
    courses: [
      'Full mother-of-pearl, crystal & brushed brass table scaping',
      'Royal caviar service on hand-carved glacier ice plinths',
      'Tableside shaved black truffle & 24k gold elixir pasta course',
      'Miyazaki A5 Wagyu & 25-year Modena balsamic degustation',
      'Numbered jar of Coastal Sage & Saffron Honey for each guest'
    ],
    description:
      'Transform your San Diego, Rancho Santa Fe, or Del Mar residence into a private tasting salon with white-glove staff.'
  },
  {
    id: 'tasting-yacht',
    title: 'Pacific Charter & Yacht Provisioning',
    subtitle: 'Dockside delivery & onboard sunset deck stewarding',
    duration: 'Half-Day / Sunset',
    locationType: 'San Diego Bay & Coronado',
    pricePerGuest: 475,
    minGuests: 4,
    maxGuests: 20,
    courses: [
      'Cold-chain dockside delivery to San Diego Bay or Coronado',
      'Dedicated onboard caviar & sommelier steward',
      '125g Imperial Master Tin service with traditional accompaniments',
      'Le Coffret Dégustation d’Or grazing architecture',
      'Custom walnut keepsake coffret for the host'
    ],
    description:
      'Designed for private yachts and coastal charters departing San Diego, delivering effortless deckside hospitality.'
  }
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 1,
    title: 'The Architecture of Malossol: Why Salt Is the Silent Master of Caviar',
    subtitle: 'Inside the delicate equilibrium between preservation and pure oceanic terroir.',
    date: 'November 2026',
    readTime: '4 min read',
    category: 'Savoir-Faire',
    excerpt:
      'Why a fraction of a percent of sea salt determines whether sturgeon roe whispers of toasted hazelnut or loses its soul.',
    image: '/images/product_imperial_caviar_1793833825706.jpg',
    content: React.createElement(
      React.Fragment,
      null,
      React.createElement(
        'p',
        { className: 'mb-5 text-zinc-700 leading-relaxed text-sm sm:text-base' },
        'In Russian culinary lexicon, the word "Malossol" translates simply to "little salt." Yet behind that modest phrase lies the most unforgiving craft in haute gastronomy. Before refrigeration, sturgeon roe was heavily salted to survive long overland journeys, masking the delicate nuances of the pearl beneath a wall of brine.'
      ),
      React.createElement(
        'p',
        { className: 'mb-6 text-zinc-700 leading-relaxed text-sm sm:text-base' },
        'At MDSJ, our master curers work within a razor-thin margin of 2.8% to 3.2% pure sea salt. At this threshold, the salt acts as an acoustic amplifier rather than a mask—drawing out the buttery, hazelnut, and sweet-cream notes native to mature Golden Osetra.'
      ),
      React.createElement(
        'blockquote',
        {
          className:
            'my-6 p-6 bg-zinc-100 border-l-2 border-[#E5B84B] text-zinc-900 font-serif-editorial italic text-xl'
        },
        '"Never let silver touch the pearl. Metal oxidizes the roe in seconds; only mother-of-pearl, horn, or gold preserves its quiet symphony."'
      ),
      React.createElement(
        'p',
        { className: 'text-zinc-700 leading-relaxed text-sm sm:text-base' },
        'When opening an MDSJ reserve tin in San Diego, let it rest over crushed ice for five minutes before the first spoonful so the natural lipids bloom smoothly on the palate.'
      )
    )
  },
  {
    id: 2,
    title: 'Twenty-Five Winters in Modena: The Solera Ritual of Balsamic',
    subtitle: 'How five distinct woods transform cooked Trebbiano grape must into velvet black gold.',
    date: 'October 2026',
    readTime: '5 min read',
    category: 'Provenance',
    excerpt:
      'Up in the silent attics of Emilia-Romagna, time and seasonal shifts concentrate grape must drop by drop.',
    image: '/images/product_balsamic_reserve_1793833828245.jpg',
    content: React.createElement(
      React.Fragment,
      null,
      React.createElement(
        'p',
        { className: 'mb-5 text-zinc-700 leading-relaxed text-sm sm:text-base' },
        'Commercial balsamic vinegar is blended in hours. True Aceto Balsamico Tradizionale contains only one ingredient: sun-ripened Trebbiano grape must, simmered over open fires and aged for a quarter-century in a diminishing progression of wooden casks.'
      ),
      React.createElement(
        'p',
        { className: 'text-zinc-700 leading-relaxed text-sm sm:text-base' },
        'Each wood in the battery imparts its signature: oak lends vanilla structure, chestnut contributes dark tannins, cherry softens with fruit sweetness, juniper breathes resinous spice, and mulberry concentrates the elixir into velvet.'
      )
    )
  },
  {
    id: 3,
    title: 'Hosting the Modern Coastal Salon in San Diego',
    subtitle: 'Founder Marah Rosemond on bringing unhurried European tasting rituals to the Pacific coast.',
    date: 'October 2026',
    readTime: '3 min read',
    category: 'Private Dining',
    excerpt:
      'From La Jolla twilight terraces to private estates, how to compose an unforgettable multi-sensory tasting table.',
    image: '/images/salon_private_tasting_1793833831573.jpg',
    content: React.createElement(
      React.Fragment,
      null,
      React.createElement(
        'p',
        { className: 'mb-5 text-zinc-700 leading-relaxed text-sm sm:text-base' },
        'San Diego possesses an extraordinary natural setting where coastal sage meets the cool marine layer of the Pacific. True luxury entertaining demands intimacy, provenance, and unhurried pacing.'
      ),
      React.createElement(
        'p',
        { className: 'text-zinc-700 leading-relaxed text-sm sm:text-base' },
        'When we founded MDSJ, our vision was to bridge rarefied European epicurean houses with personalized private hospitality—whether acquiring a single tin of Imperial Osetra or commissioning our sommeliers for a twelve-guest estate tasting.'
      )
    )
  }
];