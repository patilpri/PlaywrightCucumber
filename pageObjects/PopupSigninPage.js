//const { MailosaurHelper } = require('../utils/MailosaurHelper'); // Adjust the path as necessary

class PopupSigninPage {
    constructor(page) {
        this.page = page;
        this.UserName = page.locator('#enterUsername');
        this.SignInWithPwdBtn = page.locator('.btn.btn-lg.btn-secondary.auth-styles__btn');
        this.Password = page.locator('#password');
        this.SignInBtn = page.locator('[aria-label="Sign in"][type="submit"]');
        this.radiobutton_foremailverify = this.page.getByRole('dialog', { name: 'Sign in modal' }).locator('span')
        //this.radiobutton_foremailverify = page.locator('input[type="radio"].verify-device__radio-input[aria-labelledby="email"]');
       // this.milosaur = new MailosaurHelper(); // Correctly initialize MailosaurHelper
        this.continueButton = this.page.locator("button:has-text('Continue')");
        this.verificationCodeInput = this.page.locator('input[aria-label="Enter Verification Code"][formcontrolname="otpCode"]');
        this.signInButton_aftercode = this.page.locator('button[aria-label="Sign in"]');
    }

    async enterUsername(UserName) {
        await this.UserName.fill(UserName);
    }

    async enterPassword(password) {
        await this.Password.fill(password);
    }

    async SignInWithPwdButtonClick() {
        await this.SignInWithPwdBtn.waitFor({ state: 'visible' });
        await this.SignInWithPwdBtn.click();
    }

    async SignInButtonFinalClick() {
        await this.SignInBtn.waitFor({ state: 'visible' });
        await this.SignInBtn.click();
    }

    async SuccessFulSignIn(UserName, password) {
        await this.enterUsername(UserName);
        await this.SignInWithPwdButtonClick();
        await this.enterPassword(password);
        await this.SignInButtonFinalClick();
        console.log('Sign-in button clicked.');
        await this.page.waitForTimeout(5000); // Wait for 5 seconds
        // Check if the email verification popup appears
        await this.IfVerifyEmailpopsup(UserName);
        console.log('IfVerifyEmailpopsup function executed.');
    }

    async IfVerifyEmailpopsup(email) {
        try {
            console.log('Checking if email verification popup appears...');
            await this.radiobutton_foremailverify.first().waitFor({ state: 'visible', timeout: 10000 }); // Wait for the first element to be visible
            console.log('Element is visible. Performing action...');
            await this.radiobutton_foremailverify.first().click(); // Click the first element
            await this.continueButton.waitFor({ state: 'visible' });
            await this.continueButton.click(); // Click the button
            await this.page.waitForTimeout(5000); // Wait for 5 seconds
            const VerificationCode = await this.milosaur.getEmailVerificationCode(email);
            console.log('Verification code:', VerificationCode);
            await this.verificationCodeInput.waitFor({ state: 'visible' });
            await this.verificationCodeInput.fill(VerificationCode);
            await this.verificationCodeInput.press('Enter'); // Press Enter to submit the code
            await this.signInButton_aftercode.waitFor({ state: 'visible' });
            await this.signInButton_aftercode.click(); // Click the sign-in button after entering the code
            console.log('Sign-in button clicked after entering verification code.');
        } catch (error) {
            console.log('Element is not visible. Continuing...');
        }
    }
}

module.exports = { PopupSigninPage };
