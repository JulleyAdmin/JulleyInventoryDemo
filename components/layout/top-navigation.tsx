"use client"

import Link from "next/link"
import { Bell, HelpCircle, Search, Volume2, Wrench } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ThemeSwitcher } from "@/components/theme-switcher"
import { NavVoiceButton } from "@/components/voice-assistant/nav-voice-button"
import { ProfileMenu } from "@/components/profile-menu"

export function TopNavigation() {
  return (
    <div className="sticky top-0 z-50 flex h-14 items-center justify-between border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4">
      <div className="flex items-center gap-4">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <div className="h-8 w-8 overflow-hidden">
            <img src="/images/julley-logo.png" alt="Julley Online Logo" className="h-full w-full object-contain" />
          </div>
          <span>JulleyOnline</span>
        </Link>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative hidden md:flex w-64 items-center">
          <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search..." className="pl-8 h-9 rounded-full bg-muted" />
        </div>

        <NavVoiceButton />

        <Button variant="ghost" size="icon" className="text-muted-foreground" asChild>
          <Link href="/platform-utilities">
            <Wrench className="h-5 w-5" />
            <span className="sr-only">Platform Utilities</span>
          </Link>
        </Button>

        <Button variant="ghost" size="icon" className="text-muted-foreground">
          <Volume2 className="h-5 w-5" />
          <span className="sr-only">Volume</span>
        </Button>

        <Button variant="ghost" size="icon" className="text-muted-foreground">
          <HelpCircle className="h-5 w-5" />
          <span className="sr-only">Help</span>
        </Button>

        <Button variant="ghost" size="icon" className="relative text-muted-foreground">
          <Bell className="h-5 w-5" />
          <span className="sr-only">Notifications</span>
        </Button>

        <ThemeSwitcher />

        <ProfileMenu />
      </div>
    </div>
  )
}
