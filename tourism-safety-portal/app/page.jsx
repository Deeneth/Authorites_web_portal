"use client"

import { useState } from "react"
import Sidebar from "@/components/sidebar"
import TopNav from "@/components/top-nav"
import StatsCards from "@/components/stats-cards"
import MapCard from "@/components/map-card"
import AlertsTable from "@/components/alerts-table"
import TouristSearch from "@/components/tourist-search"
import AnalyticsCharts from "@/components/analytics-charts"
import AdminSettings from "@/components/admin-settings"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card } from "@/components/ui/card"

export default function HomePage() {
  const [tab, setTab] = useState("dashboard")

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <div className="flex">
        <Sidebar onSelect={(key) => setTab(key)} activeKey={tab} />
        <main className="flex-1 min-w-0">
          <TopNav />
          <div className="p-4 md:p-6 grid gap-4">
            <Tabs value={tab} onValueChange={setTab} className="grid gap-4">
              <TabsList className="w-full justify-start overflow-x-auto">
                <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
                <TabsTrigger value="tourists">Tourists</TabsTrigger>
                <TabsTrigger value="alerts">Alerts</TabsTrigger>
                <TabsTrigger value="reports">Reports</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>

              <TabsContent value="dashboard" className="grid gap-4">
                <StatsCards />
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  <div className="lg:col-span-2">
                    <MapCard />
                  </div>
                  <Card className="p-4">
                    <h3 className="font-medium mb-2 text-pretty">Alert Summary</h3>
                    <ul className="text-sm text-muted-foreground list-disc ps-5">
                      <li>Pending: 8</li>
                      <li>Acknowledged: 12</li>
                      <li>Resolved: 34</li>
                    </ul>
                  </Card>
                </div>
                <AlertsTable compact />
              </TabsContent>

              <TabsContent value="tourists" className="grid gap-4">
                <TouristSearch />
              </TabsContent>

              <TabsContent value="alerts" className="grid gap-4">
                <AlertsTable />
              </TabsContent>

              <TabsContent value="reports" className="grid gap-4">
                <AnalyticsCharts />
              </TabsContent>

              <TabsContent value="settings" className="grid gap-4">
                <AdminSettings />
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  )
}
