import "@/app/globals.css"
import { Inter } from "next/font/google"

import Sidebar from "@/components/sidebar"
import Topbar from "@/components/topbar"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "DocuMind AI",
  description: "AI Document Q&A Platform",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="flex min-h-screen bg-slate-50 text-slate-900">
          <Sidebar />

          <div className="flex-1 flex flex-col">
            <Topbar />

            <main className="flex-1 p-6 overflow-auto">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  )
}
