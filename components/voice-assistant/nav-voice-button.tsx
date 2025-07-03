"use client"

import { useState } from "react"
import { Mic } from "lucide-react"
import { Button } from "@/components/ui/button"
import { VoiceAssistant } from "./voice-assistant"

export function NavVoiceButton() {
  const [isOpen, setIsOpen] = useState(false)

  const handleOpen = () => {
    setIsOpen(true)
  }

  const handleClose = () => {
    setIsOpen(false)
  }

  return (
    <>
      <Button variant="ghost" size="icon" onClick={handleOpen} className="text-muted-foreground hover:text-foreground">
        <Mic className="h-5 w-5" />
        <span className="sr-only">Voice Assistant</span>
      </Button>

      <VoiceAssistant isOpen={isOpen} onClose={handleClose} />
    </>
  )
}
