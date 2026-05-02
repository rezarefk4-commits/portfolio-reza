import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

// GET — ambil jumlah visitor hari ini
export async function GET() {
  try {
    // Hitung visitor dalam 24 jam terakhir
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()

    const { count, error } = await supabase
      .from('visitors')
      .select('*', { count: 'exact', head: true })
      .gte('visited_at', since)

    if (error) throw error

    return NextResponse.json({ count: count ?? 0 })
  } catch (err) {
    return NextResponse.json({ count: 0 }, { status: 500 })
  }
}

// POST — catat kunjungan baru
export async function POST() {
  try {
    const { error } = await supabase
      .from('visitors')
      .insert({ visited_at: new Date().toISOString() })

    if (error) throw error

    return NextResponse.json({ success: true })
  } catch (err) {
    return NextResponse.json({ success: false }, { status: 500 })
  }
}
