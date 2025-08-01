"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

export function PerformanceMonitor() {
  const pathname = usePathname()

  useEffect(() => {
    // Monitor navigation performance
    const startTime = performance.now()
    
    // Use requestAnimationFrame to measure after paint
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const endTime = performance.now()
        const navigationTime = endTime - startTime
        
        if (process.env.NODE_ENV === 'development') {
          console.log(`[Performance] Navigation to ${pathname} took ${navigationTime.toFixed(2)}ms`)
          
          // Warn if navigation is slow - updated thresholds
          if (navigationTime > 100) {
            console.warn(`[Performance] Slow navigation detected: ${navigationTime.toFixed(2)}ms`)
          }
        }
      })
    })
  }, [pathname])

  // Monitor click responsiveness
  useEffect(() => {
    if (process.env.NODE_ENV !== 'development') return

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      
      if (target.tagName === 'BUTTON' || target.tagName === 'A' || target.closest('button') || target.closest('a')) {
        const clickTime = performance.now()
        
        requestAnimationFrame(() => {
          const responseTime = performance.now() - clickTime
          if (responseTime > 50) {
            console.warn(`[Performance] Slow button/link response: ${responseTime.toFixed(2)}ms`, target)
          }
        })
      }
    }

    document.addEventListener('click', handleClick, { capture: true })
    
    return () => {
      document.removeEventListener('click', handleClick, { capture: true })
    }
  }, [])

  return null
}