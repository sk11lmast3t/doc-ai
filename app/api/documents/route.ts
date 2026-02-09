export const runtime = "nodejs"

import { NextRequest, NextResponse } from "next/server"
import { insertDocument, listDocuments, updateDocumentSummary } from "@/lib/db"

export async function GET() {
  const docs = listDocuments()
  return NextResponse.json({ ok: true, data: docs })
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  // Expect: { name, type, size }
  const { name, type, size } = body || {}
  if (!name || !type || typeof size !== "number") {
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 })
  }
  const id = insertDocument({ name, type, size, uploaded_at: Date.now(), path: `/uploads/${encodeURIComponent(name)}`, summary: null })
  return NextResponse.json({ ok: true, id })
}

export async function PUT(req: NextRequest) {
  const body = await req.json()
  // Expect: { id, summary }
  const { id, summary } = body || {}
  if (!id || typeof summary !== "string") {
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 })
  }
  updateDocumentSummary(Number(id), summary)
  return NextResponse.json({ ok: true })
}
