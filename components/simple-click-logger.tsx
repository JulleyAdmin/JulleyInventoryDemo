"use client"

import { useEffect } from "react"

export function SimpleClickLogger() {
  useEffect(() => {
    console.log("SimpleClickLogger mounted!")
    
    // Create a visible indicator
    const indicator = document.createElement("div")
    indicator.id = "click-logger-indicator"
    indicator.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: red;
      color: white;
      padding: 10px;
      border-radius: 5px;
      z-index: 999999;
      pointer-events: auto;
      font-family: monospace;
      font-size: 12px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.3);
    `
    indicator.innerHTML = "Click Logger Active<br/>Check Console"
    document.body.appendChild(indicator)

    // Global click handler
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const rect = target.getBoundingClientRect()
      
      console.group("🖱️ CLICK EVENT")
      console.log("Element:", target)
      console.log("Tag:", target.tagName)
      console.log("ID:", target.id || "none")
      console.log("Classes:", target.className || "none")
      console.log("Role:", target.getAttribute("role") || "none")
      
      // Check computed styles
      const styles = window.getComputedStyle(target)
      console.log("Pointer Events:", styles.pointerEvents)
      console.log("Z-Index:", styles.zIndex)
      console.log("Position:", styles.position)
      console.log("Cursor:", styles.cursor)
      
      // Check what's at the click point
      const elementsAtPoint = document.elementsFromPoint(e.clientX, e.clientY)
      console.log("Elements at click point:", elementsAtPoint.slice(0, 5))
      
      // Check for blocking elements
      if (elementsAtPoint[0] !== target) {
        console.warn("⚠️ Click might be blocked!")
        console.log("Top element:", elementsAtPoint[0])
      }
      
      console.groupEnd()
    }

    // Add listener to capture phase to get all clicks
    document.addEventListener("click", handleClick, true)
    
    // Check for pointer-events issues
    setTimeout(() => {
      const buttons = document.querySelectorAll("button, [role='button'], [role='switch'], a")
      let issueCount = 0
      
      buttons.forEach(btn => {
        const style = window.getComputedStyle(btn)
        if (style.pointerEvents === "none") {
          console.error("❌ Found button with pointer-events: none", btn)
          issueCount++
        }
      })
      
      if (issueCount > 0) {
        indicator.style.background = "orange"
        indicator.innerHTML = `Click Logger Active<br/>${issueCount} issues found!<br/>Check Console`
      } else {
        indicator.style.background = "green"
        indicator.innerHTML = "Click Logger Active<br/>No issues found<br/>Try clicking"
      }
    }, 2000)

    return () => {
      document.removeEventListener("click", handleClick, true)
      indicator.remove()
    }
  }, [])

  return null
}