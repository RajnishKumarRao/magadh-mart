-- =============================================================================
-- MAGADH MART — DEMO SEED DATA (Clearly Identified as Demo Data)
-- Initial launch geography: India -> Bihar -> Nalanda -> Rajgir & Silao
-- =============================================================================

INSERT INTO roles (name, description) VALUES
  ('super_admin', 'Full platform control'),
  ('admin', 'Operations, moderation, and zone administration'),
  ('field_executive', 'Authorized field onboarding and catalogue assistance'),
  ('shopkeeper', 'Local shop owner managing inventory and suborders'),
  ('customer', 'Marketplace shopper'),
  ('delivery_partner', 'Platform-managed delivery executive')
ON CONFLICT (name) DO NOTHING;

-- Dynamic Geography Seed (Demo)
WITH s AS (
  INSERT INTO states (name, code) VALUES ('Bihar', 'BR')
  ON CONFLICT (code) DO UPDATE SET name = EXCLUDED.name RETURNING id
),
d AS (
  INSERT INTO districts (state_id, name) SELECT id, 'Nalanda' FROM s
  ON CONFLICT (state_id, name) DO UPDATE SET name = EXCLUDED.name RETURNING id
),
c_rajgir AS (
  INSERT INTO cities (district_id, name, city_type, latitude, longitude)
  SELECT id, 'Rajgir', 'town', 25.0281, 85.4214 FROM d
  ON CONFLICT (district_id, name) DO UPDATE SET name = EXCLUDED.name RETURNING id
),
c_silao AS (
  INSERT INTO cities (district_id, name, city_type, latitude, longitude)
  SELECT id, 'Silao', 'town', 25.0833, 85.4167 FROM d
  ON CONFLICT (district_id, name) DO UPDATE SET name = EXCLUDED.name RETURNING id
)
INSERT INTO postal_codes (code, city_id, is_serviceable)
SELECT '803116', id, TRUE FROM c_rajgir
UNION ALL
SELECT '803117', id, TRUE FROM c_silao
ON CONFLICT (code) DO NOTHING;

-- Categories Seed
INSERT INTO categories (name, name_hi, slug, icon, sort_order, requires_regulatory_verification) VALUES
  ('Grocery & Kirana', 'किराना और राशन', 'grocery', 'shopping-basket', 1, FALSE),
  ('Fruits & Vegetables', 'फल और सब्ज़ियाँ', 'fruits-vegetables', 'carrot', 2, FALSE),
  ('Clothing & Fashion', 'कपड़े और फैशन', 'clothing', 'shirt', 3, FALSE),
  ('Footwear', 'जूते-चप्पल', 'footwear', 'footprints', 4, FALSE),
  ('Electronics & Mobiles', 'इलेक्ट्रॉनिक्स और मोबाइल', 'electronics', 'smartphone', 5, FALSE),
  ('Hardware & Building', 'हार्डवेयर और निर्माण', 'hardware', 'hammer', 6, FALSE),
  ('Stationery & Books', 'स्टेशनरी और किताबें', 'stationery-books', 'book-open', 7, FALSE),
  ('Bakery & Sweets', 'बेकरी और मिठाई', 'bakery', 'cake', 8, TRUE),
  ('Medical & Pharmacy', 'मेडिकल और फार्मेसी', 'medical', 'pill', 9, TRUE)
ON CONFLICT (slug) DO NOTHING;

-- Default Platform Settings
INSERT INTO platform_settings (key, value, description) VALUES
  ('stale_price_days_warning', '14', 'Days after which price_updated_at shows a mild staleness notice'),
  ('stale_stock_days_warning', '7', 'Days after which stock_updated_at shows a mild staleness notice'),
  ('default_commission_percent', '5.0', 'Default marketplace commission percentage'),
  ('currency', '"INR"', 'Default currency'),
  ('timezone', '"Asia/Kolkata"', 'Default display timezone (IST)')
ON CONFLICT (key) DO NOTHING;
