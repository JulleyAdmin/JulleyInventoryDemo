"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp, HelpCircle, Plus, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

export function PricingTab() {
  const [expandedTaxInfo, setExpandedTaxInfo] = useState(false)
  const [expandedDiscounts, setExpandedDiscounts] = useState(false)
  const [priceTiers, setPriceTiers] = useState([{ id: 1, name: "", price: "" }])

  const addPriceTier = () => {
    setPriceTiers([...priceTiers, { id: Date.now(), name: "", price: "" }])
  }

  const removePriceTier = (id: number) => {
    setPriceTiers(priceTiers.filter((tier) => tier.id !== id))
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="cost-price">
              Cost Price <span className="text-red-500">*</span>
            </Label>
            <div className="flex">
              <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-input bg-muted text-muted-foreground">
                ₹
              </span>
              <Input id="cost-price" type="number" step="0.01" placeholder="0.00" className="rounded-l-none" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="selling-price">
              Selling Price <span className="text-red-500">*</span>
            </Label>
            <div className="flex">
              <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-input bg-muted text-muted-foreground">
                ₹
              </span>
              <Input id="selling-price" type="number" step="0.01" placeholder="0.00" className="rounded-l-none" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="mrp">MRP/List Price</Label>
            <div className="flex">
              <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-input bg-muted text-muted-foreground">
                ₹
              </span>
              <Input id="mrp" type="number" step="0.01" placeholder="0.00" className="rounded-l-none" />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="currency">
              Currency <span className="text-red-500">*</span>
            </Label>
            <Select defaultValue="usd">
              <SelectTrigger id="currency">
                <SelectValue placeholder="Select currency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="usd">USD ($)</SelectItem>
                <SelectItem value="eur">EUR (€)</SelectItem>
                <SelectItem value="gbp">GBP (£)</SelectItem>
                <SelectItem value="jpy">JPY (¥)</SelectItem>
                <SelectItem value="inr">INR (₹)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="min-selling-price">Minimum Selling Price</Label>
            <div className="flex">
              <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-input bg-muted text-muted-foreground">
                ₹
              </span>
              <Input id="min-selling-price" type="number" step="0.01" placeholder="0.00" className="rounded-l-none" />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Switch id="taxable" />
            <Label htmlFor="taxable">Taxable Item</Label>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-6 w-6">
                    <HelpCircle className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Enable if this item is subject to tax</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>
      </div>

      <Card>
        <CardHeader className="py-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Tax Information</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => setExpandedTaxInfo(!expandedTaxInfo)}>
              {expandedTaxInfo ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </div>
        </CardHeader>
        {expandedTaxInfo && (
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="tax-category">Tax Category</Label>
                  <Select>
                    <SelectTrigger id="tax-category">
                      <SelectValue placeholder="Select tax category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="standard">Standard Rate</SelectItem>
                      <SelectItem value="reduced">Reduced Rate</SelectItem>
                      <SelectItem value="zero">Zero Rate</SelectItem>
                      <SelectItem value="exempt">Tax Exempt</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tax-code">Tax Code</Label>
                  <Input id="tax-code" placeholder="Enter tax code" />
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="tax-rate">Tax Rate (%)</Label>
                  <Input id="tax-rate" type="number" step="0.01" placeholder="0.00" />
                </div>

                <div className="flex items-center space-x-2">
                  <Switch id="tax-included" />
                  <Label htmlFor="tax-included">Tax Included in Price</Label>
                </div>
              </div>
            </div>
          </CardContent>
        )}
      </Card>

      <Card>
        <CardHeader className="py-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Price Tiers & Discounts</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => setExpandedDiscounts(!expandedDiscounts)}>
              {expandedDiscounts ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </div>
        </CardHeader>
        {expandedDiscounts && (
          <CardContent>
            <div className="space-y-4">
              {priceTiers.map((tier, index) => (
                <div key={tier.id} className="flex items-center gap-4">
                  <div className="flex-1">
                    <Input
                      placeholder={`Tier name (e.g., Wholesale)`}
                      value={tier.name}
                      onChange={(e) => {
                        const newTiers = [...priceTiers]
                        newTiers[index].name = e.target.value
                        setPriceTiers(newTiers)
                      }}
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex">
                      <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-input bg-muted text-muted-foreground">
                        ₹
                      </span>
                      <Input
                        type="number"
                        step="0.01"
                        placeholder="0.00"
                        className="rounded-l-none"
                        value={tier.price}
                        onChange={(e) => {
                          const newTiers = [...priceTiers]
                          newTiers[index].price = e.target.value
                          setPriceTiers(newTiers)
                        }}
                      />
                    </div>
                  </div>
                  {priceTiers.length > 1 && (
                    <Button variant="ghost" size="icon" onClick={() => removePriceTier(tier.id)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  )}
                </div>
              ))}

              <Button variant="outline" size="sm" className="mt-2" onClick={addPriceTier}>
                <Plus className="h-4 w-4 mr-2" />
                Add Price Tier
              </Button>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  )
}
