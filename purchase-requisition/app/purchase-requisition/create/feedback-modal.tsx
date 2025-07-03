"use client"

import { useState } from "react"
import { X, MessageCircle, Upload, Check, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "./theme-provider"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { toast } from "@/hooks/use-toast"
import { Badge } from "@/components/ui/badge"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

interface FeedbackModalProps {
  onClose: () => void
}

export function FeedbackModal({ onClose }: FeedbackModalProps) {
  const { theme } = useTheme()
  const [activeTab, setActiveTab] = useState("report")
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [reportType, setReportType] = useState("bug")
  const [reproSteps, setReproSteps] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [filter, setFilter] = useState<string | null>(null)

  // Sample previous reports data
  const previousReports = [
    {
      id: "BUG-2024-0103",
      title: "Cannot save draft when line items exceed 10",
      type: "bug",
      status: "fixed",
      reportedVersion: "2.3.1",
      fixedVersion: "2.3.4",
      date: "2024-03-15",
    },
    {
      id: "ENH-2024-0089",
      title: "Add ability to duplicate line items",
      type: "enhancement",
      status: "planned",
      reportedVersion: "2.3.0",
      availableVersion: "2.4.0 (Planned)",
      date: "2024-03-10",
    },
    {
      id: "BUG-2024-0078",
      title: "Tax calculation incorrect for international vendors",
      type: "bug",
      status: "in-progress",
      reportedVersion: "2.2.8",
      fixedVersion: "Pending",
      date: "2024-03-05",
    },
    {
      id: "ENH-2024-0065",
      title: "Add bulk edit capability for line items",
      type: "enhancement",
      status: "completed",
      reportedVersion: "2.2.5",
      availableVersion: "2.3.0",
      date: "2024-02-20",
    },
  ]

  // Filter reports based on selected filter
  const filteredReports = filter ? previousReports.filter((report) => report.type === filter) : previousReports

  const handleSubmit = () => {
    if (!title.trim()) {
      toast({
        title: "Title required",
        description: "Please enter a title for your feedback.",
        variant: "destructive",
      })
      return
    }

    if (!description.trim()) {
      toast({
        title: "Description required",
        description: "Please provide a description of the issue or enhancement.",
        variant: "destructive",
      })
      return
    }

    if (reportType === "bug" && !reproSteps.trim()) {
      toast({
        title: "Reproduction steps required",
        description: "Please provide steps to reproduce the bug.",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      toast({
        title: "Feedback submitted",
        description: "Thank you for your feedback! We'll review it shortly.",
      })
      onClose()
    }, 1500)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "fixed":
      case "completed":
        return <Badge className="bg-green-500">Completed</Badge>
      case "in-progress":
        return <Badge className="bg-blue-500">In Progress</Badge>
      case "planned":
        return <Badge className="bg-purple-500">Planned</Badge>
      default:
        return <Badge className="bg-gray-500">Submitted</Badge>
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className={`relative w-full max-w-2xl rounded-2xl ${theme.cardBg} shadow-xl p-6`}>
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-4 top-4 rounded-full opacity-70 hover:opacity-100"
          onClick={onClose}
        >
          <X className="h-5 w-5" />
        </Button>

        <div className="flex items-center gap-3 mb-6">
          <div className={`p-2 rounded-full ${theme.accentBg}`}>
            <MessageCircle className={`h-6 w-6 ${theme.accentText}`} />
          </div>
          <h2 className={`text-xl font-semibold ${theme.primaryText}`}>
            {activeTab === "report" ? "Feedback" : "Your Previous Feedback"}
          </h2>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-2 w-full mb-4">
            <TabsTrigger value="report">New Feedback</TabsTrigger>
            <TabsTrigger value="history">Previous Feedback</TabsTrigger>
          </TabsList>

          <TabsContent value="report">
            <div className="space-y-4">
              <div>
                <Label className={theme.labelText}>
                  Feedback Type <span className="text-red-500">*</span>
                </Label>
                <RadioGroup value={reportType} onValueChange={setReportType} className="mt-2 flex space-x-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="bug" id="bug" />
                    <Label htmlFor="bug">Bug Report</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="enhancement" id="enhancement" />
                    <Label htmlFor="enhancement">Feature Request</Label>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label htmlFor="title" className={theme.labelText}>
                  Title <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="title"
                  placeholder="Brief summary of the issue or feature request"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className={`${theme.inputBg} ${theme.inputText} mt-1 border-0 focus-visible:ring-1 focus-visible:ring-offset-0 ${theme.inputRing}`}
                />
              </div>

              <div>
                <Label htmlFor="description" className={theme.labelText}>
                  Description <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="description"
                  placeholder="Detailed description of the issue or feature request"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className={`min-h-[100px] ${theme.inputBg} ${theme.inputText} mt-1 border-0 focus-visible:ring-1 focus-visible:ring-offset-0 ${theme.inputRing}`}
                />
              </div>

              {reportType === "bug" && (
                <div>
                  <Label htmlFor="repro-steps" className={theme.labelText}>
                    Steps to Reproduce <span className="text-red-500">*</span>
                  </Label>
                  <Textarea
                    id="repro-steps"
                    placeholder="1. Go to...\n2. Click on...\n3. Observe that..."
                    value={reproSteps}
                    onChange={(e) => setReproSteps(e.target.value)}
                    className={`min-h-[100px] ${theme.inputBg} ${theme.inputText} mt-1 border-0 focus-visible:ring-1 focus-visible:ring-offset-0 ${theme.inputRing}`}
                  />
                </div>
              )}

              <div>
                <Label htmlFor="attachments" className={theme.labelText}>
                  Attachments (Optional)
                </Label>
                <div
                  className={`mt-1 border-2 border-dashed rounded-lg p-6 text-center ${theme.inputBg} border-${theme.timelineLine}`}
                >
                  <Upload className="mx-auto h-8 w-8 text-gray-400" />
                  <p className={`mt-2 text-sm ${theme.secondaryText}`}>
                    Drag and drop files here, or click to select files
                  </p>
                  <p className={`mt-1 text-xs ${theme.secondaryText}`}>
                    Screenshots, logs, or other relevant files (max 5MB each)
                  </p>
                  <Button variant="outline" size="sm" className="mt-4">
                    Select Files
                  </Button>
                </div>
              </div>

              <div className={`p-3 rounded-lg ${theme.innerCardBg} text-sm ${theme.secondaryText}`}>
                <p>
                  <strong>Platform Version:</strong> 2.3.5 (This will be automatically included in your report)
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <Button
                variant="outline"
                onClick={onClose}
                className={`${theme.secondaryButtonBg} ${theme.secondaryButtonText} border-0`}
              >
                Cancel
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className={`${theme.primaryButtonBg} hover:${theme.primaryButtonBgHover}`}
              >
                <Check className="mr-2 h-4 w-4" />
                {isSubmitting ? "Submitting..." : "Submit Feedback"}
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="history">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Filter className={`h-4 w-4 ${theme.secondaryText}`} />
                <span className={theme.secondaryText}>Filter by:</span>
              </div>
              <ToggleGroup type="single" value={filter || ""} onValueChange={(value) => setFilter(value || null)}>
                <ToggleGroupItem value="bug" aria-label="Filter by bugs">
                  Bug Reports
                </ToggleGroupItem>
                <ToggleGroupItem value="enhancement" aria-label="Filter by enhancements">
                  Feature Requests
                </ToggleGroupItem>
              </ToggleGroup>
            </div>

            <div className={`rounded-lg ${theme.innerCardBg} overflow-hidden`}>
              {filteredReports.length > 0 ? (
                <div className="divide-y divide-gray-200">
                  {filteredReports.map((report) => (
                    <div key={report.id} className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className={`font-medium ${theme.primaryText}`}>{report.id}</span>
                          {getStatusBadge(report.status)}
                          <Badge
                            variant="outline"
                            className={report.type === "bug" ? "border-red-500" : "border-blue-500"}
                          >
                            {report.type === "bug" ? "Bug" : "Enhancement"}
                          </Badge>
                        </div>
                        <span className={`text-sm ${theme.secondaryText}`}>{report.date}</span>
                      </div>
                      <h3 className={`mt-1 font-medium ${theme.primaryText}`}>{report.title}</h3>
                      <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <span className={theme.secondaryText}>Reported in:</span>{" "}
                          <span className={theme.primaryText}>{report.reportedVersion}</span>
                        </div>
                        <div>
                          {report.type === "bug" ? (
                            <>
                              <span className={theme.secondaryText}>Fixed in:</span>{" "}
                              <span className={theme.primaryText}>{report.fixedVersion}</span>
                            </>
                          ) : (
                            <>
                              <span className={theme.secondaryText}>Available in:</span>{" "}
                              <span className={theme.primaryText}>{report.availableVersion}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center">
                  <p className={theme.secondaryText}>
                    {filter ? `No ${filter} reports found.` : "You haven't submitted any feedback yet."}
                  </p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
