"use client"

import * as React from "react"
import { X } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface MasterDetailProps {
  children: React.ReactNode
  className?: string
}

interface MasterDetailContextType {
  selectedId: string | null
  setSelectedId: (id: string | null) => void
}

const MasterDetailContext = React.createContext<MasterDetailContextType | undefined>(undefined)

export function MasterDetail({ children, className }: MasterDetailProps) {
  const [selectedId, setSelectedId] = React.useState<string | null>(null)

  return (
    <MasterDetailContext.Provider value={{ selectedId, setSelectedId }}>
      <div className={cn("grid grid-cols-1 md:grid-cols-3 gap-4", className)}>{children}</div>
    </MasterDetailContext.Provider>
  )
}

interface MasterProps {
  children: React.ReactNode
  className?: string
}

export function Master({ children, className }: MasterProps) {
  return <div className={cn("md:col-span-1 neumorphic-card p-4", className)}>{children}</div>
}

interface DetailProps {
  children: React.ReactNode
  className?: string
}

export function Detail({ children, className }: DetailProps) {
  const context = React.useContext(MasterDetailContext)

  if (!context) {
    throw new Error("Detail must be used within a MasterDetail component")
  }

  const { selectedId, setSelectedId } = context

  if (!selectedId) {
    return (
      <div className={cn("hidden md:flex md:col-span-2 neumorphic-card items-center justify-center p-8", className)}>
        <p className="text-muted-foreground">Select an item to view details</p>
      </div>
    )
  }

  return (
    <div className={cn("md:col-span-2 neumorphic-card p-4 relative", className)}>
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-2 top-2 md:hidden"
        onClick={() => setSelectedId(null)}
      >
        <X className="h-4 w-4" />
        <span className="sr-only">Close</span>
      </Button>
      {children}
    </div>
  )
}

export function useMasterDetail() {
  const context = React.useContext(MasterDetailContext)

  if (!context) {
    throw new Error("useMasterDetail must be used within a MasterDetail component")
  }

  return context
}
