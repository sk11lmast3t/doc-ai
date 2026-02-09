"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  MessageSquare,
  Upload,
  FileText,
  Settings,
} from "lucide-react"

const navItems = [
  {
    section: "Overview",
    items: [
      { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    section: "Workspace",
    items: [
      { name: "Chat", href: "/chat", icon: MessageSquare },
      { name: "Upload", href: "/upload", icon: Upload },
      { name: "Documents", href: "/documents", icon: FileText },
    ],
  },
  {
    section: "Account",
    items: [
      { name: "Settings", href: "/settings", icon: Settings },
    ],
  },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
      {/* Logo */}
      <div className="h-16 px-6 flex items-center border-b border-slate-200">
        <span className="font-semibold text-lg">DocuMind</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-6">
        {navItems.map((group) => (
          <div key={group.section} className="space-y-1">
            <div className="px-3 text-[11px] uppercase tracking-wider text-slate-400">
              {group.section}
            </div>
            {group.items.map((item) => {
              const Icon = item.icon
              const active = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    flex items-center gap-3 px-3 py-2 rounded-md text-sm transition
                    ${
                      active
                        ? "bg-indigo-50 text-indigo-600"
                        : "text-slate-600 hover:bg-slate-100"
                    }
                  `}
                >
                  <Icon size={18} />
                  {item.name}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>
    </aside>
  )
}
