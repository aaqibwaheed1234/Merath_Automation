// import { Page } from '@playwright/test';
// import { smartClick, smartFill } from '../utils/smartActions.js';

// export class EstateListPage {
//     readonly page: Page;

//     constructor(page: Page) {
//         this.page = page;
//     }

//     async navigateToEstateListService() {
//         await smartClick(this.page, this.page.getByRole('link', { name: 'الخدمات الإلكترونية', exact: true }));
//         await smartClick(this.page, this.page.locator('div').filter({ hasText: /^تصفح تفاصيل الخدمة$/ }).nth(1));
//         await smartClick(this.page, this.page.getByRole('button', { name: 'بدء الخدمة' }));
//         await smartClick(this.page, this.page.locator('.service_card').filter({ hasText: 'قائمة التركات' }).getByRole('button'));
//         await smartClick(this.page, this.page.getByRole('button', { name: 'موافق', exact: true }));
//         await this.page.waitForTimeout(2000);
//         console.log("Navigated to Estate List!");
//     }

//     async navigateToRequestDetails(requestNumber: string) {
//         // 1. Click الطلبات tab
//     await smartClick(this.page, this.page.getByRole('link', { name: 'الطلبات', exact: true }));
//     await this.page.waitForTimeout(2000);
//     console.log(" Navigated to الطلبات tab!");

//     // 2. Type in search bar
//     await this.page.locator('input.p-inputtext').fill(requestNumber);
//     await this.page.waitForTimeout(2000);
//     console.log(`Searched for request: ${requestNumber}`);

//     // 3. Click مشاهدة التفاصيل - 
//     await this.page.locator('button.bg-new-primary-80').first().click();  // ← CHANGE HERE
//     await this.page.waitForTimeout(2000);
//     console.log("✅ Request tab opened successfully!");
//     }

//     // 4. Verify تفاصيل الطلب page

//     async verifyRequestDetailsPage(requestNumber: string) {
//     // Verify URL changed to order details page
//     await this.page.waitForURL(`**requestNumber=${requestNumber}**`);
//     console.log(" تفاصيل الطلب page opened successfully!");

//     // Verify تفاصيل الطلب heading is visible
//     await this.page.getByText('تفاصيل الطلب', { exact: true }).waitFor();
//     console.log(" Page heading verified!");
// }
//   // 5. Click حصر الورثة tab
//     async navigateToHeirTab() {
    
//     await this.page.locator('div.tab-title', { hasText: 'حصر الورثة' }).click();
//     await this.page.waitForTimeout(2000);
//     console.log("✅ Navigated to حصر الورثة tab!");
// }
//    // 6. Navigate to حصر التركة tab
//     async navigateToEstateInventoryTab() {
//     // Click حصر التركة tab
//     await this.page.locator('div.tab-title', { hasText: 'حصر التركة' }).click();
//     await this.page.waitForTimeout(2000);
//     console.log("✅ Navigated to حصر التركة tab!");
// }
//    // 6. Click بدء حصر التركة button INITIATE ESTATE INVENTORY
//    async clickStartEstateInventory() {
//     // Click بدء حصر التركة button
//     await this.page.locator('button.p-button', { hasText: 'بدء حصر التركة' }).click();
//     await this.page.waitForTimeout(2000);
//     console.log("✅ Clicked بدء حصر التركة!");

//     // Handle popup - click تأكيد
//     await this.page.locator('button', { hasText: 'تأكيد' }).click();
//     await this.page.waitForTimeout(2000);
//     console.log("✅ Clicked تأكيد on popup!");
// }

// }

import { Page, request, expect } from '@playwright/test';
import { smartClick, smartFill } from '../utils/smartActions.js';

// Simple in-memory storage for IDs
let inheritanceId: string = '';
let estateListId: string = '';
let nafithNumBank: string = '';
let msgUIDBank: string = '';
let nafithNumInvestment: string = '';
let msgUIDInvestment: string = '';

