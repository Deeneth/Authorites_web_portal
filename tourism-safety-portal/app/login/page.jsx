"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"

export default function LoginPage() {
  const [role, setRole] = useState("police")
  const [showMfa, setShowMfa] = useState(false)

  return (
    <main className="min-h-dvh grid place-items-center bg-background">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-balance">Authority Login</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="role">Role</Label>
            <Select value={role} onValueChange={setRole}>
              <SelectTrigger id="role" aria-label="Select role">
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="police">Police</SelectItem>
                <SelectItem value="tourism">Tourism Department</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {!showMfa && (
            <>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="name@example.com" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" placeholder="••••••••" />
              </div>
              <div className="flex items-center justify-between">
                <Button
                  className="bg-primary text-primary-foreground hover:opacity-90"
                  onClick={() => setShowMfa(true)}
                >
                  Continue
                </Button>
                <Link href="/" className="text-sm text-muted-foreground hover:underline">
                  Forgot password?
                </Link>
              </div>
              <p className="text-xs text-muted-foreground">
                Note: Authentication is UI-only for now. You can connect auth later.
              </p>
            </>
          )}

          {showMfa && (
            <>
              <Separator />
              <div className="grid gap-2">
                <Label htmlFor="otp">Multi‑Factor Code</Label>
                <Input id="otp" inputMode="numeric" placeholder="Enter 6-digit code" />
              </div>
              <div className="flex items-center justify-between">
                <Link href="/" className="text-sm text-muted-foreground hover:underline">
                  Resend code
                </Link>
                <Link href="/" className="text-sm text-muted-foreground hover:underline">
                  Use backup method
                </Link>
              </div>
              <Link href="/" className="w-full">
                <Button className="w-full bg-primary text-primary-foreground hover:opacity-90">
                  Verify & Go to Dashboard
                </Button>
              </Link>
              <p className="text-xs text-muted-foreground">MFA is simulated. Wire to your provider later.</p>
            </>
          )}
        </CardContent>
      </Card>
    </main>
  )
}
