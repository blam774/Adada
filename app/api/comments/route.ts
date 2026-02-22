import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

// GET - retorna todos os comentarios
export async function GET() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('comments')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    return NextResponse.json({ comments: [] }, { status: 500 })
  }

  return NextResponse.json({ comments: data })
}

// POST - cria um novo comentario
export async function POST(request: Request) {
  const body = await request.json()
  const { nick, text } = body

  if (!nick || !text || typeof nick !== 'string' || typeof text !== 'string') {
    return NextResponse.json({ error: 'nick e text sao obrigatorios' }, { status: 400 })
  }

  const trimmedNick = nick.trim().slice(0, 30)
  const trimmedText = text.trim().slice(0, 1000)

  if (!trimmedNick || !trimmedText) {
    return NextResponse.json({ error: 'nick e text nao podem ser vazios' }, { status: 400 })
  }

  const supabase = await createClient()
  const { data, error } = await supabase
    .from('comments')
    .insert({ nick: trimmedNick, text: trimmedText })
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: 'Erro ao salvar comentario' }, { status: 500 })
  }

  return NextResponse.json({ comment: data })
}
