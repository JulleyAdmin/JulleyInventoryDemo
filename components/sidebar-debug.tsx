"use client"

import { useEffect } from "react"

export function SidebarDebug() {
  useEffect(() => {
    console.log("🔍 Sidebar Debug started")
    
    // Wait for sidebar to render
    setTimeout(() => {
      const sidebar = document.querySelector('nav')
      if (!sidebar) {
        console.error("❌ No sidebar/nav element found!")
        return
      }
      
      console.log("✅ Found sidebar:", sidebar)
      
      // Find all links and buttons in sidebar
      const sidebarLinks = sidebar.querySelectorAll('a, button')
      console.log(`📍 Found ${sidebarLinks.length} navigation items`)
      
      sidebarLinks.forEach((item, index) => {
        const el = item as HTMLElement
        console.log(`Link ${index + 1}:`, {
          tagName: el.tagName,
          href: el.getAttribute('href'),
          textContent: el.textContent?.trim(),
          className: el.className,
          pointerEvents: window.getComputedStyle(el).pointerEvents,
          zIndex: window.getComputedStyle(el).zIndex,
          position: window.getComputedStyle(el).position
        })
        
        // Force fix this specific navigation item
        el.style.setProperty('pointer-events', 'auto', 'important')
        el.style.setProperty('cursor', 'pointer', 'important')
        el.style.setProperty('z-index', '10', 'important')
        
        // Add a test click handler
        el.addEventListener('click', (e) => {
          console.group(`🖱️ SIDEBAR CLICK: ${el.textContent?.trim()}`)
          console.log("Element:", el)
          console.log("Event:", e)
          console.log("Default prevented:", e.defaultPrevented)
          console.log("Propagation stopped:", e.cancelBubble)
          console.log("Target href:", el.getAttribute('href'))
          
          // Check if this is a Next.js Link
          const parentLink = el.closest('a')
          if (parentLink && parentLink !== el) {
            console.log("Parent link found:", parentLink)
            console.log("Parent href:", parentLink.getAttribute('href'))
          }
          
          console.groupEnd()
        }, true)
        
        // Add visual indicator
        el.style.setProperty('border', '2px solid red', 'important')
        el.style.setProperty('background', 'rgba(255,0,0,0.1)', 'important')
      })
      
      // Check for any overlapping elements
      const sidebarRect = sidebar.getBoundingClientRect()
      const overlappingElements = document.elementsFromPoint(
        sidebarRect.left + sidebarRect.width / 2,
        sidebarRect.top + sidebarRect.height / 2
      )
      
      console.log("Elements at sidebar center:", overlappingElements.slice(0, 5))
      
      if (overlappingElements[0] !== sidebar) {
        console.warn("⚠️ Sidebar might be covered by:", overlappingElements[0])
      }
      
    }, 2000)
    
    // Add global navigation interceptor
    const handleNavigationClick = (e: Event) => {
      const target = e.target as HTMLElement
      
      // Check if this is a sidebar navigation item
      const sidebar = target.closest('nav')
      if (sidebar) {
        console.group("🧭 NAVIGATION ATTEMPT")
        console.log("Clicked in sidebar:", target)
        console.log("Text:", target.textContent?.trim())
        console.log("Href:", target.getAttribute('href'))
        console.log("Tag:", target.tagName)
        
        // Check if it's being blocked
        const rect = target.getBoundingClientRect()
        const elementsAtPoint = document.elementsFromPoint(
          rect.left + rect.width / 2,
          rect.top + rect.height / 2
        )
        
        if (elementsAtPoint[0] !== target) {
          console.error("❌ Navigation click blocked by:", elementsAtPoint[0])
          
          // Try to force the navigation
          const href = target.getAttribute('href')
          if (href) {
            console.log("🚀 Attempting forced navigation to:", href)
            window.location.href = href
          }
        }
        
        console.groupEnd()
      }
    }
    
    document.addEventListener('click', handleNavigationClick, true)
    
    return () => {
      document.removeEventListener('click', handleNavigationClick, true)
    }
  }, [])
  
  return (
    <div style={{
      position: 'fixed',
      top: '10px',
      left: '10px',
      background: '#ff6600',
      color: 'white',
      padding: '8px',
      borderRadius: '4px',
      fontSize: '12px',
      fontFamily: 'monospace',
      zIndex: 999999,
      pointerEvents: 'auto'
    }}>
      Sidebar Debug Active
    </div>
  )
}