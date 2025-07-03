"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function GeneralInfoTab() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="sku">SKU</Label>
          <Input id="sku" placeholder="Enter SKU" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="name">Item Name</Label>
          <Input id="name" placeholder="Enter item name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="itemType">Item Type</Label>
          <Select>
            <SelectTrigger id="itemType">
              <SelectValue placeholder="Select item type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="finished-good">Finished Good</SelectItem>
              <SelectItem value="raw-material">Raw Material</SelectItem>
              <SelectItem value="semi-finished">Semi-Finished</SelectItem>
              <SelectItem value="consumable">Consumable</SelectItem>
              <SelectItem value="asset">Asset</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Select>
            <SelectTrigger id="category">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="electronics">Electronics</SelectItem>
              <SelectItem value="clothing">Clothing</SelectItem>
              <SelectItem value="food">Food & Beverage</SelectItem>
              <SelectItem value="home">Home & Garden</SelectItem>
              <SelectItem value="beauty">Beauty & Personal Care</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="manufacturer">Manufacturer</Label>
          <Select>
            <SelectTrigger id="manufacturer">
              <SelectValue placeholder="Select manufacturer" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="techcorp">TechCorp</SelectItem>
              <SelectItem value="fashionco">FashionCo</SelectItem>
              <SelectItem value="foodworks">FoodWorks</SelectItem>
              <SelectItem value="homeessentials">HomeEssentials</SelectItem>
              <SelectItem value="beautybrands">BeautyBrands</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" placeholder="Enter item description" rows={4} />
      </div>
    </div>
  )
}
