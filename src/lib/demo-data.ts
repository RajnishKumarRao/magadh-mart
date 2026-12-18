/**
 * DEMO DATA — Clearly identified as demo data for local development when
 * Supabase credentials are not yet configured.
 * In production, all queries read from PostgreSQL via Supabase.
 */

export interface GeoLocationNode {
  id: string;
  state: string;
  district: string;
  city: string;
  postalCode: string;
  isServiceable: boolean;
}

export interface DemoShop {
  id: string;
  name: string;
  slug: string;
  category: string;
  city: string;
  postalCode: string;
  address: string;
  rating: number;
  ratingCount: number;
  supportsShopkeeperDelivery: boolean;
  shopkeeperDeliveryFee: number;
  shopkeeperEtaMinutes: number;
  supportsCustomerPickup: boolean;
  supportsPlatformDelivery: boolean;
  status: 'approved' | 'submitted' | 'under_review';
  isFeatured: boolean;
}

export interface DemoSellerOffer {
  sellerProductId: string;
  shopId: string;
  shopName: string;
  shopCity: string;
  mrp: number;
  sellingPrice: number;
  quantityAvailable: number;
  lowStockThreshold: number;
  priceUpdatedAt: string;
  stockUpdatedAt: string;
  supportsShopkeeperDelivery: boolean;
  shopkeeperDeliveryFee: number;
  supportsCustomerPickup: boolean;
  supportsPlatformDelivery: boolean;
}

export interface DemoCentralProduct {
  id: string;
  name: string;
  nameHi: string;
  brand: string;
  categorySlug: string;
  packageSize: string;
  unit: string;
  barcode: string;
  description: string;
  offers: DemoSellerOffer[];
}

export const DEMO_LOCATIONS: GeoLocationNode[] = [
  { id: 'loc-rahui', state: 'Bihar', district: 'Nalanda', city: 'Rahui', postalCode: '803119', isServiceable: true },
];

export const DEMO_CATEGORIES = [
  { slug: 'grocery', name: 'Grocery & Kirana', nameHi: 'किराना और राशन', icon: '🛒' },
  { slug: 'fruits-vegetables', name: 'Fruits & Vegetables', nameHi: 'फल और सब्ज़ियाँ', icon: '🥬' },
  { slug: 'clothing', name: 'Clothing & Fashion', nameHi: 'कपड़े और फैशन', icon: '👕' },
  { slug: 'footwear', name: 'Footwear', nameHi: 'जूते-चप्पल', icon: '👟' },
  { slug: 'electronics', name: 'Electronics & Mobiles', nameHi: 'इलेक्ट्रॉनिक्स और मोबाइल', icon: '📱' },
  { slug: 'hardware', name: 'Hardware & Building', nameHi: 'हार्डवेयर और निर्माण', icon: '🔨' },
  { slug: 'stationery-books', name: 'Stationery & Books', nameHi: 'स्टेशनरी और किताबें', icon: '📚' },
  { slug: 'bakery', name: 'Bakery & Sweets', nameHi: 'बेकरी और मिठाई', icon: '🍰' },
];

export const DEMO_SHOPS: DemoShop[] = [
  {
    id: 'shop-1',
    name: 'Navin Kirana & General Store',
    slug: 'navin-kirana-rahui',
    category: 'grocery',
    city: 'Rahui',
    postalCode: '803119',
    address: 'Rahui Bazar Main Road, Near Block Office, Rahui',
    rating: 4.7,
    ratingCount: 142,
    supportsShopkeeperDelivery: true,
    shopkeeperDeliveryFee: 20,
    shopkeeperEtaMinutes: 30,
    supportsCustomerPickup: true,
    supportsPlatformDelivery: true,
    status: 'approved',
    isFeatured: true,
  },
  {
    id: 'shop-2',
    name: 'Rahui Super Mart',
    slug: 'rahui-super-mart',
    category: 'grocery',
    city: 'Rahui',
    postalCode: '803119',
    address: 'Station Road, Rahui Bazar',
    rating: 4.5,
    ratingCount: 98,
    supportsShopkeeperDelivery: true,
    shopkeeperDeliveryFee: 25,
    shopkeeperEtaMinutes: 35,
    supportsCustomerPickup: true,
    supportsPlatformDelivery: true,
    status: 'approved',
    isFeatured: true,
  },
  {
    id: 'shop-3',
    name: 'Rahui Sweets & Bakery',
    slug: 'rahui-sweets-bakery',
    category: 'bakery',
    city: 'Rahui',
    postalCode: '803119',
    address: 'Rahui Chowk, NH-33, Rahui',
    rating: 4.8,
    ratingCount: 185,
    supportsShopkeeperDelivery: false,
    shopkeeperDeliveryFee: 0,
    shopkeeperEtaMinutes: 0,
    supportsCustomerPickup: true,
    supportsPlatformDelivery: true,
    status: 'approved',
    isFeatured: true,
  },
  {
    id: 'shop-4',
    name: 'Rahui Footwear & Fashion',
    slug: 'rahui-footwear-fashion',
    category: 'footwear',
    city: 'Rahui',
    postalCode: '803119',
    address: 'Bazar Road, Rahui',
    rating: 4.4,
    ratingCount: 64,
    supportsShopkeeperDelivery: true,
    shopkeeperDeliveryFee: 30,
    shopkeeperEtaMinutes: 45,
    supportsCustomerPickup: true,
    supportsPlatformDelivery: true,
    status: 'approved',
    isFeatured: false,
  },
];