// Helper: Generate random account number
// function generateAccNum(): string {
//     const randomPart = Array.from({ length: 15 }, () => Math.floor(Math.random() * 10)).join('');
//     return `000${randomPart}`;
// }

// // Helper: Generate random IBAN
// function generateIBAN(accNum: string): string {
//     return `SA0380${accNum}`;
// }

// Helper: Generate random Nafith number
function generateNafith(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    return Array.from({ length: 15 }, () => chars.charAt(Math.floor(Math.random() * chars.length))).join('');
}

export class EstateListPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // ─────────────────────────────────────────
    // EXISTING METHODS
    // ─────────────────────────────────────────

    async navigateToEstateListService() {
        await smartClick(this.page, this.page.getByRole('link', { name: 'الخدمات الإلكترونية', exact: true }));
        await smartClick(this.page, this.page.locator('div').filter({ hasText: /^تصفح تفاصيل الخدمة$/ }).nth(1));
        await smartClick(this.page, this.page.getByRole('button', { name: 'بدء الخدمة' }));
        await smartClick(this.page, this.page.locator('.service_card').filter({ hasText: 'قائمة التركات' }).getByRole('button'));
        await smartClick(this.page, this.page.getByRole('button', { name: 'موافق', exact: true }));
        await this.page.waitForTimeout(2000);
        console.log('✅ Navigated to Estate List!');
    }

    async navigateToRequestDetails(requestNumber: string) {
        // 1. Click الطلبات tab
        await smartClick(this.page, this.page.getByRole('link', { name: 'الطلبات', exact: true }));
        await this.page.waitForTimeout(2000);
        console.log('✅ Navigated to الطلبات tab!');

        // 2. Type in search bar
        await this.page.locator('input.p-inputtext').fill(requestNumber);
        await this.page.waitForTimeout(2000);
        console.log(`✅ Searched for request: ${requestNumber}`);

        // 3. Click مشاهدة التفاصيل
        await this.page.locator('button.bg-new-primary-80').first().click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Request tab opened successfully!');
    }

    async verifyRequestDetailsPage(requestNumber: string) {
        await this.page.waitForURL(`**requestNumber=${requestNumber}**`);
        console.log('✅ تفاصيل الطلب page opened successfully!');
        await this.page.getByText('تفاصيل الطلب', { exact: true }).waitFor();
        console.log('✅ Page heading verified!');
    }

    async navigateToHeirTab() {
        await this.page.locator('div.tab-title', { hasText: 'حصر الورثة' }).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Navigated to حصر الورثة tab!');
    }

    async navigateToEstateInventoryTab() {
        await this.page.locator('div.tab-title', { hasText: 'حصر التركة' }).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Navigated to حصر التركة tab!');
    }

    async clickStartEstateInventory() {
        await this.page.locator('button.p-button', { hasText: 'بدء حصر التركة' }).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Clicked بدء حصر التركة!');
        await this.page.locator('button', { hasText: 'تأكيد' }).click();
        await this.page.waitForTimeout(2000);
        console.log('✅ Clicked تأكيد on popup!');
    }

    // ─────────────────────────────────────────
    // NEW METHODS - DJANGO + BANK + INVESTMENT
    // ─────────────────────────────────────────

    // Step 1: Extract Inheritance ID from URL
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

    // Step 2: Open Django Admin in new tab
async openDjango() {
    const newTab = await this.page.context().newPage();
    await newTab.goto('https://ops-merath.api.azm-dev.com/admin/login/?next=/admin/', { timeout: 120000 });
    this.page = newTab;
    console.log('✅ Navigated to Django Admin in new tab.');
}

