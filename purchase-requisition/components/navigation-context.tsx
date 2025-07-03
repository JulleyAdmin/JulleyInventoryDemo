"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { usePathname } from "next/navigation"

type NavigationContextType = {
  isCollapsed: boolean
  toggleCollapse: () => void
  activeWorkspace: string
  activePageGroup: string
  activePage: string
  setActiveWorkspace: (workspace: string) => void
  commandPaletteOpen: boolean
  setCommandPaletteOpen: (open: boolean) => void
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined)

export function NavigationProvider({ children }: { children: React.ReactNode }) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [activeWorkspace, setActiveWorkspace] = useState("purchase-management")
  const [activePageGroup, setActivePageGroup] = useState("pr")
  const [activePage, setActivePage] = useState("")
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false)

  const pathname = usePathname()

  // Update active items based on pathname
  useEffect(() => {
    if (pathname.includes("/purchase-requisition/create")) {
      setActiveWorkspace("purchase-management")
      setActivePageGroup("pr")
      setActivePage("create-pr")
    } else if (pathname.includes("/purchase-requisition/approve")) {
      setActiveWorkspace("purchase-management")
      setActivePageGroup("pr")
      setActivePage("approve-pr")
    }
  }, [pathname])

  // Load collapsed state from localStorage
  useEffect(() => {
    const savedState = localStorage.getItem("sidebar-collapsed")
    if (savedState) {
      setIsCollapsed(savedState === "true")
    }
  }, [])

  const toggleCollapse = () => {
    const newState = !isCollapsed
    setIsCollapsed(newState)
    localStorage.setItem("sidebar-collapsed", String(newState))
  }

  return (
    <NavigationContext.Provider
      value={{
        isCollapsed,
        toggleCollapse,
        activeWorkspace,
        activePageGroup,
        activePage,
        setActiveWorkspace,
        commandPaletteOpen,
        setCommandPaletteOpen,
      }}
    >
      {children}
    </NavigationContext.Provider>
  )
}

export function useNavigation() {
  const context = useContext(NavigationContext)
  if (context === undefined) {
    throw new Error("useNavigation must be used within a NavigationProvider")
  }
  return context
}
