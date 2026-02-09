import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold">Welcome to DocuMind</h2>
        <p className="mt-2 text-slate-600">
          Upload documents, ask questions, and manage your workspace. Get started with the quick actions below.
        </p>
        <div className="mt-4 flex gap-3">
          <Link href="/upload"><Button>Upload Documents</Button></Link>
          <Link href="/chat"><Button variant="outline">Start a Chat</Button></Link>
          <Link href="/documents"><Button variant="outline">View Documents</Button></Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <div className="text-sm text-slate-500">Total Documents</div>
          <div className="mt-1 text-2xl font-semibold">0</div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <div className="text-sm text-slate-500">Active Chats</div>
          <div className="mt-1 text-2xl font-semibold">0</div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <div className="text-sm text-slate-500">Usage (last 7d)</div>
          <div className="mt-1 text-2xl font-semibold">0 Q&A</div>
        </div>
      </div>
    </div>
  )
}