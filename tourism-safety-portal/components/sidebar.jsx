"use client"

import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Home, Users, Bell, BarChart3, Settings } from "lucide-react"

const items = [
  { key: "dashboard", label: "Dashboard", icon: Home },
  { key: "tourists", label: "Tourists", icon: Users },
  { key: "alerts", label: "Alerts", icon: Bell },
  { key: "reports", label: "Reports", icon: BarChart3 },
  { key: "settings", label: "Settings", icon: Settings },
]

export default function Sidebar({ activeKey, onSelect }) {
  return (
    <aside className="hidden md:flex w-64 shrink-0 border-r border-border bg-card/50 min-h-dvh">
      <div className="flex flex-col w-full">
        <div className="p-4 border-b border-border">
          <Link href="/" className="font-semibold text-pretty">
            Tourism Safety Portal
          </Link>
          <p className="text-xs text-muted-foreground">Authorities Access</p>
        </div>

        <nav className="p-2 space-y-1">
          {items.map((it) => {
            const Icon = it.icon
            const active = activeKey === it.key
            return (
              <button
                key={it.key}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm",
                  active ? "bg-primary text-primary-foreground" : "hover:bg-accent",
                )}
                onClick={() => onSelect?.(it.key)}
              >
                <Icon size={18} />
                <span>{it.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="mt-auto p-2 border-t border-border">
          <Link href="/login" className="w-full">
            <Button variant="outline" className="w-full bg-transparent">
              Switch Account
            </Button>
          </Link>
        </div>
      </div>
    </aside>
  )
}
