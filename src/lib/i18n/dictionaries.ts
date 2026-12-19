export type Locale = 'en' | 'hi';

export const dictionaries = {
  en: {
    brand: {
      name: 'NAVIN MART',
      tagline: 'Founder: Rajnish Sarkar | CEO: Navin Razz',
    },
    nav: {
      home: 'Home',
      shops: 'Local Shops',
      categories: 'Categories',
      cart: 'Cart',
      orders: 'My Orders',
      sellerPortal: 'Seller Portal',
      executivePortal: 'Field Executive',
      adminPortal: 'Admin',
      deliveryPortal: 'Delivery',
      login: 'Sign In',
      selectLocation: 'Select Location',
    },
    hero: {
      badge: 'Hyperlocal Multi-Vendor Marketplace',
      title: 'Shop from trusted local stores in your city',
      subtitle:
        'Compare prices across nearby shops, choose home delivery or store pickup, and support local businesses.',
      searchPlaceholder: 'Search products, brands, or local shops...',
      searchButton: 'Search',
    },
    product: {
      compareOffers: 'Compare Seller Offers',
      bestPrice: 'Best Price',
      priceUpdated: 'Price last updated',
      stockUpdated: 'Stock last updated',
      addToCart: 'Add to Cart',
      inStock: 'In Stock',
      lowStock: 'Low Stock',
      outOfStock: 'Out of Stock',
      freshnessRecent: 'Recently updated',
      freshnessDays: 'Updated several days ago',
      freshnessOutdated: 'Update may be outdated',
    },
    fulfillment: {
      shopkeeper_delivery: 'Shopkeeper Delivery',
      customer_pickup: 'Customer Pickup',
      platform_delivery: 'Magadh Mart Delivery',
    },
  },
  hi: {
    brand: {
      name: 'नवीन मार्ट',
      tagline: 'Founder: Rajnish Sarkar | CEO: Navin Razz',
    },
    nav: {
      home: 'होम',
      shops: 'स्थानीय दुकानें',
      categories: 'श्रेणियाँ',
      cart: 'कार्ट',
      orders: 'मेरे ऑर्डर',
      sellerPortal: 'विक्रेता पोर्टल',
      executivePortal: 'फील्ड एग्जीक्यूटिव',
      adminPortal: 'एडमिन',
      deliveryPortal: 'डिलीवरी',
      login: 'लॉग इन करें',
      selectLocation: 'स्थान चुनें',
    },
    hero: {
      badge: 'हाइपरलोकल मल्टी-वेंडर मार्केटप्लेस',
      title: 'अपने शहर की विश्वसनीय स्थानीय दुकानों से खरीदारी करें',
      subtitle:
        'आस-पास की दुकानों के दामों की तुलना करें, होम डिलीवरी या स्टोर पिकअप चुनें और स्थानीय व्यापार को बढ़ावा दें।',
      searchPlaceholder: 'प्रोडक्ट, ब्रांड या स्थानीय दुकान खोजें...',
      searchButton: 'खोजें',
    },
    product: {
      compareOffers: 'विक्रेता ऑफ़र की तुलना करें',
      bestPrice: 'सबसे कम दाम',
      priceUpdated: 'कीमत अंतिम बार अपडेट',
      stockUpdated: 'स्टॉक अंतिम बार अपडेट',
      addToCart: 'कार्ट में जोड़ें',
      inStock: 'उपलब्ध है',
      lowStock: 'कम स्टॉक',
      outOfStock: 'स्टॉक समाप्त',
      freshnessRecent: 'हाल ही में अपडेट',
      freshnessDays: 'कुछ दिन पहले अपडेट',
      freshnessOutdated: 'जानकारी पुरानी हो सकती है',
    },
    fulfillment: {
      shopkeeper_delivery: 'दुकानदार द्वारा डिलीवरी',
      customer_pickup: 'दुकान से खुद लें (पिकअप)',
      platform_delivery: 'मगध मार्ट डिलीवरी',
    },
  },
} as const;

export function getDictionary(locale: Locale) {
  return dictionaries[locale] ?? dictionaries.en;
}
