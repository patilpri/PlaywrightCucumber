class FullCartPage {
    constructor(page) {
        this.page = page;
        this.checkoutBtn = page.getByRole('button', { name: 'safeway Checkout' });
    }
    async clickCheckoutBtnOnFullCart() {
        await this.checkoutBtn.waitFor({ state: 'visible' });
        while (!this.checkoutBtn.isEnabled()) {
            await this.page.waitForTimeout(100); // Poll every 100ms  firstName lastName
        }
        await this.checkoutBtn.click();
    }
}
module.exports = { FullCartPage };