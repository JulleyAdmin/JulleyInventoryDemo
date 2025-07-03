"use client"

import { Check, Palette } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useTheme, themesList } from "./theme-provider"

export function ThemeSelector() {
  const { themeName, setThemeName, theme } = useTheme()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={`rounded-full ${theme.accentBg} ${theme.accentText} hover:${theme.accentBgHover}`}
        >
          <Palette className="h-5 w-5" />
          <span className="sr-only">Change theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className={theme.popoverBg}>
        {themesList.map((item) => (
          <DropdownMenuItem
            key={item.id}
            className={`flex items-center gap-2 cursor-pointer ${themeName === item.id ? "bg-muted" : ""}`}
            onClick={() => setThemeName(item.id as any)}
          >
            {themeName === item.id && <Check className="h-4 w-4" />}
            <span className={themeName === item.id ? "font-medium" : ""}>{item.name}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
