export type FulfillmentMethod =
  | 'shopkeeper_delivery'
  | 'customer_pickup'
  | 'platform_delivery';

export interface CartLineItem {
  sellerProductId: string;
  productId: string;
  productName: string;
  shopId: string;
  shopName: string;
  unitPrice: number;
  quantity: number;
  shopkeeperDeliveryFee: number;
}

export interface SellerSuborderPreview {
  shopId: string;
  shopName: string;
  items: CartLineItem[];
  subtotal: number;
  fulfillmentMethod: FulfillmentMethod;
  deliveryCharge: number;
  commissionAmount: number;
  sellerNetAmount: number;
  total: number;
}

export interface ParentOrderPreview {
  suborders: SellerSuborderPreview[];
  subtotal: number;
  totalDelivery: number;
  discount: number;
  grandTotal: number;
}

const PLATFORM_DELIVERY_FLAT_FEE = 29;

/**
 * Splits a multi-shop cart into independent seller-specific suborders
 * under one parent customer order.
 */
export function buildMultiShopOrderPreview(
  items: CartLineItem[],
  fulfillmentByShop: Record<string, FulfillmentMethod>,
  commissionRatePercent = 5,
  couponDiscount = 0
): ParentOrderPreview {
  const grouped = new Map<string, CartLineItem[]>();

  for (const item of items) {
    const existing = grouped.get(item.shopId) ?? [];
    existing.push(item);
    grouped.set(item.shopId, existing);
  }

  const suborders: SellerSuborderPreview[] = [];

  for (const [shopId, shopItems] of grouped.entries()) {
    const shopName = shopItems[0].shopName;
    const subtotal = shopItems.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
    const fulfillmentMethod = fulfillmentByShop[shopId] ?? 'shopkeeper_delivery';

    let deliveryCharge = 0;
    if (fulfillmentMethod === 'shopkeeper_delivery') {
      deliveryCharge = shopItems[0].shopkeeperDeliveryFee;
    } else if (fulfillmentMethod === 'platform_delivery') {
      deliveryCharge = PLATFORM_DELIVERY_FLAT_FEE;
    } else {
      deliveryCharge = 0; // customer_pickup
    }

    const commissionAmount = Number(((subtotal * commissionRatePercent) / 100).toFixed(2));
    const sellerNetAmount = Number((subtotal - commissionAmount).toFixed(2));

    suborders.push({
      shopId,
      shopName,
      items: shopItems,
      subtotal,
      fulfillmentMethod,
      deliveryCharge,
      commissionAmount,
      sellerNetAmount,
      total: subtotal + deliveryCharge,
    });
  }

  const subtotal = suborders.reduce((s, o) => s + o.subtotal, 0);
  const totalDelivery = suborders.reduce((s, o) => s + o.deliveryCharge, 0);
  const discount = Math.min(couponDiscount, subtotal);
  const grandTotal = Math.max(0, subtotal + totalDelivery - discount);

  return {
    suborders,
    subtotal,
    totalDelivery,
    discount,
    grandTotal,
  };
}
