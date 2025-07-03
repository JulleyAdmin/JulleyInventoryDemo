import type * as React from "react"
import { cn } from "@/lib/utils"

interface StickyActionBarProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

export function StickyActionBar({ children, className, ...props }: StickyActionBarProps) {
  return (
    <div className={cn("sticky-action-bar", className)} {...props}>
      {children}
    </div>
  )
}
