import Link from "next/link"
import { Button } from "@/components/ui/button"
import DocumentsClient from "./client"

export default function DocumentsPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold">Your Documents</h2>
            <p className="mt-2 text-slate-600">Only uploaded documents are shown here.</p>
          </div>
          <Link href="/upload"><Button>Upload</Button></Link>
        </div>
      </div>

      <DocumentsClient />
    </div>
  )
}
