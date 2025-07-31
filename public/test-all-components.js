// Comprehensive UI Test - ALL Components
console.log('🚀 COMPREHENSIVE UI TEST - ALL COMPONENTS');
console.log('==========================================');

const testResults = {
  navigation: { total: 0, working: 0, failed: [] },
  tabs: { total: 0, working: 0, failed: [] },
  buttons: { total: 0, working: 0, failed: [] },
  links: { total: 0, working: 0, failed: [] },
  forms: { total: 0, working: 0, failed: [] },
  overall: 'PENDING'
};

// Test Navigation (Sidebar)
const testNavigation = () => {
  console.log('\n📁 TESTING NAVIGATION (SIDEBAR)');
  console.log('===============================');
  
  const navElements = document.querySelectorAll('nav a[href], nav button');
  testResults.navigation.total = navElements.length;
  
  navElements.forEach((element, index) => {
    const computed = window.getComputedStyle(element);
    const rect = element.getBoundingClientRect();
    const text = element.textContent?.trim() || 'No text';
    
    const isWorking = rect.width > 0 && 
                     rect.height > 0 && 
                     computed.pointerEvents !== 'none' && 
                     computed.cursor === 'pointer';
    
    if (isWorking) {
      testResults.navigation.working++;
      console.log(`✅ Nav ${index + 1}: "${text}" - Working`);
    } else {
      testResults.navigation.failed.push({ element, text, index: index + 1 });
      console.log(`❌ Nav ${index + 1}: "${text}" - Failed`);
    }
  });
  
  const navRate = ((testResults.navigation.working / testResults.navigation.total) * 100).toFixed(1);
  console.log(`📊 Navigation: ${testResults.navigation.working}/${testResults.navigation.total} (${navRate}%)`);
};

// Test Tabs (Main Content)
const testTabs = () => {
  console.log('\n📑 TESTING TABS (MAIN CONTENT)');
  console.log('==============================');
  
  const tabElements = document.querySelectorAll('[role="tab"]');
  testResults.tabs.total = tabElements.length;
  
  tabElements.forEach((element, index) => {
    const computed = window.getComputedStyle(element);
    const rect = element.getBoundingClientRect();
    const text = element.textContent?.trim() || 'No text';
    
    const isWorking = rect.width > 0 && 
                     rect.height > 0 && 
                     computed.pointerEvents !== 'none' && 
                     computed.cursor === 'pointer';
    
    if (isWorking) {
      testResults.tabs.working++;
      console.log(`✅ Tab ${index + 1}: "${text}" - Working`);
    } else {
      testResults.tabs.failed.push({ element, text, index: index + 1 });
      console.log(`❌ Tab ${index + 1}: "${text}" - Failed`);
    }
  });
  
  const tabRate = ((testResults.tabs.working / testResults.tabs.total) * 100).toFixed(1);
  console.log(`📊 Tabs: ${testResults.tabs.working}/${testResults.tabs.total} (${tabRate}%)`);
};

// Test Buttons (All areas)
const testButtons = () => {
  console.log('\n🔘 TESTING BUTTONS (ALL AREAS)');
  console.log('===============================');
  
  const buttonElements = document.querySelectorAll('button:not([disabled])');
  testResults.buttons.total = buttonElements.length;
  
  let navButtons = 0;
  let mainButtons = 0;
  let headerButtons = 0;
  
  buttonElements.forEach((element, index) => {
    const computed = window.getComputedStyle(element);
    const rect = element.getBoundingClientRect();
    const text = element.textContent?.trim() || element.getAttribute('aria-label') || 'No text';
    
    // Categorize button location
    let location = 'other';
    if (element.closest('nav')) location = 'nav';
    else if (element.closest('main')) location = 'main';
    else if (element.closest('header')) location = 'header';
    
    if (location === 'nav') navButtons++;
    else if (location === 'main') mainButtons++;
    else if (location === 'header') headerButtons++;
    
    const isWorking = rect.width > 0 && 
                     rect.height > 0 && 
                     computed.pointerEvents !== 'none' && 
                     computed.cursor === 'pointer';
    
    if (isWorking) {
      testResults.buttons.working++;
      if (index < 10) { // Only log first 10 to avoid spam
        console.log(`✅ Button ${index + 1} (${location}): "${text}" - Working`);
      }
    } else {
      testResults.buttons.failed.push({ element, text, location, index: index + 1 });
      console.log(`❌ Button ${index + 1} (${location}): "${text}" - Failed`);
    }
  });
  
  const buttonRate = ((testResults.buttons.working / testResults.buttons.total) * 100).toFixed(1);
  console.log(`📊 Buttons: ${testResults.buttons.working}/${testResults.buttons.total} (${buttonRate}%)`);
  console.log(`   - Nav: ${navButtons}, Main: ${mainButtons}, Header: ${headerButtons}`);
};

