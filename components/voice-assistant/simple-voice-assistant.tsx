"use client"

import { useState } from "react"
import { Mic, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export function SimpleVoiceAssistantButton() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>
        <Mic className="mr-2 h-4 w-4" />
        Voice Assistant
      </Button>

      {isOpen && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-lg">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Voice Assistant</CardTitle>
              <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                <X className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-center p-6">
                  <Button size="lg" className="h-16 w-16 rounded-full">
                    <Mic className="h-8 w-8" />
                  </Button>
                  <p className="mt-4 text-muted-foreground">Click to start speaking</p>
                </div>
                <div className="flex gap-2">
                  <Input placeholder="Type your command..." />
                  <Button>Send</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  )
}
