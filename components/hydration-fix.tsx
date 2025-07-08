"use client"

import { useEffect, useLayoutEffect } from "react"

export function HydrationFix() {
  // Use useLayoutEffect to run synchronously after DOM mutations
  useLayoutEffect(() => {
    console.log("🔧 HydrationFix: Applying immediate fixes...")
    
    // Apply fixes immediately before browser paint
    const applyInteractiveFixes = () => {
      // Add global CSS fixes via style element to ensure they persist
      let styleElement = document.getElementById('interactive-fixes')
      if (!styleElement) {
        styleElement = document.createElement('style')
        styleElement.id = 'interactive-fixes'
        styleElement.innerHTML = `
          /* Force all interactive elements to be clickable */
          button,
          a,
          input,
          select,
          textarea,
          [role="button"],
          [role="combobox"],
          [role="checkbox"],
          [role="switch"],
          [role="menuitem"],
          [role="tab"],
          [role="link"],
          nav button,
          nav a,
          .cursor-pointer {
            pointer-events: auto !important;
            cursor: pointer !important;
            position: relative !important;
            z-index: 1 !important;
          }
          
          /* Prevent child elements from blocking clicks */
          button *,
          a *,
          [role="button"] *,
          [role="switch"] *,
          [role="checkbox"] *,
          nav button *,
          nav a * {
            pointer-events: none !important;
          }
          
          /* Ensure dropdowns and menus are above other content */
          [data-radix-menu-content],
          [data-radix-select-content],
          [data-radix-dropdown-menu-content],
          [data-radix-popover-content] {
            z-index: 9999 !important;
            pointer-events: auto !important;
          }
          
          /* Fix for overlay elements */
          [data-state="closed"] {
            display: none !important;
          }
          
          /* Ensure theme switcher works */
          [data-radix-dropdown-menu-trigger] {
            pointer-events: auto !important;
            cursor: pointer !important;
          }
        `
        document.head.appendChild(styleElement)
        console.log("✅ Applied global interactive CSS fixes")
      }
      
      // Force fix specific interactive elements
      const selectors = [
        'button',
        'a[href]',
        '[role="button"]',
        '[role="switch"]',
        '[role="checkbox"]',
        '[role="combobox"]',
        'nav a',
        'nav button',
        '.cursor-pointer'
      ]
      
      let fixedCount = 0
      selectors.forEach(selector => {
        const elements = document.querySelectorAll(selector)
        elements.forEach(el => {
          const element = el as HTMLElement
          
          // Remove any blocking attributes
          element.removeAttribute('disabled')
          element.removeAttribute('aria-disabled')
          
          // Force enable clicking
          element.style.setProperty('pointer-events', 'auto', 'important')
          element.style.setProperty('cursor', 'pointer', 'important')
          
          fixedCount++
        })
      })
      
      console.log(`✅ Force-fixed ${fixedCount} interactive elements`)
      return fixedCount
    }
    
    // Apply fixes immediately
    applyInteractiveFixes()
    
    // Re-apply fixes after a short delay to catch any dynamically rendered elements
    setTimeout(applyInteractiveFixes, 100)
    setTimeout(applyInteractiveFixes, 500)
    setTimeout(applyInteractiveFixes, 1000)
  }, [])
  
  // Also use useEffect for additional checks
  useEffect(() => {
    console.log("🔧 HydrationFix: Setting up mutation observer...")
    
    // Monitor for new elements being added to the DOM
    const observer = new MutationObserver((mutations) => {
      let needsFix = false
      
      mutations.forEach(mutation => {
        if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
          mutation.addedNodes.forEach(node => {
            if (node.nodeType === 1) { // Element node
              const element = node as HTMLElement
              
              // Check if new element is interactive
              if (
                element.tagName === 'BUTTON' ||
                element.tagName === 'A' ||
                element.getAttribute('role') === 'button' ||
                element.getAttribute('role') === 'switch' ||
                element.classList.contains('cursor-pointer')
              ) {
                needsFix = true
              }
              
              // Check children too
              const interactiveChildren = element.querySelectorAll('button, a, [role="button"], [role="switch"]')
              if (interactiveChildren.length > 0) {
                needsFix = true
              }
            }
          })
        }
      })
      
      if (needsFix) {
        console.log("🔄 New interactive elements detected, re-applying fixes...")
        setTimeout(() => {
          const selectors = ['button', 'a[href]', '[role="button"]', '[role="switch"]', '[role="checkbox"]', '[role="combobox"]']
          let fixedCount = 0
          
          selectors.forEach(selector => {
            const elements = document.querySelectorAll(selector)
            elements.forEach(el => {
              const element = el as HTMLElement
              element.style.setProperty('pointer-events', 'auto', 'important')
              element.style.setProperty('cursor', 'pointer', 'important')
              fixedCount++
            })
          })
          
          console.log(`🔄 Re-fixed ${fixedCount} elements after DOM changes`)
        }, 50)
      }
    })
    
    // Start observing
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['disabled', 'aria-disabled', 'style', 'class']
    })
    
    // Cleanup
    return () => {
      observer.disconnect()
    }
  }, [])
  
  return null
}