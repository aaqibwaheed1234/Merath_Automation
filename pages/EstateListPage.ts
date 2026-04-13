import { Page, request, expect } from '@playwright/test';
import { createRequire } from 'module';
import { testData } from '../test-data/testData.js';
import { getBankAccountCallbackBody, getInvestmentCallbackBody, getHeirBankCallbackBody, API_URLS } from '../apiHelpers/estateListPagePayloads.js';

const require = createRequire(import.meta.url);
const locators = require('../locators/estateListLocators.json');
const L = locators.estateListPage;

let inheritanceId: string = '';
let estateListId: string = '';
let nafithNumBank: string = '';
let msgUIDBank: string = '';
let nafithNumInvestment: string = '';
let msgUIDInvestment: string = '';

export class EstateListPage {
    page: Page;
    private bgPage: Page | null = null; // 👈 background Django page

    constructor(page: Page) {
        this.page = page;
    }

    // ─────────────────────────────────────────
    // EXISTING METHODS
    // ─────────────────────────────────────────

    async navigateToEstateListService() {
        await this.page.getByRole('link', { name: L.eServicesLink, exact: true }).click();
        await this.page.locator('div').filter({ hasText: new RegExp(L.serviceDetailText) }).nth(1).click();
        await this.page.getByRole('button', { name: L.startServiceButton }).click();
        await this.page.locator('.service_card').filter({ hasText: L.estateListCard }).getByRole('button').click();
        await this.page.getByRole('button', { name: L.confirmPopupButton, exact: true }).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Navigated to Estate List!');
    }

    async navigateToRequestDetails(requestNumber: string) {
        await this.page.getByRole('link', { name: L.requestsLink, exact: true }).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Navigated to الطلبات tab!');

        await this.page.locator(L.searchInput).fill(requestNumber);
        await this.page.waitForTimeout(2000);
        console.log(`✅ Searched for request: ${requestNumber}`);

        await this.page.locator(L.openRequestButton).first().click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Request tab opened successfully!');
    }

    async verifyRequestDetailsPage(requestNumber: string) {
        await this.page.waitForURL(`**requestNumber=${requestNumber}**`);
        console.log('✅ تفاصيل الطلب page opened successfully!');
        await this.page.getByText(L.requestDetailsHeading, { exact: true }).waitFor();
        console.log('✅ Page heading verified!');
    }

    async navigateToHeirTab() {
        await this.page.locator(L.tabTitleSelector, { hasText: L.heirTab }).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Navigated to حصر الورثة tab!');
    }

    async navigateToEstateInventoryTab() {
        await this.page.locator(L.tabTitleSelector, { hasText: L.estateInventoryTab }).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Navigated to حصر التركة tab!');
    }

    async clickStartEstateInventory() {
        await this.page.locator('button.p-button', { hasText: L.startEstateInventoryButton }).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Clicked بدء حصر التركة!');
        await this.page.locator('button', { hasText: L.confirmActionButton }).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Clicked تأكيد on popup!');
    }

    // ─────────────────────────────────────────
    // NEW METHODS - DJANGO + BANK + INVESTMENT
    // ─────────────────────────────────────────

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

    async openDjango() {
        const { chromium } = await import('@playwright/test');
        // ✅ Separate headless browser — completely invisible
        const bgBrowser = await chromium.launch({ headless: true });
        const bgContext = await bgBrowser.newContext();
        this.bgPage = await bgContext.newPage();
        await this.bgPage.goto(API_URLS.djangoAdmin, { timeout: 200000 });
        console.log('✅ Django opened silently in background.');
    }

    async djangoLogin() {
        await this.bgPage!.fill(L.djangoUsername, 'root');
        await this.bgPage!.fill(L.djangoPassword, 'root@001');
        await this.bgPage!.click(L.djangoLoginButton);
        await this.bgPage!.waitForTimeout(1500);
        await this.bgPage!.waitForLoadState('networkidle');
        console.log('✅ Django login successful.');
    }

    async searchAndExtractEstateListID() {
        const url = `${API_URLS.estatesList}?inheritance__id__exact=${inheritanceId}`;
        await this.bgPage!.goto(url);
        await this.bgPage!.waitForLoadState('networkidle');

        const id = await this.bgPage!.locator(L.estateIdField).textContent();
        if (!id) throw new Error('❌ Failed to retrieve Estate List ID.');

        estateListId = id.trim();
        console.log(`✅ Estate List ID: ${estateListId}`);
    }

