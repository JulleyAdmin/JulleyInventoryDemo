"use client"

import * as React from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { LucideIcon } from "lucide-react"

interface NavigationLinkProps {
  href: string
  isActive: boolean
  icon?: LucideIcon
  children: React.ReactNode
  className?: string
}

// Simplified navigation link without hydration complexity
export const NavigationLink = React.memo(function NavigationLink({
  href,
  isActive,
  icon: Icon,
  children,
  className
}: NavigationLinkProps) {
  const linkClassName = React.useMemo(
    () => cn(
      "flex items-center gap-2 w-full px-2 py-1.5 text-sm rounded-md",
      "transition-colors duration-75",
      isActive 
        ? "bg-accent text-accent-foreground font-medium" 
        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
      className
    ),
    [isActive, className]
  )

  return (
    <Link
      href={href}
      prefetch={false} // Disable aggressive prefetching that causes recompilation
      className={linkClassName}
    >
      {Icon && <Icon className="h-4 w-4 flex-shrink-0" />}
      <span className="truncate">{children}</span>
    </Link>
  )
})