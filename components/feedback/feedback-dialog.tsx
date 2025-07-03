"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Filter, Upload, Check } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"

interface FeedbackDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

// Mock data for previous feedback
const previousFeedback = [
  {
    id: "BUG-2024-0103",
    type: "Bug",
    status: "Completed",
    title: "Cannot save draft when line items exceed 10",
    reportedIn: "2.3.1",
    fixedIn: "2.3.4",
    availableIn: null,
    date: "2024-03-15",
  },
  {
    id: "ENH-2024-0089",
    type: "Enhancement",
    status: "Planned",
    title: "Add ability to duplicate line items",
    reportedIn: "2.3.0",
    fixedIn: null,
    availableIn: "2.4.0 (Planned)",
    date: "2024-03-10",
  },
  {
    id: "BUG-2024-0078",
    type: "Bug",
    status: "In Progress",
    title: "Tax calculation incorrect for international vendors",
    reportedIn: "2.2.8",
    fixedIn: "Pending",
    availableIn: null,
    date: "2024-03-05",
  },
  {
    id: "ENH-2024-0065",
    type: "Enhancement",
    status: "Completed",
    title: "Add bulk edit capability for line items",
    reportedIn: "2.2.5",
    fixedIn: null,
    availableIn: "2.3.0",
    date: "2024-02-20",
  },
]

