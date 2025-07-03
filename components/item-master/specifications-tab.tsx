"use client"

import { useState } from "react"
import { Plus, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export function SpecificationsTab() {
  const [specs, setSpecs] = useState<{ name: string; value: string }[]>([{ name: "", value: "" }])

  const addSpec = () => {
    setSpecs([...specs, { name: "", value: "" }])
  }

  const removeSpec = (index: number) => {
    setSpecs(specs.filter((_, i) => i !== index))
  }

  const updateSpec = (index: number, field: "name" | "value", value: string) => {
    const newSpecs = [...specs]
    newSpecs[index][field] = value
    setSpecs(newSpecs)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Label>Item Specifications</Label>
        <Button variant="outline" size="sm" onClick={addSpec}>
          <Plus className="mr-2 h-4 w-4" />
          Add Specification
        </Button>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Specification Name</TableHead>
            <TableHead>Value</TableHead>
            <TableHead className="w-[100px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {specs.map((spec, index) => (
            <TableRow key={index}>
              <TableCell>
                <Input
                  value={spec.name}
                  onChange={(e) => updateSpec(index, "name", e.target.value)}
                  placeholder="e.g., Color, Size, Material"
                />
              </TableCell>
              <TableCell>
                <Input
                  value={spec.value}
                  onChange={(e) => updateSpec(index, "value", e.target.value)}
                  placeholder="e.g., Red, Large, Cotton"
                />
              </TableCell>
              <TableCell>
                <Button variant="ghost" size="icon" onClick={() => removeSpec(index)} disabled={specs.length === 1}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
