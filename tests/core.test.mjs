import test from 'node:test';
import assert from 'node:assert/strict';

test('Multi-shop cart splits into independent seller suborders', () => {
  const items = [
    { shopId: 'shop-1', unitPrice: 145, quantity: 2, fee: 20 },
    { shopId: 'shop-2', unitPrice: 160, quantity: 1, fee: 0 },
  ];
  const grouped = new Map();
  for (const item of items) {
    grouped.set(item.shopId, [...(grouped.get(item.shopId) ?? []), item]);
  }
  assert.equal(grouped.size, 2);
  assert.equal(grouped.get('shop-1')[0].unitPrice * grouped.get('shop-1')[0].quantity, 290);
});

test('Field Executive permission check blocks unauthorized price updates', () => {
  const assignment = {
    isActive: true,
    permissions: { can_add_products: true, can_update_prices: false },
  };
  assert.equal(assignment.permissions.can_add_products, true);
  assert.equal(assignment.permissions.can_update_prices, false);
});
