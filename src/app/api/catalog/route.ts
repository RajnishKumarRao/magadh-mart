import { NextResponse } from 'next/server';
import { getSupabaseAdminClient } from '@/lib/supabase/server';
import {
  DEMO_CATEGORIES,
  DEMO_CENTRAL_PRODUCTS,
  DEMO_LOCATIONS,
  DEMO_SHOPS,
} from '@/lib/demo-data';

export async function GET() {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json({
      source: 'demo',
      locations: DEMO_LOCATIONS,
      categories: DEMO_CATEGORIES,
      shops: DEMO_SHOPS,
      products: DEMO_CENTRAL_PRODUCTS,
    });
  }

  const [{ data: categories }, { data: postalCodes }, { data: shops }] = await Promise.all([
    supabase
      .from('categories')
      .select('slug, name, name_hi')
      .eq('is_active', true)
      .order('sort_order', { ascending: true }),
    supabase
      .from('postal_codes')
      .select('id, code, is_serviceable, cities(name, districts(name, states(name)))')
      .eq('is_serviceable', true),
    supabase.from('shops').select('*').eq('status', 'approved'),
  ]);

  const locations =
    postalCodes && postalCodes.length > 0
      ? postalCodes.map((p: Record<string, unknown>) => {
          const city = p.cities as Record<string, unknown> | null;
          const district = city?.districts as Record<string, unknown> | null;
          const state = district?.states as Record<string, unknown> | null;
          return {
            id: String(p.id),
            state: String(state?.name ?? 'Bihar'),
            district: String(district?.name ?? 'Nalanda'),
            city: String(city?.name ?? 'Rajgir'),
            postalCode: String(p.code),
            isServiceable: Boolean(p.is_serviceable),
          };
        })
      : DEMO_LOCATIONS;

  return NextResponse.json({
    source: 'supabase',
    locations,
    categories:
      categories && categories.length > 0
        ? categories.map((c) => ({
            slug: c.slug,
            name: c.name,
            nameHi: c.name_hi ?? c.name,
            icon: '🛒',
          }))
        : DEMO_CATEGORIES,
    shops: shops && shops.length > 0 ? shops : DEMO_SHOPS,
    products: DEMO_CENTRAL_PRODUCTS,
  });
}
