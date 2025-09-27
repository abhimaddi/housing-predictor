"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Price Predictor", href: "/", icon: "🏡" },
  { name: "Market Analysis", href: "/market", icon: "📈" },
  { name: "About the Data", href: "/data", icon: "📊" },
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="w-64 bg-card border-r border-border p-6 min-h-screen">
      <div className="mb-8">
        <h2 className="text-xl font-bold text-primary">🏠 VTHacks13</h2>
        <p className="text-sm text-muted-foreground mt-1">Housing Price Predictor</p>
      </div>

      <div className="space-y-2">
        {navigation.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
              pathname === item.href
                ? "bg-primary text-primary-foreground"
                : "text-foreground hover:bg-secondary hover:text-secondary-foreground",
            )}
          >
            <span className="text-base">{item.icon}</span>
            {item.name}
          </Link>
        ))}
      </div>

      <div className="mt-auto pt-8">
        <div className="text-xs text-muted-foreground text-center">
          <p className="mb-1">Built for VTHacks13</p>
          <p>Virginia Tech • 2025</p>
        </div>
      </div>
    </nav>
  )
}
