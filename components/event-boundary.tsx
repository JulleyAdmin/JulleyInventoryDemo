"use client"

import React, { useEffect, useRef } from "react"

interface EventBoundaryProps {
  children: React.ReactNode
  className?: string
}

export const EventBoundary = React.memo(function EventBoundary({ 
  children, 
  className 
}: EventBoundaryProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    // Ensure all interactive elements have proper event handling
    const ensureInteractivity = () => {
      const interactiveElements = element.querySelectorAll('button, a, input, select, textarea, [role="button"], [role="tab"]')
      
      interactiveElements.forEach((el) => {
        // Ensure pointer events are enabled
        const htmlEl = el as HTMLElement
        if (htmlEl.style.pointerEvents === 'none') {
          htmlEl.style.pointerEvents = 'auto'
        }
        
        // Add debugging for click events
        if (!htmlEl.dataset.eventBoundary) {
          htmlEl.dataset.eventBoundary = 'true'
          htmlEl.addEventListener('click', (e) => {
            console.log(`[EventBoundary] Click detected on:`, htmlEl.tagName, htmlEl.className)
          }, { capture: true })
        }
      })
    }

    // Initial setup
    ensureInteractivity()

    // Monitor for DOM changes
    const observer = new MutationObserver(() => {
      ensureInteractivity()
    })

    observer.observe(element, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['disabled', 'aria-disabled']
    })

    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <div ref={ref} className={className} style={{ position: 'relative' }}>
      {children}
    </div>
  )
})