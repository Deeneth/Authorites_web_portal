"use client"

import useMock from "@/lib/use-mock"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { useMemo, useState } from "react"

export default function TouristSearch() {
  const { data } = useMock("tourists")
  const [q, setQ] = useState("")
  const [open, setOpen] = useState(false)
  const [sel, setSel] = useState(null)

  const list = data || []
  const filtered = useMemo(() => {
    const query = q.toLowerCase()
    return list.filter(
      (t) =>
        t.name.toLowerCase().includes(query) ||
        t.id.toLowerCase().includes(query) ||
        t.location.toLowerCase().includes(query),
    )
  }, [list, q])

  return (
    <>
      <Card className="p-4 grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="q">Search by name, ID, or location</Label>
          <div className="flex gap-2">
            <Input id="q" placeholder="e.g., Priya, P12345, Mumbai" value={q} onChange={(e) => setQ(e.target.value)} />
            <Button variant="outline">Search</Button>
          </div>
        </div>

        <div className="rounded-md border border-border overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left p-2">Name</th>
                <th className="text-left p-2">Digital ID</th>
                <th className="text-left p-2">Location</th>
                <th className="text-left p-2">Safety Score</th>
                <th className="text-right p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id} className="border-t border-border">
                  <td className="p-2">{t.name}</td>
                  <td className="p-2">{t.id}</td>
                  <td className="p-2">{t.location}</td>
                  <td className="p-2">{t.safetyScore}</td>
                  <td className="p-2 text-right">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSel(t)
                        setOpen(true)
                      }}
                    >
                      View Digital ID
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent className="w-full sm:max-w-lg">
          <SheetHeader>
            <SheetTitle>Digital ID</SheetTitle>
          </SheetHeader>
          {sel ? (
            <div className="mt-4 grid gap-3 text-sm">
              <div>
                <span className="text-muted-foreground">Name:</span> {sel.name}
              </div>
              <div>
                <span className="text-muted-foreground">Aadhaar/Passport:</span> {sel.id}
              </div>
              <div>
                <span className="text-muted-foreground">Phone:</span> {sel.phone}
              </div>
              <div>
                <span className="text-muted-foreground">Emergency Contacts:</span> {sel.emergency}
              </div>
              <div>
                <span className="text-muted-foreground">Planned Itinerary:</span> {sel.itinerary}
              </div>
              <div>
                <span className="text-muted-foreground">Visited Places:</span> {sel.visited}
              </div>
              <div>
                <span className="text-muted-foreground">Safety Score:</span> {sel.safetyScore}
              </div>
              <div>
                <span className="text-muted-foreground">Alert History:</span> {sel.alertHistory}
              </div>
              <div>
                <span className="text-muted-foreground">Place Code:</span> {sel.placeCode}
              </div>
              <div className="pt-2">
                <Button className="bg-primary text-primary-foreground hover:opacity-90">Generate E‑FIR</Button>
              </div>
              <p className="text-xs text-muted-foreground">Actions are UI-only. Connect to your APIs later.</p>
            </div>
          ) : (
            <p className="mt-4 text-sm text-muted-foreground">No tourist selected.</p>
          )}
        </SheetContent>
      </Sheet>
    </>
  )
}
