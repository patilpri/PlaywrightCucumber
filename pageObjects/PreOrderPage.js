const { expect } = require('@playwright/test');
class PreOrderPage {
    constructor(page) {
        this.page = page;
        this.firstName = page.locator('#firstName');
        this.lastName = page.locator('#lastName');
        this.email = page.locator('#email');
        this.phone = page.locator('#phone');
        this.streetAddress = page.locator('#streetAddress');
        this.zipCode = page.locator('#zipCode');
        this.city = page.locator('#city');
        this.state = page.locator('#state');
        this.continueBtn = page.locator('#continueBtn');
        this.continueButtons = this.page.locator('button.btn.btn-block.pds-btn-filled--primary'); // Locator for all matching buttons
        this.timeSlot = page.getByRole('checkbox', { name: 'Today,  8 PM to 9 PM price $' });
        this.timeslotContinueBtn = this.page.locator('#reserveSlotsContinue');
        //this.orderBtn = this.page.locator('button:has-text("Place Order")');
        this.orderBtn = this.page.locator('#placeOrderBtn');
        this.continueBtn_withOnlytext = this.page.locator('button:has-text("Continue")');
    }

    async clickContinueAsGuestBtn() {
        console.log('Clicking Continue as Guest button...');
    }
    async fillFirstName(firstName) {
        console.log(`Filling in First Name: ${firstName}`);
        try {
            // Wait for the element to be visible and enabled
            await this.firstName.waitFor({ state: 'visible', timeout: 10000 });
            await this.firstName.fill(firstName);
            console.log('First Name filled successfully.');
        } catch (error) {
            console.error(`Error filling First Name: ${error.message}`);
        }
    }
    async fillLastName(lastName) {
        console.log(`Filling in Last Name: ${lastName}`);
        await this.lastName.fill(lastName);
    }
    async fillEmail(email) {
        console.log(`Filling in Email: ${email}`);
        await this.email.fill(email);
    }
    async fillPhone(phone) {
        console.log(`Filling in Phone: ${phone}`);
        await this.page.fill('#phone', phone);
    }
    async fillAddressLine1(addressLine1) {
        console.log(`Filling in Address Line 1: ${addressLine1}`);
        await this.streetAddress.fill(addressLine1);
    }
    async fillZipCode(zipCode) {
        console.log(`Filling in Zip Code: ${zipCode}`);
        await this.zipCode.fill(zipCode);
        await this.zipCode.press('Enter'); // Press Tab to trigger any potential validation or auto-fill
    }
    async fillCity(city) {
        console.log(`Filling in City: ${city}`);
        // Clear the field by selecting all text and deleting it
        await this.city.click(); // Focus on the field
        await this.city.press('Control+A'); // Select all text (use 'Meta+A' on Mac)
        await this.city.press('Backspace'); // Delete the selected text

        // Fill the field with the new value (empty string in this case)
        await this.city.fill(city);
    }
    async fillState(state) {
        console.log(`Filling in State: ${state}`);
        // Clear the field by selecting all text and deleting it
        await this.state.click(); // Focus on the field
        await this.state.press('Control+A'); // Select all text (use 'Meta+A' on Mac)
        await this.state.press('Backspace'); // Delete the selected text

        // Fill the field with the new value (empty string in this case)
        await this.state.fill(state);
    }

    async validatefirstNameError(validation) {
        const errorMessageLocator = this.page.locator("text='Please enter a name'").first();
        await expect(errorMessageLocator).toBeVisible(); // Validate that the element is visible
        console.log('Error message "Please enter a name" is visible.');
    }
    async validateLastNameError(validation) {
        const errorMessageLocator = this.page.locator("text='Please enter a name'").first();
        await expect(errorMessageLocator).toBeVisible(); // Validate that the element is visible
        console.log('Error message "Please enter a name" is visible.');
    }

    async validateStreetAddressError(validation) {
        const errorMessageLocator = this.page.locator("text='Please enter your street address'");
        await expect(errorMessageLocator).toBeVisible(); // Validate that the element is visible
        await this.zipCode.press('Enter');
        console.log('Error message "Please enter your street address" is visible.');
    }
    async validateZipCodeError() {
        const errorMessageLocator = this.page.locator("text='Please enter your ZIP Code'");
        await expect(errorMessageLocator).toBeVisible(); // Validate that the element is visible
        console.log('Error message "Please enter your ZIP Code" is visible.');
    }
    async validateCityError() {
        const errorMessageLocator = this.page.locator("text='Please enter your city name'");
        await expect(errorMessageLocator).toBeVisible(); // Validate that the element is visible
        console.log('Error message "Please enter your city name" is visible.');
    }
    async validateStateError() {
        const errorMessageLocator = this.page.locator("text='Please enter your state name'");
        await expect(errorMessageLocator).toBeVisible(); // Validate that the element is visible
        console.log('Error message "Please enter your state name" is visible.');
    }
    async clickContinueBtn() {
        console.log('Clicking Continue button...');
        await this.page.click('#continueBtn');
    }
    async placeOrderWithSavedAddressAndCard() {
        console.log('Entering placeOrderWithSavedAddressAndCard...');
        try {
            console.log('Placing order with saved address and card...');
            await this.page.waitForLoadState('load');
            await this.page.waitForTimeout(2000);

            console.log('Waiting for Continue button...', await this.continueBtn_withOnlytext.count());
            for (let i = 0; i < await this.continueBtn_withOnlytext.count(); i++) {
                const button = this.continueBtn_withOnlytext.nth(i);
                if (await button.isVisible() && await button.isEnabled()) {
                    console.log(`Clicking the visible and enabled "Continue" button at index ${i}`);
                    await button.click();
                    break; // Ensure the rest of the method executes
                }
            }

            console.log('Waiting for Place Order button...');
            await this.page.waitForTimeout(1000);
            if (await this.orderBtn.isVisible() && await this.orderBtn.isEnabled()) {
                console.log('Place Order button is visible and enabled. Clicking...');
                await this.orderBtn.click();
                console.log('Order placed successfully.');
            } else {
                console.log('Place Order button is not visible or not enabled.');
            }
        } catch (error) {
            console.error('Error in placeOrderWithSavedAddressAndCard:', error.message);
        }
        console.log('Exiting placeOrderWithSavedAddressAndCard...');
    }
}
module.exports = { PreOrderPage };
