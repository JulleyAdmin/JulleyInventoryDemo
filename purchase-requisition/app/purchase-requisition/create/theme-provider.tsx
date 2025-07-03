"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

// Theme definitions
const themes = {
  azure: {
    name: "Azure Cloud",
    bgGradient: "from-blue-50 to-indigo-50",
    cardBg: "bg-white/80",
    innerCardBg: "bg-blue-50/50",
    primaryText: "text-blue-900",
    secondaryText: "text-blue-600",
    labelText: "text-blue-700",
    inputBg: "bg-white/70",
    inputText: "text-blue-900",
    inputRing: "ring-blue-200 focus:ring-blue-400",
    badgeBg: "bg-blue-100",
    badgeText: "text-blue-700",
    primaryButtonBg: "bg-gradient-to-r from-blue-600 to-indigo-500 text-white",
    primaryButtonBgHover: "bg-gradient-to-r from-blue-700 to-indigo-600",
    secondaryButtonBg: "bg-blue-50",
    secondaryButtonText: "text-blue-700",
    secondaryButtonBgHover: "bg-blue-100",
    accentBg: "bg-indigo-100",
    accentText: "text-indigo-700",
    accentBgHover: "bg-indigo-200",
    actionBarBg: "bg-white/80",
    popoverBg: "bg-white",
    calendarStyles: "bg-white text-blue-900",
    timelineBg: "bg-blue-50",
    timelineActiveDot: "bg-blue-500",
    timelineInactiveDot: "bg-blue-200",
    timelineActiveText: "text-blue-700",
    timelineInactiveText: "text-blue-400",
    timelineLine: "bg-blue-200",
  },
  emerald: {
    name: "Emerald Forest",
    bgGradient: "from-green-50 to-teal-50",
    cardBg: "bg-white/80",
    innerCardBg: "bg-green-50/50",
    primaryText: "text-green-900",
    secondaryText: "text-green-600",
    labelText: "text-green-700",
    inputBg: "bg-white/70",
    inputText: "text-green-900",
    inputRing: "ring-green-200 focus:ring-green-400",
    badgeBg: "bg-green-100",
    badgeText: "text-green-700",
    primaryButtonBg: "bg-gradient-to-r from-green-600 to-teal-500 text-white",
    primaryButtonBgHover: "bg-gradient-to-r from-green-700 to-teal-600",
    secondaryButtonBg: "bg-green-50",
    secondaryButtonText: "text-green-700",
    secondaryButtonBgHover: "bg-green-100",
    accentBg: "bg-teal-100",
    accentText: "text-teal-700",
    accentBgHover: "bg-teal-200",
    actionBarBg: "bg-white/80",
    popoverBg: "bg-white",
    calendarStyles: "bg-white text-green-900",
    timelineBg: "bg-green-50",
    timelineActiveDot: "bg-green-500",
    timelineInactiveDot: "bg-green-200",
    timelineActiveText: "text-green-700",
    timelineInactiveText: "text-green-400",
    timelineLine: "bg-green-200",
  },
  sunset: {
    name: "Sunset Orange",
    bgGradient: "from-orange-50 to-rose-50",
    cardBg: "bg-white/80",
    innerCardBg: "bg-orange-50/50",
    primaryText: "text-orange-900",
    secondaryText: "text-orange-600",
    labelText: "text-orange-700",
    inputBg: "bg-white/70",
    inputText: "text-orange-900",
    inputRing: "ring-orange-200 focus:ring-orange-400",
    badgeBg: "bg-orange-100",
    badgeText: "text-orange-700",
    primaryButtonBg: "bg-gradient-to-r from-orange-500 to-rose-500 text-white",
    primaryButtonBgHover: "bg-gradient-to-r from-orange-600 to-rose-600",
    secondaryButtonBg: "bg-orange-50",
    secondaryButtonText: "text-orange-700",
    secondaryButtonBgHover: "bg-orange-100",
    accentBg: "bg-rose-100",
    accentText: "text-rose-700",
    accentBgHover: "bg-rose-200",
    actionBarBg: "bg-white/80",
    popoverBg: "bg-white",
    calendarStyles: "bg-white text-orange-900",
    timelineBg: "bg-orange-50",
    timelineActiveDot: "bg-orange-500",
    timelineInactiveDot: "bg-orange-200",
    timelineActiveText: "text-orange-700",
    timelineInactiveText: "text-orange-400",
    timelineLine: "bg-orange-200",
  },
  midnight: {
    name: "Midnight",
    bgGradient: "from-gray-900 to-slate-800",
    cardBg: "bg-slate-800/80",
    innerCardBg: "bg-slate-700/50",
    primaryText: "text-white",
    secondaryText: "text-slate-300",
    labelText: "text-slate-200",
    inputBg: "bg-slate-700/70",
    inputText: "text-white",
    inputRing: "ring-slate-500 focus:ring-slate-400",
    badgeBg: "bg-slate-600",
    badgeText: "text-slate-200",
    primaryButtonBg: "bg-gradient-to-r from-purple-600 to-blue-500 text-white",
    primaryButtonBgHover: "bg-gradient-to-r from-purple-700 to-blue-600",
    secondaryButtonBg: "bg-slate-700",
    secondaryButtonText: "text-slate-200",
    secondaryButtonBgHover: "bg-slate-600",
    accentBg: "bg-purple-800",
    accentText: "text-purple-200",
    accentBgHover: "bg-purple-700",
    actionBarBg: "bg-slate-800/80",
    popoverBg: "bg-slate-800",
    calendarStyles: "bg-slate-800 text-white",
    timelineBg: "bg-slate-700",
    timelineActiveDot: "bg-purple-500",
    timelineInactiveDot: "bg-slate-500",
    timelineActiveText: "text-white",
    timelineInactiveText: "text-slate-400",
    timelineLine: "bg-slate-600",
  },
  lavender: {
    name: "Lavender Dream",
    bgGradient: "from-purple-50 to-pink-50",
    cardBg: "bg-white/80",
    innerCardBg: "bg-purple-50/50",
    primaryText: "text-purple-900",
    secondaryText: "text-purple-600",
    labelText: "text-purple-700",
    inputBg: "bg-white/70",
    inputText: "text-purple-900",
    inputRing: "ring-purple-200 focus:ring-purple-400",
    badgeBg: "bg-purple-100",
    badgeText: "text-purple-700",
    primaryButtonBg: "bg-gradient-to-r from-purple-500 to-pink-500 text-white",
    primaryButtonBgHover: "bg-gradient-to-r from-purple-600 to-pink-600",
    secondaryButtonBg: "bg-purple-50",
    secondaryButtonText: "text-purple-700",
    secondaryButtonBgHover: "bg-purple-100",
    accentBg: "bg-pink-100",
    accentText: "text-pink-700",
    accentBgHover: "bg-pink-200",
    actionBarBg: "bg-white/80",
    popoverBg: "bg-white",
    calendarStyles: "bg-white text-purple-900",
    timelineBg: "bg-purple-50",
    timelineActiveDot: "bg-purple-500",
    timelineInactiveDot: "bg-purple-200",
    timelineActiveText: "text-purple-700",
    timelineInactiveText: "text-purple-400",
    timelineLine: "bg-purple-200",
  },
}

type ThemeContextType = {
  theme: typeof themes.azure
  setThemeName: (name: keyof typeof themes) => void
  themeName: keyof typeof themes
}

const ThemeContext = createContext<ThemeContextType>({
  theme: themes.azure,
  setThemeName: () => {},
  themeName: "azure",
})

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeName, setThemeName] = useState<keyof typeof themes>("azure")

  // Load theme from localStorage if available
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as keyof typeof themes
    if (savedTheme && themes[savedTheme]) {
      setThemeName(savedTheme)
    }
  }, [])

  // Save theme to localStorage when it changes
  useEffect(() => {
    localStorage.setItem("theme", themeName)
  }, [themeName])

  const value = {
    theme: themes[themeName],
    setThemeName,
    themeName,
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export const useTheme = () => useContext(ThemeContext)

export const themesList = Object.entries(themes).map(([key, theme]) => ({
  id: key,
  name: theme.name,
}))
