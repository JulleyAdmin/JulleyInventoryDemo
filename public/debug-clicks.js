// Emergency click debugging script
console.log("🚨 Debug script loaded!");

// Wait for DOM to be ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initDebug);
} else {
  initDebug();
}

function initDebug() {
  console.log("🔧 Initializing click debug...");
  
  // Create visual indicator
  const indicator = document.createElement('div');
  indicator.style.cssText = `
    position: fixed !important;
    top: 10px !important;
    right: 10px !important;
    background: #ff0000 !important;
    color: white !important;
    padding: 10px !important;
    z-index: 999999 !important;
    pointer-events: auto !important;
    font-family: monospace !important;
    font-size: 12px !important;
    border: 2px solid white !important;
    border-radius: 5px !important;
  `;
  indicator.innerHTML = 'DEBUG ACTIVE<br/>Check Console';
  document.body.appendChild(indicator);
  
  // Force enable all interactive elements
  function forceEnableClicks() {
    const selectors = [
      'button',
      '[role="button"]',
      '[role="switch"]', 
      '[role="checkbox"]',
      '[role="combobox"]',
      'a',
      'input',
      'select',
      '.cursor-pointer'
    ];
    
    let fixed = 0;
    
    selectors.forEach(selector => {
      const elements = document.querySelectorAll(selector);
      elements.forEach(el => {
        // Force enable pointer events
        el.style.pointerEvents = 'auto';
        el.style.cursor = 'pointer';
        el.style.position = 'relative';
        el.style.zIndex = '1';
        
        // Remove any disabled attributes
        if (el.hasAttribute('disabled')) {
          console.log('Removing disabled from:', el);
          el.removeAttribute('disabled');
        }
        
        fixed++;
      });
    });
    
    console.log(`✅ Forced ${fixed} elements to be clickable`);
    indicator.innerHTML = `DEBUG ACTIVE<br/>Fixed ${fixed} elements`;
  }
  
  // Check for blocking overlays
  function checkForBlockingElements() {
    const overlays = document.querySelectorAll(`
      .fixed,
      .absolute,
      [style*="position: fixed"],
      [style*="position: absolute"],
      [style*="z-index"]
    `);
    
    let blocking = 0;
    overlays.forEach(overlay => {
      const style = window.getComputedStyle(overlay);
      const rect = overlay.getBoundingClientRect();
      
      // Check if this overlay covers a large area and might be blocking
      if (
        style.pointerEvents !== 'none' &&
        (rect.width > window.innerWidth * 0.5 || rect.height > window.innerHeight * 0.5) &&
        parseInt(style.zIndex) > 10
      ) {
        console.warn('🚫 Potentially blocking element:', overlay, {
          pointerEvents: style.pointerEvents,
          zIndex: style.zIndex,
          size: `${rect.width}x${rect.height}`
        });
        blocking++;
      }
    });
    
    if (blocking > 0) {
      indicator.style.background = '#ff8800';
      indicator.innerHTML = `DEBUG ACTIVE<br/>⚠️ ${blocking} blocking`;
    }
  }
  
  // Global click interceptor
  document.addEventListener('click', function(e) {
    console.group('🖱️ CLICK INTERCEPTED');
    console.log('Target:', e.target);
    console.log('Current Target:', e.currentTarget);
    console.log('Event Phase:', e.eventPhase);
    console.log('Default Prevented:', e.defaultPrevented);
    console.log('Stopped Propagation:', e.cancelBubble);
    
    const style = window.getComputedStyle(e.target);
    console.log('Pointer Events:', style.pointerEvents);
    console.log('Z-Index:', style.zIndex);
    console.log('Position:', style.position);
    
    // Check what's actually at the click coordinates
    const elementsAtPoint = document.elementsFromPoint(e.clientX, e.clientY);
    console.log('Elements at click point:', elementsAtPoint.slice(0, 3));
    
    if (elementsAtPoint[0] !== e.target) {
      console.error('❌ CLICK WAS BLOCKED!');
      console.log('Top element:', elementsAtPoint[0]);
      console.log('Clicked element:', e.target);
    }
    
    console.groupEnd();
  }, true); // Use capture phase
  
  // Run fixes immediately and every 2 seconds
  forceEnableClicks();
  checkForBlockingElements();
  
  setInterval(() => {
    forceEnableClicks();
    checkForBlockingElements();
  }, 2000);
  
  console.log("🎯 Debug setup complete! Try clicking elements now.");
}