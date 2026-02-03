const { PopupSigninPage } = require('./PopupSigninPage'); // Import PopupSigninPage

class ProductDetailsPage {
    homePageUrl = 'https://www-removetest.com/';
    constructor(page) {
        this.page = page;
        this.AddtoCartBtnArrayForProducts = page.locator('[data-qa="addbutton"]');
        this.TotalProductsList = page.locator('[data-qa="product-list"]');
        this.popupSigninPage = new PopupSigninPage(page); // Initialize PopupSigninPage
    }

    async openProductwithBpn(productId) {
        console.log(`${this.homePageUrl}/product/${productId}`);
        //await browser.url('${homePageUrl}/product/${productId}');
    }
    async AddFirstItemtoCart() {
        const button = this.AddtoCartBtnArrayForProducts.nth(0);
        const buttonText = await button.textContent(); // Get the text of the button

        if (buttonText.trim() === 'Sign in to add') {
            console.log('Button says "Sign in to add". Clicking to add the item.');
            await button.click();
            await this.popupSigninPage.SuccessFulSignIn("small-college@hv4zqr1m.mailosaur.net", "test1234");// Call SuccessFulSignIn
            await this.page.waitForLoadState('load');
            console.log('Sign-in successful. Adding the item to the cart...');
            await button.click();

        }
        else {
            console.log(`Button text is "${buttonText}". `);
            await button.click();
        }
    }
}
module.exports = { ProductDetailsPage };
