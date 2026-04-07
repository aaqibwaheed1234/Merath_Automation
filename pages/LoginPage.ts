import { Page } from '@playwright/test';
import locators from '../locators/loginLocators.json' with { type: 'json' };

export class LoginPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateToSite(url: string) {
        await this.page.goto(url, { waitUntil: 'networkidle' });
    }

    async loginWithNafath(username: string, password: string) {
        await this.page.getByRole('button', { name: locators.loginPage.startRequestButton }).click();
        await this.page.getByText(locators.loginPage.nafathLoginLink).click();
        
        await this.page.getByRole('textbox', { name: locators.loginPage.usernameInput }).fill(username);
        await this.page.getByRole('textbox', { name: locators.loginPage.passwordInput }).fill(password);
        await this.page.getByRole('button', { name: locators.loginPage.loginButton }).click();
    }

    async navigateToHeirService() {
        await this.page.getByRole('link', { name: locators.heirServiceNav.eServicesLink, exact: true }).click();
        await this.page.locator('div').filter({ hasText: new RegExp(locators.heirServiceNav.serviceDetailText) }).nth(1).click();
        await this.page.getByRole('button', { name: locators.heirServiceNav.startServiceButton }).click();
        await this.page.locator('.service_card').filter({ hasText: locators.heirServiceNav.newHeirDocCard }).getByRole('button').click();
        await this.page.waitForTimeout(2000);
        await this.page.getByRole('button', { name: locators.heirServiceNav.confirmButton, exact: true }).click();
        await this.page.waitForTimeout(2000);
    }
}
