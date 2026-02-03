class MiniCartPage {
    constructor(page) {
        this.page = page;
        this.ViewOrderBtn = page.locator('[aria-label="View Order"]');
        this.checkoutBtn = page.locator('.cart-dst-header-button[css = "1"]');
    }

    async clickCheckoutBtnOnMiniCart() {
        await this.checkoutBtn.waitFor({ state: 'visible' });
        while (!this.checkoutBtn.isEnabled()) {
            await page.waitForTimeout(100); // Poll every 100ms  firstName lastName
        }
        await this.checkoutBtn.click();
    }
    async clickViewOrderOnMinicart() {
        await this.ViewOrderBtn.waitFor({ state: 'visible' });
        while (!this.ViewOrderBtn.isEnabled()) {
            await page.waitForTimeout(100); // Poll every 100ms  firstName lastName
        }
        await this.ViewOrderBtn.click();
    }
}
module.exports = { MiniCartPage };
