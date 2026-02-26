import puppeteer from 'puppeteer';

(async () => {
    try {
        const browser = await puppeteer.launch();
        const page = await browser.newPage();

        // Emulate a mobile device
        await page.setViewport({ width: 390, height: 844, isMobile: true, deviceScaleFactor: 3 });

        console.log("Navigating to http://localhost:8081...");
        await page.goto('http://localhost:8081', { waitUntil: 'networkidle0', timeout: 30000 });

        console.log("Waiting for content to load...");
        // Wait for images to appear
        await page.waitForSelector('img', { timeout: 10000 }).catch(() => console.log('No images found or timed out'));
        await new Promise(r => setTimeout(r, 2000)); // extra wait for rendering

        console.log("Taking screenshot...");
        await page.screenshot({ path: 'output_screenshot.png' });

        await browser.close();
        console.log("Screenshot saved as output_screenshot.png");
    } catch (err) {
        console.error("Failed to take screenshot:", err);
        process.exit(1);
    }
})();
