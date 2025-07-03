"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function PackagingTab() {
  const [expandedDimensions, setExpandedDimensions] = useState(false)
  const [expandedShipping, setExpandedShipping] = useState(false)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="package-type">Package Type</Label>
            <Select>
              <SelectTrigger id="package-type">
                <SelectValue placeholder="Select package type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="box">Box</SelectItem>
                <SelectItem value="carton">Carton</SelectItem>
                <SelectItem value="pallet">Pallet</SelectItem>
                <SelectItem value="bag">Bag</SelectItem>
                <SelectItem value="envelope">Envelope</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="items-per-package">Items per Package</Label>
            <Input id="items-per-package" type="number" placeholder="1" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="packages-per-case">Packages per Case</Label>
            <Input id="packages-per-case" type="number" placeholder="1" />
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="weight">Weight</Label>
            <div className="flex">
              <Input id="weight" type="number" step="0.01" placeholder="0.00" />
              <Select defaultValue="kg">
                <SelectTrigger className="w-[100px] rounded-l-none">
                  <SelectValue placeholder="Unit" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="kg">kg</SelectItem>
                  <SelectItem value="g">g</SelectItem>
                  <SelectItem value="lb">lb</SelectItem>
                  <SelectItem value="oz">oz</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="min-order-qty">Minimum Order Quantity</Label>
            <Input id="min-order-qty" type="number" placeholder="1" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="max-order-qty">Maximum Order Quantity</Label>
            <Input id="max-order-qty" type="number" placeholder="1000" />
          </div>
        </div>
      </div>

      <Card>
        <CardHeader className="py-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Dimensions</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => setExpandedDimensions(!expandedDimensions)}>
              {expandedDimensions ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </div>
        </CardHeader>
        {expandedDimensions && (
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label htmlFor="length">Length</Label>
                <div className="flex">
                  <Input id="length" type="number" step="0.01" placeholder="0.00" />
                  <Select defaultValue="cm">
                    <SelectTrigger className="w-[80px] rounded-l-none">
                      <SelectValue placeholder="Unit" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cm">cm</SelectItem>
                      <SelectItem value="m">m</SelectItem>
                      <SelectItem value="in">in</SelectItem>
                      <SelectItem value="ft">ft</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="width">Width</Label>
                <div className="flex">
                  <Input id="width" type="number" step="0.01" placeholder="0.00" />
                  <Select defaultValue="cm">
                    <SelectTrigger className="w-[80px] rounded-l-none">
                      <SelectValue placeholder="Unit" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cm">cm</SelectItem>
                      <SelectItem value="m">m</SelectItem>
                      <SelectItem value="in">in</SelectItem>
                      <SelectItem value="ft">ft</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="height">Height</Label>
                <div className="flex">
                  <Input id="height" type="number" step="0.01" placeholder="0.00" />
                  <Select defaultValue="cm">
                    <SelectTrigger className="w-[80px] rounded-l-none">
                      <SelectValue placeholder="Unit" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cm">cm</SelectItem>
                      <SelectItem value="m">m</SelectItem>
                      <SelectItem value="in">in</SelectItem>
                      <SelectItem value="ft">ft</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </CardContent>
        )}
      </Card>

      <Card>
        <CardHeader className="py-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Shipping Information</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => setExpandedShipping(!expandedShipping)}>
              {expandedShipping ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </div>
        </CardHeader>
        {expandedShipping && (
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="shipping-class">Shipping Class</Label>
                  <Select>
                    <SelectTrigger id="shipping-class">
                      <SelectValue placeholder="Select shipping class" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="standard">Standard</SelectItem>
                      <SelectItem value="express">Express</SelectItem>
                      <SelectItem value="overnight">Overnight</SelectItem>
                      <SelectItem value="freight">Freight</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="harmonized-code">Harmonized Code</Label>
                  <Input id="harmonized-code" placeholder="Enter harmonized code" />
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="customs-value">Customs Value</Label>
                  <div className="flex">
                    <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-input bg-muted text-muted-foreground">
                      $
                    </span>
                    <Input id="customs-value" type="number" step="0.01" placeholder="0.00" className="rounded-l-none" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="country-of-origin">Country of Origin</Label>
                  <Select>
                    <SelectTrigger id="country-of-origin">
                      <SelectValue placeholder="Select country" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="us">United States</SelectItem>
                      <SelectItem value="cn">China</SelectItem>
                      <SelectItem value="in">India</SelectItem>
                      <SelectItem value="jp">Japan</SelectItem>
                      <SelectItem value="de">Germany</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  )
}
