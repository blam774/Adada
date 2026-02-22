import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

// GET - retorna o numero atual de views
export async function GET() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('page_views')
    .select('count')
    .eq('id', 'main')
    .single()

  if (error) {
    return NextResponse.json({ views: 0 }, { status: 500 })
  }

  return NextResponse.json({ views: data.count })
}

// POST - incrementa +1 e retorna o novo valor
export async function POST() {
  const supabase = await createClient()
  const { data, error } = await supabase.rpc('increment_views')

  if (error) {
    return NextResponse.json({ views: 0 }, { status: 500 })
  }

  return NextResponse.json({ views: data })
}
