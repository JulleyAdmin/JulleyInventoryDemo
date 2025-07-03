"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp, Plus, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function UnitsTab() {
  const [expandedConversions, setExpandedConversions] = useState(false)
  const [unitConversions, setUnitConversions] = useState([{ id: 1, fromUnit: "", toUnit: "", factor: "" }])

  const addUnitConversion = () => {
    setUnitConversions([...unitConversions, { id: Date.now(), fromUnit: "", toUnit: "", factor: "" }])
  }

  const removeUnitConversion = (id: number) => {
    setUnitConversions(unitConversions.filter((unit) => unit.id !== id))
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="stock-uom">
              Stock UOM <span className="text-red-500">*</span>
            </Label>
            <Select>
              <SelectTrigger id="stock-uom">
                <SelectValue placeholder="Select unit of measurement" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="each">Each (ea)</SelectItem>
                <SelectItem value="box">Box</SelectItem>
                <SelectItem value="case">Case</SelectItem>
                <SelectItem value="pallet">Pallet</SelectItem>
                <SelectItem value="kg">Kilogram (kg)</SelectItem>
                <SelectItem value="g">Gram (g)</SelectItem>
                <SelectItem value="l">Liter (L)</SelectItem>
                <SelectItem value="ml">Milliliter (mL)</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground">Primary unit used for inventory tracking</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="purchase-uom">Purchase UOM</Label>
            <Select>
              <SelectTrigger id="purchase-uom">
                <SelectValue placeholder="Select unit of measurement" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="each">Each (ea)</SelectItem>
                <SelectItem value="box">Box</SelectItem>
                <SelectItem value="case">Case</SelectItem>
                <SelectItem value="pallet">Pallet</SelectItem>
                <SelectItem value="kg">Kilogram (kg)</SelectItem>
                <SelectItem value="g">Gram (g)</SelectItem>
                <SelectItem value="l">Liter (L)</SelectItem>
                <SelectItem value="ml">Milliliter (mL)</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground">Unit used when purchasing from vendors</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="sales-uom">Sales UOM</Label>
            <Select>
              <SelectTrigger id="sales-uom">
                <SelectValue placeholder="Select unit of measurement" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="each">Each (ea)</SelectItem>
                <SelectItem value="box">Box</SelectItem>
                <SelectItem value="case">Case</SelectItem>
                <SelectItem value="pallet">Pallet</SelectItem>
                <SelectItem value="kg">Kilogram (kg)</SelectItem>
                <SelectItem value="g">Gram (g)</SelectItem>
                <SelectItem value="l">Liter (L)</SelectItem>
                <SelectItem value="ml">Milliliter (mL)</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground">Unit used when selling to customers</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="custom-uom">Custom UOM</Label>
            <Input id="custom-uom" placeholder="Enter custom unit of measurement" />
            <p className="text-sm text-muted-foreground">Define a custom unit if needed</p>
          </div>
        </div>
      </div>

      <Card>
        <CardHeader className="py-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Unit Conversions</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => setExpandedConversions(!expandedConversions)}>
              {expandedConversions ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </div>
        </CardHeader>
        {expandedConversions && (
          <CardContent>
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Define conversion factors between different units of measurement
              </p>

              {unitConversions.map((conversion, index) => (
                <div key={conversion.id} className="flex items-center gap-2">
                  <div className="flex-1">
                    <Select
                      value={conversion.fromUnit}
                      onValueChange={(value) => {
                        const newConversions = [...unitConversions]
                        newConversions[index].fromUnit = value
                        setUnitConversions(newConversions)
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="From Unit" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="each">Each (ea)</SelectItem>
                        <SelectItem value="box">Box</SelectItem>
                        <SelectItem value="case">Case</SelectItem>
                        <SelectItem value="kg">Kilogram (kg)</SelectItem>
                        <SelectItem value="g">Gram (g)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex-1">
                    <Select
                      value={conversion.toUnit}
                      onValueChange={(value) => {
                        const newConversions = [...unitConversions]
                        newConversions[index].toUnit = value
                        setUnitConversions(newConversions)
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="To Unit" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="each">Each (ea)</SelectItem>
                        <SelectItem value="box">Box</SelectItem>
                        <SelectItem value="case">Case</SelectItem>
                        <SelectItem value="kg">Kilogram (kg)</SelectItem>
                        <SelectItem value="g">Gram (g)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex-1">
                    <Input
                      type="number"
                      step="0.01"
                      placeholder="Conversion Factor"
                      value={conversion.factor}
                      onChange={(e) => {
                        const newConversions = [...unitConversions]
                        newConversions[index].factor = e.target.value
                        setUnitConversions(newConversions)
                      }}
                    />
                  </div>

                  {unitConversions.length > 1 && (
                    <Button variant="ghost" size="icon" onClick={() => removeUnitConversion(conversion.id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  )}
                </div>
              ))}

              <Button variant="outline" size="sm" className="mt-2" onClick={addUnitConversion}>
                <Plus className="h-4 w-4 mr-2" />
                Add Conversion
              </Button>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  )
}
