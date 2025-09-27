import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Navigation } from "@/components/navigation"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Housing Price Predictor - VTHacks13",
  description: "Estimate housing costs around Virginia Tech in seconds. Built for VTHacks13.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <div className="flex min-h-screen bg-background">
          <Suspense fallback={<div className="w-64 bg-card border-r border-border">Loading...</div>}>
            <Navigation />
          </Suspense>
          <main className="flex-1 p-8 overflow-auto">
            <div className="max-w-6xl mx-auto">{children}</div>
          </main>
        </div>
        <Analytics />
      </body>
    </html>
  )
}
