"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import { BellDot, Download, Database } from "lucide-react"

export default function TopNav() {
  const { toast } = useToast()

  return (
    <header className="sticky top-0 z-10 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="px-4 md:px-6 h-14 flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2">
          <Input placeholder="Search tourists, alerts, IDs..." className="w-[280px]" />
          <Button
            variant="outline"
            onClick={() => toast({ title: "Search", description: "Wire this to your backend later." })}
          >
            Go
          </Button>
        </div>
        <div className="ms-auto flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => toast({ title: "Connect Database", description: "Add your DB later. This is UI-only." })}
          >
            <Database className="me-2 h-4 w-4" />
            Connect DB
          </Button>
          <Button
            variant="outline"
            onClick={() => toast({ title: "Export", description: "Hook this to server later." })}
          >
            <Download className="me-2 h-4 w-4" />
            Export
          </Button>
          <Button variant="ghost" aria-label="Notifications">
            <BellDot className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  )
}