// Test Links (All areas)
const testLinks = () => {
  console.log('\n🔗 TESTING LINKS (ALL AREAS)');
  console.log('=============================');
  
  const linkElements = document.querySelectorAll('a[href]:not([href="#"])');
  testResults.links.total = linkElements.length;
  
  linkElements.forEach((element, index) => {
    const computed = window.getComputedStyle(element);
    const rect = element.getBoundingClientRect();
    const text = element.textContent?.trim() || element.getAttribute('aria-label') || 'No text';
    const href = element.getAttribute('href');
    
    const isWorking = rect.width > 0 && 
                     rect.height > 0 && 
                     computed.pointerEvents !== 'none' && 
                     href && href !== '#';
    
    if (isWorking) {
      testResults.links.working++;
      if (index < 10) { // Only log first 10 to avoid spam
        console.log(`✅ Link ${index + 1}: "${text}" (${href}) - Working`);
      }
    } else {
      testResults.links.failed.push({ element, text, href, index: index + 1 });
      console.log(`❌ Link ${index + 1}: "${text}" (${href}) - Failed`);
    }
  });
  
  const linkRate = ((testResults.links.working / testResults.links.total) * 100).toFixed(1);
  console.log(`📊 Links: ${testResults.links.working}/${testResults.links.total} (${linkRate}%)`);
};

// Test Form Elements
const testForms = () => {
  console.log('\n📝 TESTING FORM ELEMENTS');
  console.log('=========================');
  
  const formElements = document.querySelectorAll('input:not([disabled]), select:not([disabled]), textarea:not([disabled])');
  testResults.forms.total = formElements.length;
  
  formElements.forEach((element, index) => {
    const computed = window.getComputedStyle(element);
    const rect = element.getBoundingClientRect();
    const type = element.getAttribute('type') || element.tagName.toLowerCase();
    const placeholder = element.getAttribute('placeholder') || 'No placeholder';
    
    const isWorking = rect.width > 0 && 
                     rect.height > 0 && 
                     computed.pointerEvents !== 'none';
    
    if (isWorking) {
      testResults.forms.working++;
      console.log(`✅ Form ${index + 1}: ${type} (${placeholder}) - Working`);
    } else {
      testResults.forms.failed.push({ element, type, placeholder, index: index + 1 });
      console.log(`❌ Form ${index + 1}: ${type} (${placeholder}) - Failed`);
    }
  });
  
  const formRate = ((testResults.forms.working / testResults.forms.total) * 100).toFixed(1);
  console.log(`📊 Forms: ${testResults.forms.working}/${testResults.forms.total} (${formRate}%)`);
};

// Test Click Simulation
const testClickSimulation = () => {
  console.log('\n🖱️ CLICK SIMULATION TEST');
  console.log('========================');
  
  // Test one element from each category
  const testElements = [
    { selector: 'nav a[href]', name: 'Navigation Link' },
    { selector: '[role="tab"]', name: 'Tab' },
    { selector: 'main button', name: 'Main Button' },
    { selector: 'input[type="text"], input[type="search"]', name: 'Input Field' }
  ];
  
  testElements.forEach(({ selector, name }) => {
    const element = document.querySelector(selector);
    if (element) {
      try {
        const clickEvent = new MouseEvent('click', {
          bubbles: true,
          cancelable: true,
          view: window
        });
        
        const dispatched = element.dispatchEvent(clickEvent);
        console.log(`🖱️ ${name}: ${dispatched ? '✅ Click event dispatched' : '❌ Click failed'}`);
      } catch (error) {
        console.error(`❌ ${name}: Click simulation failed`, error);
      }
    } else {
      console.log(`❓ ${name}: Element not found`);
    }
  });
};

