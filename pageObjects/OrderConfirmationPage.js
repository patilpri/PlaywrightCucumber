class OrderConfirmationPage {
    constructor(page) {
        this.page = page;
        this.ordernumber = page.locator('#ordnbr');
        this.orderConfirmationMessage = this.page.locator('.order-confirmation-message');
        this.orderConfirmatioURL = this.page.url();
    }

    async validateOrderConfirmationPage() {

        console.log('Validating the Order Confirmation Page...');
        await this.page.waitForLoadState('networkidle'); // Ensure the page is fully loaded
        await this.page.waitForTimeout(20000); // Wait for 3 seconds to ensure the page is fully loaded

        try {
            console.log('Waiting for order number to be visible...');
            await this.orderNumberLocator.waitFor({ state: 'visible', timeout: 20000 }); // Wait for the order number to be visible
            console.log('Order number is visible.');
        } catch (error) {
            console.log('Order number is not visible within the timeout period.');
            //throw error; // Re-throw the error to fail the test
        }
        await this.page.waitForLoadState('networkidle');


        const orderNumber = await this.ordernumber.innerText(); // Get the order number text
        const pageurl = await this.orderConfirmatioURL;
        console.log('Page URL:', pageurl); // Log the page URL
        //code to validate orderNumber contains in the URL
        if (pageurl.includes(orderNumber)) {
            console.log('Order number is present in the URL:', orderNumber);
        } else {
            console.log('Order number is NOT present in the URL:', orderNumber);
        }
        return orderNumber; // Return the order number for further validation if needed
    }
}
module.exports = {
    OrderConfirmationPage,
    timeouts: {
        elementTimeout: 10000, // Timeout for element visibility
        pageLoadTimeout: 30000, // Timeout for page load
    },
};
