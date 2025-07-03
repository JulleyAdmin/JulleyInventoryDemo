"use client"

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'

export function DebugInteractiveElements() {
  const [debugMode, setDebugMode] = useState(false)
  const [blockingElements, setBlockingElements] = useState<string[]>([])

  useEffect(() => {
    if (!debugMode) return

    const checkForBlockingElements = () => {
      const blocking: string[] = []
      
      // Check for elements with pointer-events: none that shouldn't have it
      document.querySelectorAll('[style*="pointer-events: none"]').forEach(el => {
        if (el instanceof HTMLElement && !el.hasAttribute('data-radix-portal')) {
          blocking.push(`${el.tagName}.${el.className} has pointer-events: none`)
        }
      })

      // Check for invisible overlays
      document.querySelectorAll('.fixed.inset-0').forEach(el => {
        if (el instanceof HTMLElement) {
          const computedStyle = window.getComputedStyle(el)
          if (computedStyle.zIndex && parseInt(computedStyle.zIndex) > 40) {
            blocking.push(`Fixed overlay with z-index ${computedStyle.zIndex}`)
          }
        }
      })

      // Check for elements with high z-index that might block
      document.querySelectorAll('*').forEach(el => {
        if (el instanceof HTMLElement) {
          const computedStyle = window.getComputedStyle(el)
          if (computedStyle.zIndex && parseInt(computedStyle.zIndex) > 100) {
            blocking.push(`${el.tagName}.${el.className} has z-index ${computedStyle.zIndex}`)
          }
        }
      })

      setBlockingElements(blocking)

      // Visual debugging - highlight problematic elements
      if (debugMode) {
        // Highlight elements with pointer-events: none
        document.querySelectorAll('[style*="pointer-events: none"]').forEach(el => {
          if (el instanceof HTMLElement && !el.hasAttribute('data-radix-portal')) {
            el.style.border = '2px solid red'
            el.style.backgroundColor = 'rgba(255, 0, 0, 0.1)'
          }
        })

        // Highlight high z-index elements
        document.querySelectorAll('*').forEach(el => {
          if (el instanceof HTMLElement) {
            const computedStyle = window.getComputedStyle(el)
            if (computedStyle.zIndex && parseInt(computedStyle.zIndex) > 100) {
              el.style.border = '2px solid orange'
              el.style.backgroundColor = 'rgba(255, 165, 0, 0.1)'
            }
          }
        })

        // Test click handlers on common interactive elements
        const testElements = [
          { selector: '[role="switch"]', name: 'Switches' },
          { selector: '[role="combobox"]', name: 'Selects' },
          { selector: 'button', name: 'Buttons' },
          { selector: '[role="button"]', name: 'Role Buttons' }
        ]

        testElements.forEach(({ selector, name }) => {
          const elements = document.querySelectorAll(selector)
          console.log(`Found ${elements.length} ${name}`)
          elements.forEach((el, index) => {
            if (el instanceof HTMLElement) {
              const rect = el.getBoundingClientRect()
              const elementAtPoint = document.elementFromPoint(
                rect.left + rect.width / 2,
                rect.top + rect.height / 2
              )
              if (elementAtPoint !== el && !el.contains(elementAtPoint)) {
                console.warn(`${name}[${index}] is blocked by:`, elementAtPoint)
                el.style.border = '2px solid purple'
              }
            }
          })
        })
      }
    }

    const interval = setInterval(checkForBlockingElements, 1000)
    checkForBlockingElements()

    return () => {
      clearInterval(interval)
      // Clean up visual debugging
      document.querySelectorAll('[style*="border: 2px solid"]').forEach(el => {
        if (el instanceof HTMLElement) {
          el.style.border = ''
          el.style.backgroundColor = ''
        }
      })
    }
  }, [debugMode])

  if (process.env.NODE_ENV === 'production') return null

  return (
    <div className="fixed bottom-4 right-4 z-[9999] space-y-2">
      <Button
        onClick={() => setDebugMode(!debugMode)}
        variant={debugMode ? "destructive" : "outline"}
        size="sm"
        style={{ pointerEvents: 'auto', position: 'relative', zIndex: 9999 }}
      >
        {debugMode ? 'Disable Debug' : 'Debug Interactive Elements'}
      </Button>
      
      {debugMode && blockingElements.length > 0 && (
        <div className="bg-red-100 border border-red-400 p-2 rounded text-xs max-w-xs max-h-40 overflow-auto">
          <strong>Blocking Elements:</strong>
          <ul className="list-disc pl-4">
            {blockingElements.map((el, i) => (
              <li key={i}>{el}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}