// Step 3: Django Login
async djangoLogin() {
    await this.page.fill('#id_username', 'root');
    await this.page.fill('#id_password', 'root@001');
    await this.page.click('input[type="submit"][value="Log in"]');
    await this.page.waitForTimeout(1500);
    await this.page.waitForLoadState('networkidle');
    console.log('✅ Django login successful.');
}

    // Step 4: Search & Extract Estate List ID
    async searchAndExtractEstateListID() {
        const url = `https://ops-merath.api.azm-dev.com/admin/estates_list/estateslist/?inheritance__id__exact=${inheritanceId}`;
        await this.page.goto(url);
        await this.page.waitForLoadState('networkidle');

        const id = await this.page.locator('td.field-id').textContent();
        if (!id) throw new Error('❌ Failed to retrieve Estate List ID.');

        estateListId = id.trim();
        console.log(`✅ Estate List ID: ${estateListId}`);
    }

    // Step 5: Open Inquiry Page
    async openInquiry() {
        const url = `https://ops-merath.api.azm-dev.com/admin/estates_list/inquiry/?estates_list_id=${estateListId}`;
        await this.page.goto(url);
        await this.page.waitForLoadState('networkidle');
        await this.page.waitForTimeout(5000);
        console.log(`✅ Inquiry page loaded.`);
    }

    // ─────────────────────────────────────────
    // BANK FLOW
    // ─────────────────────────────────────────

   async openBankInquiry() {
    const bankRow = this.page.locator('tr', { hasText: 'Bank' }).filter({ hasText: 'requested' });
    await bankRow.locator('a').first().click();
    await this.page.waitForTimeout(2000);
    console.log('✅ Clicked on Bank inquiry row.');

    // Generate NEW Nafith number and fill it in Django
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    nafithNumBank = Array.from({ length: 15 }, () =>
        characters.charAt(Math.floor(Math.random() * characters.length))
    ).join('');
    
    // Fill new Nafith number into Django field
    await this.page.locator('#id_nafith_number').fill(nafithNumBank);
    console.log(`✅ New Bank Nafith number filled: ${nafithNumBank}`);

    // Get Message UID
    msgUIDBank = await this.page.locator('#id_msg_uid').inputValue();
    console.log(`✅ Bank Message UID: ${msgUIDBank}`);

    // Change State to Completed
    await this.page.locator('#id_state').selectOption('completed');
    console.log('✅ Bank state set to completed.');

    // Save
    await this.page.locator('input[type="submit"][value="Save"]').click();
    await this.page.waitForTimeout(3000);
    console.log('✅ Bank inquiry saved.');

    // Go back to inquiry list
    await this.page.goto(`https://ops-merath.api.azm-dev.com/admin/estates_list/inquiry/?estates_list_id=${estateListId}`);
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(2000);
    console.log('✅ Back to inquiry list.');
}
    // Step 7: Bank Account Callback API
