"use client"

import { useEffect } from "react"

export function SimpleClickLogger() {
  useEffect(() => {
    console.log("🚨 SimpleClickLogger mounted!")
    
    // Create a visible indicator with higher z-index
    const indicator = document.createElement("div")
    indicator.id = "click-logger-indicator"
    indicator.style.cssText = `
      position: fixed !important;
      top: 10px !important;
      right: 10px !important;
      background: #ff0000 !important;
      color: white !important;
      padding: 15px !important;
      border-radius: 8px !important;
      z-index: 999999 !important;
      pointer-events: auto !important;
      font-family: monospace !important;
      font-size: 14px !important;
      font-weight: bold !important;
      box-shadow: 0 4px 20px rgba(0,0,0,0.5) !important;
      border: 3px solid white !important;
      min-width: 180px !important;
      text-align: center !important;
    `
    indicator.innerHTML = "🔧 DEBUG ACTIVE<br/>Check Console"
    document.body.appendChild(indicator)
    console.log("✅ Debug indicator added to DOM")

    // Force fix all interactive elements immediately
    const forceFixElements = () => {
      const selectors = [
        'button',
        '[role="button"]',
        '[role="switch"]', 
        '[role="checkbox"]',
        '[role="combobox"]',
        'a',
        'input',
        'select',
        '.cursor-pointer',
        // Specifically target sidebar navigation
        'nav a',
        'nav button',
        '[data-radix-collection-item]'
      ]
      
      let fixed = 0
      
      selectors.forEach(selector => {
        const elements = document.querySelectorAll(selector)
        elements.forEach((el: Element) => {
          const htmlEl = el as HTMLElement
          // Force override all pointer event issues
          htmlEl.style.setProperty('pointer-events', 'auto', 'important')
          htmlEl.style.setProperty('cursor', 'pointer', 'important')
          htmlEl.style.setProperty('position', 'relative', 'important')
          htmlEl.style.setProperty('z-index', '1', 'important')
          
          // Special handling for Next.js Link components
          if (htmlEl.tagName === 'A' && htmlEl.getAttribute('href')) {
            htmlEl.style.setProperty('display', 'block', 'important')
            htmlEl.style.setProperty('text-decoration', 'none', 'important')
          }
          
          // Remove any disabled attributes
          if (htmlEl.hasAttribute('disabled')) {
            htmlEl.removeAttribute('disabled')
          }
          
          // Ensure child elements don't block events
          const children = htmlEl.querySelectorAll('*')
          children.forEach(child => {
            const childEl = child as HTMLElement
            childEl.style.setProperty('pointer-events', 'none', 'important')
          })
          
          fixed++
        })
      })
      
      console.log(`🔧 Force-fixed ${fixed} interactive elements`)
      indicator.innerHTML = `🔧 DEBUG ACTIVE<br/>Fixed ${fixed} elements<br/>Try clicking now!`
      return fixed
    }

    // Global click handler with detailed logging
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      
      console.group("🖱️ DETAILED CLICK ANALYSIS")
      console.log("Clicked element:", target)
      console.log("Tag name:", target.tagName)
      console.log("ID:", target.id || "none")
      console.log("Classes:", target.className || "none")
      console.log("Role:", target.getAttribute("role") || "none")
      console.log("Text content:", target.textContent?.substring(0, 50) || "none")
      
      // Check all computed styles
      const styles = window.getComputedStyle(target)
      console.log("CSS Analysis:")
      console.log("  - pointer-events:", styles.pointerEvents)
      console.log("  - z-index:", styles.zIndex)
      console.log("  - position:", styles.position)
      console.log("  - cursor:", styles.cursor)
      console.log("  - display:", styles.display)
      console.log("  - visibility:", styles.visibility)
      console.log("  - opacity:", styles.opacity)
      
      // Check what elements are at the click coordinates
      const elementsAtPoint = document.elementsFromPoint(e.clientX, e.clientY)
      console.log("Elements at click coordinates:", elementsAtPoint.slice(0, 5))
      
      // Check if click is being blocked
      if (elementsAtPoint[0] !== target) {
        console.error("🚫 CLICK IS BEING BLOCKED!")
        console.log("You clicked:", target)
        console.log("But top element is:", elementsAtPoint[0])
        console.log("Blocking element styles:", window.getComputedStyle(elementsAtPoint[0]))
      } else {
        console.log("✅ Click reached the correct element")
      }
      
      // Check if event was prevented
      if (e.defaultPrevented) {
        console.warn("⚠️ Default action was prevented")
      }
      
      console.groupEnd()
    }

    // Add global click listener in capture phase
    document.addEventListener("click", handleClick, true)
    console.log("✅ Global click listener added")
    
    // Run initial fix
    const initialFixed = forceFixElements()
    
    // Check for problematic elements
    setTimeout(() => {
      const problematicElements = document.querySelectorAll('[style*="pointer-events: none"]')
      if (problematicElements.length > 0) {
        console.warn(`⚠️ Found ${problematicElements.length} elements with pointer-events: none`)
        problematicElements.forEach(el => console.log("Problematic element:", el))
      }
      
      // Check for large blocking overlays
      const potentialBlockers = document.querySelectorAll('.fixed, .absolute, [style*="position: fixed"], [style*="position: absolute"]')
      let blockers = 0
      potentialBlockers.forEach(el => {
        const rect = el.getBoundingClientRect()
        const style = window.getComputedStyle(el)
        if (rect.width > window.innerWidth * 0.3 && rect.height > window.innerHeight * 0.3 && parseInt(style.zIndex) > 10) {
          console.warn("Potential blocking overlay:", el, {
            size: `${rect.width}x${rect.height}`,
            zIndex: style.zIndex,
            pointerEvents: style.pointerEvents
          })
          blockers++
        }
      })
      
      if (blockers > 0) {
        indicator.style.background = '#ff8800'
        indicator.innerHTML = `🔧 DEBUG ACTIVE<br/>⚠️ ${blockers} potential blockers<br/>Fixed ${initialFixed} elements`
      } else {
        indicator.style.background = '#00aa00'
        indicator.innerHTML = `🔧 DEBUG ACTIVE<br/>✅ No blockers found<br/>Fixed ${initialFixed} elements`
      }
    }, 3000)

    // Re-run fixes every 3 seconds to catch dynamically added elements
    const interval = setInterval(() => {
      const newFixed = forceFixElements()
      if (newFixed !== initialFixed) {
        console.log(`🔄 Re-fixed ${newFixed} elements (was ${initialFixed})`)
      }
    }, 3000)

    console.log("🎯 Click debugging fully initialized!")

    return () => {
      document.removeEventListener("click", handleClick, true)
      clearInterval(interval)
      indicator.remove()
      console.log("🧹 Click logger cleaned up")
    }
  }, [])

  return (
    <div 
      style={{
        position: 'fixed',
        bottom: '10px',
        left: '10px',
        background: '#0066cc',
        color: 'white',
        padding: '8px 12px',
        borderRadius: '4px',
        fontSize: '12px',
        fontFamily: 'monospace',
        zIndex: 999998,
        pointerEvents: 'auto'
      }}
    >
      React Debug Logger Active
    </div>
  )
}