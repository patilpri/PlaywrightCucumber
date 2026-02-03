const { When, Then, Given } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { POManager } = require('../../pageObjects/POManager');
let ordernumber = 21354795, ordernumberlist = [], totalorders = 3;

Given('I setup cookies for the user {string}', async function (string) {
    // Write code here that turns the phrase above into concrete actions
    console.log('Setting up cookies for the user:', string);
    const cookies = [
        {
            name: 'example_cookie_1',
            value: 'cookie_value_1',
            domain: 'example.com',
            path: '/',
            httpOnly: true,
            secure: true,
            sameSite: 'Lax',
        },
        {
            name: 'example_cookie_2',
            value: 'cookie_value_2',
            domain: 'example.com',
            path: '/',
            httpOnly: false,
            secure: true,
            sameSite: 'Strict',
        },
    ];
    // Add cookies to the browser context
    await this.page.context().addCookies(cookies);

    console.log('Cookies added to the page:', cookies);
});

Given('User navigates to HomePage', { timeout: 70000 }, async function () {
    /*
    */
    //this.poManager = new POManager(this.page); // Use a new variable name for the instance
    this.homePage = this.poManager.getHomePage();
    console.log('Navigating to HomePage...');
    await this.homePage.navigate();
    console.log('Navigated to HomePage. Opening Sign-in popup...');
    await this.homePage.gotoSigninpopup();
    console.log('Sign-in popup opened.');
});


When('Signin with Valid {string} and {string}', { timeout: 70000 }, async function (username, password) {
    this.popupSigninPage = this.poManager.getPopupSigninPage();
    console.log('Sign-in popup opened test.');
    await this.popupSigninPage.SuccessFulSignIn(username, password);
});



Then('I should be on the HomePage', function () {
    // Write code here that turns the phrase above into concrete actions

});



When('I search with {string} and add first item to cart', { timeout: 90000 }, async function (string) {
    await this.homePage.SearchForItem('milk');
    this.productDetailsPage = this.poManager.getProductDetailsPage();
    await this.productDetailsPage.AddFirstItemtoCart();
});



Then('I should see the item in the cart', function () {
    // Write code here that turns the phrase above into concrete actions

});



Then('I navigate to Order throgh CartLogo from HomePage', { timeout: 60000 }, async function () {

    await this.homePage.clickViewCartLogo();
    this.miniCartPage = this.poManager.getMiniCartPage();
    await this.miniCartPage.clickViewOrderOnMinicart()
    this.fullCartPage = this.poManager.getFullCartPage();
    await this.fullCartPage.clickCheckoutBtnOnFullCart();
});

When('I enter {string} value in {string} field in address section', { timeout: 60000 }, async function (fieldVal, fieldname) {
    // Write code here that turns the phrase above into concrete actions
    console.log(`Entering ${fieldVal} in ${fieldname} field`);
    this.preOrderPage = this.poManager.getPreOrderPage();
    switch (fieldname) {
        case 'first name':
            await this.preOrderPage.fillFirstName(fieldVal);
            break;
        case 'last name':
            await this.preOrderPage.fillLastName(fieldVal);
            break;
        case 'street address':
            await this.preOrderPage.fillAddressLine1(fieldVal);
            break;
        case 'zip code':
            await this.preOrderPage.fillZipCode(fieldVal);
            break;
        case 'city':
            await this.preOrderPage.fillCity(fieldVal);
            break;
        case 'state':
            await this.preOrderPage.fillState(fieldVal);
            break;
        // Add more cases as needed
        default:
            // Code to execute if no case matches
            break;
    }
});
When('I validate {string} for {string} field in address section', { timeout: 60000 }, async function (errormsg, fieldname) {
    if (!this.preOrderPage) {
        this.preOrderPage = this.poManager.getPreOrderPage(); // Pass the Playwright page object
    }
    // Write code here that turns the phrase above into concrete actions
    console.log(`Validating ${errormsg} for ${fieldname} field`);
    switch (fieldname) {
        case 'first name':
            await this.preOrderPage.validatefirstNameError(errormsg);
            break;
        case 'last name':
            await this.preOrderPage.validateLastNameError(errormsg);
            break;
        case 'street addresss':
            await this.preOrderPage.validateStreetAddressError(errormsg);
            break;
        case 'zip code':
            await this.preOrderPage.validateZipCodeError(errormsg);
            break;
        case 'city':
            await this.preOrderPage.validateCityError(errormsg);
            break;
        case 'state':
            await this.preOrderPage.validateStateError(errormsg);
            break;
    }
});

When('I place order with {string} and {string} details', { timeout: 60000 }, function (addressVal, cardVal) {
    if (!this.preOrderPage) {
        this.preOrderPage = this.poManager.getPreOrderPage(); // Pass the Playwright page object
    }
    // Write code here that turns the phrase above into concrete actions
    if (addressVal.includes('saved') && cardVal.includes('saved')) {
        this.preOrderPage.placeOrderWithSavedAddressAndCard();
    }

});
When('I validate the order is placed successfully', { timeout: 90000 }, async function () {
    // Write code here that turns the phrase above into concrete actions
    this.orderConfirmationPage = this.poManager.getOrderConfirmationPage();
    ordernumber = await this.orderConfirmationPage.validateOrderConfirmationPage(); // Correctly await the result
    console.log('Order number:', ordernumber); // Log the order number for debugging
});


When('I validate the order is present in the order history page', { timeout: 60000 }, function () {
});

Given('I call Order History API with customer GUID {string}', { timeout: 60000 }, async function (GUID) {
    if (!this.orderHistoryAPI)
        this.orderHistoryAPI = this.poManager.getOrderHistoryAPI(); // Pass the Playwright page object

    await this.orderHistoryAPI.getOrderHistory(GUID).then((response) => {
        console.log('API Response:', response);
        console.log('Order numbers:', response.orders.map(order => order.orderNumber));
        ordernumberlist.push(response.orders.map(order => order.orderNumber));
        console.log('Order numbers:', ordernumberlist);
    }).catch((error) => {
        console.error('Error:', error);
    });
});



Then('I validate the order history API response with {string} page', function (string) {
    // Write code here that turns the phrase above into concrete actions
    console.log('Order numbers:', ordernumberlist);
    console.log('Order number:', ordernumber);
    if (ordernumberlist.includes(ordernumber)) {
        console.log('Order number is present in the order history API response:', ordernumber);
    } else {
        console.log('Order number is NOT present in the order history API response:', ordernumber);
    }

});


When('I {string} NoofOrders API with customer GUID {string} and {string}', async function (string, guid, testcase) {
    // Write code here that turns the phrase above into concrete actions

    console.log('Calling NoofOrders API with customer GUID:', guid);
    if (!this.orderHistoryAPI)
        this.orderHistoryAPI = this.POManager.getOrderHistoryAPI();

    await this.orderHistoryAPI.getNoofOrders(guid).then((response) => {
        //console.log('API Response:', response);
        console.log('total orders:', response.OrderSummary.createdOrders);
        if (testcase.includes('no validation')) {
            totalorders = response.OrderSummary.createdOrders;
        }
        else if (testcase.includes('increased by 1')) {
            console.log(`Values ${response.OrderSummary.createdOrders} and ${totalorders} `);
            expect((response.OrderSummary.createdOrders) - totalorders).toBe(1); // Assert that the subtraction equals 1
            console.log(`PASS: difference between noof orders before and after placing ${response.OrderSummary.createdOrders} and ${totalorders} is 1`)
        }


    }).catch((error) => {
        console.error('Error:', error);
    });

});
