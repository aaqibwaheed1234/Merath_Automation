import { Page, request } from '@playwright/test';
import { testData } from '../test-data/testData.js';
import { createRequire } from 'module';
import { getTarikaFundTransferStatusBody, getTarikaDistributeReqBody, getTransferFundsResultBody, API_URLS } from '../apiHelpers/CashdivisionPayloads.js';
import * as fs from 'fs';
import * as path from 'path';

const require = createRequire(import.meta.url);
const locators = require('../locators/CashdivisionLocators.json');
const L = locators.divisionPage;

const IBAN_FILE = path.resolve('test-data/shared-ibans.json');

let inheritanceId: string = '';
let tarikaRequestNumber: string = '';
let ibanList: string[] = [];
let cashHeirIds: string[] = [];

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
        // Click اختيار الحساب (first time) or تغيير الحساب (already linked) — both auto-select the account
        const selectBtn = this.page.locator('button', { hasText: L.selectAccountButton });
        const changeBtn = this.page.locator('button', { hasText: 'تغيير الحساب' });

        if (await selectBtn.isVisible()) {
            await selectBtn.click();
            await this.page.waitForTimeout(2000);
            console.log('✅ Clicked اختيار الحساب!');
        } else {
            await changeBtn.click();
            await this.page.waitForTimeout(2000);
            console.log('✅ Clicked تغيير الحساب!');
        }

        const ibanApiPromise = this.page.waitForResponse(
            (res) => res.url().includes('/api/v1/kyc/update/bank/heir-assets/') && res.status() < 400,
            { timeout: 15000 }
        );

        await this.page.getByRole('button', { name: 'حفظ', exact: true }).first().click();
        await this.page.waitForTimeout(1500);
        console.log('✅ Main حفظ clicked!');

        const confirmDialog = this.page.locator('text=هل أنت متأكد أنك تريد اختيار هذا الحساب البنكي؟');
        const isConfirmVisible = await confirmDialog.isVisible();

        if (isConfirmVisible) {
            await this.page.getByRole('button', { name: 'حفظ', exact: true }).last().click();
            console.log('✅ Confirmation popup حفظ clicked!');
        } else {
            console.log('⚠️ Confirmation popup did not appear, proceeding...');
        }

        const ibanApiResponse = await ibanApiPromise;
        const ibanRequestBody = JSON.parse(ibanApiResponse.request().postData() || '{}');
        const captured = ibanRequestBody.reference_number ?? '';

        // Persist IBAN to shared file
        const stored: string[] = fs.existsSync(IBAN_FILE)
            ? JSON.parse(fs.readFileSync(IBAN_FILE, 'utf-8'))
            : [];
        stored.push(captured);
        fs.writeFileSync(IBAN_FILE, JSON.stringify(stored));
        console.log(`✅ IBAN saved: ${captured} (total: ${stored.length})`);

        const response = await this.page.waitForResponse(res =>
            res.url().includes(`/api/v1/cash-division/${inheritanceId}`) && res.status() === 200
        );

        const responseBody = await response.json();

        tarikaRequestNumber = responseBody?.result?.[0]?.estate_division?.division_id ?? '';
        console.log(`✅ tarikaRequestNumber: ${tarikaRequestNumber}`);

        const accountList = responseBody?.result?.[0]?.account_list ?? [];
        ibanList = accountList.map((acc: any) => acc.iban);
        console.log(`✅ All IBANs (${ibanList.length}):`, ibanList);

        const heirsList = responseBody?.result?.[0]?.heirs_list ?? [];
        cashHeirIds = heirsList.map((heir: any) => heir.social_id);
        console.log(`✅ Heir IDs (${cashHeirIds.length}):`, cashHeirIds);
    }

    // ─────────────────────────────────────────
    // HEIR 2 - APPROVAL FLOW
    // ─────────────────────────────────────────

    async clickViewDivision() {
        // Scope to the cash (الاموال النقدية) section to avoid matching the investment button
        await this.page
            .locator('div', { hasText: 'الاموال النقدية' })
            .getByRole('button', { name: L.viewDivisionButton, exact: true })
            .last()
            .click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Clicked عرض القسمة (cash section)!');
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
            headers: { 'Content-Type': 'application/json', 'tarekat-billing-intg': '' },
            data: requestBody,
        });

        if (response.ok()) {
            const responseBody = await response.json();
            console.log('Full Tarika Fund Transfer Status Response:', JSON.stringify(responseBody, null, 2));
            return responseBody;
        } else {
            console.error('Failed Tarika Fund Transfer Status:', response.status(), await response.text());
            return null;
        }
    }

    async sendTarikaDistributeReq() {
        const apiContext = await request.newContext();
        const requestBody = getTarikaDistributeReqBody(testData.deceased.idNumber, tarikaRequestNumber);

        console.log('Sending Tarika Distribute Req Payload:', JSON.stringify(requestBody, null, 2));

        const response = await apiContext.post(API_URLS.tarikaDistributeReq, {
            headers: { 'Content-Type': 'application/json', 'tarekat-billing-intg': '' },
            data: requestBody,
        });

        if (response.ok()) {
            const responseBody = await response.json();
            console.log('Full Tarika Distribute Req Response:', JSON.stringify(responseBody, null, 2));
            return responseBody;
        } else {
            console.error('Failed Tarika Distribute Req:', response.status(), await response.text());
            return null;
        }
    }

    async sendTransferFundsResult() {
        const apiContext = await request.newContext();

        // Read both IBANs from shared file: [0] = Abdulrahman, [1] = Waleed
        const storedIBANs: string[] = JSON.parse(fs.readFileSync(IBAN_FILE, 'utf-8'));

        const orderedHeirs = [
            { id: testData.login.idNumber,    name: testData.login.name },
            { id: testData.heirs[0].idNumber, name: testData.heirs[0].name },
        ];

        const requestBody = getTransferFundsResultBody(
            testData.deceased.idNumber,
            tarikaRequestNumber,
            orderedHeirs,
            storedIBANs
        );

        console.log('Sending Transfer Funds Result Payload:', JSON.stringify(requestBody, null, 2));

        const response = await apiContext.post(API_URLS.transferFundsResult, {
            headers: { 'Content-Type': 'application/json', 'tarekat-billing-intg': '' },
            data: requestBody,
        });

        if (response.ok()) {
            const responseBody = await response.json();
            console.log('Full Transfer Funds Result Response:', JSON.stringify(responseBody, null, 2));
            return responseBody;
        } else {
            console.error('Failed Transfer Funds Result:', response.status(), await response.text());
            return null;
        }
    }
}