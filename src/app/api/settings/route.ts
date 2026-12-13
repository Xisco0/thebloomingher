import { NextResponse } from 'next/server';
import { cmsStore } from '@/lib/cms-store';
import { supabaseAdmin } from '@/lib/supabase/admin';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const { data: dbSettings, error } = await supabaseAdmin
      .from('site_settings')
      .select('lagos_delivery_fee, nationwide_delivery_fee, free_shipping_threshold')
      .eq('id', 'primary')
      .maybeSingle();

    if (!error && dbSettings) {
      return NextResponse.json({
        success: true,
        settings: {
          lagos_delivery_fee: Number(dbSettings.lagos_delivery_fee),
          nationwide_delivery_fee: Number(dbSettings.nationwide_delivery_fee),
          free_shipping_threshold: Number(dbSettings.free_shipping_threshold),
        },
      });
    }

    const settings = cmsStore.getSiteSettings();
    return NextResponse.json({
      success: true,
      settings: {
        lagos_delivery_fee: settings.lagos_delivery_fee,
        nationwide_delivery_fee: settings.nationwide_delivery_fee,
        free_shipping_threshold: settings.free_shipping_threshold,
      },
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
