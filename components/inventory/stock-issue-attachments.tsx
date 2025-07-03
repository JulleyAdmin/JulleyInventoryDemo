"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Paperclip, X, FileText, ImageIcon, File } from "lucide-react"

interface AttachmentsSectionProps {
  formData: any
  updateFormData: (field: string, value: any) => void
}

export function AttachmentsSection({ formData, updateFormData }: AttachmentsSectionProps) {
  const [files, setFiles] = useState<File[]>(formData.attachments || [])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files)
      const updatedFiles = [...files, ...newFiles]
      setFiles(updatedFiles)
      updateFormData("attachments", updatedFiles)
    }
  }

  const removeFile = (index: number) => {
    const updatedFiles = files.filter((_, i) => i !== index)
    setFiles(updatedFiles)
    updateFormData("attachments", updatedFiles)
  }

  const getFileIcon = (file: File) => {
    const fileType = file.type.split("/")[0]

    if (fileType === "image") return <ImageIcon className="h-5 w-5 text-blue-500" />
    if (fileType === "application" && file.type.includes("pdf")) return <FileText className="h-5 w-5 text-red-500" />
    return <File className="h-5 w-5 text-gray-500" />
  }

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="file-upload">Attachments</Label>
        <div className="mt-1.5 flex items-center gap-2">
          <Input id="file-upload" type="file" multiple className="hidden" onChange={handleFileChange} />
          <Button
            type="button"
            variant="outline"
            onClick={() => document.getElementById("file-upload")?.click()}
            className="flex items-center gap-2"
          >
            <Paperclip className="h-4 w-4" />
            Attach Files
          </Button>
          <p className="text-sm text-muted-foreground">Attach relevant documents, images, or files</p>
        </div>
      </div>

      {files.length > 0 && (
        <div className="border rounded-md p-3 space-y-2">
          <h4 className="text-sm font-medium">Attached Files ({files.length})</h4>
          <ul className="space-y-2">
            {files.map((file, index) => (
              <li key={index} className="flex items-center justify-between bg-muted/50 p-2 rounded-md">
                <div className="flex items-center gap-2">
                  {getFileIcon(file)}
                  <span className="text-sm truncate max-w-[250px]">{file.name}</span>
                  <span className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(0)} KB</span>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeFile(index)}
                  className="h-6 w-6 text-muted-foreground hover:text-destructive"
                >
                  <X className="h-4 w-4" />
                </Button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
