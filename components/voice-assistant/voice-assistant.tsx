"use client"

import { useState } from "react"
import { Mic, Sparkles, X } from "lucide-react"
import { Dialog, DialogContent, DialogClose } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { languageOptions } from "./language-options"
import { cn } from "@/lib/utils"
import { useTheme } from "@/components/theme-provider"

interface VoiceAssistantProps {
  onClose: () => void
  isOpen: boolean
}

export function VoiceAssistant({ onClose, isOpen }: VoiceAssistantProps) {
  const { theme } = useTheme()
  const [language, setLanguage] = useState("en-US")
  const [isListening, setIsListening] = useState(false)
  const [commandHistory, setCommandHistory] = useState<Array<{ command: string; response: string }>>([])

  // Example commands based on the image
  const exampleCommands = [
    "Create a purchase requisition",
    "Add a new line item",
    "Show me insights about this purchase",
    "Submit this for approval",
  ]

  // Toggle listening state
  const toggleListening = () => {
    setIsListening(!isListening)
  }

  // Get language-specific commands
  const getLocalizedCommands = () => {
    if (language.startsWith("hi")) {
      return ["खरीद अनुरोध बनाएं", "एक नई लाइन आइटम जोड़ें", "मुझे इस खरीद के बारे में जानकारी दिखाएं", "इसे अनुमोदन के लिए प्रस्तुत करें"]
    }
    if (language.startsWith("ta")) {
      return [
        "கொள்முதல் கோரிக்கையை உருவாக்கவும்",
        "புதிய வரி உருப்படியைச் சேர்க்கவும்",
        "இந்த கொள்முதல் பற்றிய நுண்ணறிவுகளைக் காட்டு",
        "இதை ஒப்புதலுக்காக சமர்ப்பிக்கவும்",
      ]
    }
    // Default to English
    return exampleCommands
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[425px] p-0 gap-0 rounded-lg border shadow-lg">
        {/* Custom header with properly positioned elements */}
        <div className="flex items-center justify-between p-4 border-b relative">
          <div className="flex items-center gap-2">
            <div className="text-primary flex items-center justify-center">
              <Sparkles className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-medium text-foreground">Voice Assistant</h2>
          </div>

          {/* Language selector with proper spacing */}
          <div className="flex items-center pr-8">
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger className="w-[140px] text-sm">
                <SelectValue placeholder="Language" />
              </SelectTrigger>
              <SelectContent>
                {languageOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Custom close button positioned absolutely */}
          <DialogClose className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </DialogClose>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="assistant" className="w-full">
          <TabsList className="grid w-full grid-cols-2 rounded-none border-b">
            <TabsTrigger
              value="assistant"
              className="py-3 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"
            >
              Assistant
            </TabsTrigger>
            <TabsTrigger
              value="history"
              className="py-3 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"
            >
              Command History
            </TabsTrigger>
          </TabsList>

          <TabsContent value="assistant" className="p-0 m-0">
            <div className="bg-muted/50 p-6 text-center">
              <p className="text-primary mb-3">Try saying:</p>
              <div className="space-y-2">
                {getLocalizedCommands().map((command, index) => (
                  <p key={index} className="text-primary/80 font-medium">
                    "{command}"
                  </p>
                ))}
              </div>
            </div>

            <div className="flex justify-center p-6">
              <Button
                onClick={toggleListening}
                className={cn(
                  "w-16 h-16 rounded-full flex items-center justify-center",
                  isListening ? "bg-destructive hover:bg-destructive/90" : "bg-primary hover:bg-primary/90",
                )}
              >
                <Mic className="h-6 w-6 text-primary-foreground" />
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="history" className="p-4 m-0">
            {commandHistory.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <p>No command history yet</p>
                <p className="text-sm mt-2">Your commands will appear here</p>
              </div>
            ) : (
              <div className="space-y-4">
                {commandHistory.map((item, index) => (
                  <div key={index} className="bg-card p-3 rounded-lg border">
                    <p className="font-medium text-card-foreground">{item.command}</p>
                    <p className="text-muted-foreground text-sm mt-1">{item.response}</p>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
