export const runtime = "nodejs"

import { NextRequest, NextResponse } from "next/server"
import { createChat, insertMessage, listMessages } from "@/lib/db"

export async function POST(req: NextRequest) {
  // Create chat or send message
  const body = await req.json()
  // { chatId?, role: 'user'|'assistant', content }
  const { chatId, role, content } = body || {}

  if (!role || !content) {
    // create empty chat
    const id = createChat()
    return NextResponse.json({ ok: true, chatId: id })
  }

  if (!chatId) return NextResponse.json({ ok: false, error: "Missing chatId" }, { status: 400 })

  insertMessage(Number(chatId), role, content)
  return NextResponse.json({ ok: true })
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const id = searchParams.get("chatId")
  if (!id) return NextResponse.json({ ok: false, error: "Missing chatId" }, { status: 400 })
  const msgs = listMessages(Number(id))
  return NextResponse.json({ ok: true, data: msgs })
}
