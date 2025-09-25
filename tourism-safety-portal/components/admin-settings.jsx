"use client"

import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { useToast } from "@/hooks/use-toast"

export default function AdminSettings() {
  const { toast } = useToast()

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <Card className="p-4 grid gap-3">
        <h3 className="font-medium">Authorized Personnel</h3>
        <div className="grid gap-2">
          <Label htmlFor="name">Add Personnel</Label>
          <div className="flex gap-2">
            <Input id="name" placeholder="Full name" />
            <Button variant="outline" onClick={() => toast({ title: "Added (UI only)" })}>
              Add
            </Button>
          </div>
        </div>
        <div className="grid gap-2">
          <Label>Geo‑fencing & High‑risk Zones</Label>
          <div className="flex items-center justify-between rounded-md border border-border p-3">
            <span className="text-sm">Enable Zone Editing</span>
            <Switch />
          </div>
        </div>
      </Card>

      <Card className="p-4 grid gap-3">
        <h3 className="font-medium">Device Integration Status (IoT)</h3>
        <div className="flex items-center justify-between rounded-md border border-border p-3">
          <span className="text-sm">Beacon Devices</span>
          <span className="text-xs text-muted-foreground">Disconnected</span>
        </div>
        <div className="flex items-center justify-between rounded-md border border-border p-3">
          <span className="text-sm">CCTV Feed</span>
          <span className="text-xs text-muted-foreground">Disconnected</span>
        </div>
        <Button
          className="bg-primary text-primary-foreground hover:opacity-90"
          onClick={() => toast({ title: "Connect Later", description: "Hook to device services when ready." })}
        >
          Connect Later
        </Button>
      </Card>

      <Card className="p-4 grid gap-3 lg:col-span-2">
        <h3 className="font-medium">Service Connections</h3>
        <div className="grid md:grid-cols-2 gap-3">
          <div className="grid gap-2">
            <Label>Database URL</Label>
            <Input placeholder="postgres://... or supabase url" />
          </div>
          <div className="grid gap-2">
            <Label>Maps API Key</Label>
            <Input placeholder="maps api key" />
          </div>
          <div className="grid gap-2">
            <Label>SMS Provider Key</Label>
            <Input placeholder="sms provider key" />
          </div>
          <div className="grid gap-2">
            <Label>Email Service Key</Label>
            <Input placeholder="email service key" />
          </div>
        </div>
        <div className="flex gap-2 pt-2">
          <Button variant="outline" onClick={() => toast({ title: "Saved (UI only)" })}>
            Save
          </Button>
          <Button className="bg-primary text-primary-foreground hover:opacity-90">Test Connections</Button>
        </div>
        <p className="text-xs text-muted-foreground">
          These fields are placeholders. Wire them to environment variables and backend later.
        </p>
      </Card>
    </div>
  )
}
