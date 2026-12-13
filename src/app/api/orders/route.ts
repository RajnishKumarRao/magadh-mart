import { NextResponse } from 'next/server';
import { z } from 'zod';
import { buildMultiShopOrderPreview } from '@/lib/cart-engine';

const createOrderSchema = z.object({
  items: z
    .array(
      z.object({
        sellerProductId: z.string().min(1),
        productId: z.string().min(1),
        productName: z.string().min(1),
        shopId: z.string().min(1),
        shopName: z.string().min(1),
        unitPrice: z.number().nonnegative(),
        quantity: z.number().int().positive(),
        shopkeeperDeliveryFee: z.number().nonnegative(),
      })
    )
    .min(1),
  fulfillmentByShop: z.record(
    z.string(),
    z.enum(['shopkeeper_delivery', 'customer_pickup', 'platform_delivery'])
  ),
  commissionRatePercent: z.number().min(0).max(100).optional(),
  couponDiscount: z.number().min(0).optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = createOrderSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid order payload', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const preview = buildMultiShopOrderPreview(
      parsed.data.items,
      parsed.data.fulfillmentByShop,
      parsed.data.commissionRatePercent ?? 5,
      parsed.data.couponDiscount ?? 0
    );

    return NextResponse.json({
      status: 'preview_created',
      parentOrder: {
        subtotal: preview.subtotal,
        totalDelivery: preview.totalDelivery,
        discount: preview.discount,
        grandTotal: preview.grandTotal,
        suborderCount: preview.suborders.length,
      },
      suborders: preview.suborders,
    });
  } catch {
    return NextResponse.json({ error: 'Malformed JSON request' }, { status: 400 });
  }
}
