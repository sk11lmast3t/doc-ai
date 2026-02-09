"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"

export default function DocumentsClient() {
  const [docs, setDocs] = useState<any[]>([])
  const [loadingId, setLoadingId] = useState<number | null>(null)

  async function load() {
    const res = await fetch("/api/documents", { cache: "no-store" })
    const json = await res.json()
    if (json.ok) setDocs(json.data)
  }

  useEffect(() => {
    load()
  }, [])

  async function analyze(id: number, name: string) {
    setLoadingId(id)
    // Placeholder: client-side generates a short summary; replace with server AI later
    const base = name.replace(/\.[^/.]+$/, "")
    const summary = [
      `• Topic: ${base}`,
      "• Key sections: Intro, Body, Conclusion",
      "• Tip: Ask about specific sections for detailed answers.",
    ].join("\n")
    await fetch("/api/documents", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, summary }),
    })
    await load()
    setLoadingId(null)
  }

  return (
    <div className="space-y-3">
      {docs.map((d) => (
        <div key={d.id} className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="font-medium">{d.name}</div>
              <div className="text-xs text-slate-500">Uploaded {new Date(d.uploaded_at).toLocaleString()} • {(d.size / 1024).toFixed(1)} KB</div>
              {d.summary && (
                <pre className="mt-2 text-sm whitespace-pre-wrap text-slate-700 bg-slate-50 border border-slate-200 rounded-md p-3">{d.summary}</pre>
              )}
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => analyze(d.id, d.name)} disabled={loadingId === d.id}>
                {loadingId === d.id ? "Analyzing..." : "Analyze with AI"}
              </Button>
            </div>
          </div>
        </div>
      ))}

      {docs.length === 0 && (
        <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
          <div className="font-medium">No documents yet</div>
          <div className="text-sm text-slate-500">Upload files to see them here.</div>
        </div>
      )}
    </div>
  )
}
