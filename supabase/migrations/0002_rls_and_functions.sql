-- =============================================================================
-- MAGADH MART — Row Level Security (RLS) & Concurrency-Safe Functions
-- =============================================================================

-- Enable RLS on core tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE shops ENABLE ROW LEVEL SECURITY;
ALTER TABLE seller_products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE seller_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE shop_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE executive_permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE executive_activity_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE seller_ledgers ENABLE ROW LEVEL SECURITY;

-- Public read for approved shops & approved active seller listings
CREATE POLICY "Public can view approved shops"
  ON shops FOR SELECT
  USING (status = 'approved');

CREATE POLICY "Public can view approved active listings"
  ON seller_products FOR SELECT
  USING (is_active = TRUE AND moderation_status = 'approved');

-- Customers can view their own orders
CREATE POLICY "Customers can view own orders"
  ON orders FOR SELECT
  USING (customer_id IN (SELECT id FROM profiles WHERE auth_user_id = auth.uid()));

-- Concurrency-safe atomic inventory reservation
CREATE OR REPLACE FUNCTION reserve_inventory_atomic(
  p_seller_product_id UUID,
  p_order_id UUID,
  p_quantity INT
) RETURNS BOOLEAN
LANGUAGE plpgsql
AS $$
DECLARE
  v_inv_id UUID;
  v_available INT;
BEGIN
  IF p_quantity <= 0 THEN
    RETURN FALSE;
  END IF;

  SELECT id, quantity_available
    INTO v_inv_id, v_available
    FROM inventory
   WHERE seller_product_id = p_seller_product_id
   FOR UPDATE;

  IF NOT FOUND OR v_available < p_quantity THEN
    RETURN FALSE;
  END IF;

  UPDATE inventory
     SET quantity_available = quantity_available - p_quantity,
         quantity_reserved  = quantity_reserved + p_quantity,
         updated_at         = NOW()
   WHERE id = v_inv_id;

  INSERT INTO inventory_reservations (inventory_id, order_id, quantity, status, expires_at)
  VALUES (v_inv_id, p_order_id, p_quantity, 'reserved', NOW() + INTERVAL '30 minutes');

  INSERT INTO inventory_movements (inventory_id, previous_quantity, new_quantity, reason, related_order_id)
  VALUES (v_inv_id, v_available, v_available - p_quantity, 'checkout_reservation', p_order_id);

  RETURN TRUE;
END;
$$;

-- Release reserved inventory on cancellation or payment failure
CREATE OR REPLACE FUNCTION release_inventory_atomic(
  p_order_id UUID
) RETURNS VOID
LANGUAGE plpgsql
AS $$
DECLARE
  rec RECORD;
  v_prev INT;
BEGIN
  FOR rec IN
    SELECT id, inventory_id, quantity
      FROM inventory_reservations
     WHERE order_id = p_order_id AND status = 'reserved'
     FOR UPDATE
  LOOP
    SELECT quantity_available INTO v_prev FROM inventory WHERE id = rec.inventory_id FOR UPDATE;

    UPDATE inventory
       SET quantity_available = quantity_available + rec.quantity,
           quantity_reserved  = GREATEST(0, quantity_reserved - rec.quantity),
           updated_at         = NOW()
     WHERE id = rec.inventory_id;

    UPDATE inventory_reservations SET status = 'released' WHERE id = rec.id;

    INSERT INTO inventory_movements (inventory_id, previous_quantity, new_quantity, reason, related_order_id)
    VALUES (rec.inventory_id, v_prev, v_prev + rec.quantity, 'reservation_released', p_order_id);
  END LOOP;
END;
$$;
