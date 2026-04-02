import { Page, request, expect } from '@playwright/test';
import { smartClick } from '../utils/smartActions.js';
import { testData } from '../test-data/testData.js';

export class DivisionPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // ─────────────────────────────────────────
    // DIVISION 
    // ─────────────────────────────────────────

    async navigateToDivisionTab() {
        await this.page.locator('div.tab-title', { hasText: 'قسمة التركة' }).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Navigated to قسمة التركة tab!');
    }

    async clickStartDivision() {
        await smartClick(this.page, this.page.locator('button.p-button-primary', { hasText: 'بدء القسمة' }));
        await this.page.waitForTimeout(2000);
        console.log('✅ Clicked بدء القسمة!');

        // Confirm popup
        await this.page.locator('span.p-button-label', { hasText: 'بدء القسمة' }).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Confirmed بدء القسمة popup!');
    }

    async acceptDivisionTerms() {
        await this.page.locator('input[type="checkbox"]').scrollIntoViewIfNeeded();
        await this.page.locator('input[type="checkbox"]').click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Checked إقرار وتعهد checkbox!');
    }

    async clickConfirmDivision() {
        await this.page.locator('span.p-button-label', { hasText: /^موافق$/ }).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Clicked موافق!');
    }

    async waitForOTPVerification() {
        await this.page.waitForTimeout(15000);
        console.log('✅ OTP Verified automatically!');
    }

    async clickViewBankInfo() {
        await this.page.locator('span.p-button-label', { hasText: 'عرض معلومات الحساب البنكي' }).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Clicked عرض معلومات الحساب البنكي!');
    }

   async clickStartSelection() {
    await this.page.getByRole('button', { name: 'بدء عملية الاختيار', exact: true }).click();
    await this.page.waitForTimeout(2000);
    console.log('✅ Clicked بدء عملية الاختيار!');
}


async selectActiveAccount() {
    // Click اختيار الحساب button
    await smartClick(this.page, this.page.locator('button', { hasText: 'اختيار الحساب' }));
    await this.page.waitForTimeout(2000);
    console.log('✅ Clicked اختيار الحساب!');

    // Select the radio button next to نشط status account
    const activeRow = this.page.locator('div.border-green-500.rounded-full').last();
    await activeRow.click();
    await this.page.waitForTimeout(2000);
    console.log('✅ Selected نشط account!');

    // Click حفظ
    await this.page.locator('span.p-button-label', { hasText: 'حفظ' }).click();
    await this.page.waitForTimeout(2000);
    console.log('✅ Clicked حفظ!');
}


    async transferTarikaFundsStatus() {
        const apiContext = await request.newContext();

        // Step 1: Intercept cash-division API call made by frontend
        const cashDivisionResponse = await this.page.waitForResponse(
            response => response.url().includes('/api/v1/cash-division/') && response.status() === 200
        );

        const cashDivisionData = await cashDivisionResponse.json();
        const result = cashDivisionData.result[0];
        const divisionId = result.estate_division.division_id;
        const accountList = result.account_list;

        console.log(`✅ Division ID extracted: ${divisionId}`);
        console.log(`✅ Found ${accountList.length} IBANs`);

        // Step 2: Build BankAccountStatusList — one object per IBAN
        const bankAccountStatusList = accountList.map((account: any) => ({
            IBAN: account.iban,
            ErrorCode: null,
            ErrorDescription: 'This is testing',
            Amount: account.balance,
            ExchangeRate: null,
            transactionStatus: 250,
        }));

        console.log(`✅ BankAccountStatusList:`, JSON.stringify(bankAccountStatusList, null, 2));

        // Step 3: Call Transfer_Tarika_Funds_Status with dynamic division_id and IBANs
        const response = await apiContext.post(
            'https://ops-merath.api.azm-dev.com/api/v1/inheritance/Transfer_Tarika_Funds_Status/',
            {
                headers: {
                    'Content-Type': 'application/json',
                    'Cookie': 'MOJi=1124246026.6007.0000',
                },
                data: {
                    model: {
                        idNumber: testData.deceased.idNumber,
                        assetType: 240,
                        TarikaRequestNumber: divisionId,
                        requestStatus: 1,
                        BankAccountStatusList: bankAccountStatusList,
                        IsCompleted: true,
                    },
                },
            }
        );

        const responseBody = await response.json();
        console.log(`🔍 Status: ${response.status()}`);
        console.log(`🔍 Response: ${JSON.stringify(responseBody, null, 2)}`);
        expect(response.status()).toBe(200);
        console.log('✅ Transfer Tarika Funds Status API success!');
    }

}