"use client"

import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"

const titleMap: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/chat": "Chat",
  "/upload": "Upload",
  "/documents": "Documents",
  "/settings": "Settings",
}

export default function Topbar() {
  const pathname = usePathname()
  const title = titleMap[pathname] ?? "AI Document Q&A"

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between">
      <h1 className="font-medium">{title}</h1>

      <div className="flex items-center gap-3">
        <Button variant="outline" size="sm">
          New Chat
        </Button>

        <div className="h-8 w-8 rounded-full bg-indigo-600 text-white flex items-center justify-center text-sm">
          M
        </div>
      </div>
    </header>
  )
}
