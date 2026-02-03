const { HomePage } = require('../pageObjects/HomePage');
const { PopupSigninPage } = require('../pageObjects/PopupSigninPage');
const { FullCartPage } = require('../pageObjects/FullCartPage');
const { MiniCartPage } = require('../pageObjects/MiniCartPage');
const { PreOrderPage } = require('../pageObjects/PreOrderPage');
const { ProductDetailsPage } = require('../pageObjects/ProductDetailsPage');
const { OrderConfirmationPage } = require('../pageObjects/OrderConfirmationPage');
const { OrderHistoryAPI } = require('../API/OrderHistoryAPI');
class POManager {
    constructor(page) {
        this.page = page;
        this.FullCartPage = new FullCartPage(this.page);
        this.homePage = new HomePage(this.page);
        this.MiniCartPage = new MiniCartPage(this.page);
        this.PopupSigninPage = new PopupSigninPage(this.page);
        this.PreOrderPage = new PreOrderPage(this.page);
        this.ProductDetailsPage = new ProductDetailsPage(this.page);
        this.OrderConfirmationPage = new OrderConfirmationPage(this.page);
        this.orderHistoryAPI = new OrderHistoryAPI(this.page);
    }

    getHomePage() {
        return this.homePage;
    }
    getPopupSigninPage() {
        return this.PopupSigninPage;
    }
    getFullCartPage() {
        return this.FullCartPage;
    }
    getMiniCartPage() {
        return this.MiniCartPage;
    }
    getPreOrderPage() {
        return this.PreOrderPage;
    }
    getProductDetailsPage() {
        return this.ProductDetailsPage;
    }
    getOrderConfirmationPage() {
        return this.OrderConfirmationPage;
    }
    getOrderHistoryAPI() {
        return this.orderHistoryAPI;
    }

}
module.exports = { POManager };