    async openInquiry() {
        const url = `${API_URLS.inquiryList}?estates_list_id=${estateListId}`;
        await this.bgPage!.goto(url);
        await this.bgPage!.waitForLoadState('networkidle');
        await this.bgPage!.waitForTimeout(5000);
        console.log(`✅ Inquiry page loaded.`);
    }

    // ─────────────────────────────────────────
    // BANK FLOW
    // ─────────────────────────────────────────

    async openBankInquiry() {
        const bankRow = this.bgPage!.locator('tr', { hasText: L.bankRowText }).filter({ hasText: L.requestedText });
        await bankRow.locator('a').first().click();
        await this.bgPage!.waitForTimeout(2000);
        console.log('✅ Clicked on Bank inquiry row.');

        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        nafithNumBank = Array.from({ length: 15 }, () =>
            characters.charAt(Math.floor(Math.random() * characters.length))
        ).join('');

        await this.bgPage!.locator(L.nafithNumberInput).fill(nafithNumBank);
        console.log(`✅ New Bank Nafith number filled: ${nafithNumBank}`);

        msgUIDBank = await this.bgPage!.locator(L.msgUidInput).inputValue();
        console.log(`✅ Bank Message UID: ${msgUIDBank}`);

        await this.bgPage!.locator(L.djangoSaveButton).click();
        await this.bgPage!.waitForTimeout(3000);
        console.log('✅ Bank inquiry saved with state remaining requested.');

        await this.bgPage!.goto(`${API_URLS.inquiryList}?estates_list_id=${estateListId}`);
        await this.bgPage!.waitForLoadState('networkidle');
        await this.bgPage!.waitForTimeout(2000);
        console.log('✅ Back to inquiry list.');
    }

    async bankAccountCallBack() {
        const apiContext = await request.newContext();
        console.log(`🔍 SRN being sent to API: ${nafithNumBank}`);
        console.log(`🔍 CRN being sent to API: ${msgUIDBank}`);

        const response = await apiContext.post(API_URLS.bankAccountCallback, {
            headers: {
                'Content-Type': 'application/json',
                'Cookie': 'MOJi=1124246026.6007.0000',
            },
            data: getBankAccountCallbackBody(nafithNumBank, msgUIDBank),
        });

        expect(response.status()).toBe(200);
        console.log('✅ Bank Callback API response:', await response.json());
    }

    // ─────────────────────────────────────────
    // INVESTMENT FLOW
    // ─────────────────────────────────────────

    async openInvestmentInquiry() {
        const investmentRow = this.bgPage!.locator('tr', { hasText: L.investmentsRowText }).filter({ hasText: L.requestedText });
        await investmentRow.locator('a').first().click();
        await this.bgPage!.waitForTimeout(2000);
        console.log('✅ Clicked on Investment inquiry row.');

        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        nafithNumInvestment = Array.from({ length: 15 }, () =>
            characters.charAt(Math.floor(Math.random() * characters.length))
        ).join('');

        await this.bgPage!.locator(L.nafithNumberInput).fill(nafithNumInvestment);
        console.log(`✅ New Investment Nafith number filled: ${nafithNumInvestment}`);

        msgUIDInvestment = await this.bgPage!.locator(L.msgUidInput).inputValue();
        console.log(`✅ Investment Message UID: ${msgUIDInvestment}`);

        await this.bgPage!.locator(L.djangoSaveButton).click();
        await this.bgPage!.waitForTimeout(3000);
        console.log('✅ Investment inquiry saved with state remaining requested.');

        await this.bgPage!.goto(`${API_URLS.inquiryList}?estates_list_id=${estateListId}`);
        await this.bgPage!.waitForLoadState('networkidle');
        await this.bgPage!.waitForTimeout(2000);
        console.log('✅ Back to inquiry list.');
    }

    async investmentAccountCallBack() {
        const apiContext = await request.newContext();
        console.log(`🔍 NafithNumber being sent to Investment API: ${nafithNumInvestment}`);
        console.log(`🔍 CRN being sent to Investment API: ${msgUIDInvestment}`);

        const response = await apiContext.post(API_URLS.investmentCallback, {
            headers: {
                'Content-Type': 'application/json',
                'Cookie': 'MOJi=1124246026.6007.0000',
            },
            data: getInvestmentCallbackBody(nafithNumInvestment, msgUIDInvestment),
        });

        expect(response.status()).toBe(200);
        console.log('✅ Investment Callback API response:', await response.json());
    }

