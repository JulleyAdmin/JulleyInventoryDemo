"use client"

import { useState } from "react"
import Image from "next/image"
import { Upload, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

export function MediaTab() {
  const [images, setImages] = useState<string[]>([])
  const [documents, setDocuments] = useState<string[]>([])

  // In a real app, this would handle file uploads
  const handleImageUpload = () => {
    // Simulate adding a placeholder image
    setImages([...images, `/placeholder.svg?height=200&width=200&query=product`])
  }

  const handleDocumentUpload = () => {
    // Simulate adding a document
    setDocuments([...documents, "Product Manual.pdf"])
  }

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index))
  }

  const removeDocument = (index: number) => {
    setDocuments(documents.filter((_, i) => i !== index))
  }

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label>Product Images</Label>
          <Button variant="outline" onClick={handleImageUpload}>
            <Upload className="mr-2 h-4 w-4" />
            Upload Image
          </Button>
        </div>
        {images.length === 0 ? (
          <div className="border rounded-md p-8 text-center">
            <div className="mx-auto w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-4">
              <Upload className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground">No images uploaded yet</p>
            <p className="text-xs text-muted-foreground mt-1">Upload images to showcase your product</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {images.map((image, index) => (
              <div key={index} className="relative group">
                <div className="aspect-square rounded-md overflow-hidden border">
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`Product image ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
                <Button
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => removeImage(index)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label>Product Documents</Label>
          <Button variant="outline" onClick={handleDocumentUpload}>
            <Upload className="mr-2 h-4 w-4" />
            Upload Document
          </Button>
        </div>
        {documents.length === 0 ? (
          <div className="border rounded-md p-8 text-center">
            <div className="mx-auto w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-4">
              <Upload className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground">No documents uploaded yet</p>
            <p className="text-xs text-muted-foreground mt-1">Upload manuals, specifications, or certificates</p>
          </div>
        ) : (
          <div className="space-y-2">
            {documents.map((document, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-md">
                <span>{document}</span>
                <Button variant="ghost" size="icon" onClick={() => removeDocument(index)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
