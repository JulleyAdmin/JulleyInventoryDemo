"use client"

import { useState } from "react"
import { Plus, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export function AttributesTab() {
  const [attributes, setAttributes] = useState<{ name: string; type: string; required: boolean }[]>([
    { name: "", type: "text", required: false },
  ])

  const addAttribute = () => {
    setAttributes([...attributes, { name: "", type: "text", required: false }])
  }

  const removeAttribute = (index: number) => {
    setAttributes(attributes.filter((_, i) => i !== index))
  }

  const updateAttribute = (index: number, field: "name" | "type", value: string) => {
    const newAttributes = [...attributes]
    newAttributes[index][field] = value
    setAttributes(newAttributes)
  }

  const toggleRequired = (index: number) => {
    const newAttributes = [...attributes]
    newAttributes[index].required = !newAttributes[index].required
    setAttributes(newAttributes)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Label>Custom Attributes</Label>
        <Button variant="outline" size="sm" onClick={addAttribute}>
          <Plus className="mr-2 h-4 w-4" />
          Add Attribute
        </Button>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Attribute Name</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Required</TableHead>
            <TableHead className="w-[100px]">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {attributes.map((attribute, index) => (
            <TableRow key={index}>
              <TableCell>
                <Input
                  value={attribute.name}
                  onChange={(e) => updateAttribute(index, "name", e.target.value)}
                  placeholder="e.g., Color, Size, Weight"
                />
              </TableCell>
              <TableCell>
                <Select value={attribute.type} onValueChange={(value) => updateAttribute(index, "type", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="text">Text</SelectItem>
                    <SelectItem value="number">Number</SelectItem>
                    <SelectItem value="date">Date</SelectItem>
                    <SelectItem value="boolean">Yes/No</SelectItem>
                    <SelectItem value="select">Dropdown</SelectItem>
                  </SelectContent>
                </Select>
              </TableCell>
              <TableCell>
                <Switch checked={attribute.required} onCheckedChange={() => toggleRequired(index)} />
              </TableCell>
              <TableCell>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeAttribute(index)}
                  disabled={attributes.length === 1}
                >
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
