// Test script to verify navigation is working
// Run this in the browser console at http://127.0.0.1:3000

console.log('=== Navigation Test ===');

// Test 1: Find all navigation buttons
const navButtons = document.querySelectorAll('button');
console.log(`Found ${navButtons.length} buttons`);

// Test 2: Find sidebar navigation buttons specifically
const sidebarButtons = Array.from(navButtons).filter(btn => {
  const text = btn.textContent.trim();
  return text.includes('Dashboard') || 
         text.includes('Overall Stock') || 
         text.includes('Stock Health') ||
         text.includes('Feature Management');
});

console.log(`\nFound ${sidebarButtons.length} navigation buttons:`);
sidebarButtons.forEach((btn, index) => {
  console.log(`${index + 1}. ${btn.textContent.trim()}`);
});

// Test 3: Check if buttons have click handlers
console.log('\nChecking click handlers:');
const testButton = sidebarButtons[0];
if (testButton) {
  // Check if button has onClick
  const hasOnClick = testButton.onclick !== null || 
                     testButton.hasAttribute('onclick') ||
                     getEventListeners(testButton).click?.length > 0;
  
  console.log(`First button "${testButton.textContent.trim()}" has click handler: ${hasOnClick}`);
}

console.log('\n=== Test Complete ===');
console.log('Try clicking on any navigation button to see console logs.');