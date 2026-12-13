import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getSupabaseAdminClient } from '@/lib/supabase/server';

const addZoneSchema = z.object({
  city: z.string().min(2).max(80),
  postalCode: z.string().min(4).max(12),
  districtName: z.string().min(2).max(80).default('Nalanda'),
});

export async function POST(request: Request) {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return NextResponse.json({ error: 'Supabase not configured' }, { status: 503 });
  }

  const body = await request.json();
  const parsed = addZoneSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
  }

  const { city, postalCode, districtName } = parsed.data;

  const { data: district } = await supabase
    .from('districts')
    .select('id')
    .eq('name', districtName)
    .limit(1)
    .single();

  if (!district) {
    return NextResponse.json({ error: `District ${districtName} not found` }, { status: 404 });
  }

  const { data: cityRow, error: cityErr } = await supabase
    .from('cities')
    .upsert({ district_id: district.id, name: city, city_type: 'town' }, { onConflict: 'district_id,name' })
    .select('id, name')
    .single();

  if (cityErr || !cityRow) {
    return NextResponse.json({ error: cityErr?.message ?? 'Failed to create city' }, { status: 500 });
  }

  const { data: pinRow, error: pinErr } = await supabase
    .from('postal_codes')
    .upsert({ code: postalCode, city_id: cityRow.id, is_serviceable: true }, { onConflict: 'code' })
    .select('id, code')
    .single();

  if (pinErr || !pinRow) {
    return NextResponse.json({ error: pinErr?.message ?? 'Failed to create postal code' }, { status: 500 });
  }

  return NextResponse.json({
    id: pinRow.id,
    city: cityRow.name,
    postalCode: pinRow.code,
    district: districtName,
    state: 'Bihar',
    isServiceable: true,
  });
}
