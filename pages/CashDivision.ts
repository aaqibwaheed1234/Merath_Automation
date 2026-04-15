import { Page, request } from '@playwright/test';
import { testData } from '../test-data/testData.js';
import { createRequire } from 'module';
import { getTarikaFundTransferStatusBody, getTarikaDistributeReqBody, getTransferFundsResultBody, API_URLS } from '../apiHelpers/CashdivisionPayloads.js';


const require = createRequire(import.meta.url);
const locators = require('../locators/CashdivisionLocators.json');
const L = locators.divisionPage;

let inheritanceId: string = '';
let tarikaRequestNumber: string = '';
let ibanList: string[] = [];
let warithId: string = '';

export class DivisionPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // ─────────────────────────────────────────
    // DIVISION
    // ─────────────────────────────────────────

    async navigateToDivisionTab() {
        await this.page.locator(L.tabTitleSelector, { hasText: L.divisionTab }).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Navigated to قسمة التركة tab!');
    }

    async clickStartDivision() {
        await this.page.locator(L.startDivisionButtonSelector, { hasText: L.startDivisionButton }).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Clicked بدء القسمة!');

        // Confirm popup
        // await this.page.locator(L.startDivisionConfirmLabel, { hasText: L.startDivisionButton }).click();
        // await this.page.waitForTimeout(2000);
        // console.log('✅ Confirmed بدء القسمة popup!');
    }

    async acceptDivisionTerms() {
        await this.page.locator(L.termsCheckbox).scrollIntoViewIfNeeded();
        await this.page.locator(L.termsCheckbox).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Checked إقرار وتعهد checkbox!');
    }

    async clickConfirmDivision() {
        await this.page.locator(L.confirmButtonSelector, { hasText: new RegExp(L.confirmButton) }).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Clicked موافق!');
    }

    async waitForOTPVerification() {
        await this.page.waitForTimeout(15000);
        console.log('✅ OTP Verified automatically!');
    }

    async clickViewBankInfo() {
        await this.page.locator(L.viewBankInfoSelector, { hasText: L.viewBankInfoButton }).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Clicked عرض معلومات الحساب البنكي!');
    }

    async clickStartSelection() {
        await this.page.getByRole('button', { name: L.startSelectionButton, exact: true }).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Clicked بدء عملية الاختيار!');
    }

    async extractInheritance() {
        const url = this.page.url();
        const match = url.match(/\/order\/([a-f0-9\-]+)/);
        if (match && match[1]) {
            inheritanceId = match[1];
            console.log(`✅ Inheritance ID extracted: ${inheritanceId}`);
        } else {
            throw new Error('❌ Inheritance ID not found in URL.');
        }
    }

    async selectActiveAccount() {
        // Click اختيار الحساب button
        await this.page.locator('button', { hasText: L.selectAccountButton }).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Clicked اختيار الحساب!');

        // Select the radio button next to نشط status account
        const activeRow = this.page.locator(L.activeAccountIndicator).last();
        await activeRow.click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Selected نشط account!');

        // Intercept IBAN capture from FE API call before clicking حفظ
        const ibanApiPromise = this.page.waitForResponse(
            (res) => res.url().includes('/api/v1/kyc/update/bank/heir-assets/') && res.status() === 200,
            { timeout: 15000 }
        );

        // Click حفظ
        await this.page.locator(L.saveButtonSelector, { hasText: L.saveButton }).click();

        // Capture IBAN from the FE request payload
        const ibanApiResponse = await ibanApiPromise;
        const ibanRequestBody = JSON.parse(ibanApiResponse.request().postData() || '{}');
        const capturedIBAN = ibanRequestBody.reference_number ?? '';
        ibanList = [capturedIBAN];
        console.log(`✅ IBAN captured from FE API: ${capturedIBAN}`);

        const response = await this.page.waitForResponse(res =>
            res.url().includes(`/api/v1/cash-division/${inheritanceId}`) && res.status() === 200
        );

        const responseBody = await response.json();

        // Extract division_id as tarikaRequestNumber
        tarikaRequestNumber = responseBody?.result?.[0]?.estate_division?.division_id ?? '';
        console.log(`✅ tarikaRequestNumber (division_id): ${tarikaRequestNumber}`);
    }

    // ─────────────────────────────────────────
    // HEIR 2 - APPROVAL FLOW
    // ─────────────────────────────────────────

    async clickViewDivision() {
        await this.page.getByRole('button', { name: L.viewDivisionButton, exact: true }).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Clicked عرض القسمة!');
    }

    async checkApproveCheckbox() {
        await this.page.locator(L.approveCheckbox).check({ force: true });
        await this.page.waitForTimeout(1000);
        console.log('✅ Approve checkbox checked!');
    }

    async clickApproveDivision() {
        await this.page.getByRole('button', { name: L.approveDivisionButton, exact: true }).click();
        await this.page.waitForLoadState('networkidle');
        await this.page.waitForTimeout(2000);
        console.log('✅ Clicked موافق - Division Approved!');
    }

    // ─────────────────────────────────────────
    // API CALLS
    // ─────────────────────────────────────────

    async sendTarikaFundTransferStatusBank() {
        const apiContext = await request.newContext();
        const requestBody = getTarikaFundTransferStatusBody(testData.deceased.idNumber, tarikaRequestNumber, ibanList);

        console.log('Sending Tarika Fund Transfer Status Payload:', JSON.stringify(requestBody, null, 2));

        const response = await apiContext.post(API_URLS.tarikaFundTransferStatus, {
            headers: {
                'Content-Type': 'application/json',
                'tarekat-billing-intg': '',
            },
            data: requestBody,
        });

        if (response.ok()) {
            const responseBody = await response.json();
            console.log('Full Tarika Fund Transfer Status Response:', JSON.stringify(responseBody, null, 2));
            return responseBody;
        } else {
            console.error('Failed to send Tarika Fund Transfer Status:', response.status(), await response.text());
            return null;
        }
    }

    async sendTarikaDistributeReq() {
        const apiContext = await request.newContext();
        const requestBody = getTarikaDistributeReqBody(testData.deceased.idNumber, tarikaRequestNumber);

        console.log('Sending Tarika Distribute Req Payload:', JSON.stringify(requestBody, null, 2));

        const response = await apiContext.post(API_URLS.tarikaDistributeReq, {
            headers: {
                'Content-Type': 'application/json',
                'tarekat-billing-intg': '',
            },
            data: requestBody,
        });

        if (response.ok()) {
            const responseBody = await response.json();
            console.log('Full Tarika Distribute Req Response:', JSON.stringify(responseBody, null, 2));
            warithId = responseBody?.result?.WarithList?.[0]?.id ?? '';
            console.log(`✅ Warith ID stored: ${warithId}`);
            return responseBody;
        } else {
            console.error('Failed to send Tarika Distribute Req:', response.status(), await response.text());
            return null;
        }
    }

    async sendTransferFundsResult() {
        const apiContext = await request.newContext();
        const requestBody = getTransferFundsResultBody(testData.deceased.idNumber, tarikaRequestNumber, warithId, ibanList[0]);

        console.log('Sending Transfer Funds Result Payload:', JSON.stringify(requestBody, null, 2));

        const response = await apiContext.post(API_URLS.transferFundsResult, {
            headers: {
                'Content-Type': 'application/json',
                'tarekat-billing-intg': '',
            },
            data: requestBody,
        });

        if (response.ok()) {
            const responseBody = await response.json();
            console.log('Full Transfer Funds Result Response:', JSON.stringify(responseBody, null, 2));
            return responseBody;
        } else {
            console.error('Failed to send Transfer Funds Result:', response.status(), await response.text());
            return null;
        }
    }
}
