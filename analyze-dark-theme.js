const puppeteer = require('puppeteer');

async function analyzeDarkTheme() {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  // Set dark theme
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
  
  const analysis = await page.evaluate(() => {
    // Find the main white container
    const allElements = document.querySelectorAll('*');
    const whiteElements = [];
    
    allElements.forEach(el => {
      const styles = window.getComputedStyle(el);
      const bgColor = styles.backgroundColor;
      
      // Check for white or light backgrounds
      if (bgColor && bgColor !== 'rgba(0, 0, 0, 0)' && bgColor !== 'transparent') {
        const rgb = bgColor.match(/\d+/g);
        if (rgb && parseInt(rgb[0]) > 200 && parseInt(rgb[1]) > 200 && parseInt(rgb[2]) > 200) {
          whiteElements.push({
            tag: el.tagName,
            classes: el.className,
            id: el.id,
            bgColor: bgColor,
            selector: el.className ? `.${el.className.split(' ').join('.')}` : el.tagName
          });
        }
      }
    });
    
    // Find the container structure
    const containers = [];
    let current = document.querySelector('h1')?.parentElement;
    while (current && current !== document.body) {
      containers.push({
        tag: current.tagName,
        classes: current.className,
        bg: window.getComputedStyle(current).backgroundColor
      });
      current = current.parentElement;
    }
    
    return {
      whiteElements: whiteElements.slice(0, 10),
      containerHierarchy: containers
    };
  });
  
  console.log('Analysis:', JSON.stringify(analysis, null, 2));
  await browser.close();
}

analyzeDarkTheme().catch(console.error);