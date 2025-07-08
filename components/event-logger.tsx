"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { X, Bug, Trash2, Download } from "lucide-react"

interface LogEntry {
  timestamp: string
  type: "click" | "info" | "warning" | "error" | "debug"
  message: string
  details?: any
}

export function EventLogger() {
  const [logs, setLogs] = useState<LogEntry[]>([])
  const [isVisible, setIsVisible] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)

  useEffect(() => {
    // Only run in development
    if (process.env.NODE_ENV !== "development") return

    const log = (type: LogEntry["type"], message: string, details?: any) => {
      const entry: LogEntry = {
        timestamp: new Date().toLocaleTimeString(),
        type,
        message,
        details
      }
      setLogs(prev => [...prev, entry])
      console.log(`[EventLogger] ${type.toUpperCase()}: ${message}`, details || "")
    }

    // Enhanced click handler that captures all clicks
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const tagName = target.tagName
      const role = target.getAttribute("role")
      const className = target.className
      const id = target.id
      const dataState = target.getAttribute("data-state")
      
      // Get computed styles
      const computedStyle = window.getComputedStyle(target)
      const pointerEvents = computedStyle.pointerEvents
      const cursor = computedStyle.cursor
      const zIndex = computedStyle.zIndex
      const position = computedStyle.position
      
      // Check if element is interactive
      const isInteractive = 
        tagName === "BUTTON" || 
        tagName === "A" || 
        tagName === "INPUT" || 
        tagName === "SELECT" ||
        role === "button" ||
        role === "switch" ||
        role === "checkbox" ||
        role === "combobox" ||
        cursor === "pointer"

      // Log click details
      log("click", `Clicked: ${tagName}${id ? `#${id}` : ""}${role ? ` [role="${role}"]` : ""}`, {
        element: {
          tagName,
          id,
          className: className.toString(),
          role,
          dataState,
          textContent: target.textContent?.substring(0, 50)
        },
        styles: {
          pointerEvents,
          cursor,
          zIndex,
          position
        },
        isInteractive,
        path: e.composedPath().map((el: any) => 
          el.tagName ? `${el.tagName}${el.id ? `#${el.id}` : ""}` : "document"
        ).slice(0, 5)
      })

      // Check for blocking elements
      const rect = target.getBoundingClientRect()
      const elementsAtPoint = document.elementsFromPoint(rect.left + rect.width/2, rect.top + rect.height/2)
      
      if (elementsAtPoint[0] !== target && isInteractive) {
        log("warning", "Click might be blocked!", {
          clickedElement: target.tagName + (id ? `#${id}` : ""),
          topElement: elementsAtPoint[0].tagName + (elementsAtPoint[0].id ? `#${elementsAtPoint[0].id}` : ""),
          blockingElements: elementsAtPoint.slice(0, 3).map(el => ({
            tagName: el.tagName,
            id: el.id,
            className: el.className,
            pointerEvents: window.getComputedStyle(el).pointerEvents,
            zIndex: window.getComputedStyle(el).zIndex
          }))
        })
      }

      // Check if click was prevented
      if (e.defaultPrevented) {
        log("warning", "Click was prevented", { element: target.tagName })
      }
    }

    // Check for elements with pointer-events: none
    const checkPointerEvents = () => {
      const interactiveSelectors = [
        'button', 'a', 'input', 'select', 'textarea',
        '[role="button"]', '[role="switch"]', '[role="checkbox"]',
        '[role="combobox"]', '.cursor-pointer'
      ]
      
      interactiveSelectors.forEach(selector => {
        const elements = document.querySelectorAll(selector)
        elements.forEach(el => {
          const style = window.getComputedStyle(el)
          if (style.pointerEvents === 'none') {
            log("error", `Interactive element has pointer-events: none`, {
              element: el.tagName,
              id: (el as HTMLElement).id,
              className: (el as HTMLElement).className,
              selector
            })
          }
        })
      })
    }

    // Check for overlapping elements
    const checkOverlaps = () => {
      const buttons = document.querySelectorAll('button, [role="button"]')
      buttons.forEach(btn => {
        const rect = btn.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        const topElement = document.elementFromPoint(centerX, centerY)
        
        if (topElement !== btn && topElement && !btn.contains(topElement)) {
          log("warning", "Button might be covered", {
            button: btn.textContent?.substring(0, 30),
            coveredBy: topElement.tagName + (topElement.id ? `#${topElement.id}` : ""),
            buttonZIndex: window.getComputedStyle(btn).zIndex,
            coveringZIndex: window.getComputedStyle(topElement).zIndex
          })
        }
      })
    }

    // Monitor document ready state and hydration
    log("info", "Document ready state", { readyState: document.readyState })
    
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => {
        log("info", "DOM Content Loaded")
        setTimeout(() => {
          checkPointerEvents()
          checkOverlaps()
        }, 1000)
      })
    } else {
      setTimeout(() => {
        checkPointerEvents()
        checkOverlaps()
      }, 1000)
    }

    // Add global click listener with capture to catch all clicks
    document.addEventListener("click", handleClick, true)

    // Monitor for dynamically added elements
    const observer = new MutationObserver((mutations) => {
      mutations.forEach(mutation => {
        if (mutation.type === "childList" && mutation.addedNodes.length > 0) {
          mutation.addedNodes.forEach(node => {
            if (node.nodeType === 1) { // Element node
              const el = node as HTMLElement
              if (el.tagName === "BUTTON" || el.getAttribute("role") === "button") {
                const style = window.getComputedStyle(el)
                if (style.pointerEvents === "none") {
                  log("warning", "New button added with pointer-events: none", {
                    element: el.tagName,
                    id: el.id,
                    className: el.className
                  })
                }
              }
            }
          })
        }
      })
    })

    observer.observe(document.body, {
      childList: true,
      subtree: true
    })

    // Initial visibility
    setIsVisible(true)
    log("info", "Event Logger initialized")

    return () => {
      document.removeEventListener("click", handleClick, true)
      observer.disconnect()
    }
  }, [])

  const clearLogs = () => setLogs([])

  const exportLogs = () => {
    const logText = logs.map(log => 
      `[${log.timestamp}] ${log.type.toUpperCase()}: ${log.message}\n${
        log.details ? JSON.stringify(log.details, null, 2) : ""
      }`
    ).join("\n\n")
    
    const blob = new Blob([logText], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `event-logs-${new Date().toISOString()}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  if (!isVisible || process.env.NODE_ENV !== "development") return null

  return (
    <div 
      className="fixed bottom-4 right-4 z-[9999]"
      style={{ pointerEvents: "auto" }}
    >
      {isMinimized ? (
        <Button
          onClick={() => setIsMinimized(false)}
          size="icon"
          variant="outline"
          className="bg-background shadow-lg"
        >
          <Bug className="h-4 w-4" />
        </Button>
      ) : (
        <Card className="w-96 max-h-96 shadow-lg bg-background">
          <div className="flex items-center justify-between p-3 border-b">
            <div className="flex items-center gap-2">
              <Bug className="h-4 w-4" />
              <span className="font-semibold text-sm">Event Logger</span>
              <span className="text-xs text-muted-foreground">({logs.length})</span>
            </div>
            <div className="flex gap-1">
              <Button
                onClick={exportLogs}
                size="icon"
                variant="ghost"
                className="h-7 w-7"
                disabled={logs.length === 0}
              >
                <Download className="h-3 w-3" />
              </Button>
              <Button
                onClick={clearLogs}
                size="icon"
                variant="ghost"
                className="h-7 w-7"
                disabled={logs.length === 0}
              >
                <Trash2 className="h-3 w-3" />
              </Button>
              <Button
                onClick={() => setIsMinimized(true)}
                size="icon"
                variant="ghost"
                className="h-7 w-7"
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          </div>
          <ScrollArea className="h-80 p-3">
            {logs.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">
                Click on elements to see logs...
              </p>
            ) : (
              <div className="space-y-2">
                {logs.map((log, index) => (
                  <div
                    key={index}
                    className={`text-xs p-2 rounded border ${
                      log.type === "error" ? "border-red-500 bg-red-500/10" :
                      log.type === "warning" ? "border-yellow-500 bg-yellow-500/10" :
                      log.type === "click" ? "border-blue-500 bg-blue-500/10" :
                      "border-border bg-muted/50"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <span className="font-mono text-[10px] text-muted-foreground">
                        {log.timestamp}
                      </span>
                      <span className={`text-[10px] font-semibold ${
                        log.type === "error" ? "text-red-500" :
                        log.type === "warning" ? "text-yellow-500" :
                        log.type === "click" ? "text-blue-500" :
                        "text-muted-foreground"
                      }`}>
                        {log.type.toUpperCase()}
                      </span>
                    </div>
                    <div className="mt-1 font-medium">{log.message}</div>
                    {log.details && (
                      <pre className="mt-1 text-[10px] overflow-x-auto whitespace-pre-wrap text-muted-foreground">
                        {JSON.stringify(log.details, null, 2)}
                      </pre>
                    )}
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>
        </Card>
      )}
    </div>
  )
}