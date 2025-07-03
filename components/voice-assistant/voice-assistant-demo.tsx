"use client"

import { VoiceAssistantTrigger } from "./voice-assistant-trigger"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function VoiceAssistantDemo() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Voice Assistant</CardTitle>
        <CardDescription>Use voice commands to interact with the inventory management system</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center gap-4">
        <p className="text-center text-muted-foreground">Click the microphone button to activate the voice assistant</p>
        <VoiceAssistantTrigger variant="default" size="lg" className="h-16 w-16 rounded-full" />
      </CardContent>
    </Card>
  )
}
