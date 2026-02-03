const { expect, request } = require('@playwright/test');
const { log } = require('console');
const orderhistoryPayload = { customerGuid: "557-134-1746206179424", includeMarketplaceOrders: true, includeWineOrders: true }

class OrderHistoryAPI {
    constructor(page) {
        this.page = page;
    }

    async getOrderHistory1() {
        await this.page.waitForSelector('div.order-history');
        const orderHistory = await this.page.evaluate(() => {
            return Array.from(document.querySelectorAll('div.order-history-item')).map(item => ({
                orderId: item.querySelector('.order-id').innerText,
                date: item.querySelector('.order-date').innerText,
                status: item.querySelector('.order-status').innerText,
            }));
        });
        return orderHistory;
    }
    async getOrderHistory(GUID) {
        const apicontext = await request.newContext();
        const response = await apicontext.post("https://www-safeway.com/order-account/api/order", {
            data: orderhistoryPayload, // Pass the payload here
        });

        console.log('Response:', response.status(), response.statusText());
        expect(response.status()).toBe(200); // Check if the response status is 200


        if (response.ok()) {
            const data = await response.json();
            //console.log('Data:', data);
            return data;
        } else {
            console.log('Error fetching order history:', response.statusText());
            throw new Error(`Failed to fetch order history: ${response.statusText()}`);
        }
    }
    async getNoofOrders(guid) {
        const apicontext = await request.newContext({
            extraHTTPHeaders: {
                'ocp-apim-subscription-key': '4f5d635013804d1c89d67a3f1b1f69ba', // Replace with your token
                'Content-Type': 'application/json',
            },
        });

        const response = await apicontext.get(`https://www-safeway.com/abs/acceptancepub/osco/ordersummarycountservice/ordersummary/customer/${guid}`);

        console.log('Response Status:', response.status());
        // Check if the response is successful (status code 200)  
        if (response.ok()) {
            const data = await response.json();
            console.log('Data:', data);
            return data;
        }
    }
}
module.exports = { OrderHistoryAPI };
