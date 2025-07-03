"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp, ImageIcon, Plus, Trash2, Upload } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function ImagesTab() {
  const [expandedAdditional, setExpandedAdditional] = useState(false)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="primary-image">Primary Image</Label>
            <div className="flex flex-col items-center justify-center p-6 border border-dashed rounded-md">
              <ImageIcon className="h-10 w-10 text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground mb-2">Drag & drop or click to upload</p>
              <Input id="primary-image" type="file" className="hidden" />
              <Button variant="outline" size="sm" onClick={() => document.getElementById("primary-image")?.click()}>
                <Upload className="h-4 w-4 mr-2" />
                Upload Image
              </Button>
              <p className="text-xs text-muted-foreground mt-2">Recommended: 1200 x 1200px, Max 5MB</p>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="image-alt">Image Alt Text</Label>
            <Input id="image-alt" placeholder="Enter alt text for accessibility" />
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Image Preview</Label>
            <div className="flex items-center justify-center p-6 border rounded-md h-[250px]">
              <div className="flex flex-col items-center justify-center text-muted-foreground">
                <ImageIcon className="h-16 w-16 mb-2" />
                <p className="text-sm">No image uploaded</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Card>
        <CardHeader className="py-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Additional Images</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => setExpandedAdditional(!expandedAdditional)}>
              {expandedAdditional ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </div>
        </CardHeader>
        {expandedAdditional && (
          <CardContent>
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Add multiple images to showcase different angles or features of the item
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[1, 2, 3].map((index) => (
                  <div key={index} className="border rounded-md p-2">
                    <div className="flex items-center justify-center h-32 bg-muted/30 rounded-md mb-2">
                      <ImageIcon className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <div className="flex justify-between items-center">
                      <Button variant="ghost" size="sm" className="h-8 px-2">
                        <Upload className="h-3.5 w-3.5 mr-1" />
                        <span className="text-xs">Upload</span>
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-destructive">
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                ))}

                <div className="border border-dashed rounded-md p-2 flex flex-col items-center justify-center h-[120px]">
                  <Plus className="h-6 w-6 text-muted-foreground mb-1" />
                  <span className="text-xs text-muted-foreground">Add Image</span>
                </div>
              </div>

              <div className="space-y-2 mt-4">
                <Label htmlFor="image-type">Image Type</Label>
                <Select>
                  <SelectTrigger id="image-type">
                    <SelectValue placeholder="Select image type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="product">Product</SelectItem>
                    <SelectItem value="lifestyle">Lifestyle</SelectItem>
                    <SelectItem value="packaging">Packaging</SelectItem>
                    <SelectItem value="detail">Detail</SelectItem>
                    <SelectItem value="dimension">Dimension</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  )
}
