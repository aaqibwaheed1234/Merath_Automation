import { Page, expect } from '@playwright/test';
import { createRequire } from 'module';
import {
    InvestmentDivisionResponse,
    storeInvestmentResponse,
    triggerTransferTarikaFundsAPI,
    triggerTarikaDistributeReqAPI,
    triggerTransferFundsResultAPI,
} from '../apiHelpers/InvestmentdivisionPayloads.js';
import * as InvestmentPayloads from '../apiHelpers/InvestmentdivisionPayloads.js';



const require = createRequire(import.meta.url);
const locators = require('../locators/InvestmentdivisionLocators.json');
const L = locators.investmentDivision;

export class InvestmentDivisionPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // Step 5 - Navigate to قسمة التركة tab
    async navigateToDivisionTab() {
        await this.page.locator(L.tabTitleSelector, { hasText: L.divisionTab }).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Navigated to قسمة التركة tab!');
    }

    // Step 6 - Click عرض ألأصول button
    async clickViewAssets() {
        await this.page.getByRole('button', { name: L.viewAssetsButton, exact: true }).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Clicked عرض ألأصول!');
    }

    // Step 7 - Select بيع الموجودات الاستثمارية card
    async selectSellAssetsCard() {
        const sellCardHeading = this.page.locator('h2.font-bold', { hasText: L.sellAssetsCard });

        await sellCardHeading.scrollIntoViewIfNeeded();
        await sellCardHeading.click();
        await this.page.waitForTimeout(1000);

        console.log('✅ بيع الموجودات الاستثمارية card selected!');
    }


   // Step 8 - Check agreement checkbox
    async checkAgreementCheckbox() {
        await this.page.getByRole('checkbox').check();
        await this.page.waitForTimeout(1000);
        console.log('✅ Agreement checkbox checked!');
    }

    // Step 9 - Click بدء القسمة button
    async clickStartDivision() {
        await this.page.getByRole('button', { name: L.startDivisionButton, exact: true }).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Clicked بدء القسمة!');
    }

    // Step 10 - Check approve checkbox
    async checkApproveCheckbox() {
        await this.page.getByRole('checkbox').check();
        await this.page.waitForTimeout(1000);
        console.log('✅ Approve checkbox checked!');
    }

    // Step 11 - Click الموافقة على القسمة & capture API
    async clickApproveDivisionAndCaptureAPI() {
        const responsePromise = this.page.waitForResponse(
            (res) => res.url().includes('/api/v1/distribution/investment/') &&
                      res.request().method() === 'GET' &&
                      res.status() === 200,
            { timeout: 15000 }
        );

        await this.page.getByRole('button', { name: L.approveDivisionButton, exact: true }).click();

        const response = await responsePromise;
        const body: InvestmentDivisionResponse = await response.json();
        const result = body.result[0];

        expect(result.liquidation_approval).toBe('approved');
        storeInvestmentResponse(body);

        console.log('✅ الموافقة على القسمة Clicked & API Captured!');
    }

    // Step 12 - Click عرض معلومات المحفظة الاستثمارية on success popup
    async clickViewPortfolioInfo() {
        await this.page.getByRole('button', { name: L.viewPortfolioInfoButton, exact: true }).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Clicked عرض معلومات المحفظة الاستثمارية!');
    }

    // Step 13 - Click بدء عملية الاختيار button on popup
    async clickStartSelection() {
        await this.page.getByRole('button', { name: L.startSelectionButton, exact: true }).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Clicked بدء عملية الاختيار!');
    }

    // Step 14 - Click اختيار الحساب button
    async clickSelectAccount() {
        await this.page.getByRole('button', { name: L.selectAccountButton, exact: true }).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Clicked اختيار الحساب!');
    }

    // Step 15 - Select first active bank account
    async selectFirstActiveBankAccount() {
        // Find all active accounts with نشط status and click first radio
        const activeAccount = this.page.locator(L.activeAccountRadio).first();
        await activeAccount.click();
        await this.page.waitForTimeout(1000);
        console.log('✅ First active bank account selected!');
    }

    // Step 16 - Click حفظ on main page
    async clickSaveMainPage() {
        await this.page.getByRole('button', { name: L.saveButton, exact: true }).first().click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Clicked حفظ on main page!');
    }

    // Step 17 - Click حفظ on confirmation popup & capture IBAN from FE API call
    async clickSaveConfirmationPopup() {
        const ibanResponsePromise = this.page.waitForResponse(
            (res) => res.url().includes('/api/v1/kyc/update/bank/heir-assets/') && res.status() === 200,
            { timeout: 15000 }
        );

        await this.page.getByRole('button', { name: L.saveButton, exact: true }).last().click();

        const ibanResponse = await ibanResponsePromise;
        const requestBody = JSON.parse(ibanResponse.request().postData() || '{}');
        const iban = requestBody.reference_number ?? '';
        InvestmentPayloads.capturedHeirIBANs.push(iban);

        console.log(`✅ Clicked حفظ on confirmation popup! IBAN captured: ${iban}`);
        console.log(`✅ All captured IBANs so far:`, InvestmentPayloads.capturedHeirIBANs);
    }
    // Heir 2 - Click عرض القسمة button

    async clickViewDivision() {
    await this.page.getByRole('button', { name: L.viewDivisionButton, exact: true }).click();
    await this.page.waitForTimeout(2000);
    console.log('✅ Clicked عرض القسمة!');
}


    // Step 18 - Trigger Transfer Tarika Funds API
    async triggerTransferTarikaFundsAPI() {
        await triggerTransferTarikaFundsAPI();
    }

    // Step 19 - Trigger Tarika Distribute Req API
    async triggerTarikaDistributeReqAPI() {
        await triggerTarikaDistributeReqAPI();
    }

    // Step 20 - Trigger Transfer Funds Result API
    async triggerTransferFundsResultAPI() {
        await triggerTransferFundsResultAPI();
    }
}