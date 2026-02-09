"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

async function saveUploadToApi(files: File[]) {
  for (const f of files) {
    await fetch("/api/documents", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: f.name, type: f.type || "application/octet-stream", size: f.size }),
    })
  }
}

export default function UploadPage() {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [queued, setQueued] = useState<File[]>([])

  function onSelect(files: FileList | null) {
    if (!files || files.length === 0) return
    const arr = Array.from(files)
    setQueued((q) => [...q, ...arr])
  }

  async function onUpload() {
    if (queued.length === 0) return
    await saveUploadToApi(queued)
    setQueued([])
  }

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold">Upload Documents</h2>
        <p className="mt-2 text-slate-600">Select files and upload to add them to your workspace (demo only, stored locally).</p>
        <div className="mt-4 flex gap-3">
          <input
            ref={inputRef}
            type="file"
            multiple
            accept=".pdf,.doc,.docx,.txt"
            className="hidden"
            onChange={(e) => onSelect(e.target.files)}
          />
          <Button onClick={() => inputRef.current?.click()}>Choose Files</Button>
          <Button variant="outline" onClick={onUpload} disabled={queued.length === 0}>Upload {queued.length > 0 ? `(${queued.length})` : ""}</Button>
          <Link href="/documents"><Button variant="outline">Go to Documents</Button></Link>
        </div>
      </div>

      <div
        className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-10 text-center transition-colors hover:border-indigo-300 hover:bg-indigo-50/40"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault()
          onSelect(e.dataTransfer.files)
        }}
      >
        <div className="mx-auto mb-3 h-14 w-14 rounded-full border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-400 text-xl">
          +
        </div>
        <div className="font-medium">Drag & Drop your files here</div>
        <div className="text-sm text-slate-500">or click Choose Files above. Supports PDF, DOCX, and TXT. This is a demo placeholder.</div>
      </div>

      {queued.length > 0 && (
        <div className="rounded-lg border border-slate-200 bg-white p-6">
          <div className="font-medium mb-2">Ready to upload</div>
          <ul className="text-sm text-slate-700 list-disc pl-5 space-y-1">
            {queued.map((f, i) => (
              <li key={`${f.name}-${i}`}>{f.name} <span className="text-slate-400">• {(f.size / 1024).toFixed(1)} KB</span></li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
