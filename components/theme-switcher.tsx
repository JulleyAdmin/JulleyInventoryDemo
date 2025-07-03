"use client"

import type * as React from "react"
import { Check, Cloud, Moon, Sun, TreePine, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useTheme } from "@/components/theme-provider"

type Theme = "light" | "dark" | "julley-brand" | "azure-cloud" | "emerald-forest" | "lavender-dream"

interface ThemeOption {
  value: Theme
  label: string
  icon: React.ElementType
  description: string
}

const themes: ThemeOption[] = [
  {
    value: "light",
    label: "Light",
    icon: Sun,
    description: "Clean and bright",
  },
  {
    value: "dark",
    label: "Dark",
    icon: Moon,
    description: "Easy on the eyes",
  },
  {
    value: "azure-cloud",
    label: "Azure Cloud",
    icon: Cloud,
    description: "Modern cloud platform",
  },
  {
    value: "emerald-forest",
    label: "Emerald Forest",
    icon: TreePine,
    description: "Natural and calming",
  },
  {
    value: "lavender-dream",
    label: "Lavender Dream",
    icon: Sparkles,
    description: "Soft and elegant",
  },
  {
    value: "julley-brand",
    label: "Julley Brand",
    icon: () => (
      <div className="h-4 w-4 overflow-hidden rounded-full">
        <img src="/images/julley-logo.png" alt="Julley" className="h-full w-full object-contain" />
      </div>
    ),
    description: "Brand colors",
  },
]

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()

  const getCurrentIcon = () => {
    const currentTheme = themes.find((t) => t.value === theme)
    if (!currentTheme) return Sun

    if (currentTheme.value === "julley-brand") {
      return () => (
        <div className="h-4 w-4 overflow-hidden rounded-full">
          <img src="/images/julley-logo.png" alt="Julley" className="h-full w-full object-contain" />
        </div>
      )
    }

    return currentTheme.icon
  }

  const CurrentIcon = getCurrentIcon()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="outline" 
          size="icon" 
          className="h-8 w-8 transition-all duration-200 hover:scale-105"
          style={{ pointerEvents: 'auto', position: 'relative', zIndex: 10 }}
        >
          <CurrentIcon className="h-4 w-4" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        {themes.map((themeOption) => (
          <DropdownMenuItem
            key={themeOption.value}
            onClick={() => setTheme(themeOption.value)}
            className="flex items-center gap-3 cursor-pointer transition-all duration-150 hover:bg-accent/80"
          >
            <themeOption.icon className="h-4 w-4 flex-shrink-0" />
            <div className="flex-1">
              <div className="font-medium">{themeOption.label}</div>
              <div className="text-xs text-muted-foreground">{themeOption.description}</div>
            </div>
            {theme === themeOption.value && <Check className="ml-auto h-4 w-4 text-primary" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
