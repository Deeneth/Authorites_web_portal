"use client"

import { Card } from "@/components/ui/card"

export default function MapCard() {
  return (
    <Card className="overflow-hidden">
      <div className="p-4 flex items-center justify-between">
        <h3 className="font-medium text-pretty">Tourist Cluster Map</h3>
        <div className="text-xs text-muted-foreground">Heatmap of high-risk zones</div>
      </div>
      <div className="bg-muted/50 border-t border-border aspect-[16/9] grid place-items-center">
        <img
          src="/map-placeholder-for-tourist-clusters.jpg"
          alt="Map placeholder for tourist clusters"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="p-4 text-xs text-muted-foreground">
        Map is UI-only. Connect your Maps API and data source later.
      </div>
    </Card>
  )
}
