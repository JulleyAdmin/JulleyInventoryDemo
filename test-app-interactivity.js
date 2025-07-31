// Test script to verify UI interactivity in the Next.js application
// Run this in the browser console at http://127.0.0.1:3000

console.log('=== UI Interactivity Test ===');

// Test 1: Check if buttons are clickable
console.log('\n1. Testing Buttons:');
const buttons = document.querySelectorAll('button');
console.log(`Found ${buttons.length} buttons`);

buttons.forEach((btn, index) => {
    const rect = btn.getBoundingClientRect();
    const style = window.getComputedStyle(btn);
    
    console.log(`Button ${index + 1}:`, {
        text: btn.textContent.trim().substring(0, 30),
        visible: rect.width > 0 && rect.height > 0,
        pointerEvents: style.pointerEvents,
        cursor: style.cursor,
        hasEventBoundary: btn.dataset.eventBoundary === 'true'
    });
});

// Test 2: Check interactive elements in main content area
console.log('\n2. Testing Main Content Area:');
const mainContent = document.querySelector('main');
if (mainContent) {
    const interactiveInMain = mainContent.querySelectorAll('button, a, input, select, [role="button"]');
    console.log(`Found ${interactiveInMain.length} interactive elements in main content`);
    
    // Test clicking a button in main content
    if (interactiveInMain.length > 0) {
        const testElement = interactiveInMain[0];
        console.log('Testing first interactive element:', {
            tag: testElement.tagName,
            class: testElement.className,
            clickable: window.getComputedStyle(testElement).pointerEvents !== 'none'
        });
    }
} else {
    console.log('Main content area not found');
}

// Test 3: Check for overlapping elements
console.log('\n3. Checking for Overlapping Elements:');
const elementsAtCenter = document.elementsFromPoint(window.innerWidth / 2, window.innerHeight / 2);
console.log('Elements at viewport center:', elementsAtCenter.map(el => ({
    tag: el.tagName,
    class: el.className,
    zIndex: window.getComputedStyle(el).zIndex
})));

// Test 4: Check EventBoundary
console.log('\n4. Checking EventBoundary:');
const eventBoundaries = document.querySelectorAll('[data-event-boundary]');
console.log(`Found ${eventBoundaries.length} elements with EventBoundary`);

// Test 5: Simulate click on a button
console.log('\n5. Simulating Button Click:');
const testButton = buttons[0];
if (testButton) {
    console.log('Attempting to click:', testButton.textContent.trim());
    
    // Add temporary click listener
    const tempHandler = (e) => {
        console.log('✓ Click event fired successfully!');
        testButton.removeEventListener('click', tempHandler);
    };
    
    testButton.addEventListener('click', tempHandler);
    testButton.click();
}

console.log('\n=== Test Complete ===');
console.log('If clicks are not working, check:');
console.log('1. CSS pointer-events property');
console.log('2. Z-index stacking issues');
console.log('3. Event listener attachment');
console.log('4. React hydration status');