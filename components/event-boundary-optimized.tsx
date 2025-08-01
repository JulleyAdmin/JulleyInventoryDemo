"use client"

import React from "react"

interface EventBoundaryOptimizedProps {
  children: React.ReactNode
  className?: string
}

// Lightweight event boundary without MutationObserver overhead
export const EventBoundaryOptimized = React.memo(function EventBoundaryOptimized({ 
  children, 
  className 
}: EventBoundaryOptimizedProps) {
  return (
    <div 
      className={className} 
      style={{ 
        position: 'relative',
        // Ensure all children are interactive via CSS
        pointerEvents: 'auto'
      }}
    >
      {children}
    </div>
  )
})

// For debugging only - not for production use
export const EventBoundaryDebug = React.memo(function EventBoundaryDebug({ 
  children, 
  className 
}: EventBoundaryOptimizedProps) {
  const handleClick = React.useCallback((e: React.MouseEvent) => {
    if (process.env.NODE_ENV === 'development') {
      const target = e.target as HTMLElement
      console.log(`[EventBoundary] Click:`, target.tagName, target.className)
    }
  }, [])

  return (
    <div 
      className={className} 
      style={{ position: 'relative' }}
      onClick={handleClick}
    >
      {children}
    </div>
  )
})