export const DEMO_CENTRAL_PRODUCTS: DemoCentralProduct[] = [
  {
    id: 'prod-1001',
    name: 'Mustard & Cooking Oil',
    nameHi: 'खाना पकाने का तेल (1 लीटर)',
    brand: 'Fortune',
    categorySlug: 'grocery',
    packageSize: '1',
    unit: 'Litre',
    barcode: '8901491101837',
    description: 'Pure, everyday cooking oil pouch for Indian kitchens. Compare prices across local Rajgir & Silao stores.',
    offers: [
      {
        sellerProductId: 'sp-1001-a',
        shopId: 'shop-1',
        shopName: 'Navin Kirana & General Store',
        shopCity: 'Rahui',
        mrp: 165,
        sellingPrice: 145,
        quantityAvailable: 24,
        lowStockThreshold: 5,
        priceUpdatedAt: '2026-12-12T10:00:00.000Z',
        stockUpdatedAt: '2026-12-12T10:00:00.000Z',
        supportsShopkeeperDelivery: true,
        shopkeeperDeliveryFee: 20,
        supportsCustomerPickup: true,
        supportsPlatformDelivery: true,
      },
      {
        sellerProductId: 'sp-1001-b',
        shopId: 'shop-2',
        shopName: 'Rahui Super Mart',
        shopCity: 'Rahui',
        mrp: 165,
        sellingPrice: 142,
        quantityAvailable: 12,
        lowStockThreshold: 5,
        priceUpdatedAt: '2026-12-08T10:00:00.000Z',
        stockUpdatedAt: '2026-12-07T10:00:00.000Z',
        supportsShopkeeperDelivery: true,
        shopkeeperDeliveryFee: 25,
        supportsCustomerPickup: true,
        supportsPlatformDelivery: true,
      },
    ],
  },
  {
    id: 'prod-1002',
    name: 'Traditional Silao Khaja Box',
    nameHi: 'प्रसिद्ध सिलाव खाजा बॉक्स',
    brand: 'Silao Heritage',
    categorySlug: 'bakery',
    packageSize: '500',
    unit: 'g',
    barcode: '8900000001002',
    description: 'Authentic crispy layered Silao Khaja, freshly prepared.',
    offers: [
      {
        sellerProductId: 'sp-1002-a',
        shopId: 'shop-3',
        shopName: 'Rahui Sweets & Bakery',
        shopCity: 'Rahui',
        mrp: 180,
        sellingPrice: 160,
        quantityAvailable: 30,
        lowStockThreshold: 5,
        priceUpdatedAt: '2026-12-12T10:00:00.000Z',
        stockUpdatedAt: '2026-12-12T10:00:00.000Z',
        supportsShopkeeperDelivery: false,
        shopkeeperDeliveryFee: 0,
        supportsCustomerPickup: true,
        supportsPlatformDelivery: true,
      },
    ],
  },
  {
    id: 'prod-1003',
    name: 'Comfort Walking Shoes',
    nameHi: 'आरामदायक वॉकिंग शूज़',
    brand: 'Campus',
    categorySlug: 'footwear',
    packageSize: 'UK 8',
    unit: 'Pair',
    barcode: '8901234567890',
    description: 'Lightweight breathable running and walking shoes.',
    offers: [
      {
        sellerProductId: 'sp-1003-a',
        shopId: 'shop-4',
        shopName: 'Rahui Footwear & Fashion',
        shopCity: 'Rahui',
        mrp: 1499,
        sellingPrice: 1199,
        quantityAvailable: 4,
        lowStockThreshold: 5,
        priceUpdatedAt: '2026-11-27T10:00:00.000Z',
        stockUpdatedAt: '2026-11-27T10:00:00.000Z',
        supportsShopkeeperDelivery: true,
        shopkeeperDeliveryFee: 30,
        supportsCustomerPickup: true,
        supportsPlatformDelivery: true,
      },
    ],
  },
];
