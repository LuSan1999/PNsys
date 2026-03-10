const puppeteer = require('puppeteer');
(async () => {
    try {
        const browser = await puppeteer.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' });
        const page = await browser.newPage();
        await page.goto('http://localhost:3000/cli.html', { waitUntil: 'networkidle2' });
        
        // Let's see how many items are currently in the list
        const cardsBefore = await page.('.file-card');
        console.log('Cards before:', cardsBefore.length);
        
        // Select the first one
        if (cardsBefore.length > 0) {
            await page.click('.file-checkbox');
            await page.click('#btn-delete');
            
            // wait for modal
            await page.waitForTimeout(500);
            await page.click('#deleteConfirmOk');
            
            await page.waitForTimeout(1000);
            
            const cardsAfter = await page.('.file-card');
            console.log('Cards after:', cardsAfter.length);
        } else {
            console.log('No cards to delete');
        }
        await browser.close();
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
})();
