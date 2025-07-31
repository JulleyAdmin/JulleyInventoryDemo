"use client"

import * as React from "react"
import { useEffect, useState } from "react"

type Theme = "light" | "dark" | "julley-brand" | "azure-cloud" | "emerald-forest" | "lavender-dream"

interface ThemeProviderProps {
  children: React.ReactNode
  defaultTheme?: Theme
}

interface ThemeProviderState {
  theme: Theme
  setTheme: (theme: Theme) => void
}

const initialState: ThemeProviderState = {
  theme: "julley-brand",
  setTheme: () => null,
}

const ThemeProviderContext = React.createContext<ThemeProviderState>(initialState)

export function ThemeProvider({ children, defaultTheme = "julley-brand" }: ThemeProviderProps) {
  // Start with default theme to avoid hydration mismatch
  const [theme, setTheme] = useState<Theme>(defaultTheme)
  const [mounted, setMounted] = useState(false)

  // Only access localStorage after mounting
  useEffect(() => {
    setMounted(true)
    const savedTheme = localStorage.getItem("theme") as Theme
    if (savedTheme) {
      setTheme(savedTheme)
    }
  }, [])

  // Update DOM and localStorage when theme changes
  useEffect(() => {
    if (!mounted) return

    const root = window.document.documentElement
    
    // Remove all theme classes
    root.classList.remove("light", "dark", "julley-brand", "azure-cloud", "emerald-forest", "lavender-dream")
    
    // Add the current theme class
    root.classList.add(theme)
    
    // Save to localStorage
    localStorage.setItem("theme", theme)
  }, [theme, mounted])

  const value = React.useMemo(
    () => ({
      theme,
      setTheme: (newTheme: Theme) => {
        if (mounted) {
          setTheme(newTheme)
        }
      },
    }),
    [theme, mounted]
  )

  // Prevent flash of incorrect theme
  if (!mounted) {
    return (
      <ThemeProviderContext.Provider value={initialState}>
        <div suppressHydrationWarning>{children}</div>
      </ThemeProviderContext.Provider>
    )
  }

  return <ThemeProviderContext.Provider value={value}>{children}</ThemeProviderContext.Provider>
}

export const useTheme = () => {
  const context = React.useContext(ThemeProviderContext)
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}