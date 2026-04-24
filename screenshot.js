const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('http://localhost:8000/contact-us.html');
  await page.screenshot({ path: 'current_screenshot.png', fullPage: true });
  await browser.close();
})();
