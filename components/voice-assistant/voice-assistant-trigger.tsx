"use client"

import { useState } from "react"
import { Mic } from "lucide-react"
import { Button } from "@/components/ui/button"
import { VoiceAssistant } from "./voice-assistant"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface VoiceAssistantTriggerProps {
  variant?: "default" | "outline" | "ghost" | "link"
  size?: "default" | "sm" | "lg" | "icon"
  className?: string
}

export function VoiceAssistantTrigger({ variant = "outline", size = "icon", className }: VoiceAssistantTriggerProps) {
  const [isOpen, setIsOpen] = useState(false)

  const handleOpenAssistant = () => {
    setIsOpen(true)
  }

  const handleCloseAssistant = () => {
    setIsOpen(false)
  }

  return (
    <>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant={variant} size={size} className={className} onClick={handleOpenAssistant} type="button">
              <Mic className="h-5 w-5" />
              <span className="sr-only">Open voice assistant</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Voice Assistant</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>

      {isOpen && <VoiceAssistant isOpen={isOpen} onClose={handleCloseAssistant} />}
    </>
  )
}
