"use client"

import useMock from "@/lib/use-mock"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function StatsCards() {
  const { data } = useMock("quick-stats")
  const stats = data || { tourists: 12450, activeAlerts: 8, missingCases: 3, responders: 142 }

  const items = [
    { label: "Tourists", value: stats.tourists.toLocaleString() },
    { label: "Active Alerts", value: stats.activeAlerts },
    { label: "Missing Cases", value: stats.missingCases },
    { label: "On-duty Responders", value: stats.responders },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map((it) => (
        <Card key={it.label}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">{it.label}</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">{it.value}</CardContent>
        </Card>
      ))}
    </div>
  )
}
