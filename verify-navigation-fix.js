// Verification script for navigation fix
// Run this in browser console at http://127.0.0.1:3000

console.log('=== Verifying Navigation Fix ===\n');

// Check current URL
console.log('Current URL:', window.location.pathname);

// Find navigation buttons
const buttons = document.querySelectorAll('button');
const navButtons = Array.from(buttons).filter(btn => {
  const text = btn.textContent.trim();
  return ['Dashboard', 'Overall Stock', 'Stock Health', 'GR List', 'Item Master'].some(name => 
    text.includes(name)
  );
});

console.log(`\nFound ${navButtons.length} navigation buttons`);

// Test clicking the first navigation button
if (navButtons.length > 0) {
  const testBtn = navButtons[0];
  console.log(`\nTesting button: "${testBtn.textContent.trim()}"`);
  
  // Add a listener to verify navigation
  const originalPath = window.location.pathname;
  
  window.addEventListener('popstate', function checkNav() {
    console.log('✓ Navigation detected!');
    console.log('  From:', originalPath);
    console.log('  To:', window.location.pathname);
    window.removeEventListener('popstate', checkNav);
  });
  
  // Simulate click
  console.log('Simulating click...');
  testBtn.click();
  
  setTimeout(() => {
    if (window.location.pathname !== originalPath) {
      console.log('✓ Navigation successful!');
      console.log('  New path:', window.location.pathname);
    } else {
      console.log('⚠️  Navigation did not occur. Check console for [Sidebar] logs.');
    }
  }, 100);
} else {
  console.log('❌ No navigation buttons found!');
}

console.log('\n=== Verification Complete ===');