export function FeedbackDialog({ open, onOpenChange }: FeedbackDialogProps) {
  const [activeTab, setActiveTab] = useState("new")
  const [feedbackType, setFeedbackType] = useState("bug")
  const [filter, setFilter] = useState<string | null>(null)
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [steps, setSteps] = useState("")
  const [files, setFiles] = useState<File[]>([])
  const platformVersion = "2.3.5"

  // Reset form when dialog closes
  useEffect(() => {
    if (!open) {
      setActiveTab("new")
      setFeedbackType("bug")
      setFilter(null)
      setTitle("")
      setDescription("")
      setSteps("")
      setFiles([])
    }
  }, [open])

  const handleClose = () => {
    onOpenChange(false)
  }

  const handleSubmit = () => {
    // In a real implementation, this would send the feedback to a server
    console.log({
      type: feedbackType,
      title,
      description,
      steps: feedbackType === "bug" ? steps : undefined,
      files,
      platformVersion,
    })

    // Show success message or notification
    alert("Feedback submitted successfully!")

    // Close dialog
    handleClose()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files))
    }
  }

  const filteredFeedback = filter
    ? previousFeedback.filter((item) => (filter === "Bug" ? item.type === "Bug" : item.type === "Enhancement"))
    : previousFeedback

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Completed":
        return <Badge className="bg-green-500 hover:bg-green-600 text-white">{status}</Badge>
      case "Planned":
        return <Badge className="bg-purple-500 hover:bg-purple-600 text-white">{status}</Badge>
      case "In Progress":
        return <Badge className="bg-blue-500 hover:bg-blue-600 text-white">{status}</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getTypeBadge = (type: string) => {
    return (
      <Badge
        variant="outline"
        className={
          type === "Bug" ? "text-red-600 border-red-300 bg-red-50" : "text-blue-600 border-blue-300 bg-blue-50"
        }
      >
        {type}
      </Badge>
    )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange} modal>
      <DialogContent
        className="sm:max-w-[600px] max-h-[90vh] overflow-hidden flex flex-col"
        onPointerDownOutside={(e) => {
          e.preventDefault()
          handleClose()
        }}
        onEscapeKeyDown={(e) => {
          e.preventDefault()
          handleClose()
        }}
      >
        <DialogHeader className="flex flex-row items-center gap-2 pb-2">
          <MessageCircle className="h-5 w-5 text-primary" />
          <DialogTitle className="text-xl">{activeTab === "new" ? "Feedback" : "Your Previous Feedback"}</DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col overflow-hidden">
          <TabsList className="w-full mb-4">
            <TabsTrigger value="new" className="flex-1">
              New Feedback
            </TabsTrigger>
            <TabsTrigger value="previous" className="flex-1">
              Previous Feedback
            </TabsTrigger>
          </TabsList>

          <TabsContent value="new" className="flex-1 overflow-auto">
            <div className="space-y-4">
              <div>
                <Label htmlFor="feedback-type" className="text-primary font-medium">
                  Feedback Type <span className="text-red-500">*</span>
                </Label>
                <RadioGroup
                  id="feedback-type"
                  value={feedbackType}
                  onValueChange={setFeedbackType}
                  className="flex gap-4 mt-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="bug" id="bug" />
                    <Label htmlFor="bug">Bug Report</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="feature" id="feature" />
                    <Label htmlFor="feature">Feature Request</Label>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label htmlFor="title" className="text-primary font-medium">
                  Title <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="title"
                  placeholder="Brief summary of the issue or feature request"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="description" className="text-primary font-medium">
                  Description <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="description"
                  placeholder="Detailed description of the issue or feature request"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="mt-1 min-h-[100px]"
                />
              </div>

              {feedbackType === "bug" && (
                <div>
                  <Label htmlFor="steps" className="text-primary font-medium">
                    Steps to Reproduce <span className="text-red-500">*</span>
                  </Label>
                  <Textarea
                    id="steps"
                    placeholder="1. Go to...\n2. Click on...\n3. Observe that..."
                    value={steps}
                    onChange={(e) => setSteps(e.target.value)}
                    className="mt-1 min-h-[100px]"
                  />
                </div>
              )}

              <div>
                <Label className="text-primary font-medium">Attachments (Optional)</Label>
                <div className="mt-1 border rounded-md p-6 text-center bg-muted/30">
                  <Upload className="mx-auto h-10 w-10 text-muted-foreground" />
                  <p className="mt-2 text-sm text-muted-foreground">
                    Drag and drop files here, or click to select files
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Screenshots, logs, or other relevant files (max 5MB each)
                  </p>
                  <Button
                    variant="outline"
                    className="mt-4"
                    onClick={() => document.getElementById("file-upload")?.click()}
                  >
                    Select Files
                  </Button>
                  <input id="file-upload" type="file" multiple className="hidden" onChange={handleFileChange} />
                  {files.length > 0 && (
                    <div className="mt-4 text-left">
                      <p className="text-sm font-medium">Selected files:</p>
                      <ul className="text-sm mt-1">
                        {files.map((file, index) => (
                          <li key={index} className="text-muted-foreground">
                            {file.name}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-muted/30 p-3 rounded-md">
                <p className="text-sm text-primary font-medium">
                  Platform Version: {platformVersion} (This will be automatically included in your report)
                </p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="previous" className="flex-1 overflow-hidden flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">Filter by:</span>
              </div>
              <div className="flex gap-2">
                <Button
                  variant={filter === "Bug" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilter(filter === "Bug" ? null : "Bug")}
                >
                  Bug Reports
                </Button>
                <Button
                  variant={filter === "Enhancement" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilter(filter === "Enhancement" ? null : "Enhancement")}
                >
                  Feature Requests
                </Button>
              </div>
            </div>

            <ScrollArea className="flex-1">
              <div className="space-y-4">
                {filteredFeedback.map((item) => (
                  <div key={item.id} className="bg-muted/30 p-4 rounded-md">
                    <div className="flex justify-between items-start mb-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-primary">{item.id}</span>
                        {getStatusBadge(item.status)}
                        {getTypeBadge(item.type)}
                      </div>
                      <span className="text-sm text-muted-foreground">{item.date}</span>
                    </div>
                    <h3 className="font-medium text-foreground mb-2">{item.title}</h3>
                    <div className="flex flex-col sm:flex-row gap-1 sm:gap-4 text-sm">
                      <span className="text-muted-foreground">
                        Reported in: <span className="text-primary">{item.reportedIn}</span>
                      </span>
                      {item.type === "Bug" ? (
                        <span className="text-muted-foreground">
                          Fixed in: <span className="text-primary">{item.fixedIn}</span>
                        </span>
                      ) : (
                        <span className="text-muted-foreground">
                          Available in: <span className="text-primary">{item.availableIn}</span>
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>

        {activeTab === "new" && (
          <div className="flex justify-end gap-2 mt-4 pt-4 border-t">
            <Button variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={!title || !description || (feedbackType === "bug" && !steps)}
              className="gap-1"
            >
              <Check className="h-4 w-4" />
              Submit Feedback
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