async bankAccountCallBack() {
    const apiContext = await request.newContext();
    // DEBUG ← ADD THESE TWO LINES
    console.log(`🔍 SRN being sent to API: ${nafithNumBank}`);
    console.log(`🔍 CRN being sent to API: ${msgUIDBank}`);


    const response = await apiContext.post('https://ops-merath.api.azm-dev.com/api/v1/callback/bank-account', {
        headers: {
            'Content-Type': 'application/json',
            'Cookie': 'MOJi=1124246026.6007.0000',
        },
        data: {
            Envelope: {
                Header: {
                    MsgHdrRq: {
                        MsgUID: '24000226544656-S20240729091810',
                        Cnfd: '0',
                        PID: '10100',
                        CRN: msgUIDBank,
                        Status: 'S0000000',
                        SRN: nafithNumBank,
                        MsgDtTm: '2024-07-29T09:18:10',
                        ChID: 'B2B',
                    },
                },
                Body: {
                    RPGetBalsInfoCallBackRq: {
                        FIRsGetBalsInfo: [
                            {
                                AcctsList: {
                                    AccInfo: [{
                                        AccStatus: '01',
                                        PrdUsrsList: {
                                            UsrInfo: [{
                                                Name: 'احمد بن حسن بن حسن الشاقر',
                                                Id: '1986789880',
                                                UsrType: '01',
                                                IdType: '1',
                                            }],
                                        },
                                        AvailBal: '1000',
                                        AccNum: '720000002011032020011',
                                        TotBal: '0.57',
                                        JntAcc: 'n',
                                        IBAN: 'SA5720000002011032020011',
                                        AccType: 'حساب جاري',
                                        AccCur: '1',
                                        BalDt: '2024-07-29',
                                    }],
                                },
                                FIRsStatus: 'S0000000',
                                FICode: '6',
                            },
                            {
                                AcctsList: {
                                    AccInfo: [{
                                        AccStatus: '01',
                                        PrdUsrsList: {
                                            UsrInfo: [{
                                                Name: 'احمد بن حسن بن حسن الشاقر',
                                                Id: '1986789880',
                                                UsrType: '01',
                                                IdType: '1',
                                            }],
                                        },
                                        AvailBal: '30000',
                                        AccNum: '20000002011032020012',
                                        TotBal: '80000',
                                        JntAcc: 'n',
                                        IBAN: 'SA5720000002011032020012',
                                        AccType: 'حساب جاري',
                                        AccCur: '1',
                                        BalDt: '2024-07-29',
                                    }],
                                },
                                FIRsStatus: 'S0000000',
                                FICode: '1',
                            },
                            {
                                AcctsList: {
                                    AccInfo: [{
                                        AccStatus: '01',
                                        PrdUsrsList: {
                                            UsrInfo: [{
                                                Name: 'احمد بن حسن بن حسن الشاقر',
                                                Id: '1986789880',
                                                UsrType: '01',
                                                IdType: '1',
                                            }],
                                        },
                                        AvailBal: '0.57',
                                        AccNum: '000002011032020013',
                                        TotBal: '0.57',
                                        JntAcc: 'n',
                                        IBAN: 'SA5720000002011032020013',
                                        AccType: 'حساب جاري',
                                        AccCur: '1',
                                        BalDt: '2024-07-29',
                                    }],
                                },
                                FIRsStatus: 'S0000000',
                                FICode: '1',
                            },
                        ],
                    },
                },
            },
        },
    });

    expect(response.status()).toBe(200);
    console.log('✅ Bank Callback API response:', await response.json());
}

    // ─────────────────────────────────────────
    // INVESTMENT FLOW
    // ─────────────────────────────────────────


async openInvestmentInquiry() {
    const investmentRow = this.page.locator('tr', { hasText: 'Investments' }).filter({ hasText: 'requested' });
    await investmentRow.locator('a').first().click();
    await this.page.waitForTimeout(2000);
    console.log('✅ Clicked on Investment inquiry row.');

    // Generate NEW Nafith number and fill into Django
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    nafithNumInvestment = Array.from({ length: 15 }, () =>
        characters.charAt(Math.floor(Math.random() * characters.length))
    ).join('');

    // Fill new Nafith into Django field
    await this.page.locator('#id_nafith_number').fill(nafithNumInvestment);
    console.log(`✅ New Investment Nafith number filled: ${nafithNumInvestment}`);

    // Go back WITHOUT saving - save happens after API success
    await this.page.goto(`https://ops-merath.api.azm-dev.com/admin/estates_list/inquiry/?estates_list_id=${estateListId}`);
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(2000);
    console.log('✅ Back to inquiry list without saving.');
}
// Step 9: Investment Account Callback API
async investmentAccountCallBack() {
    const apiContext = await request.newContext();

    console.log(`🔍 NafithNumber being sent to Investment API: ${nafithNumInvestment}`);

    const response = await apiContext.post('https://ops-merath.api.azm-dev.com/api/v1/callback/cma-inquiry', {
        headers: {
            'Content-Type': 'application/json',
            'Cookie': 'MOJi=1124246026.6007.0000',
        },
        data: {
            Envelope: {
                Header: {
                    SOAPHeader: {
                        AuthenticationKey: 'test',
                        ServiceKey: 'NULL',
                        Parameters: [
                            {
                                Name: 'MsgId',
                                Value: '106-1-11e80ffb-9bfc-4c73-b558-20b39bfbbd65',
                            },
                        ],
                        SourceID: '9000',
                        SourceName: 'CMA',
                    },
                },
                Body: {
                    Result: {
                        NafithNumber: nafithNumInvestment, // ✅ from Django
                        ReplyStatus: '2',
                        ReplyDate: '2025-12-05',
                        InquiryReplies: [
                            {
                                APNumber: '145',
                                ReplyDate: '2025-12-03',
                                HasRestrictions: 'false',
                                InvestmentAccounts: [
                                    {
                                        AccountNumber: '198269',
                                        AccountBalance: '0.00',
                                    },
                                ],
                            },
                        ],
                    },
                },
            },
        },
    });

    const responseBody = await response.json();
    console.log(`🔍 Status: ${response.status()}`);
    console.log(`🔍 Response: ${JSON.stringify(responseBody, null, 2)}`);

    if (response.status() === 200) {
        console.log('✅ Investment API success - saving inquiry in Django.');

        // Navigate to Investment inquiry and save
        const investmentRow = this.page.locator('tr', { hasText: 'Investments' }).filter({ hasText: 'requested' });
        await investmentRow.locator('a').first().click();
        await this.page.waitForTimeout(2000);

        await this.page.locator('#id_state').selectOption('completed');
        await this.page.locator('#id_completed_at_0').fill('2026-03-19');
        await this.page.locator('#id_completed_at_1').fill('12:00:00');

        await this.page.locator('input[type="submit"][value="Save"]').click();
        await this.page.waitForTimeout(3000);
        console.log('✅ Investment inquiry saved in Django.');

        // Go back to inquiry list
        await this.page.goto(`https://ops-merath.api.azm-dev.com/admin/estates_list/inquiry/?estates_list_id=${estateListId}`);
        await this.page.waitForLoadState('networkidle');
        await this.page.waitForTimeout(2000);

    } else {
        console.log(`⚠️ Investment API returned ${response.status()} - NOT saving in Django!`);
    }
}