    // ─────────────────────────────────────────
    // REMAINING INQUIRIES
    // ─────────────────────────────────────────

    async completeRemainingInquiries() {
        await this.bgPage!.goto(`${API_URLS.inquiryList}?estates_list_id=${estateListId}`);
        await this.bgPage!.waitForLoadState('networkidle');
        await this.bgPage!.waitForTimeout(3000);
        console.log('✅ Navigated to Inquiry list page.');

        while (true) {
            const requestedRows = this.bgPage!.locator('tr', { hasText: L.requestedText })
                .filter({ hasNotText: L.bankRowText })
                .filter({ hasNotText: L.investmentsRowText });

            const rowCount = await requestedRows.count();

            if (rowCount === 0) {
                console.log('✅ No more requested inquiries!');
                break;
            }

            console.log(`✅ Found ${rowCount} requested inquiries remaining.`);
            await requestedRows.first().locator('a').first().click();
            await this.bgPage!.waitForTimeout(2000);

            await this.bgPage!.locator(L.stateDropdown).selectOption(L.completedState);
            await this.bgPage!.locator(L.completedAtDate).fill(L.completedAtDateValue);
            await this.bgPage!.locator(L.completedAtTime).fill(L.completedAtTimeValue);

            await this.bgPage!.locator(L.djangoSaveButton).click();
            await this.bgPage!.waitForTimeout(3000);
            console.log('✅ Inquiry saved.');

            await this.bgPage!.goto(`${API_URLS.inquiryList}?estates_list_id=${estateListId}`);
            await this.bgPage!.waitForLoadState('networkidle');
            await this.bgPage!.waitForTimeout(2000);
        }
        console.log('✅ All remaining inquiries completed!');
    }

    // ─────────────────────────────────────────
    // INHERITANCE ADMIN - AUDITOR APPROVAL
    // ─────────────────────────────────────────

    async navigateToInheritanceAdmin() {
        await this.bgPage!.goto(
            `${testData.apiUrl}/admin/inheritance/inheritance/${inheritanceId}/change/`
        );
        await this.bgPage!.waitForLoadState('networkidle');
        await this.bgPage!.waitForTimeout(2000);
        console.log(`✅ Navigated to Django admin inheritance change page: ${inheritanceId}`);
    }

    async approveInheritanceAuditorStatus() {
        await this.bgPage!.locator('#id_auditor_status').selectOption('approved');
        await this.bgPage!.waitForTimeout(1000);
        console.log('✅ Auditor status set to Approved.');

        await this.bgPage!.locator('input[type="submit"][value="Save"]').click();
        await this.bgPage!.waitForLoadState('networkidle');
        await this.bgPage!.waitForTimeout(2000);
        console.log('✅ Inheritance saved with Approved auditor status.');
    }

    // ─────────────────────────────────────────
    // HEIR INQUIRIES FLOW
    // ─────────────────────────────────────────

    private generateUniqueIBAN(): string {
        const digits = Array.from({ length: 22 }, () => Math.floor(Math.random() * 10)).join('');
        return `SA${digits}`;
    }

    private generateUniqueAccNum(): string {
        return Array.from({ length: 14 }, () => Math.floor(Math.random() * 10)).join('');
    }

