const puppeteer = require('puppeteer');

async function verifyDarkTheme() {
  console.log('🚀 Verifying dark theme fixes...');
  
  const browser = await puppeteer.launch({ 
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 800 });
    
    // Clear cache and set dark theme
    await page.setCacheEnabled(false);
    await page.evaluateOnNewDocument(() => {
      localStorage.clear();
      localStorage.setItem('theme', 'dark');
      document.documentElement.classList.add('dark');
    });
    
    // Test each page
    const pages = [
      '/purchase-management/create-pr',
      '/purchase-management/create-po', 
      '/purchase-management/view-po'
    ];
    
    for (const pagePath of pages) {
      console.log(`\n📸 Testing ${pagePath}...`);
      
      // Navigate with cache bypass
      await page.goto(`http://localhost:3002${pagePath}?t=${Date.now()}`, { 
        waitUntil: 'networkidle2',
        timeout: 30000 
      });
      
      // Force dark theme again
      await page.evaluate(() => {
        localStorage.setItem('theme', 'dark');
        document.documentElement.classList.add('dark');
        document.documentElement.classList.remove('light');
      });
      
      await new Promise(r => setTimeout(r, 2000));
      
      // Check background colors
      const analysis = await page.evaluate(() => {
        const mainDiv = document.querySelector('.min-h-screen');
        const h1 = document.querySelector('h1');
        const body = document.body;
        
        return {
          htmlClasses: document.documentElement.className,
          theme: localStorage.getItem('theme'),
          mainDiv: mainDiv ? {
            classes: mainDiv.className,
            bg: window.getComputedStyle(mainDiv).backgroundColor
          } : null,
          h1: h1 ? {
            text: h1.textContent,
            color: window.getComputedStyle(h1).color,
            classes: h1.className
          } : null,
          bodyBg: window.getComputedStyle(body).backgroundColor
        };
      });
      
      console.log('Analysis:', JSON.stringify(analysis, null, 2));
      
      // Take screenshot
      await page.screenshot({ 
        path: `verified-dark-${pagePath.split('/').pop()}.png`,
        fullPage: false 
      });
    }
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await browser.close();
    console.log('\n✅ Verification complete');
  }
}

verifyDarkTheme().catch(console.error);