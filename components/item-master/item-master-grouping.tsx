"use client"

import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"

export function ItemMasterGrouping() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Group By</Label>
          <RadioGroup defaultValue="category">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="category" id="category" />
              <Label htmlFor="category">Category</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="brand" id="brand" />
              <Label htmlFor="brand">Brand</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="country" id="country" />
              <Label htmlFor="country">Country of Origin</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="status" id="status" />
              <Label htmlFor="status">Status</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="none" id="none" />
              <Label htmlFor="none">None</Label>
            </div>
          </RadioGroup>
        </div>

        <div className="space-y-2">
          <Label>Sort By</Label>
          <RadioGroup defaultValue="name-asc">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="name-asc" id="name-asc" />
              <Label htmlFor="name-asc">Name (A-Z)</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="name-desc" id="name-desc" />
              <Label htmlFor="name-desc">Name (Z-A)</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="price-asc" id="price-asc" />
              <Label htmlFor="price-asc">Price (Low to High)</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="price-desc" id="price-desc" />
              <Label htmlFor="price-desc">Price (High to Low)</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="created-desc" id="created-desc" />
              <Label htmlFor="created-desc">Recently Added</Label>
            </div>
          </RadioGroup>
        </div>
      </div>

      <Button className="w-full">Apply Grouping</Button>
    </div>
  )
}
