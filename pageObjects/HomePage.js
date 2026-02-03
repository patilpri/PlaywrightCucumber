class HomePage {
    constructor(page) {
        this.page = page;
        this.url = 'https://www-qa2.safeway.com';
        this.popupSigninBtn = page.locator('.button__item.d-none.menu-nav__profile-button-sign-in-up.d-md-inline-block.dst-sign-in-up.user-greeting.s_user-greeting.s_bar__account_text.text-decoration-none');
        this.dropdownSigninBtn = page.locator('[aria-label="Sign in"]');
        this.SerachInput = page.locator('#skip-main-content');
        this.ViewCartLogo = page.locator('#abCart');
    }

    async navigate() {
        await this.page.goto(this.url, { waitUntil: 'domcontentloaded', timeout: 60000 });
        //await this.page.waitForLoadState('networkidle');
    }

    async getTitle() {
        return await this.page.title();
    }

    async gotoSigninpopup() {
        await this.popupSigninBtn.click();
        await this.dropdownSigninBtn.click();
    }
    async SearchForItem(item) {

        //await this.page.waitUntil(() => this.SerachInput.isVisible(), { timeout: 50000 });
        //  await this.page.waitForLoadState('load');
        await this.SerachInput.waitFor({ state: 'visible' });
        //await this.SerachInput.click();
        console.log('Filling in the search input...');
        await this.SerachInput.fill(item);
        await this.SerachInput.press('Enter');
    }
    async clickViewCartLogo() {

        const modalDialog = this.page.locator('#modal-authenticate'); // Locator for the modal dialog
        const closeButton = modalDialog.locator('[aria-label="Close"]'); // Locator for the close button
        await this.page.waitForLoadState('load'); // Wait for the page to load
        // Check if the modal is visible and handle it
        if (await modalDialog.isVisible()) {
            console.log('Modal dialog detected. Attempting to handle it...');
            if (await closeButton.isVisible()) {
                await closeButton.click();
                console.log('Modal dialog closed.');
            } else {
                throw new Error('Close button not found on the modal dialog.');
            }

            // Wait for the modal to disappear
            await modalDialog.waitFor({ state: 'hidden' });
            console.log('Modal dialog successfully dismissed.');
        }

        // Ensure the ViewCartLogo is visible and clickable
        await this.ViewCartLogo.waitFor({ state: 'visible' });
        console.log('Clicking on the View Cart logo...');
        await this.ViewCartLogo.click();
        console.log('View Cart logo clicked successfully.');
        //await this.ViewCartLogo.click();
    }
    async clickSignInButton() {
        await this.popupSigninBtn.click();
    }
}
module.exports = {
    HomePage,
    timeouts: {
        elementTimeout: 30000, // Timeout for element visibility
        pageLoadTimeout: 50000, // Timeout for page load
    },
};
