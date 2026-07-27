import { chromium } from 'playwright';

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

console.log('Navigating...');
await page.goto('http://localhost:4200', { waitUntil: 'networkidle', timeout: 30000 });
await page.waitForTimeout(3000);

// Hero (loaded, before scroll)
await page.screenshot({ path: 'screenshot-01-hero.png' });
console.log('Hero captured');

// Scroll into Hero scrub sequence (halfway)
await page.evaluate(() => window.scrollTo(0, window.innerHeight * 2));
await page.waitForTimeout(600);
await page.screenshot({ path: 'screenshot-02-hero-scrub.png' });
console.log('Hero scrub captured');

// Past Hero scrub into About
await page.evaluate(() => window.scrollTo(0, window.innerHeight * 5));
await page.waitForTimeout(600);
await page.screenshot({ path: 'screenshot-03-about-scrub.png' });
console.log('About scrub captured');

// Services
await page.evaluate(() => window.scrollTo(0, window.innerHeight * 10));
await page.waitForTimeout(600);
await page.screenshot({ path: 'screenshot-04-services.png' });
console.log('Services captured');

// Gallery
await page.evaluate(() => window.scrollTo(0, window.innerHeight * 14));
await page.waitForTimeout(600);
await page.screenshot({ path: 'screenshot-05-gallery.png' });
console.log('Gallery captured');

// Booking
await page.evaluate(() => window.scrollTo(0, window.innerHeight * 18));
await page.waitForTimeout(600);
await page.screenshot({ path: 'screenshot-06-booking.png' });
console.log('Booking captured');

// Footer
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(600);
await page.screenshot({ path: 'screenshot-07-footer.png' });
console.log('Footer captured');

// Mobile viewport
const mCtx = await browser.newContext({ viewport: { width: 390, height: 844 } });
const mPage = await mCtx.newPage();
await mPage.goto('http://localhost:4200', { waitUntil: 'networkidle', timeout: 30000 });
await mPage.waitForTimeout(2500);
await mPage.screenshot({ path: 'screenshot-08-mobile.png' });
console.log('Mobile captured');

// Mobile services
await mPage.evaluate(() => window.scrollTo(0, window.innerHeight * 10));
await mPage.waitForTimeout(600);
await mPage.screenshot({ path: 'screenshot-09-mobile-services.png' });
console.log('Mobile services captured');

await browser.close();
console.log('All screenshots done.');
