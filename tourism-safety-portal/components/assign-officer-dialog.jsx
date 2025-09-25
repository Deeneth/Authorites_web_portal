"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"

export default function AssignOfficerDialog({ open, onOpenChange, alertItem }) {
  const { toast } = useToast()
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Assign Officer</DialogTitle>
        </DialogHeader>
        <div className="grid gap-3">
          <div className="text-sm text-muted-foreground">
            {alertItem ? `Assigning for ${alertItem.name} at ${alertItem.location}` : "Bulk assign selected alerts"}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="officer">Officer Name</Label>
            <Input id="officer" placeholder="Enter officer name" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="notes">Notes</Label>
            <Input id="notes" placeholder="Optional notes" />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            className="bg-primary text-primary-foreground hover:opacity-90"
            onClick={() => {
              toast({ title: "Assignment saved (UI only)", description: "Wire this to API later." })
              onOpenChange(false)
            }}
          >
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
