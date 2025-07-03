"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

interface AccordionCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  defaultOpen?: boolean
  actions?: React.ReactNode
}

export function AccordionCard({
  title,
  defaultOpen = false,
  actions,
  children,
  className,
  ...props
}: AccordionCardProps) {
  const [isOpen, setIsOpen] = React.useState(defaultOpen)

  return (
    <div className={cn("neumorphic-card overflow-hidden", className)} {...props}>
      <Collapsible open={isOpen} onOpenChange={setIsOpen} className="w-full">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-lg font-medium">{title}</h3>
          <div className="flex items-center gap-2">
            {actions}
            <CollapsibleTrigger asChild>
              <Button variant="ghost" size="sm" className="p-1 h-auto">
                <ChevronDown className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")} />
                <span className="sr-only">Toggle</span>
              </Button>
            </CollapsibleTrigger>
          </div>
        </div>
        <CollapsibleContent>
          <div className="p-4">{children}</div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}
