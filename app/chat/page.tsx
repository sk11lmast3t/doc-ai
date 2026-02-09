"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function ChatPage() {
  const [chatId, setChatId] = useState<number | null>(null)
  const [messages, setMessages] = useState<Array<{ role: "user" | "assistant"; content: string }>>([])
  const [input, setInput] = useState("")

  async function ensureChat() {
    if (chatId) return chatId
    const res = await fetch("/api/chat", { method: "POST" })
    const json = await res.json()
    if (json.ok) {
      setChatId(json.chatId)
      return json.chatId as number
    }
    return null
  }

  async function loadMessages(id: number) {
    const res = await fetch(`/api/chat?chatId=${id}`, { cache: "no-store" })
    const json = await res.json()
    if (json.ok) setMessages(json.data)
  }

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault()
    if (!input.trim()) return
    const id = await ensureChat()
    if (!id) return
    const content = input.trim()
    setInput("")
    setMessages((prev) => [...prev, { role: "user", content }])
    await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chatId: id, role: "user", content }),
    })
    // Placeholder assistant response, replace with AI call server-side later
    await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chatId: id, role: "assistant", content: "Upload documents to enable context-aware answers." }),
    })
    await loadMessages(id)
  }

  return (
    <div className="flex flex-col h-full gap-4">
      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="font-medium">Chat</div>
            <div className="text-sm text-slate-600">Upload documents first for the best results.</div>
          </div>
          <div className="flex gap-2">
            <Link href="/upload"><Button size="sm">Upload</Button></Link>
            <Link href="/documents"><Button size="sm" variant="outline">Documents</Button></Link>
          </div>
        </div>
      </div>

      <div className="flex-1 rounded-lg border border-slate-200 bg-white p-4 overflow-auto">
        <div className="space-y-3">
          {messages.map((m: any, idx: number) => (
            <div key={idx} className={cn("max-w-[75%] rounded-md p-3 text-sm", m.role === "user" ? "ml-auto bg-indigo-600 text-white" : "bg-slate-100 text-slate-800")}> 
              {m.content}
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={sendMessage} className="rounded-lg border border-slate-200 bg-white p-3 flex items-center gap-2">
        <input
          className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="Ask a question about your documents..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <Button type="submit">Send</Button>
      </form>
    </div>
  )
}