// Generate Final Report
const generateFinalReport = () => {
  console.log('\n📊 ===============================');
  console.log('📊 COMPREHENSIVE TEST RESULTS');
  console.log('📊 ===============================');
  
  const totalElements = testResults.navigation.total + testResults.tabs.total + 
                       testResults.buttons.total + testResults.links.total + 
                       testResults.forms.total;
                       
  const workingElements = testResults.navigation.working + testResults.tabs.working + 
                         testResults.buttons.working + testResults.links.working + 
                         testResults.forms.working;
  
  const overallRate = ((workingElements / totalElements) * 100).toFixed(1);
  
  console.log(`📊 OVERALL SUMMARY:`);
  console.log(`   Total Interactive Elements: ${totalElements}`);
  console.log(`   Working Elements: ${workingElements}`);
  console.log(`   Failed Elements: ${totalElements - workingElements}`);
  console.log(`   Success Rate: ${overallRate}%`);
  
  console.log(`\n📊 BREAKDOWN BY CATEGORY:`);
  console.log(`   📁 Navigation: ${testResults.navigation.working}/${testResults.navigation.total} (${((testResults.navigation.working/testResults.navigation.total)*100).toFixed(1)}%)`);
  console.log(`   📑 Tabs: ${testResults.tabs.working}/${testResults.tabs.total} (${((testResults.tabs.working/testResults.tabs.total)*100).toFixed(1)}%)`);
  console.log(`   🔘 Buttons: ${testResults.buttons.working}/${testResults.buttons.total} (${((testResults.buttons.working/testResults.buttons.total)*100).toFixed(1)}%)`);
  console.log(`   🔗 Links: ${testResults.links.working}/${testResults.links.total} (${((testResults.links.working/testResults.links.total)*100).toFixed(1)}%)`);
  console.log(`   📝 Forms: ${testResults.forms.working}/${testResults.forms.total} (${((testResults.forms.working/testResults.forms.total)*100).toFixed(1)}%)`);
  
  // Overall assessment
  if (overallRate >= 95) {
    testResults.overall = 'EXCELLENT';
    console.log('\n🎉 RESULT: EXCELLENT - All UI components are working seamlessly!');
  } else if (overallRate >= 85) {
    testResults.overall = 'GOOD';
    console.log('\n👍 RESULT: GOOD - Most UI components are working properly');
  } else if (overallRate >= 70) {
    testResults.overall = 'NEEDS_IMPROVEMENT';
    console.log('\n⚠️ RESULT: NEEDS IMPROVEMENT - Some UI issues detected');
  } else {
    testResults.overall = 'CRITICAL';
    console.log('\n🚨 RESULT: CRITICAL - Major UI interaction problems detected');
  }
  
  // Show critical failures
  const allFailures = [
    ...testResults.navigation.failed,
    ...testResults.tabs.failed,
    ...testResults.buttons.failed.slice(0, 5), // Limit button failures to avoid spam
    ...testResults.links.failed.slice(0, 5),
    ...testResults.forms.failed
  ];
  
  if (allFailures.length > 0) {
    console.log('\n❌ CRITICAL FAILURES TO INVESTIGATE:');
    allFailures.slice(0, 10).forEach((failure, index) => {
      console.log(`   ${index + 1}. ${failure.text || failure.type || 'Unknown'}`);
    });
  }
  
  return testResults;
};

// Run All Tests
const runComprehensiveTest = () => {
  console.clear();
  console.log('🚀 Starting Comprehensive UI Test...\n');
  
  testNavigation();
  testTabs();
  testButtons();
  testLinks();
  testForms();
  testClickSimulation();
  
  const results = generateFinalReport();
  
  console.log('\n💡 NEXT STEPS:');
  if (results.overall === 'EXCELLENT') {
    console.log('✅ All components are working! No further action needed.');
  } else {
    console.log('🔧 Check the failed elements listed above');
    console.log('🔄 Try refreshing the page if issues persist');
    console.log('🐛 Check browser console for JavaScript errors');
  }
  
  return results;
};

// Auto-run or make available globally
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', runComprehensiveTest);
} else {
  runComprehensiveTest();
}

// Make test function available globally
window.testAllComponents = runComprehensiveTest;