// Unified: Complete all remaining requested inquiries (excluding Bank and Investments)
async completeRemainingInquiries() {
    await this.page.goto(`https://ops-merath.api.azm-dev.com/admin/estates_list/inquiry/?estates_list_id=${estateListId}`);
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(3000);
    console.log('✅ Navigated to Inquiry list page.');

    while (true) {
        // Skip Bank and Investments - they are handled by API callbacks
        const requestedRows = this.page.locator('tr', { hasText: 'requested' })
            .filter({ hasNotText: 'Bank' })
            .filter({ hasNotText: 'Investments' });

        const rowCount = await requestedRows.count();

        if (rowCount === 0) {
            console.log('✅ No more requested inquiries!');
            break;
        }

        console.log(`✅ Found ${rowCount} requested inquiries remaining.`);
        await requestedRows.first().locator('a').first().click();
        await this.page.waitForTimeout(2000);

        await this.page.locator('#id_state').selectOption('completed');
        await this.page.locator('#id_completed_at_0').fill('2026-03-18');
        await this.page.locator('#id_completed_at_1').fill('12:00:00');

        await this.page.locator('input[type="submit"][value="Save"]').click();
        await this.page.waitForTimeout(3000);
        console.log('✅ Inquiry saved.');

        await this.page.goto(`https://ops-merath.api.azm-dev.com/admin/estates_list/inquiry/?estates_list_id=${estateListId}`);
        await this.page.waitForLoadState('networkidle');
        await this.page.waitForTimeout(2000);
    }
    console.log('✅ All remaining inquiries completed!');
}

// Return back to Estate Inventory page on portal
async returnToEstateInventory() {
    // Switch back to first tab (portal)
    const pages = this.page.context().pages();
    this.page = pages[0];
    await this.page.bringToFront();
    console.log('✅ Switched back to portal tab.');

    // Reload the page to get fresh data
    await this.page.reload();
    await this.page.waitForTimeout(3000);
    console.log('✅ Portal page reloaded.');

    // Navigate to حصر التركة tab
    await this.page.locator('div.tab-title', { hasText: 'حصر التركة' }).click();
    await this.page.waitForTimeout(3000);
    console.log('✅ Navigated to حصر التركة tab!');
}

}