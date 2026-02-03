const fs = require('fs');
const path = require('path');
const { Before, After,AfterStep } = require('@cucumber/cucumber');
//const { expect,playwright } = require('@playwright/test');
const playwright = require('playwright')
const { POManager } = require('../../pageObjects/POManager');

Before(async function () {
    try {
        console.log('Before all scenarios');

        // Launch the browser
        const browserType = process.env.BROWSER || 'chromium'; // default to chromium
        const headless = process.env.HEADLESS === 'true'; // default to false

        this.browser = await playwright[browserType].launch({ headless });
        console.log(`Launched ${browserType} browser in ${headless ? 'headless' : 'headed'} mode.`);

        // Create a new browser context and page
       this.context = await this.browser.newContext();
       this.page = await this.context.newPage();
       this.page.setDefaultNavigationTimeout(60000); // 60 seconds
        // Initialize the Page Object Manager
        this.poManager = new POManager(this.page);

        console.log('Browser and context initialized successfully.');
    } catch (error) {
        console.error('Error during Before hook:', error.message);
        throw error; // Fail the test if setup fails
    }
});

After(async function () {
    try {
        console.log('After all scenarios');
        if (this.browser) {
            await this.browser.close(); // Close the browser instance
            console.log('Browser closed successfully.');
        }
    } catch (error) {
        console.error('Error during After hook:', error.message);
    }
});

/*
AfterStep(async function ({result}) {
    // This hook runs after each step
    console.log(`Step status d: ${result.status}`);
    // You can also take a screenshot or log the step result here
    if (result.status === 'FAILED') {
        console.log('Step failed:');
        const timestamp = Date.now();
        await this.page.screenshot({ path: `screenshot-${timestamp}.png` });
        console.log('Step failed:', result.error.message);
    } else {
        console.log('Step passed:', result);
    }
});
*/

AfterStep(async function ({ result }) {
    if (result.status === 'FAILED' && this.page) {
        const screenshot = await this.page.screenshot();
        this.attach(screenshot, 'image/png');
        // If you have Playwright traces, attach them here as well
    }
});


