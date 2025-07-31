"use client"

import { useEffect } from "react"
import { usePathname, useSearchParams } from "next/navigation"

export function RouteMonitor() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    console.log(`[RouteMonitor] Navigation detected:`)
    console.log(`  - Path: ${pathname}`)
    console.log(`  - Search params: ${searchParams.toString()}`)
    console.log(`  - Time: ${new Date().toLocaleTimeString()}`)
    
    // Special logging for GR navigation
    if (pathname.includes('/goods-receipt')) {
      console.log(`[RouteMonitor] ✅ GR-related navigation detected`)
    }
  }, [pathname, searchParams])

  // Monitor for navigation errors
  useEffect(() => {
    const handleError = (event: ErrorEvent) => {
      if (event.message.includes('navigation') || event.message.includes('route')) {
        console.error('[RouteMonitor] Navigation error:', event.message)
      }
    }

    window.addEventListener('error', handleError)
    
    // Check if any links are being blocked
    const checkLinks = () => {
      const links = document.querySelectorAll('nav a')
      links.forEach(link => {
        const href = link.getAttribute('href')
        const computed = window.getComputedStyle(link)
        if (computed.pointerEvents === 'none') {
          console.warn(`[RouteMonitor] Link blocked by CSS: ${href}`)
        }
      })
    }
    
    // Run check after a delay
    setTimeout(checkLinks, 1000)
    
    return () => {
      window.removeEventListener('error', handleError)
    }
  }, [pathname])

  return null
}