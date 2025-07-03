"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

interface User {
  id: string
  name: string
  email: string
}

const availableUsers: User[] = [
  { id: "1", name: "John Smith", email: "john.smith@company.com" },
  { id: "2", name: "Sarah Johnson", email: "sarah.johnson@company.com" },
  { id: "3", name: "Mike Wilson", email: "mike.wilson@company.com" },
  { id: "4", name: "Emily Davis", email: "emily.davis@company.com" },
  { id: "5", name: "David Brown", email: "david.brown@company.com" },
]

export function AlertsNotificationsSection() {
  const [lowStockAlert, setLowStockAlert] = useState(true)
  const [excessStockAlert, setExcessStockAlert] = useState(true)
  const [outOfStockAlert, setOutOfStockAlert] = useState(true)
  const [selectedUsers, setSelectedUsers] = useState<User[]>([availableUsers[0], availableUsers[1]])

  const handleAddUser = (userId: string) => {
    const user = availableUsers.find((u) => u.id === userId)
    if (user && !selectedUsers.find((u) => u.id === userId)) {
      setSelectedUsers((prev) => [...prev, user])
    }
  }

  const handleRemoveUser = (userId: string) => {
    setSelectedUsers((prev) => prev.filter((u) => u.id !== userId))
  }

  const availableUsersForSelection = availableUsers.filter(
    (user) => !selectedUsers.find((selected) => selected.id === user.id),
  )

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">🔔 Alerts & Notifications Settings</CardTitle>
        <CardDescription>Configure which alerts to enable and who should receive notifications</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <h4 className="font-medium">Alert Types</h4>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="low-stock-alert">Low Stock Alert</Label>
                <p className="text-sm text-muted-foreground">Notify when items fall below minimum threshold</p>
              </div>
              <Switch id="low-stock-alert" checked={lowStockAlert} onCheckedChange={setLowStockAlert} />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="excess-stock-alert">Excess Stock Alert</Label>
                <p className="text-sm text-muted-foreground">Notify when items exceed maximum threshold</p>
              </div>
              <Switch id="excess-stock-alert" checked={excessStockAlert} onCheckedChange={setExcessStockAlert} />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="out-of-stock-alert">Out of Stock Alert</Label>
                <p className="text-sm text-muted-foreground">Notify when items are completely out of stock</p>
              </div>
              <Switch id="out-of-stock-alert" checked={outOfStockAlert} onCheckedChange={setOutOfStockAlert} />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="font-medium">Alert Recipients</h4>

          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Select onValueChange={handleAddUser}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Add user to receive alerts..." />
                </SelectTrigger>
                <SelectContent>
                  {availableUsersForSelection.map((user) => (
                    <SelectItem key={user.id} value={user.id}>
                      {user.name} ({user.email})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {selectedUsers.length > 0 && (
              <div className="space-y-2">
                <Label>Selected Recipients:</Label>
                <div className="flex flex-wrap gap-2">
                  {selectedUsers.map((user) => (
                    <Badge key={user.id} variant="secondary" className="flex items-center gap-2">
                      <span>{user.name}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-auto p-0 hover:bg-transparent"
                        onClick={() => handleRemoveUser(user.id)}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