    async completeHeirInquiries() {
        const heirInquiryUrl = API_URLS.heirInquiry;
        await this.bgPage!.goto(heirInquiryUrl);
        await this.bgPage!.waitForLoadState('networkidle');
        await this.bgPage!.waitForTimeout(3000);
        console.log('✅ Navigated to Heir Inquiries page.');
        console.log(`🔍 URL: ${this.bgPage!.url()}`);

        let heirIndex = 0;

        while (true) {
            const requestedRows = this.bgPage!.locator(L.heirInquiryTable)
                .filter({ hasText: inheritanceId })
                .filter({ hasText: L.requestedText })
                .filter({ has: this.bgPage!.locator(L.categoryIdField, { hasText: '2' }) });
            const rowCount = await requestedRows.count();
            console.log(`🔍 Rows matching inheritanceId: ${rowCount}`);

            if (rowCount === 0) {
                console.log('✅ No more heir inquiries!');
                break;
            }

            console.log(`✅ Found ${rowCount} heir inquiries remaining.`);

            const firstRow = requestedRows.first();
            const categoryId = (await firstRow.locator(L.categoryIdField).textContent() ?? '').trim();
            console.log(`✅ Heir ${heirIndex + 1} Category ID: ${categoryId}`);

            await firstRow.locator('a').first().click();
            await this.bgPage!.waitForLoadState('networkidle');
            await this.bgPage!.waitForTimeout(2000);

            const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
            const nafithNum = Array.from({ length: 15 }, () =>
                characters.charAt(Math.floor(Math.random() * characters.length))
            ).join('');

            await this.bgPage!.getByRole('textbox', { name: L.srnInputLabel }).fill(nafithNum);
            console.log(`✅ Heir ${heirIndex + 1} nafith number filled: ${nafithNum}`);

            const msgUID = await this.bgPage!.getByRole('textbox', { name: L.msgUidInputLabel }).inputValue();
            console.log(`✅ Heir ${heirIndex + 1} Message UID: ${msgUID}`);

            if (categoryId === '2') {
                await this.bgPage!.getByTitle(L.statusDropdownDefault).click();
                await this.bgPage!.getByRole('treeitem', { name: L.statusOptionS1000000 }).click();
                await this.bgPage!.getByRole('button', { name: L.saveButtonRole, exact: true }).click();
                await this.bgPage!.waitForLoadState('networkidle');
                await this.bgPage!.waitForTimeout(2000);
                console.log(`✅ Heir ${heirIndex + 1} status set to S1000000, state kept as requested.`);
                await this.heirBankAccountCallBack(nafithNum, msgUID, heirIndex);
            } else {
                await this.bgPage!.locator(L.stateDropdown).selectOption(L.completedState);
                await this.bgPage!.locator(L.djangoSaveButton).click();
                await this.bgPage!.waitForTimeout(3000);
                console.log(`✅ Heir ${heirIndex + 1} saved as completed.`);
            }

            heirIndex++;

            await this.bgPage!.goto(heirInquiryUrl);
            await this.bgPage!.waitForLoadState('networkidle');
            await this.bgPage!.waitForTimeout(2000);
        }

        console.log('✅ All heir inquiries completed!');
    }

    async heirBankAccountCallBack(nafithNum: string, msgUID: string, heirIndex: number) {
        const apiContext = await request.newContext();

        console.log(`🔍 Heir ${heirIndex + 1} - SRN (nafith): ${nafithNum}`);
        console.log(`🔍 Heir ${heirIndex + 1} - CRN (msgUID): ${msgUID}`);

        const response = await apiContext.post(API_URLS.heirBankAccountCallback, {
            headers: {
                'Content-Type': 'application/json',
                'Cookie': 'MOJi=1124246026.6007.0000',
            },
            data: getHeirBankCallbackBody(
                nafithNum,
                msgUID,
                this.generateUniqueIBAN(), this.generateUniqueAccNum(),
                this.generateUniqueIBAN(), this.generateUniqueAccNum(),
                this.generateUniqueIBAN(), this.generateUniqueAccNum()
            ),
        });

        const responseBody = await response.json();
        console.log(`🔍 Heir ${heirIndex + 1} Bank Callback status: ${response.status()}`);
        console.log(`🔍 Heir ${heirIndex + 1} Bank Callback response:`, JSON.stringify(responseBody, null, 2));
        expect(response.status()).toBe(200);
    }

    // ─────────────────────────────────────────
    // RETURN TO PORTAL
    // ─────────────────────────────────────────

    async returnToEstateInventory() {
        await this.page.bringToFront();
        await this.page.reload();
        await this.page.waitForLoadState('networkidle');
        await this.page.waitForTimeout(3000);
        console.log('✅ Switched back to portal tab.');

        await this.page.locator(L.tabTitleSelector, { hasText: L.estateInventoryTab }).waitFor({ state: 'visible', timeout: 30000 });
        await this.page.locator(L.tabTitleSelector, { hasText: L.estateInventoryTab }).click();
        await this.page.waitForTimeout(3000);
        console.log('✅ Navigated to حصر التركة tab!');
    }
}
