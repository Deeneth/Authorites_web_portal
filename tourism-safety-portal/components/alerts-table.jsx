"use client"

import useMock from "@/lib/use-mock"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import AssignOfficerDialog from "./assign-officer-dialog"
import { useState } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const severityTone = (s) => {
  switch (s) {
    case "High":
      return "bg-destructive text-destructive-foreground"
    case "Medium":
      return "bg-primary text-primary-foreground"
    default:
      return "bg-accent text-foreground"
  }
}

export default function AlertsTable({ compact = false }) {
  const { data } = useMock("alerts")
  const alerts = data || []
  const [assignOpen, setAssignOpen] = useState(false)
  const [selected, setSelected] = useState(null)

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-medium text-pretty">Active Alerts</h3>
        <Button
          variant="outline"
          onClick={() => {
            setSelected(null)
            setAssignOpen(true)
          }}
        >
          Bulk Assign
        </Button>
      </div>
      <div className="rounded-md border border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tourist</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Time</TableHead>
              <TableHead>Severity</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {alerts.map((a) => (
              <TableRow key={a.id} className={compact ? "text-sm" : ""}>
                <TableCell>{a.name}</TableCell>
                <TableCell>{a.location}</TableCell>
                <TableCell>{a.time}</TableCell>
                <TableCell>
                  <span className={`inline-flex items-center rounded px-2 py-0.5 text-xs ${severityTone(a.severity)}`}>
                    {a.severity}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    size={compact ? "sm" : "default"}
                    variant="outline"
                    onClick={() => {
                      setSelected(a)
                      setAssignOpen(true)
                    }}
                  >
                    Assign
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <AssignOfficerDialog open={assignOpen} onOpenChange={setAssignOpen} alertItem={selected} />
    </Card>
  )
}
