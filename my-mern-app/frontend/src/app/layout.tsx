import React, { Suspense } from "react"
import "./globals.css"
import { ThemeProvider } from "../components/theme-provider"
import TopNav from "../components/nav"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col">
        <Suspense fallback={<div>Loading...</div>}>
          <TopNav />
        </Suspense>
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </ThemeProvider>
  )
}
