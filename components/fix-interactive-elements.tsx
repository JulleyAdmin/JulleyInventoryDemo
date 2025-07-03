"use client"

import { useEffect } from 'react'

export function FixInteractiveElements() {
  useEffect(() => {
    // Fix for hydration issues with interactive elements
    const fixElements = () => {
      // Remove any invisible overlays
      const invisibleOverlays = document.querySelectorAll('.fixed.inset-0:empty')
      invisibleOverlays.forEach(el => {
        if (el instanceof HTMLElement) {
          el.style.display = 'none'
        }
      })

      // Ensure all buttons and interactive elements are clickable
      const interactiveElements = document.querySelectorAll(`
        button,
        [role="button"],
        [role="switch"],
        [role="checkbox"],
        [role="combobox"],
        [data-state],
        input[type="checkbox"],
        input[type="radio"],
        select
      `)
      
      interactiveElements.forEach(el => {
        if (el instanceof HTMLElement) {
          el.style.pointerEvents = 'auto'
          el.style.cursor = 'pointer'
          
          // Remove any transform that might interfere
          if (el.style.transform && el.style.transform.includes('translate')) {
            el.style.willChange = 'transform'
          }
        }
      })

      // Fix Radix UI portals
      const portals = document.querySelectorAll('[data-radix-portal]')
      portals.forEach(portal => {
        if (portal instanceof HTMLElement) {
          portal.style.pointerEvents = 'none'
          const children = portal.querySelectorAll('*')
          children.forEach(child => {
            if (child instanceof HTMLElement) {
              child.style.pointerEvents = 'auto'
            }
          })
        }
      })

      // Fix dropdown menus and selects
      const dropdownContents = document.querySelectorAll(`
        [role="menu"],
        [role="listbox"],
        [data-radix-menu-content],
        [data-radix-select-content],
        [data-radix-dropdown-menu-content]
      `)
      
      dropdownContents.forEach(el => {
        if (el instanceof HTMLElement) {
          el.style.zIndex = '50'
          el.style.pointerEvents = 'auto'
        }
      })

      // Fix sticky elements
      const stickyElements = document.querySelectorAll('.sticky')
      stickyElements.forEach(el => {
        if (el instanceof HTMLElement) {
          // Don't set pointer-events none on sticky elements
          // as it will make their children unclickable
          const children = el.querySelectorAll('button, a, input, select, [role="button"]')
          children.forEach(child => {
            if (child instanceof HTMLElement) {
              child.style.pointerEvents = 'auto'
              child.style.position = 'relative'
              child.style.zIndex = '1'
            }
          })
        }
      })
    }

    // Run fix immediately
    fixElements()

    // Run again after a short delay to catch any late-rendered elements
    setTimeout(fixElements, 100)
    setTimeout(fixElements, 500)

    // Watch for DOM changes and reapply fixes
    const observer = new MutationObserver(() => {
      requestAnimationFrame(fixElements)
    })

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['data-state', 'aria-expanded', 'aria-hidden']
    })

    // Clean up observer on unmount
    return () => {
      observer.disconnect()
    }
  }, [])

  return null
}