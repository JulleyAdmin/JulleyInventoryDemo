"use client"

import React from "react"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"

interface NavigationLinkProps {
  href: string
  children: React.ReactNode
  className?: string
  onClick?: (e: React.MouseEvent) => void
}

export function NavigationLink({ href, children, className, onClick }: NavigationLinkProps) {
  const router = useRouter()

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    
    // Log navigation for debugging
    console.log(`[NavigationLink] Navigating to: ${href}`)
    
    // Call custom onClick if provided
    if (onClick) {
      onClick(e)
    }
    
    // Perform navigation
    router.push(href)
  }

  return (
    <a href={href} onClick={handleClick} className={cn("cursor-pointer", className)}>
      {children}
    </a>
  )
}