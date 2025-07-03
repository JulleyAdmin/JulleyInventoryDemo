"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Trash2, X, Download } from "lucide-react"

interface BulkActionsBarProps {
  selectedCount: number
  onClearSelection: () => void
  onBulkAssign: () => void
  onBulkRemove: () => void
}

export function BulkActionsBar({ selectedCount, onClearSelection, onBulkAssign, onBulkRemove }: BulkActionsBarProps) {
  return (
    <Card className="p-4 bg-primary/5 border-primary/20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Badge variant="default">{selectedCount} items selected</Badge>
            <Button variant="ghost" size="sm" onClick={onClearSelection}>
              <X className="h-4 w-4 mr-1" />
              Clear
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <Select>
              <SelectTrigger className="w-48 h-8">
                <SelectValue placeholder="Bulk assign to..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="main-a-01">Main Warehouse &gt; Zone A &gt; Bin 01</SelectItem>
                <SelectItem value="main-b-02">Main Warehouse &gt; Zone B &gt; Bin 02</SelectItem>
                <SelectItem value="secondary-c-01">Secondary &gt; Zone C &gt; Bin 01</SelectItem>
              </SelectContent>
            </Select>
            <Button size="sm" onClick={onBulkAssign}>
              <MapPin className="h-4 w-4 mr-1" />
              Assign
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-1" />
            Export Selected
          </Button>
          <Button variant="destructive" size="sm" onClick={onBulkRemove}>
            <Trash2 className="h-4 w-4 mr-1" />
            Remove Mappings
          </Button>
        </div>
      </div>
    </Card>
  )
}
