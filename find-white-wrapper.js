const puppeteer = require('puppeteer');

async function findWhiteWrapper() {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  await page.evaluateOnNewDocument(() => {
    localStorage.setItem('theme', 'dark');
    document.documentElement.classList.add('dark');
  });
  
  await page.goto('http://localhost:3002/purchase-management/create-pr', { 
    waitUntil: 'networkidle2' 
  });
  
  await page.evaluate(() => {
    localStorage.setItem('theme', 'dark');
    document.documentElement.classList.add('dark');
  });
  
  await new Promise(r => setTimeout(r, 2000));
  
  // Find the white wrapper
  const whiteWrapper = await page.evaluate(() => {
    // Start from the h1 and go up
    const h1 = document.querySelector('h1');
    if (!h1) return null;
    
    let current = h1;
    const hierarchy = [];
    
    // Go up the DOM tree
    while (current) {
      const styles = window.getComputedStyle(current);
      const bgColor = styles.backgroundColor;
      
      hierarchy.push({
        tag: current.tagName,
        classes: current.className,
        id: current.id,
        bgColor: bgColor,
        outerHTML: current.outerHTML.substring(0, 200)
      });
      
      // Check if this is the white wrapper
      if (bgColor && bgColor !== 'rgba(0, 0, 0, 0)') {
        const rgb = bgColor.match(/\d+/g);
        if (rgb && parseInt(rgb[0]) > 200) {
          return {
            found: true,
            element: {
              tag: current.tagName,
              classes: current.className,
              id: current.id,
              bgColor: bgColor,
              path: hierarchy.map(h => h.tag).reverse().join(' > ')
            },
            hierarchy: hierarchy
          };
        }
      }
      
      current = current.parentElement;
    }
    
    return { found: false, hierarchy };
  });
  
  console.log('White wrapper analysis:', JSON.stringify(whiteWrapper, null, 2));
  
  await browser.close();
}

findWhiteWrapper().catch(console.error);